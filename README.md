# ThemeOne for Chrome

A New Tab page with 155 themes, a clock, search, and up to eight shortcuts. Start with Matrix Signal’s digital rain or open a window onto Old San Juan.

![Matrix Signal with mint digital rain above a neon skyline](docs/matrix.webp)

## Install

1. Download **themeone.zip** from the [latest release](https://github.com/joelromanpr/themeone-chrome/releases/latest) and extract it. If you cloned the repository, use the `extension/` folder directly.
2. Open `chrome://extensions`, enable **Developer mode**, and choose **Load unpacked**.
3. Select the folder containing `manifest.json`. Open a new tab and pin ThemeOne from Chrome’s Extensions menu.

## Make it yours

- **Themes** opens the collection. Filter by category, save favorites with the heart, or shuffle. The toolbar icon follows your accent color and opens the picker even while another site is open.
- **Country** includes 130 places, with a landmark for every U.S. state, Washington, D.C., and the territories. Try “El Morro” for Puerto Rico or “CA” under U.S. states for California.
- **Customize** remembers each theme’s accent and dimming. Matrix Signal also lets you change the rain density, pause it, or turn it off. System reduced motion keeps the rain still.
- **Shortcuts** can be edited with the three-dot menu. Use **Alt + /** to focus the page’s search field. Chrome keeps your default search provider.
- **High contrast** and the clock, search, and shortcut controls apply across themes.

### Optional browser colors

For a neutral browser frame across themes, install only the extension. Chrome keeps a separate, fixed palette for its frame, tabs, and toolbar. For matching colors, extract **themeone-palettes.zip** from the same release. Use **Load unpacked** on one palette folder, such as `signal/`. Choose a different folder to change colors, or reset the theme in Chrome’s Appearance settings.

## Privacy

ThemeOne stores preferences and shortcut addresses locally. It has no analytics, remote assets, site access, or background worker. [Privacy policy](PRIVACY.md)

## Development

Run `node --test` and `node scripts/build.mjs` with Node.js 22.12+ and `zip`. No package installation is needed. See [Contributing](CONTRIBUTING.md) for the project layout and manual checks.

Connect with [Joel Roman on X](https://x.com/joelromanpr).

[MIT](LICENSE) © Joel Roman · [Manrope license](extension/fonts/OFL.txt)
