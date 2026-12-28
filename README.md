<div align="center">

<img src="assets/qr-studio-banner.svg" alt="QR Studio — Create. Customize. Share." width="100%">

[![Live Demo](https://img.shields.io/badge/Live-Demo-625BFA?style=for-the-badge&logo=githubpages&logoColor=white)](https://mhsupto7860.github.io/qr-studio/)
[![Quality checks](https://github.com/mhsupto7860/qr-studio/actions/workflows/pages.yml/badge.svg)](https://github.com/mhsupto7860/qr-studio/actions/workflows/pages.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-16A34A?style=for-the-badge)](LICENSE)

**A free, privacy-first QR code generator that runs in your browser.**

[Launch QR Studio](https://mhsupto7860.github.io/qr-studio/) · [Report a bug](https://github.com/mhsupto7860/qr-studio/issues/new?template=bug_report.yml) · [View source](https://github.com/mhsupto7860/qr-studio)

</div>

---

## Overview

QR Studio helps you create and customize QR codes without an account, an API key, or a server-side application. Choose what your QR code should contain, adjust its appearance, preview it, and export it in the format you need.

The application is intentionally lightweight: it is built with HTML, CSS, and vanilla JavaScript, with the QR encoder bundled in this repository.

## Features

- **Nine content types:** Website, plain text, email, phone, Wi-Fi, WhatsApp, contact card (vCard), SMS, and map location.
- **Custom styling:** Foreground and background colors, ready-made color presets, and square, rounded, or dot modules.
- **Optional logo:** Add a PNG, JPG, WebP, or SVG logo. Uploaded logos are rasterized in the browser before being included in exports.
- **Four export formats:** PNG, JPG, WebP, and scalable SVG.
- **Flexible resolution:** 512, 800, 1200, or 1600 pixels for raster exports.
- **Error correction:** Choose L, M, Q, or H. Higher correction levels can help compensate for limited damage, but cannot guarantee that a QR code with a logo will scan.
- **Preview and sharing:** Review the result, download it, use the device share sheet when supported, or copy the encoded content.
- **Local history:** Reopen up to eight recent QR codes. History and theme preference stay in the current browser.
- **Light and dark themes:** Switch the interface to suit your environment.
- **Responsive and accessible UI:** Designed for desktop and mobile, with keyboard focus styles and a skip link.

## Use the live app

1. Open [QR Studio](https://mhsupto7860.github.io/qr-studio/).
2. Select a content type.
3. Enter the content in the format shown below the input.
4. Customize the colors, module style, and optional logo.
5. Choose an error-correction level and export resolution.
6. Generate the QR code, scan-test it, then download or share it.

## Input formats

Use a vertical bar (\`|\`) to separate fields for content types that require more than one value.

| Content type | Format | Example |
| --- | --- | --- |
| Website | URL or domain | \`https://example.com\` |
| Text | Any text | \`Hello from QR Studio\` |
| Email | Email address | \`hello@example.com\` |
| Phone | Phone number | \`+1 555 010 1234\` |
| Wi-Fi | \`Network name \| password \| security\` | \`Office WiFi \| example123 \| WPA\` |
| WhatsApp | \`Country code + number \| optional message\` | \`8801712345678 \| Hello!\` |
| Contact | \`Full name \| phone \| email \| organization\` | \`Alex Doe \| +1 555 0100 \| alex@example.com \| Example Ltd\` |
| SMS | \`Phone number \| optional message\` | \`+15550100 \| Hello!\` |
| Location | \`Latitude \| longitude\` | \`23.777176 \| 90.399452\` |

Wi-Fi security accepts \`WPA\`, \`WEP\`, or \`nopass\`. For WhatsApp, include the country code and enter the number without a leading plus sign. Location coordinates must be within the valid latitude and longitude ranges.

## Run locally

QR Studio is a static website. You do not need a package installation or build step to run the application.

\`\`\`bash
git clone https://github.com/mhsupto7860/qr-studio.git
cd qr-studio
python -m http.server 8000
\`\`\`

Open \`http://localhost:8000\` in a modern browser.

You can also open \`index.html\` directly, although a local web server more closely matches the deployed environment.

## Quality checks

The repository includes a dependency-free check script. It validates the inline application JavaScript, verifies static DOM references and local assets, checks the QR encoder, and runs payload-validation smoke tests.

Requirements: Node.js 22 or later.

\`\`\`bash
npm run check
\`\`\`

GitHub Actions runs these checks for pushes to \`main\` and pull requests targeting \`main\`. GitHub Pages deployment runs only after the checks pass.

## Privacy

- QR content and uploaded logos are processed locally in your browser.
- The app does not send QR content to an application server or a third-party QR API.
- Recent QR history and the selected theme are stored in your browser's local storage.
- Clearing browser site data may remove the local history and theme preference.
- When you choose a device sharing feature, your browser or operating system handles the share action.

Do not encode passwords, private keys, or other sensitive information into a QR code intended to be shared publicly. Anyone who scans a QR code can read its contents.

## QR code tips

- Use a dark foreground on a light background for reliable contrast.
- Keep a clear quiet zone around the code.
- Avoid covering important patterns with a large logo.
- Test the downloaded file with more than one phone or scanner before printing or distributing it.
- A higher error-correction level may help with small imperfections, but it does not replace scan testing.

## Technology and attribution

- HTML5, CSS, and vanilla JavaScript.
- The QR encoder is bundled locally as \`qrcode.js\`, based on Kazuhiko Arase's QR Code generator for JavaScript and distributed under its included MIT license.
- No front-end framework, build system, runtime CDN, or API key is required.

“QR Code” is a registered trademark of DENSO WAVE INCORPORATED.

## Contributing

Bug reports and focused improvements are welcome. Please read [CONTRIBUTING.md](CONTRIBUTING.md) before opening a pull request. For security concerns, see [SECURITY.md](SECURITY.md).

## License

QR Studio is released under the [MIT License](LICENSE).

---

<div align="center">

Made with care by [MH SUPTO](https://github.com/mhsupto7860)

</div>
