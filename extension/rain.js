// Render the type once, then copy glyphs from a small atlas at 12 fps.
const glyphs = '0123456789アイウエオカキクケコサシスセソタチツテトナニヌネノヒフヘホマミムメモヤユヨラリルレロワヲンシツ+*<>=:'
const cell = 16
const randomGlyph = () => Math.floor(Math.random() * glyphs.length)

export function rain(canvas) {
  const ctx = canvas.getContext('2d')
  const atlas = document.createElement('canvas')
  const ink = atlas.getContext('2d')
  let drops = []
  let timer, color, density, scale

  function prepare() {
    scale = Math.min(2, devicePixelRatio)
    canvas.width = Math.round(innerWidth * scale)
    canvas.height = Math.round(innerHeight * scale)
    ctx.scale(scale, scale)
    const size = cell * scale
    atlas.width = Math.ceil(glyphs.length * size)
    atlas.height = Math.ceil(size)
    ink.font = '500 ' + 12 * scale + 'px monospace'
    ink.textAlign = 'center'
    ink.fillStyle = color
    for (let i = 0; i < glyphs.length; i++) ink.fillText(glyphs[i], (i + .5) * size, .8 * size)
    drops = []
    for (let x = 0; x < innerWidth; x += cell) {
      if (Math.random() > Math.sqrt(density / 100)) continue
      drops.push({
        x, y: Math.random() * (innerHeight + 240),
        speed: .2 + Math.random() * .55,
        alpha: .36 + Math.random() * .6,
        trail: Array.from({ length: 8 + Math.floor(Math.random() * 27) }, randomGlyph),
      })
    }
  }

  function draw() {
    const size = cell * scale
    ctx.clearRect(0, 0, innerWidth, innerHeight)
    for (const drop of drops) {
      const { x, y, trail } = drop
      for (let i = 0; i < trail.length; i++) {
        const top = Math.floor(y / cell - i) * cell
        if (top < 0 || top > innerHeight) continue
        ctx.globalAlpha = drop.alpha * (i ? .67 : 1) * (1 - i / trail.length)
        ctx.drawImage(atlas, trail[i] * size, 0, size, size, x, top, cell, cell)
      }
    }
  }

  function tick() {
    for (const drop of drops) {
      const before = Math.floor(drop.y / cell)
      drop.y += drop.speed * cell
      if (drop.y > innerHeight + drop.trail.length * cell) drop.y = 0
      if (before !== Math.floor(drop.y / cell)) {
        drop.trail.pop()
        drop.trail.unshift(randomGlyph())
      }
    }
    draw()
  }

  return function update(nextColor, amount, animate) {
    clearInterval(timer)
    canvas.hidden = !amount
    if (!amount || document.hidden) return
    if (nextColor !== color || amount !== density || canvas.width !== Math.round(innerWidth * scale)
      || canvas.height !== Math.round(innerHeight * scale)) {
      color = nextColor
      density = amount
      prepare()
      draw()
    }
    if (animate) timer = setInterval(tick, 1000 / 12)
  }
}
