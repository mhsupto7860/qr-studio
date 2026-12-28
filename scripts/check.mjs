import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';

const root = process.cwd();
const html = readFileSync(path.join(root, 'index.html'), 'utf8');
const encoderSource = readFileSync(path.join(root, 'qrcode.js'), 'utf8');

assert.match(html, /<title>QR Studio/);
assert.match(html, /<main[\s>]/);
assert.match(html, /aria-live="polite"/);
assert.match(encoderSource, /Licensed under the MIT license/i);

const scriptBlocks = [...html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)]
  .filter((match) => !/\bsrc\s*=/i.test(match[1]));
assert.equal(scriptBlocks.length, 1, 'Expected exactly one inline application script.');
for (let index = 0; index < scriptBlocks.length; index += 1) {
  new vm.Script(scriptBlocks[index][2], { filename: 'index.html:inline-script-' + (index + 1) });
}
new vm.Script(encoderSource, { filename: 'qrcode.js' });

const htmlShell = html.split(/<script\b/i)[0];
const ids = [...htmlShell.matchAll(/\bid=["']([^"']+)["']/g)].map((match) => match[1]);
assert.equal(new Set(ids).size, ids.length, 'Duplicate HTML id attribute found.');
const idSet = new Set(ids);
for (const match of html.matchAll(/\$\(['"]([^'"]+)['"]\)/g)) {
  assert.ok(idSet.has(match[1]), 'Missing HTML element with id="' + match[1] + '".');
}

for (const match of html.matchAll(/<script\b[^>]*\bsrc=["']([^"']+)["']/gi)) {
  const src = match[1];
  assert.ok(!/^(?:https?:)?\/\//i.test(src), 'Unexpected remote script dependency: ' + src);
  const localPath = path.join(root, decodeURIComponent(src.replace(/^\.\//, '')));
  assert.ok(existsSync(localPath), 'Missing local script asset: ' + src);
}

const encoderContext = {};
vm.runInNewContext(encoderSource, encoderContext, { filename: 'qrcode.js' });
assert.equal(typeof encoderContext.qrcode, 'function', 'QR encoder did not expose qrcode().');
const encoder = encoderContext.qrcode;
if (encoder.stringToBytesFuncs && encoder.stringToBytesFuncs['UTF-8']) {
  encoder.stringToBytes = encoder.stringToBytesFuncs['UTF-8'];
}
for (const sample of ['QR Studio smoke test', 'বাংলা QR পরীক্ষা ✓']) {
  const qr = encoder(0, 'H');
  qr.addData(sample);
  qr.make();
  assert.ok(qr.getModuleCount() >= 21, 'Generated QR matrix is unexpectedly small.');
}

const payloadStart = html.indexOf('function escapeWifi(value){');
const payloadEnd = html.indexOf('\nfunction toast(message)', payloadStart);
assert.ok(payloadStart >= 0 && payloadEnd > payloadStart, 'Payload helper block was not found.');
const payloadSandbox = { currentType: 'url', inputValue: 'example.com', URL };
payloadSandbox.$ = (id) => ({ value: id === 'content' ? payloadSandbox.inputValue : undefined });
vm.createContext(payloadSandbox);
vm.runInContext(html.slice(payloadStart, payloadEnd), payloadSandbox, { filename: 'payload-validation.js' });

function checkPayload(type, value, valid, expected) {
  payloadSandbox.currentType = type;
  payloadSandbox.inputValue = value;
  const message = payloadSandbox.getValidationMessage();
  assert.equal(message === '', valid, type + ' validation failed for: ' + value + (message ? ' — ' + message : ''));
  if (valid && expected !== undefined) {
    assert.equal(payloadSandbox.getPayload(), expected, 'Unexpected ' + type + ' payload.');
  }
}

checkPayload('url', 'example.com', true, 'https://example.com/');
checkPayload('url', 'ftp://example.com', false);
checkPayload('url', 'https://', false);
checkPayload('email', 'hello@example.com', true, 'mailto:hello@example.com');
checkPayload('email', 'not-an-email', false);
checkPayload('phone', '+1 555 010 1234', true, 'tel:+1 555 010 1234');
checkPayload('phone', 'call-me', false);
checkPayload('wifi', 'Office, Guest | pass;word | WPA', true, 'WIFI:T:WPA;S:Office\\, Guest;P:pass\\;word;;');
checkPayload('wifi', 'Office WiFi | | WPA', false);
checkPayload('whatsapp', '8801712345678 | Hello there!', true, 'https://wa.me/8801712345678?text=Hello%20there!');
checkPayload('whatsapp', '12345', false);
checkPayload('vcard', 'Alex Doe | +1 555 0100 | alex@example.com | Example Ltd', true);
checkPayload('vcard', 'Alex Doe | phone | invalid-email', false);
checkPayload('sms', '+15550100 | Hello!', true, 'SMSTO:+15550100:Hello!');
checkPayload('sms', 'not-a-number', false);
checkPayload('location', '23.777176 | 90.399452', true, 'https://www.google.com/maps?q=23.777176,90.399452');
checkPayload('location', ' | 90.399452', false);
checkPayload('location', '91 | 90', false);

console.log('QR Studio checks passed: JavaScript syntax, DOM references, QR encoding, and payload validation.');
