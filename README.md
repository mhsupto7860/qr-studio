# QR Studio

A beautiful, free and customizable QR code generator. Create QR codes for websites, plain text, email, phone numbers and Wi-Fi networks — then personalize them with your colors and logo.

**No account. No API key. No backend.** Your content is processed locally in your browser.

## Features

- **Five content types:** website, text, email, phone and Wi-Fi.
- **Brand customization:** choose foreground and background colors.
- **Logo support:** add a PNG, JPG, WebP or SVG logo (up to 3 MB).
- **Scan reliability:** choose QR error-correction level (L, M, Q or H).
- **Export:** download high-resolution PNG or scalable SVG.
- **Responsive UI:** works on desktop, tablet and mobile.
- **Privacy-first:** QR content and uploaded logos are handled client-side.

## Use it

1. Open [QR Studio](https://mhsupto7860.github.io/qr-studio/) after GitHub Pages is enabled, or open `index.html` locally.
2. Select a content type and enter your information.
3. Customize colors and optionally add a logo.
4. Generate your QR code, scan-test it, then export PNG or SVG.

### Wi-Fi format

Enter values separated by vertical bars:

```text
Network name | password | WPA
```

Use `WPA`, `WEP`, or `nopass` for an open network.

## Development

This is a static website. There is no build step and no package installation required. The QR encoder is loaded from the qrcode-generator CDN, so an internet connection is needed when opening the app unless the library is later bundled locally.

## Deploy with GitHub Pages

1. Open **Settings → Pages** in this repository.
2. Under **Build and deployment**, choose **Deploy from a branch**.
3. Select **main** and **/(root)**, then save.
4. Your site will be published at [https://mhsupto7860.github.io/qr-studio/](https://mhsupto7860.github.io/qr-studio/).

## License

Released under the [MIT License](LICENSE).
