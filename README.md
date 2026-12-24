# QR Studio

A free, privacy-first QR code generator. Create and customize QR codes for websites, text, email, phone, Wi-Fi, WhatsApp, contacts, SMS and map locations.

**No account, API key, backend or upload required.** QR content and logo files are processed in your browser.

## Features
- Nine QR content types: website, text, email, phone, Wi-Fi, WhatsApp, contact card (vCard), SMS and map location.
- Custom foreground/background colors, quick palettes and square/rounded/dot modules.
- Optional PNG/JPG/WebP/SVG logo, up to 3 MB, with high error correction.
- Export high-resolution PNG and scalable SVG.
- Share QR images using the device share sheet where supported; copy encoded content.
- Quick-start templates for websites, Wi-Fi, WhatsApp, contacts and shop locations.
- Live color-contrast guidance and scan-friendly square finder patterns.
- Print-friendly QR output, plus high-resolution PNG and scalable SVG exports.
- Recent QR history and light/dark theme, stored locally in the browser.
- Installable progressive web app with offline support after the first successful visit.
- Responsive layout for desktop and mobile.

## Input formats
- Wi-Fi: `Network name | password | WPA` (security: WPA, WEP or nopass).
- WhatsApp: `country code + number | optional message` (enter digits without a leading +).
- Contact: `Full name | Phone | Email | Organization`.
- SMS: `Phone number | optional message`.
- Location: `latitude | longitude` (decimal degrees).

## Use
Open [QR Studio](https://mhsupto7860.github.io/qr-studio/), choose a type, enter content, customize the design and generate. Review the contrast hint and scan-test the result with a real phone camera before printing or sharing. The contrast hint is a general visual guide, not a guarantee that every scanner or print will work. Offline access becomes available after the app and its files have been cached by the browser. Some scanner apps handle contact, SMS and Wi-Fi payloads differently.

## Development
Static site; no build step or package installation. The QR encoder is bundled locally in `qrcode.js`, so generation does not depend on a third-party CDN. Open `index.html` through a local static web server or GitHub Pages for best browser compatibility.

## Deployment
GitHub Pages publishes the `main` branch from the repository root. The custom workflow in `.github/workflows/pages.yml` also deploys the site on pushes to `main`.

## License
MIT. See [LICENSE](LICENSE).
