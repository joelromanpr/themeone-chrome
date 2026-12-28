import { execFileSync } from 'node:child_process'
import { mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs'
import { join, relative } from 'node:path'
import { fileURLToPath } from 'node:url'
import { themes } from '../extension/themes.js'

const root = fileURLToPath(new URL('../', import.meta.url))
const extension = join(root, 'extension')
const dist = join(root, 'dist')
const palettes = join(dist, 'themes')
const manifest = JSON.parse(readFileSync(join(extension, 'manifest.json'), 'utf8'))
const { version } = manifest

function archive(name, cwd, files) {
  const output = join(dist, name)
  // zip updates an existing archive in place, retaining files removed from source.
  rmSync(output, { force: true })
  execFileSync('zip', ['-Xq', output, ...files.sort()], { cwd })
}

function rgb(hex) {
  if (!/^#[0-9a-f]{6}$/i.test(hex)) throw new Error(`Invalid palette color: ${hex}`)
  return hex.slice(1).match(/../g).map(pair => parseInt(pair, 16))
}

function mix(from, to, amount) {
  return from.map((value, i) => Math.round(value + (to[i] - value) * amount))
}

function nativeTheme(theme) {
  const base = rgb(theme.base)
  const accent = rgb(theme.accent)
  const white = [255, 255, 255]
  const frame = mix(base, accent, 0.05)
  const text = mix(accent, white, 0.84)
  const colors = {
    frame,
    frame_inactive: base,
    background_tab: frame,
    tab_background_text: mix(frame, text, 0.77),
    toolbar: mix(base, accent, 0.17),
    toolbar_button_icon: accent,
    toolbar_text: text,
    tab_text: text,
    bookmark_text: text,
    omnibox_background: base,
    omnibox_text: text,
    ntp_background: base,
    ntp_text: text,
    ntp_link: accent,
  }
  return { manifest_version: 3, name: `ThemeOne — ${theme.name}`, version, version_name: manifest.version_name, theme: { colors } }
}

mkdirSync(palettes, { recursive: true })
const manifests = themes.map(theme => {
  if (!/^[a-z0-9][a-z0-9-]*$/i.test(theme.id)) throw new Error(`Invalid theme ID: ${theme.id}`)
  const file = join(theme.id, 'manifest.json')
  mkdirSync(join(palettes, theme.id), { recursive: true })
  writeFileSync(join(palettes, file), JSON.stringify(nativeTheme(theme), null, 2) + '\n')
  return file
})

const files = readdirSync(extension, { recursive: true, withFileTypes: true })
  .filter(entry => entry.isFile())
  .map(entry => relative(extension, join(entry.parentPath, entry.name)))
  .filter(file => !/(^|\/)([.-]|node_modules\/|_metadata\/|credentials\.json|client_secret)/i.test(file))
  .filter(file => /\.(html|css|m?js|json|png|svg|jpe?g|webp|avif|woff2?|ttf|otf|txt)$|\b(LICENSE|OFL)$/i.test(file))

archive('themeone.zip', extension, files)
// Check at packaging time only. Private and offline builds have no repository link.
const repo = 'joelromanpr/themeone-chrome'
const metadata = await fetch('https://api.github.com/repos/' + repo, { signal: AbortSignal.timeout(3000) })
  .then(response => response.ok ? response.json() : null)
  .catch(() => null)
if (metadata?.visibility === 'public' && metadata.full_name === repo) {
  const staging = join(dist, 'metadata')
  mkdirSync(staging, { recursive: true })
  manifest.homepage_url = 'https://github.com/' + repo
  writeFileSync(join(staging, 'manifest.json'), JSON.stringify(manifest, null, 2) + '\n')
  execFileSync('zip', ['-Xq', join(dist, 'themeone.zip'), 'manifest.json'], { cwd: staging })
}
console.log('Repository link:', manifest.homepage_url ?? 'hidden')

archive('themeone-palettes.zip', palettes, manifests)
console.log(`Packaged ThemeOne ${manifest.version_name} (v${version}) and ${manifests.length} Chrome palettes in dist/`)
