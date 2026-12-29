# ThemeOne for Chrome

A simple New Tab page with 155 themes, a clock, search, and shortcuts. Switch themes from the toolbar or save a few favorites. ThemeOne keeps your settings on this device and works offline.

[Install from the Chrome Web Store](https://chromewebstore.google.com/detail/jbhpinafhnahcmjfelinbnpdjhcchdmi) · [Privacy](PRIVACY.md) · [Contribute](CONTRIBUTING.md)

![Matrix Signal with green digital rain over a city skyline](docs/matrix.webp)

## Make it yours

- Pin ThemeOne in Chrome’s Extensions menu to change themes from any tab.
- Browse **Originals** for 25 designs, including Matrix Signal. Adjust the rain or pause it. ThemeOne respects your system’s reduced motion preference.
- Browse **Country** for 130 places, including every U.S. state, Washington, D.C., and the U.S. territories. Search by name, abbreviation, or landmark.
- Open **Customize** to change the accent, wallpaper brightness, clock format, or contrast. Add up to eight shortcuts.
- Press **Alt + /** (**Option + /** on Mac) to focus search. Chrome uses your existing search provider.

<p>
  <img src="extension/art/places/us-pr.webp" width="32%" alt="El Morro overlooking the Atlantic in Old San Juan">
  <img src="extension/art/places/us-wa.webp" width="32%" alt="The Space Needle in Seattle, Washington">
  <img src="extension/art/places/jp.webp" width="32%" alt="Mount Fuji and Chureito Pagoda in Japan">
</p>

## Run locally

1. Clone the repository or extract `themeone.zip` from the [latest release](https://github.com/joelromanpr/themeone-chrome/releases/latest).
2. Open `chrome://extensions`, enable **Developer mode**, and click **Load unpacked**.
3. Select the repository’s `extension/` folder or the extracted folder containing `manifest.json`. Open a new tab.

After editing, click **Reload** on the extension card and open a fresh tab. Artwork and fonts are bundled. Running the extension requires no build or package installation.

<details>
<summary>Optional colors for Chrome’s tabs and toolbar</summary>

ThemeOne keeps your existing browser colors. To try a static palette, extract `themeone-palettes.zip` from the same release and load one folder, such as `signal/`, with **Load unpacked**. The palette stays fixed when you change New Tab themes. To remove it, use **Reset to default** in Chrome’s Appearance settings.

</details>

## Development

Use Node.js 22.12 or newer and the `zip` command. Both checks run locally without downloading dependencies.

```sh
node --test
node scripts/build.mjs
```

See [Contributing](CONTRIBUTING.md) for theme artwork, testing, and release instructions.

## License

ThemeOne uses the [MIT License](LICENSE). The bundled Manrope font uses the [SIL Open Font License](extension/fonts/OFL.txt). Shortcut logos identify their respective services and belong to their owners.

[Joel Roman on X](https://x.com/joelromanpr)
