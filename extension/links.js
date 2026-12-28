import { $, button, icon, prefs, save } from './ui.js'
import { shortcutUrl } from './themes.js'

// Local artwork avoids a third-party favicon request on every new tab.
const marks = {
  'mail.google.com': '<path fill="#4285f4" d="M1 6h4v15H2a1 1 0 0 1-1-1z"/><path fill="#34a853" d="M19 6h4v14a1 1 0 0 1-1 1h-3z"/><path fill="#ea4335" d="m5 5 7 5 7-5v5l-7 5-7-5z"/><path fill="#c5221f" d="M1 7V5a2 2 0 0 1 3-1l1 1v5z"/><path fill="#fbbc04" d="M23 7V5a2 2 0 0 0-3-1l-1 1v5z"/>',
  'www.youtube.com': '<rect x=".3" y="4" width="23.4" height="16" rx="4.5" fill="#ff1434"/><path fill="white" d="M10 8.5v7l6-3.5z"/>',
  'github.com': '<path fill="white" d="M12 .7a11.6 11.6 0 0 0-3.67 22.6c.57.1.79-.25.79-.56v-2.17c-3.22.7-3.9-1.4-3.9-1.4-.5-1.34-1.3-1.7-1.3-1.7-1.06-.7.08-.7.08-.7 1.15.08 1.77 1.2 1.77 1.2 1.05 1.77 2.71 1.27 3.38.97.11-.75.41-1.27.74-1.56-2.57-.3-5.28-1.28-5.28-5.73 0-1.27.45-2.3 1.2-3.12-.12-.29-.52-1.47.11-3.06 0 0 .98-.31 3.2 1.2a11.1 11.1 0 0 1 5.8 0c2.2-1.51 3.18-1.2 3.18-1.2.64 1.59.24 2.77.12 3.06.74.82 1.2 1.85 1.2 3.12 0 4.46-2.72 5.42-5.3 5.72.42.36.78 1.06.78 2.13v3.25c0 .32.21.67.8.56A11.6 11.6 0 0 0 12 .7"/>',
  'drive.google.com': '<path fill="#34a853" d="M8.5 2h7L4 22 .4 16z"/><path fill="#fbbc04" d="M8.5 2h7l8.1 14H16z"/><path fill="#4285f4" d="M.4 16h23.2L20 22H4z"/><path fill="#0066da" d="M.4 16h7L4 22z"/><path fill="#ea4335" d="M16.5 16h7.1L20 22z"/><path fill="#188038" d="M8.5 2h7L12 8z"/>',
}

const dialog = $('#shortcut')
const name = $('#link-name')
const address = $('#link-url')
const remove = $('#remove')
let editing

function edit(index) {
  editing = index
  const link = prefs.links[index]
  $('#link-title').textContent = link ? 'Edit shortcut' : 'Add shortcut'
  remove.hidden = !link
  name.value = link?.name ?? ''
  address.value = link?.url ?? ''
  for (const el of [name, address]) el.setCustomValidity('')
  dialog.showModal()
}

for (const el of [name, address]) el.oninput = () => el.setCustomValidity('')
$('#cancel').onclick = () => dialog.close()
remove.onclick = () => {
  save({ links: prefs.links.filter((_, i) => i !== editing) })
  dialog.close()
}

$('#editor').onsubmit = event => {
  event.preventDefault()
  const url = shortcutUrl(address.value)
  if (!name.value.trim()) name.setCustomValidity('Enter a shortcut name.')
  if (!url) address.setCustomValidity('Enter an HTTP or HTTPS web address without sign-in details.')
  if (!event.target.reportValidity()) return
  const links = [...prefs.links]
  links[editing] = { name: name.value.trim(), url }
  save({ links })
  dialog.close()
}

export function renderLinks() {
  // An edit in another New Tab can change the index of the current shortcut.
  if (dialog.open) dialog.close()
  const nav = $('#links')
  nav.replaceChildren()
  prefs.links.forEach(({ name, url }, index) => {
    const item = document.createElement('div')
    const link = document.createElement('a')
    link.href = url
    link.title = name
    link.rel = 'noreferrer'
    const mark = marks[new URL(url).hostname]
    const badge = document.createElement('span')
    badge.className = 'badge glass'
    badge.setAttribute('aria-hidden', 'true')
    if (mark) badge.innerHTML = '<svg viewBox="0 0 24 24">' + mark + '</svg>'
    else badge.textContent = Array.from(name)[0].toUpperCase()
    const caption = document.createElement('span')
    caption.textContent = name
    link.append(badge, caption)
    item.append(link, button('more', 'Edit ' + name, () => edit(index)))
    nav.append(item)
  })
  if (prefs.links.length < 8) {
    const add = document.createElement('button')
    add.innerHTML = '<span class="badge glass">' + icon('plus') + '</span>Add'
    add.setAttribute('aria-label', 'Add shortcut')
    add.onclick = () => edit(prefs.links.length)
    nav.append(add)
  }
}
