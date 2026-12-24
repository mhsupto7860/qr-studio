<div align="center">

<img src="assets/qr-studio-banner.svg" alt="QR Studio — Create. Customize. Share." width="100%">

[![Live Demo](https://img.shields.io/badge/Live-Demo-625BFA?style=for-the-badge&logo=githubpages&logoColor=white)](https://mhsupto7860.github.io/qr-studio/)
[![HTML](https://img.shields.io/badge/HTML-Static%20App-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://github.com/mhsupto7860/qr-studio)
[![License: MIT](https://img.shields.io/badge/License-MIT-16A34A?style=for-the-badge)](LICENSE)

**A simple, privacy-first QR code generator — right in your browser.**

[Launch App](https://mhsupto7860.github.io/qr-studio/) · [Report an Issue](https://github.com/mhsupto7860/qr-studio/issues) · [View Source](https://github.com/mhsupto7860/qr-studio)

</div>

---

## About

A free, browser-based QR code generator for creating clean, customizable QR codes in seconds.

**Live app:** [mhsupto7860.github.io/qr-studio](https://mhsupto7860.github.io/qr-studio/)

QR Studio supports nine QR content types, custom styling, optional logos, and flexible image exports. It is designed to be simple to use on both desktop and mobile devices.

<p align="center">
  <strong>Free to use · No account required · No API key · No content upload</strong>
</p>

## Features

- **Nine QR content types:** Website, plain text, email, phone, Wi-Fi, WhatsApp, contact card (vCard), SMS, and map location.
- **Custom appearance:** Set foreground and background colors, choose a color preset, and use square, rounded, or dot modules.
- **Optional logo:** Add a PNG, JPEG, WebP, or SVG logo (up to 3 MB).
- **Export formats:** Download QR codes as PNG, JPG, WebP, or scalable SVG.
- **Adjustable output:** Choose an image resolution from 512 × 512 to 1600 × 1600 pixels.
- **Error correction:** Select L, M, Q, or H to suit the QR code's content and design.
- **Convenient sharing:** Use your device's share sheet when supported, or copy the encoded content.
- **Local history:** Revisit recent QR codes and clear the history whenever needed.
- **Light and dark themes:** Switch the interface theme.
- **Responsive interface:** Works across modern desktop and mobile browsers.

## Getting started

### Use the live application

1. Open [QR Studio](https://mhsupto7860.github.io/qr-studio/).
2. Select the type of information you want to encode.
3. Enter the required content.
4. Customize the colors, module style, and optional logo.
5. Select the error-correction level and export resolution.
6. Generate your QR code, then download or share it.

### Run locally

QR Studio is a static web application and does not require a build process or package installation.

1. Clone the repository:

   ```bash
   git clone https://github.com/mhsupto7860/qr-studio.git
   cd qr-studio
   ```

2. Open `index.html` in a modern browser, or serve the folder with a local static web server.

The QR encoder is included in the repository as `qrcode.js`; QR generation does not require a third-party CDN.

## Supported input formats

Use the following formats for QR types that require multiple values:

| QR type | Input format | Example |
| --- | --- | --- |
| Wi-Fi | `Network name | password | security` | `Office WiFi | example123 | WPA` |
| WhatsApp | `country code + number | optional message` | `8801712345678 | Hello!` |
| Contact | `Full name | Phone | Email | Organization` | `Alex Doe | +1 555 0100 | alex@example.com | Example Ltd` |
| SMS | `Phone number | optional message` | `+15550100 | Hello!` |
| Location | `latitude | longitude` | `23.777176 | 90.399452` |

For Wi-Fi security, use `WPA`, `WEP`, or `nopass`. For WhatsApp, enter the phone number with its country code and digits only (without a leading `+`).

Website, text, email, and phone QR types accept their respective content directly.

## Privacy

QR content and selected logo images are processed in your browser. The application does not require an account, API key, or application backend, and it does not upload the QR content to a server.

Recent QR history and the selected theme are stored locally in the browser. Clearing browser site data may remove this locally stored information.

When using third-party browser features such as device sharing, the browser or operating system may handle the shared content according to its own behavior.

## QR code tips

- Use strong contrast between the QR code and its background.
- Avoid placing a large logo over the code; a logo can reduce scan reliability.
- Test the generated code with a phone camera before printing or distributing it.
- Choose a suitable error-correction level, especially when adding a logo.
- Scanner compatibility can vary for Wi-Fi, contact, SMS, and other specialized QR payloads.

## Technology

- HTML
- CSS
- Vanilla JavaScript
- Locally bundled QR Code generator (`qrcode.js`)

No framework, build tool, or server-side application is required.

## Deployment

The project is published with GitHub Pages:

[https://mhsupto7860.github.io/qr-studio/](https://mhsupto7860.github.io/qr-studio/)

The repository is configured to deploy updates from the `main` branch.

## Contributing

Bug reports and suggestions are welcome. If you find an issue, please open a GitHub issue with:

- A clear description of the problem.
- Steps to reproduce it.
- Your browser and device details, when relevant.
- Screenshots or error messages, if available.

For code changes, create a branch and submit a pull request with a concise explanation of the change.

## License

QR Studio is released under the [MIT License](LICENSE).

---

<p align="center">
  Made with care by <a href="https://github.com/mhsupto7860">MH SUPTO</a>
</p>
