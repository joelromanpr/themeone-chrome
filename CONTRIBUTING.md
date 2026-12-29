# Contributing to ThemeOne

Load `extension/` directly in Chrome using the [local installation steps](README.md#run-locally). After editing, reload the extension and open a fresh tab.

For privacy or security issues, contact [joel@jrsosa.co](mailto:joel@jrsosa.co) privately. Leave personal information out of public issues and screenshots.

## Where to make changes

- `extension/picker.js` and `extension/ui.css` power both the toolbar popup and the New Tab drawer.
- `extension/ui.js` handles local preferences, theme colors, and the toolbar icon.
- `extension/newtab.js`, `extension/links.js`, and `extension/rain.js` control the page, shortcuts, and digital rain.

Keep assets local and controls usable with a keyboard. Explain any new permission in the pull request. Never log searches or shortcut URLs.

## Add an original theme

1. Put a 16∶9 WebP or self-contained SVG in `extension/art/`. Use original artwork or include the required license and attribution. Leave the center clear for the clock and search field.
2. Add a row to `originals` in `extension/themes.js`. Match the lowercase ID to the filename, select a category, and specify a light accent, dark base, and default dimming percentage.
3. Check the thumbnail and full-size wallpaper at wide and narrow widths. If the count changes, update the manifest description and README, and flag the new total for the Store listing.

## Edit Country illustrations

Edit the scene modules in `scripts/places/`. Run these commands from the repository root to regenerate the 129 vector-based wallpapers and `extension/places.js`. Only this step needs [sharp](https://sharp.pixelplumbing.com/).

```sh
npm install --prefix scripts/places --no-save --no-package-lock sharp
node scripts/places/render.mjs
```

Puerto Rico and 17 Originals are AI-generated WebP illustrations. The remaining eight Originals are SVGs. Edit those assets directly in `extension/art/`.

## Before opening a pull request

Use Node.js 22.12 or newer and the `zip` command. No package installation is needed for these checks.

```sh
node --test
node scripts/build.mjs
```

- Switch themes from the popup and confirm the choice persists on a fresh tab.
- Check the affected controls with Tab, Enter, and Escape. Try high contrast and reduced motion.
- For navigation changes, edit a shortcut and confirm searches still use Chrome’s configured provider.

Target `main` with a focused change. Include the checks you ran and screenshots for visual changes. Use [Conventional Commits](https://www.conventionalcommits.org/en/v1.0.0/).

## Release notes for maintainers

- Set `version_name` to a dotted release date such as `2026.12.28`. Increment the numeric `version` for every Chrome update, including same-day fixes.
- The build packages the files listed in `scripts/build.mjs`, manifest icons, and catalog artwork. Add new runtime files to the package list when needed. Keep credentials and personal Chrome profiles outside the project.
- Upload only `dist/themeone.zip` to the Chrome Web Store. Publish the optional `dist/themeone-palettes.zip` alongside the extension on GitHub.
- The GitHub link in Customize comes from `homepage_url` in the manifest. Forks should update that URL before distribution.
