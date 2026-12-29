import test from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import { categories, defaults, destination, matchesPlace, nextTheme, originals, shortcutUrl, themes } from '../extension/themes.js'
import { destinations } from '../extension/places.js'

const asset = path => new URL('../extension/' + path, import.meta.url)

test('All categories have at least two distinct alternatives to Matrix Signal', () => {
  assert.equal(categories.length, 12)
  assert.equal(new Set(themes.map(t => t.id)).size, themes.length)
  assert.equal(new Set(themes.map(t => t.art)).size, themes.length)
  for (const category of categories) {
    assert.ok(themes.filter(t => t.id !== 'signal' && t.category === category).length >= 2, category)
  }
  for (const theme of themes) assert.ok(existsSync(asset(theme.art)), theme.name)
})

test('Navigation stays in the current collection', () => {
  assert.equal(originals[0].id, defaults.theme)
  for (const collection of [originals, destinations]) {
    assert.equal(nextTheme(collection[0].id, -1), collection.at(-1))
    assert.equal(nextTheme(collection.at(-1).id, 1), collection[0])
  }
})

test('Country includes every state and territory and supports landmark searches', () => {
  const codes = group => destinations.filter(t => t.category === group).map(t => t.id.slice(3)).sort().join(' ')
  assert.equal(codes('U.S. states'), 'ak al ar az ca co ct de fl ga hi ia id il in ks ky la ma md me mi mn mo ms mt nc nd ne nh nj nm nv ny oh ok or pa ri sc sd tn tx ut va vt wa wi wv wy')
  assert.equal(codes('U.S. territories'), 'as gu mp pr um vi')
  assert.ok(destinations.every(t => t.landmark && t.category))
  const find = query => destinations.filter(t => matchesPlace(t, query)).map(t => t.id)
  assert.deepEqual(find('el morro'), ['us-pr'])
  assert.deepEqual(find('chichen itza'), ['mx'])
  assert.ok(find(' CA ').includes('us-ca'))
})

test('Only web addresses become shortcuts and invalid URLs do not become searches', () => {
  assert.equal(shortcutUrl('example.org:8443'), 'https://example.org:8443/')
  assert.equal(shortcutUrl('http://localhost:8000'), 'http://localhost:8000/')
  for (const unsafe of ['https://me:secret@example.org', '//me:secret@example.org', 'chrome://settings', 'file:///tmp/demo', 'https://']) {
    assert.equal(shortcutUrl(unsafe), null)
    assert.equal(destination(unsafe), null)
  }
  assert.equal(shortcutUrl('javascript:alert(1)'), null)
  assert.deepEqual(destination(' example.org/one '), { url: 'https://example.org/one' })
  assert.deepEqual(destination('  weather tomorrow  '), { text: 'weather tomorrow' })
})

test('The extension has only local storage and default search permissions', () => {
  const manifest = JSON.parse(readFileSync(asset('manifest.json')))
  assert.deepEqual(manifest.permissions.sort(), ['search', 'storage'])
  assert.equal(manifest.host_permissions, undefined)
  assert.equal(manifest.content_scripts, undefined)
  for (const file of [manifest.chrome_url_overrides.newtab, manifest.action.default_popup, ...Object.values(manifest.icons)]) {
    assert.ok(existsSync(asset(file)), file)
  }
})
