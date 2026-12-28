# Contributing

Thanks for considering a contribution to QR Studio.

## Before opening an issue

- Search existing issues to avoid duplicates.
- For a bug, include clear reproduction steps, the expected result, and the actual result.
- Include the browser, operating system, and device details when relevant.
- Do not include private data or real Wi-Fi passwords in screenshots or examples.

## Development setup

QR Studio is a static website and does not need a framework or dependency installation.

1. Fork the repository and create a focused branch.
2. Run the site locally:

   \`\`\`bash
   python -m http.server 8000
   \`\`\`

3. Open \`http://localhost:8000\`.
4. Make the smallest change that addresses the issue.
5. Run the project checks with Node.js 22 or later:

   \`\`\`bash
   npm run check
   \`\`\`

6. Test the relevant QR type and scan the exported QR code with a phone.
7. Open a pull request against \`main\` and explain the change and how it was tested.

## Project principles

- Keep the application dependency-free at runtime.
- Preserve client-side processing and the privacy-first design.
- Avoid adding features that make the interface harder to use.
- Keep keyboard navigation and accessible labels intact.
- Do not remove or alter the QR encoder's license and attribution.
- Update the README when user-visible behavior or input formats change.

Contributions should be focused, documented, and easy to review.
