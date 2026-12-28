# Contributing to ThemeOne

Load `extension/` at `chrome://extensions` with Developer mode enabled. After a change, reload the extension and open a fresh tab.

## Add a theme

1. Place an original or appropriately licensed 16∶9 WebP or self-contained SVG in `extension/art/`. Leave room in the middle for the clock and search field.
2. Add the theme in `extension/themes.js`. Use a unique lowercase ID, a category from the list, a light accent, a dark base, and the default dimming percentage. The ID is also the image filename and the native palette folder.
3. Check the artwork in the gallery and on a full tab. If the catalog size changes, update the manifest description, README, and Store listing.

## Keep the experience consistent

The popup and New Tab drawer share `picker.js` and `ui.css`. Preferences flow through `ui.js`. Keep assets local, avoid new permissions, and keep all controls usable with the keyboard. Do not log queries or shortcut URLs.

## Before opening a pull request

Use Node.js 22.12 or newer and the `zip` command. No dependencies to install.

```sh
node --test
node scripts/build.mjs
```

The build writes both ZIP files and unpacked Chrome palettes to `dist/`.

- Switch themes from the popup, reopen New Tab, and confirm the choice persists.
- Check Tab, Enter, Escape, high contrast, and reduced motion. Try a narrow window.
- If you changed navigation, edit a shortcut and check that searches use Chrome’s configured provider.

Open a focused pull request against `main`. Include the checks you ran and screenshots for visual changes. Use [Conventional Commits](https://www.conventionalcommits.org/en/v1.0.0/) and leave generated archives, credentials, and local profiles out of Git.
