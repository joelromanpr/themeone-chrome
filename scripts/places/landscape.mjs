// A travel print has three layers: the sky, a landmark at the shoreline, and the foreground.
const palettes = {
  sunset: '1d1533 51263e c05049 fc974d ffe29c fff3c2 ff7743 351948 d33469 ffbb62',
  tropical:'092443 09536a 149391 8dceaf fff1b8 fff9e3 f65448 07426e 0ca6bb ffc870',
  midnight:'070e26 13244a 364780 ff9656 f6c692 fffce1 f76b58 050818 112457 988dd6',
  rose: '27162f 642442 b3506a ff9075 ffd5a8 fff6db f85566 321952 975086 ffa589',
  gold: '32192a 753328 ad612c ffba52 ffdfa3 fffad7 f15a25 392544 e9772f ffca5e',
  blue: '0b1a3a 13406a 3884ab 87d3d8 d9fcf3 fffde9 f66a59 0a2953 387bbc 9bdbde',
  violet: '141032 302454 765aa6 fe907a fbd9b8 fff5df ff5362 191334 543c87 ffa98b',
  sage: '102c30 175453 519678 c0d38c ffe097 fff6d4 eb6740 103955 4b9d97 fed693',
}
function randomFor(id) {
  let seed = [...id].reduce((a, c) => (31 * a + c.charCodeAt(0)) >>> 0, 1123)
  return n => {
    seed = (Math.imul(1664525, seed) + 1013904223) >>> 0
    return Math.floor(seed * n / 4294967296)
  }
}
export function colors({ palette, id }) {
  const keys = ['ink', 'deep', 'mid', 'lit', 'paper', 'spark', 'pop', 'sky', 'haze', 'edge']
  const tones = palettes[palette].split(' ')
  const rng = randomFor(id)
  return Object.fromEntries(keys.map((key, i) => {
    const value = tones[i].match(/../g).map(hex => {
      const n = parseInt(hex, 16) + rng(23) - 11
      return Math.max(0, Math.min(255, n)).toString(16).padStart(2, '0')
    }).join('')
    return [key, '#' + value]
  }))
}
export function landscape(place) {
  const { id, scene, palette, art } = place
  const c = colors(place)
  const rng = randomFor(id)
  const water = ['river', 'bayou', 'coast', 'city'].includes(scene)
  const night = ['midnight', 'violet'].includes(palette)
  const repeat = (n, f) => Array.from({length:n},(_,i)=>f(i)).join('')
  const path = (d, color, opacity=1) => '<path fill="'+color+'" opacity="'+opacity+'" d="'+d+'"/>'
  const circle = (x,y,r,color,opacity=1) => '<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+color+'" opacity="'+opacity+'"/>'
  const rect = (x,y,w,h,color,opacity=1) => '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+color+'" opacity="'+opacity+'"/>'
  const gradient = (id, stops) => '<linearGradient id="'+id+'" x2="0" y2="1">'+stops.map(([o,col])=>'<stop offset="'+o+'" stop-color="'+col+'"/>').join('')+'</linearGradient>'
  const sx = rng(2) ? 1140+rng(285) : 185+rng(270)
  const sy = 255+rng(230)
  const radius = 53+rng(88)
  const moon = night ? c.spark : c.paper
  const sky = rect(0,0,1600,900,'url(#sky)') +
    (night ? repeat(175,()=>circle(rng(1600),rng(520),.5+rng(15)/10,c.spark,(12+rng(72))/100)) : '') +
    circle(sx,sy,radius*2.4,moon,.045) + circle(sx,sy,radius*1.48,moon,.075) + circle(sx,sy,radius,moon,.93)
  const clouds = repeat(26,()=>{
    const x=rng(1900)-190,y=75+rng(500), w=45+rng(390),h=4+rng(26)
    return path('M'+x+' '+y+'q'+w*.25+' -'+h+' '+w*.37+' -'+h*.6+'q'+w*.18+' -'+h+' '+w*.31+' 0l'+w*.32+' '+h*.6+'Z',moon,(4+rng(17))/100) +
      rect(x-w*.2,y+5,w*.68,1.5,c.paper,.22)
  })
  const birds = repeat(4+rng(5),i=>{
    const x = (sx>800?220:1180)+i*26+rng(15), y=sy-75+rng(90)
    return path('M'+x+' '+y+'q9 -3 16 5q8 -9 18 -7q-11 1 -18 12q-5 -8 -16 -10',c.ink,.75)
  })
  function ridge(y, height, color, opacity, detail) {
    const knots = Array.from({length:18},()=>rng(height))
    let d='M0 760'
    for (let x=0;x<=1600;x+=8) {
      const k=Math.floor(x/100), f=x/100-k
      const jitter=rng(detail)-detail/2
      const amp=knots[k]*(1-f)+knots[k+1]*f
      d+='L'+x+' '+Math.round(y-amp*(.48+.52*Math.abs(x-800)/800)-jitter)
    }
    return path(d+'V760Z',color,opacity)
  }
  const heights={alpine:350, desert:220, bayou:52, forest:255, city:116, river:167, coast:75, prairie:87}
  let land=ridge(655,heights[scene],c.mid,.4,14)+ridge(698,heights[scene]*.72,c.mid,.73,8)
  if(scene==='city') land+=repeat(84,()=>{
    const x=rng(1600),y=534+rng(151),w=16+rng(51)
    return rect(x,y,w,735-y,c.deep,.6)+rect(x,y,w/4,735-y,c.deep,.54)+
      repeat(6,()=>rect(x+3+rng(w-6),y+6+rng(85),3,5,c.paper,.55))
  })
  if(['forest','alpine','river'].includes(scene))land+=repeat(250,()=>{
    const x=rng(1600),h=15+rng(85)
    return path('M'+x+' 728l12 -'+h+' 14 '+h+'z',c.deep,.79)
  })
  land+=ridge(730,54,c.deep,.9,8)
  let floor=rect(0,719,1600,181,'url(#floor)')
  if(water) {
    floor+=repeat(215,()=>{
      const x=rng(1600),y=720+rng(170)
      return rect(x,y,3+rng(89),rng(3)+1,rng(2)?c.lit:c.deep,(5+rng(26))/100)
    })+repeat(70,()=>rect(sx-65+rng(130),722+rng(164),rng(75),1+rng(4),c.paper,.44))
  }else {
    floor+=repeat(7,i=>path('M0 '+(720+i*20)+'q400 -50 940 10t660 -20V900H0Z',i%2?c.deep:c.mid,.43))
  }
  const edge=path('M0 774Q130 746 280 818Q364 866 906 892L1090 861Q1320 819 1390 798Q1480 755 1600 751V900H0Z',c.ink,.9)
  const brush=repeat(140,()=>{
    const x=rng(2)?rng(285):1330+rng(275)
    const y=782+Math.min(x,1600-x)*.4+rng(50), dx=12-rng(24),h=12+rng(70)
    return path('M'+x+' '+y+'q-5 -'+h*.6+' '+dx+' -'+h+'l9 '+h+'z',c.ink,.86)
  })
  return `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="1920" height="1080" viewBox="0 0 1600 900">
    <defs>${gradient('sky',[[0,c.sky],[.43,c.haze],[.76,c.edge],[1,c.paper]])}
    ${gradient('floor',[[0,water?c.mid:c.lit],[1,c.ink]])}</defs>
    ${sky}${clouds}${birds}${land}${floor}${art}${edge}${brush}
  </svg>`.replace(/var\(--(\w+)\)/g,(_,key)=>c[key]??'magenta')
}
