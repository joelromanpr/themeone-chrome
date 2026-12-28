# ThemeOne for Chrome

Give each new tab a view you like. Choose from **155 themes**, save favorites, and switch from the Chrome toolbar. Artwork and fonts are bundled so the page works offline.

![Matrix Signal with digital rain over a neon skyline](docs/matrix.webp)

## Install locally

1. Download `themeone.zip` from the [latest release](https://github.com/joelromanpr/themeone-chrome/releases/latest) and extract it. If you cloned the repository, use `extension/` directly.
2. Open `chrome://extensions`, turn on **Developer mode**, and click **Load unpacked**. Select the folder containing `manifest.json`.
3. Open a new tab. Pin **ThemeOne** in Chrome’s Extensions menu to change themes from any tab.

To update, replace the files in the same folder, click **Reload** on the ThemeOne card, and open a fresh tab.

## Find your view

**Originals** has 25 themes in 12 categories. In Matrix Signal, change the color and density of the rain or pause it. The animation respects your system’s reduced motion setting.

**Country** has 130 places, including all 50 U.S. states, Washington, D.C., and the U.S. territories. Search by place, abbreviation, or landmark. Try **El Morro** for Puerto Rico or **Space Needle** for Washington.

<p>
  <img src="extension/art/places/us-pr.webp" width="32%" alt="El Morro overlooking the Atlantic in Old San Juan">
  <img src="extension/art/places/us-wa.webp" width="32%" alt="The Space Needle in Seattle, Washington">
  <img src="extension/art/places/jp.webp" width="32%" alt="Mount Fuji and Chureito Pagoda in Japan">
</p>

## Customize

- Save favorites with the heart. Shuffle within the current selection.
- Set the accent and wallpaper brightness for each theme. High contrast, clock format, and layout apply across themes.
- Keep up to eight shortcuts. Use the three-dot menu to edit or remove one.
- Press **Alt + /** (**Option + /** on Mac) to focus search. Chrome uses your existing search provider.

<details>
<summary>Optional colors for Chrome’s frame, tabs, and toolbar</summary>

ThemeOne keeps your existing browser colors. To change them, extract `themeone-palettes.zip` from the same release and use **Load unpacked** on one palette folder, such as `signal/`. The palette stays fixed when you switch New Tab themes. Load another palette or reset the theme in Chrome’s Appearance settings to change it.

</details>

## Privacy

ThemeOne stores preferences and shortcuts in your local Chrome profile. It uses `storage` for these settings and `search` for queries you submit. No analytics, tracking, or access to the websites you visit. [Privacy policy](PRIVACY.md)

## Development

Use Node.js 22.12 or newer and `zip`. The tests and build need no package installation.

```sh
node --test
node scripts/build.mjs
```

The build writes both ZIP files to `dist/`. See [Contributing](CONTRIBUTING.md) for the project layout, artwork sources, and release checks.

[Joel Roman on X](https://x.com/joelromanpr) · [MIT license](LICENSE) · [Manrope license](extension/fonts/OFL.txt)
