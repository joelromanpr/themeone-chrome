// Landmark plates for the international collection. All coordinates are local to a
// 600 × 720 strip so that the title, clock, and search area remain clear.
const paint = c => c[0] === '#' ? c : 'var(--' + c + ')'
const path = (c, d) => '<path fill="' + paint(c) + '" d="' + d + '"/>'
const line = (c, w, d) => '<path fill="none" stroke="' + paint(c) + '" stroke-width="' + w + '" d="' + d + '"/>'
const dot = (x,y,r,c) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${paint(c)}"/>`
const box = (x,y,w,h,c) => path(c, `M${x} ${y}h${w}v${h}h-${w}Z`)
const move = (x,y,s,art) => `<g transform="translate(${x} ${y}) scale(${s})">${art}</g>`
const repeat = (n, fn) => Array.from({length:n}, (_,i) => fn(i)).join('')
const panes = (x,y,n,w,h,step,c='ink') => path(c,repeat(n,i=>`M${x+i*step} ${y}h${w}v${h}h-${w}Z`))
const arches = (x,y,n,w,h,step,c='ink') => path(c,repeat(n,i=>
  `M${x+i*step} ${y+h}v-${h-w/2}a${w/2} ${w/2} 0 0 1 ${w} 0v${h-w/2}Z`))
const cross = (x,y,s=1) => move(x,y,s,line('ink',4,'M0 1V-27M-8-18H8'))
const pine = (x,y,s) => move(x,y,s,path('ink','M-4 0v-23h-26l17-29h-11l14-24h-8l18-43 18 43h-8l14 24H13l17 29H4V0Z'))
const clock = (x,y,s) => move(x,y,s,dot(0,0,35,'ink')+dot(0,0,30,'paper')+
  line('deep',3,'M-18-12 0 0 10-24M0-29v5M0 24v5M24 0h5M-24 0h-5')+dot(0,0,3,'ink'))
const terracotta = '#c2503b'
const copper = '#418d8e'
const house = (x,y,s,roof=terracotta) => move(x,y,s,
  box(0,0,82,57,'paper')+box(61,0,21,57,'mid')+path(roof,'M-6 2 16-18H67L88 2Z')+
  path('deep','M-6 2H88L61 8H0Z')+panes(9,16,3,8,14,16)+panes(66,17,1,6,12,0)+box(26,39,10,18,'deep'))
const dome = (x,y,s,c=copper) => move(x,y,s,
  box(-57,0,114,72,'paper')+box(22,0,35,72,'mid')+arches(-47,11,6,9,40,17)+
  path(c,'M-62 0Q-62-48-10-64V-76H10V-64Q62-47 62 0Z')+
  path('deep','M11-62Q46-42 36 0H62Q61-46 11-62')+line('lit',3,'M-36 0Q-40-40-5-64')+
  line('ink',5,'M-65 0H65M-58 60H58')+cross(0,-76,.8))
const steeple = (x,y,s,c='ink') => move(x,y,s,
  box(-31,0,62,205,'lit')+box(8,0,23,205,'mid')+arches(-22,22,3,10,49,17)+
  path(c,'M-42 5 -19-31 0-151 19-31 42 5Z')+path('mid','M0-151 19-31 42 5H9Z')+
  line('ink',6,'M-36 5H36M-34 85H34')+dot(0,-151,5,'pop')+cross(0,-153,.5))
const sail = (x,y,s) => move(x,y,s,
  path('paper','M-5-116Q-41-64-46-15H-5ZM4-97V-17H39Z')+
  path('ink','M-52-11H53L36 0H-36Z')+line('ink',3,'M0-128V-7')+path('pop','M1-127L22-121 1-116Z'))
const cliff = (x,y,s) => move(x,y,s,
  path('deep','M-240 0-174-38-123-33-106-61-43-72 70-57 113-65 148-33 220-20 262 3Z')+
  path('mid','M-174-38-123-33-192-6ZM-106-61-43-72-85-22-97-29-134-10ZM70-57 113-65 148-33Z')+
  path('ink','M-132 2-74-13-8-50 38-29 62-42 112-18 136-21 225 2Z'))
const countries = []
function plate(id,name,landmark,scene,palette,right,art) {
  countries.push({id,name,landmark,scene,palette,art:right?move(1000,0,1,art):art})
}
export default countries

// Berat's white Ottoman façades climb the hill in closely spaced terraces.
plate('al','Albania','Mangalem, Berat','river','sunset',false,
  path('deep','M0 350 112 289 242 361 307 460 458 524 554 720H0Z')+
  path('ink','M0 344V257h22v-18h35v16h48v-30h49v34h35v70L89 310Z')+
  panes(112,240,3,6,15,12,'lit')+
  repeat(6,i=>pine(62+i*43,345+i*22,.55+i*.04))+
  repeat(5,j=>repeat(j+2,i=>house(12+i*85-(j%2)*24,373+j*67+i*4,1.13)))+
  move(391,560,.7,box(-15,0,30,170,'paper')+box(3,0,12,170,'mid')+
  path('ink','M-22 0 0-122 22 0ZM-26 47H26V60H-26Z'))+
  path('ink','M0 708 120 687 212 706 450 695 538 714 546 729H0Z'))

// Bruges, with the octagonal belfry above narrow crow-stepped gables.
plate('be','Belgium','Belfry of Bruges','river','gold',true,
  box(186,392,170,315,'deep')+box(198,394,102,302,'mid')+
  box(207,280,130,131,'deep')+box(223,284,77,119,'lit')+
  path('ink','M191 284V242H208V264H230V246H247V264H271V246H288V264H307V242H328V263H344V242H358V284Z')+
  arches(217,296,5,12,67,24)+panes(205,502,5,10,74,28)+
  path('ink','M177 409V390H192V368H206V390H343V368H357V390H368V409Z')+
  clock(250,455,1.05)+
  repeat(7,i=>move(9+i*82,720,1,
    path(['ink','mid',terracotta,'deep'][i%4],'M0 0V-94H8V-110H20V-125H32V-146H43V-125H56V-110H68V-94H77V0Z')+
    panes(11,-87,3,8,25,22,'paper')+panes(11,-45,3,8,27,22,'lit'))))

plate('bg','Bulgaria','Alexander Nevsky Cathedral, Sofia','city','blue',false,
  dome(278,420,1.53,'#d69936')+dome(165,484,.96)+dome(401,485,.92)+
  path('lit','M55 720V589Q70 539 133 549V522H421V546Q478 524 507 589V720Z')+
  box(364,528,105,191,'mid')+arches(67,579,16,13,66,27)+
  dome(282,554,1.18)+dome(450,605,.7)+dome(123,605,.7)+
  move(189,383,1,box(-41,0,82,298,'paper')+box(12,0,29,298,'mid')+
    arches(-31,29,3,13,76,24)+line('ink',6,'M-52 119H51M-45 132H45')+
    dome(0,0,.75,'#e0ac42'))+
  box(60,658,443,62,'deep')+arches(205,621,3,43,99,56)+path('ink','M36 720V702H533V720Z'))

plate('ca','Canada','CN Tower, Toronto','coast','midnight',true,
  repeat(13,i=>move(i*45,720,1,box(0,-65-(i*51%109),43,65+(i*51%109),'deep')+
    panes(7,-56-(i*51%109),4,4,8,8,'lit')))+
  path('paper','M267 720 296 355H313L355 720Z')+
  path('mid','M307 355H313L355 720H310Z')+path('ink','M267 720 296 355 285 720Z')+
  path('paper','M296 328V220H300V148H308L313 221V328Z')+
  path('pop','M300 167H309V184H300ZM299 200H310V212H299ZM296 229H313V241H296Z')+
  path('deep','M249 320H360L344 356 315 378H291L264 355Z')+
  path('paper','M247 320 266 302H344L361 320Z')+
  panes(253,326,11,6,12,9,'lit')+line('pop',6,'M258 345H351M288 254H320')+
  path('ink','M43 720Q80 593 177 595Q296 599 339 720Z')+
  path('lit','M46 703Q96 591 185 595Q117 601 86 704ZM134 704Q160 591 189 595Q158 611 153 703Z')+
  box(0,710,573,11,'ink'))

plate('hr','Croatia','Minčeta Tower, Dubrovnik','coast','tropical',false,
  path('deep','M0 420 108 438 221 492 351 546 598 719H0Z')+
  repeat(4,j=>repeat(j+3,i=>house(i*77-12,444+j*57+i*10,1.12)))+
  move(374,506,.81,dome(0,0,.65)+box(-34,48,68,92,'lit')+arches(-25,62,3,13,48,18))+
  path('lit','M0 517 552 677V720H0Z')+path('mid','M0 560 554 698V720H0Z')+
  line('deep',10,'M0 537 554 689')+
  move(168,388,1,
    path('paper','M-95 294 -73 0Q-4-35 77 0L96 293Z')+
    path('mid','M28-10 77 0 96 293 40 293Z')+
    path('lit','M-112 314 -95 175Q4 145 94 175L113 314Z')+
    panes(-79,-22,9,13,24,19,'paper')+panes(-64,31,6,6,18,24)+
    line('deep',9,'M-75 12Q0-4 77 12M-93 194Q5 167 95 194')+
    panes(-73,226,6,9,18,27))+cliff(193,743,1.45))

plate('cz','Czechia','Church of Our Lady before Týn, Prague','city','violet',true,
  path('mid','M160 720V485L283 370 397 483V720Z')+
  path('ink','M245 521V460Q283 355 321 460V521Z')+dot(283,464,25,'lit')+dot(283,464,12,'pop')+
  [174,394].map(x=>move(x,410,1,
    steeple(0,0,1.36)+[-1,1].map(d=>steeple(d*36,-9,.51)+steeple(d*21,-80,.27)).join('')+
    panes(-27,145,3,13,62,20,'ink'))).join('')+
  repeat(7,i=>move(6+i*83,717,1,
    box(0,-94,81,97,i%2?'lit':'paper')+path(terracotta,'M-4-94 14-127H67L87-94Z')+
    arches(7,-79,3,11,27,24)+arches(6,-41,3,17,44,24,'deep'))))

plate('dk','Denmark','Nyhavn, Copenhagen','river','rose',false,
  repeat(6,i=>move(i*91,711,1,
    move(0,-182-((i*49)%87),1,
      box(0,0,90,182+(i*49)%87,['#9f3637','#f8b64c','#457d8a','#de7152','#ebe3be','#a53942'][i])+
      path('ink','M-2 0 13-43H77L93 0Z')+box(55,-63,12,26,'deep')+
      box(0,1,91,7,'paper')+repeat(4,j=>panes(10,19+j*48,3,15,28,27,'deep')+panes(11,19+j*48,3,4,27,27,'paper')))))+
  box(0,681,557,39,'deep')+
  move(280,701,1,line('ink',5,'M-75 0V-408M52-3V-344M-154-80H3M-129-217H-16M2-138H116')+
    line('deep',2,'M-184-42 -75-407 68-42M-124-42 52-340 198-55M51-315Q12-283-75-375')+
    path('ink','M-202-38H200L158 7H-141Z')+line('lit',6,'M-191-26H188')+
    path('pop','M-75-407 -9-391 -75-385Z')+line('paper',3,'M-51-402V-386M-73-396H-30')))

plate('ee','Estonia','Viru Gate, Tallinn','city','sunset',true,
  steeple(257,419,1.43,copper)+repeat(5,i=>house(22+i*110,562-i*8,1.49))+
  path('mid','M0 565 548 612V720H0Z')+arches(216,570,1,114,150,0)+
  [128,399].map((x,i)=>move(x,501,i===1?1.07:1.12,
    box(-54,0,108,193,'paper')+box(10,0,44,193,'mid')+
    path(terracotta,'M-69 0 0-184 69 0Z')+path('deep','M0-184 69 0H29Z')+
    line('ink',9,'M-62 0H61')+panes(-43,24,5,9,25,19)+box(-11,92,13,31,'deep')+
    line('deep',3,'M0-180V-207')+path('pop','M0-206 28-200 0-195Z'))).join('')+
  path('ink','M0 702H533V720H0Z'))


// The four smaller domes and white colonnade of Helsinki Cathedral.
plate('fi','Finland','Helsinki Cathedral','city','blue',false,
  repeat(9,i=>box(19+i*11,717-i*8,520-i*22,8,i%2?'mid':'lit'))+
  box(80,510,399,148,'paper')+panes(90,539,12,12,66,33,'deep')+
  dome(279,400,1.23)+dome(279,289,.38)+dome(129,493,.6)+dome(429,493,.6)+
  box(163,466,230,188,'mid')+panes(167,508,6,22,140,40,'paper')+
  path('paper','M139 511 279 431 420 511Z')+path('mid','M171 498 279 444 385 498Z')+
  dot(279,474,13,'paper')+box(149,510,260,14,'paper')+box(226,595,31,55,'deep')+
  line('deep',4,'M135 516H423M75 633H148M405 633H490'))

plate('fr','France','Eiffel Tower, Paris','river','rose',true,
  path('ink','M106 720Q273 492 274 207H286Q287 492 454 720H387C352 568 208 568 173 720Z')+
  // Open lattice cut in the lower tiers
  path('mid','M218 567Q266 445 280 317Q294 445 342 567Z')+
  line('ink',5,'M219 559 322 501 259 452 293 410 272 368M342 559 240 501 302 452 268 410 289 368')+
  line('lit',3,'M113 719Q272 482 276 207M163 693 146 672 190 663 178 642 223 623 205 605M404 661 376 651 377 633 348 616')+
  path('ink','M172 561H388L393 583H167ZM239 419H321V434H239ZM265 199H295V225H265Z')+
  panes(183,567,20,5,9,10,'lit')+panes(244,425,9,4,5,8,'lit')+
  line('ink',5,'M280 208V141M273 175H287')+dot(280,141,4,'spark')+
  repeat(11,i=>dot(65+i*44,688,19+13*(i%3),'deep'))+box(0,699,550,21,'ink'))

plate('de','Germany','Brandenburg Gate, Berlin','city','gold',false,
  box(18,537,540,183,'mid')+panes(37,565,9,37,147,58)+
  box(80,453,398,265,'deep')+panes(98,506,6,20,201,68,'paper')+panes(115,506,6,10,201,68,'mid')+
  panes(90,495,6,41,17,68,'lit')+panes(88,694,6,46,19,68,'lit')+
  box(76,415,409,80,'lit')+box(58,407,446,13,'paper')+
  box(149,382,262,27,'mid')+panes(94,436,23,9,28,16,'deep')+
  line('deep',6,'M76 476H485M72 424H488')+box(182,360,202,24,'ink')+
  repeat(4,i=>move(222+i*39,363,.86,path('ink','M-11 0 -9-34 -21-58 -16-72 -4-70 6-97 12-92 10-62 21-35 11 0 4-24 0-26 -5 0Z')))+
  line('ink',6,'M280 343V229')+dot(280,242,22,'ink')+dot(280,242,14,'lit')+
  path('ink','M279 221 241 198 268 204 280 198 293 205 319 198Z')+box(9,711,549,9,'ink'))

plate('gr','Greece','Oia, Santorini','coast','tropical',true,
  cliff(327,720,1.33)+
  repeat(5,i=>move(40+i*89,661-i*19,1,box(0,-65,114,86,'paper')+box(82,-65,32,86,'mid')+
    arches(12,-44,2,22,58,37,'#1d5e99')))+
  move(356,461,1.8,dome(0,0,1,'#176dad')+box(-63,66,122,33,'paper')+box(-26,81,27,29,'#1d5e99'))+
  move(134,387,1,box(-42,63,84,160,'paper')+path('paper','M-42 68V0Q0-76 42 0V68Z')+
    arches(-27,-5,1,54,93,0)+dot(0,53,15,'lit')+box(-22,60,44,6,'lit')+
    arches(-29,116,2,23,56,34,'mid')+cross(0,-37,1.4))+
  repeat(7,i=>box(204+i*20,692-i*11,82,11,i%2?'paper':'lit'))+
  sail(-146,730,.68))

const gothicWing = move(0,0,1,
  box(0,-123,220,123,'paper')+path(terracotta,'M-2-124 10-164H210L222-124Z')+
  arches(8,-110,11,12,60,19)+arches(7,-39,11,13,39,19,'mid')+
  repeat(3,i=>steeple(15+94*i,-122,.35)))
plate('hu','Hungary','Parliament on the Danube, Budapest','river','violet',false,
  move(16,698,1,gothicWing)+move(325,698,1,gothicWing)+
  move(282,429,1.38,dome(0,0,1,'#a33d41')+dome(0,-75,.24,'#973540')+
    path('lit','M-71 66H71V198H-71Z')+arches(-62,82,7,13,67,18,'deep')+
    arches(-59,159,6,15,41,21)+
    [-1,1].map(d=>steeple(d*64,63,.63)).join(''))+
  line('ink',8,'M9 694H551M0 715H562')+box(17,701,528,6,'lit'))

plate('is','Iceland','Kirkjufell and Kirkjufellsfoss','coast','sage',true,
  path('deep','M26 648 115 553 190 395 217 285 261 263 317 268 348 333 374 459 494 573 565 648Z')+
  path('mid','M26 648 115 553 190 395 217 285 261 263 318 269 267 295 245 380 204 430 198 504 147 542 168 582Z')+
  path('paper','M215 288 262 263 319 269 335 309 299 296 274 325 262 302 232 338 240 305 205 343Z')+
  line('mid',7,'M185 415 267 381 360 386M136 522 208 474 369 451M92 591 304 542 443 532')+
  path('ink','M-45 598 186 578 281 602 416 586 600 612V723H-45Z')+
  path('paper','M10 607 168 599Q152 677 188 731H3Q32 686 10 607ZM282 615 383 606 436 729H269Z')+
  path('mid','M75 602 114 602 126 691 91 724ZM352 612 377 612 405 726 379 712Z')+
  line('spark',5,'M33 620Q52 664 31 713M306 626 307 712M-16 724H208M245 731H424'))

plate('it','Italy','Colosseum, Rome','city','sunset',false,
  path('lit','M33 716V391Q145 329 287 372V412L337 431V476L376 487V533L513 569V712Z')+
  path('mid','M252 367 286 372V414L339 431V476L376 487V533L513 569V712H249Z')+
  line('paper',10,'M34 401Q137 344 282 381M34 467Q131 421 338 451')+
  arches(54,397,5,31,49,44,'deep')+arches(58,464,6,31,66,45)+
  box(40,547,326,10,'paper')+
  repeat(11,i=>move(46+44*i,706,1-i*.032,
    arches(0,-141,1,32,57,0)+arches(0,-73,1,32,76,0)+
    path('lit','M3-67V-6H8V-53L19-71ZM3-133V-87H8V-126L17-140Z')))+
  path('deep','M20 711H546V720H19Z')+pine(502,712,.95))

const rigaGable = move(0,0,1,box(0,0,203,208,terracotta)+
  path(terracotta,'M-1 0V-28H23V-51H41V-85H60V-112H78V-150H91L102-208 114-150H126V-112H145V-85H161V-51H181V-28H204V0Z')+
  line('paper',6,'M3 0V-26H25V-49H43V-83H63V-110H80V-148H92M201 0V-26H179V-49H159V-83H142V-110H124V-148H111M0 0H203M0 85H203M0 141H203')+
  panes(16,13,5,21,59,38)+panes(21,13,5,6,59,38,'mid')+arches(24,102,4,17,30,45)+
  arches(74,148,1,53,62,0)+clock(102,-62,.96)+dot(102,-128,11,'paper'))
plate('lv','Latvia','House of the Blackheads, Riga','city','rose',true,
  steeple(399,366,1.24,copper)+move(250,513,.98,rigaGable)+move(53,496,1.07,rigaGable)+
  box(41,710,461,11,'ink'))

plate('lt','Lithuania','Gediminas Castle Tower, Vilnius','forest','gold',false,
  path('deep','M0 604Q246 417 474 621L591 720H0Z')+
  path('mid','M39 605 160 528 352 545 196 568 217 603 119 610 0 683Z')+
  path(terracotta,'M131 533V315L213 290H338L412 317V535Z')+
  path('deep','M339 291 412 316V536H339Z')+path('lit','M131 315 214 290V534H131Z')+
  path('ink','M120 317 209 284H341L422 317 339 301H211Z')+
  repeat(3,i=>arches(237,320+i*75,2,21,43,58)+box(163,343+i*65,12,32,'ink')+box(371,340+i*65,13,31,'mid'))+
  line('ink',5,'M279 287V143')+
  ['#ffcd00','#006a44','#c1272d'].map((c,i)=>path(c,`M281 ${151+i*24}q38-18 77-2t75 0v24q-34 18-75 0t-77 2Z`)).join('')+
  repeat(9,i=>pine(19+i*65,720,.73+(i*7%5)/9)))

plate('lu','Luxembourg','Adolphe Bridge','river','blue',true,
  steeple(434,368,1.25,copper)+box(352,419,161,58,'lit')+
  path('lit','M-37 720V490H627V720H517C499 456 74 456 60 720Z')+
  line('deep',12,'M42 720C58 448 507 431 534 720')+
  path('mid','M-34 643V512H97V549H65V643ZM461 551V512H621V658H543V551Z')+
  arches(-10,521,4,30,53,37,'deep')+arches(429,521,5,30,53,38,'deep')+
  box(-25,476,649,22,'ink')+line('lit',4,'M-34 485H613')+
  repeat(4,i=>move(i*169+25,478,1,line('ink',4,'M0 0V-44')+dot(0,-47,7,'lit')))+
  repeat(5,i=>pine(16+120*i,735,.92-(i%3)*.2)))


plate('me','Montenegro','Sveti Stefan','coast','rose',true,
  path('deep','M39 690Q42 554 277 481Q456 448 567 688Z')+
  repeat(9,i=>pine(114+51*i,585+(i-5)**2*4,.56+((i*3)%5)*.15))+
  move(258,433,.71,box(-38,-32,76,132,'paper')+arches(-29,-27,2,19,51,34)+cross(0,-33))+
  repeat(4,j=>repeat(3+j,i=>house(164+i*74-46*j,481+47*j+5*(i%2),1.04)))+
  line('lit',14,'M-138 768 300 680')+cliff(273,719,1.1)+sail(-97,682,.61))

plate('mk','North Macedonia','Saint John at Kaneo, Ohrid','coast','gold',false,
  pine(104,610,2.11)+pine(459,609,1.44)+pine(71,618,1.72)+
  box(81,518,365,133,'lit')+
  path(terracotta,'M55 515 164 443 222 480H359L463 511 448 530H83Z')+
  path('paper','M179 611V475Q210 376 284 415Q341 432 343 486V629Z')+
  path('mid','M333 485H415V626H334Z')+
  line(terracotta,16,'M164 485Q238 321 349 473H415')+
  arches(195,490,4,21,79,38,'mid')+arches(200,494,4,9,52,38)+
  move(271,338,1.12,dome(0,0,1,terracotta)+line(terracotta,5,'M-54 7H56M-54 53H56'))+
  line(terracotta,7,'M92 575H179M89 602H176M348 523H412M351 545H409')+
  arches(109,539,1,36,86,0)+cliff(226,719,1.52))

plate('no','Norway','Preikestolen, Lysefjord','alpine','midnight',true,
  path('ink','M77 308 314 273 532 253 540 216 647 184V720H293L290 603 195 564 117 507Z')+
  path('mid','M77 308 314 247 525 248 373 280 197 312Z')+
  path('deep','M196 310 352 280 329 386 344 412 291 498 306 558 192 545 99 402 78 308Z')+
  path('lit','M77 308 119 318 141 418 127 383 119 417ZM197 312 269 294 201 335 213 450 191 361ZM298 307 250 478 269 386Z')+
  path('mid','M362 330 501 289 451 358 316 429ZM413 504 495 469 464 529 361 579Z')+
  move(162,292,.9,dot(0,-38,6,'ink')+line('ink',5,'M-8 0 0-18 7 0M-7-29 9-17')+
    box(-8,-32,13,18,'pop'))+sail(-92,696,.4)+pine(535,285,.94))

plate('pl','Poland','St. Mary’s Basilica, Kraków','city','sunset',false,
  path(terracotta,'M125 720V542L266 408 430 543V720Z')+
  box(109,379,102,339,'deep')+box(355,428,108,292,'mid')+
  steeple(160,381,1.4,copper)+
  repeat(5,i=>move(112+24*i,368,1,path('ink','M-16 0 0-95 16 0Z')+dot(0,-94,3,'lit')))+
  line('lit',11,'M143 267H176')+clock(161,548,.82)+dome(407,393,.77,copper)+dome(407,311,.27,copper)+
  arches(373,480,3,15,86,27)+arches(243,500,3,16,90,26,'deep')+
  dot(277,524,32,'ink')+dot(277,524,23,'lit')+dot(277,524,11,'mid')+
  repeat(6,i=>house(10+i*94,655,1.2,i%2?copper:'ink')))

const turret = move(0,0,1,
  box(-15,-35,30,52,'lit')+box(3,-35,12,50,'mid')+
  path('paper','M-18-36Q-17-56 0-65Q19-52 18-36Z')+box(-3,-25,6,14,'ink')+
  line('ink',3,'M-20-36H19M0-66V-76'))
plate('pt','Portugal','Belém Tower, Lisbon','river','tropical',true,
  box(237,363,192,304,'paper')+box(364,363,65,290,'mid')+
  panes(222,348,11,13,23,20,'lit')+box(225,371,215,15,'lit')+
  repeat(2,i=>arches(250,400+i*66,4,17,37,27)+arches(379,400+i*66,2,15,37,23,'deep'))+
  line('deep',9,'M223 388H440M239 451H427M229 521H437')+
  [235,363,430].map(x=>move(x,370,1.3,turret)).join('')+
  path('lit','M88 573 359 617 494 589V701L358 720 87 693Z')+
  path('mid','M360 616 494 589V702L360 720Z')+
  repeat(9,i=>move(96+i*29,575+i*4,.9,box(-6,-16,13,19,'paper')+box(-6,35,17,12,'ink')))+
  [93,358,492].map((x,i)=>move(x,[580,618,595][i],1.6,turret)).join('')+
  sail(-89,733,1))

plate('ro','Romania','Bran Castle','forest','violet',false,
  cliff(243,720,1.45)+pine(450,611,2.12)+pine(472,614,1.47)+
  box(138,438,290,193,'paper')+box(347,439,80,197,'mid')+
  path(terracotta,'M106 439 180 348H408L448 439Z')+
  move(320,355,1,box(-53,-37,106,161,'lit')+box(8,-37,45,161,'mid')+
    path('deep','M-72-38 -19-132H33L65-38Z')+panes(-43,-9,5,11,24,19)+panes(-42,54,4,9,19,24))+
  arches(203,465,6,22,38,33)+panes(209,531,6,12,24,35)+
  move(131,441,1,box(-45,0,90,204,'lit')+box(10,0,35,204,'mid')+panes(-31,27,4,8,29,18)+
    path(terracotta,'M-64 0 0-202 64 0Z')+path('deep','M0-202 64 0H20Z')+line('ink',8,'M-60 0H60'))+
  repeat(9,i=>pine(25+i*57,728,.7+(i*3%4)*.23)))

const castleCorner = move(0,0,1,box(-28,-143,56,165,'paper')+box(4,-143,24,165,'mid')+
  path(terracotta,'M-36-144 0-203 36-144Z')+line('ink',3,'M0-203V-239')+dot(0,-234,5,'lit')+
  panes(-18,-121,2,9,16,23)+box(-14,-59,12,22,'deep'))
plate('sk','Slovakia','Bratislava Castle','river','rose',true,
  path('deep','M-5 726 104 538 445 511 599 720Z')+
  move(173,418,.82,castleCorner)+move(384,418,.82,castleCorner)+
  path('paper','M88 398 381 419 477 394V560L92 571Z')+path('mid','M381 419 478 392V560L382 568Z')+
  path(terracotta,'M74 402 167 334H391L480 397 383 423Z')+
  repeat(3,j=>panes(132,426+j*44,9,10,21,26)+panes(395,426+j*44,3,9,20,18,'deep'))+
  move(111,506,1,castleCorner)+move(375,513,1,castleCorner)+move(469,465,.85,castleCorner)+
  arches(218,508,1,37,57,0,'ink')+cliff(286,722,1.39)+repeat(6,i=>pine(44+i*87,671,.83)))

plate('si','Slovenia','Bled Island','alpine','blue',false,
  cliff(302,716,1.01)+repeat(12,i=>pine(113+i*31,668,1.2-(i%3)*.21))+
  box(171,514,177,105,'paper')+path(terracotta,'M154 516 196 463H328L362 516Z')+
  panes(181,531,5,10,29,28)+steeple(331,422,1.16)+clock(331,543,.54)+
  house(113,592,1.36)+house(363,603,.88)+
  path('lit','M257 597 287 597 311 718H204Z')+
  repeat(9,i=>box(251-i*5,611+i*12,35+8*i,3,'mid'))+
  path('ink','M70 709 201 688 213 708 311 709 316 702 478 704 518 719H47Z'))


const gaudiSpire = move(0,0,1,
  path('lit','M-36 0Q-25-340 0-367Q28-341 36 0Z')+
  path('mid','M0-367Q28-341 36 0H15Z')+
  repeat(11,i=>arches(-8-i,-318+26*i,2,6+i,21,10+i))+
  dot(0,-373,15,'pop')+dot(0,-396,10,'paper')+cross(0,-399,.85))
plate('es','Spain','Sagrada Família, Barcelona','city','sunset',true,
  move(283,648,1.14,gaudiSpire)+move(170,665,.94,gaudiSpire)+move(397,665,.94,gaudiSpire)+
  repeat(4,i=>move(100+121*i,637,(i===0||i===3)?.71:.89,gaudiSpire))+
  path('mid','M61 716V606L100 541 134 574 192 538 233 559 285 439 340 562 380 528 409 582 463 540 509 611V720Z')+
  line('lit',8,'M75 682 162 562 222 629 283 515 363 615 407 562 499 686')+
  dot(284,570,29,'ink')+dot(284,570,19,'lit')+dot(284,570,10,'pop')+
  repeat(3,i=>move(162+122*i,719,i===1?1.2:.87,path('ink','M-43 0V-65L0-98 43-63V0Z')+line('paper',5,'M-46-64 0-104 46-64')))+
  panes(46,612,7,16,87,79,'deep')+cross(286,453,1.46))

plate('se','Sweden','Stockholm City Hall','river','gold',false,
  box(57,539,423,170,terracotta)+path('deep','M39 541 114 484H431L499 541Z')+
  arches(65,632,13,23,80,32)+panes(74,565,21,10,37,19,'lit')+
  box(363,346,113,362,terracotta)+box(430,346,46,362,'deep')+
  panes(376,383,3,13,72,29)+panes(376,495,3,13,41,29,'lit')+
  path(copper,'M349 346 384 301 390 232 420 171 448 232 453 301 490 346Z')+
  path('deep','M420 171 448 232 453 301 490 346H428Z')+
  line('lit',6,'M353 347H489M383 297H453M381 238H454M420 181V142')+
  repeat(3,i=>move(398+i*22,143,1,path('lit','M-8 0 -11-15 -4-9 0-18 5-9 10-15 8 0Z')))+
  box(12,707,521,14,'ink')+sail(168,747,1.38))

const mill = path('deep','M-73 0 -39-183H39L73 0Z')+path('mid','M-73 0 -39-183H1L-19 0Z')+
  path('ink','M-62-177Q-52-227 0-221Q49-223 63-177Z')+box(-22,-33,23,33,'lit')+box(-7,-91,14,22,'lit')+
  line('ink',7,'M-77-56H78M-65-173H59')+
  repeat(4,i=>'<g transform="translate(0 -166) rotate('+(i*90+33)+')">'+
    path('paper','M0-29V-188H-30L-38-45Z')+
    line('deep',3,'M-32-188V-31M-33-151H0M-34-117H0M-36-83H0M-37-48H0')+
    line('ink',6,'M0 0V-196')+'</g>')+dot(0,-166,13,'ink')+dot(0,-166,6,'lit')
plate('nl','Netherlands','Kinderdijk Windmills','river','tropical',false,
  move(491,682,.54,mill)+move(253,703,1.31,mill)+
  path('ink','M0 715 193 681 344 699 502 662 603 716 0 722Z')+
  repeat(12,i=>move(18+i*38,725,1,line('mid',4,'M0 0V-45')+
    path(i%2?'pop':'lit','M-12-56Q-13-24 0-29Q14-29 12-56L6-48 0-60 -6-49Z'))))

const balloon = path('pop','M-18 0C-35-23-93-71-93-127A93 93 0 0 1 93-127C93-67 33-24 18 0Z')+
  path('lit','M-16 0C-96-124-54-220 0-220Q-54-178-5 0ZM16 0C96-124 54-220 0-220Q54-178 5 0Z')+
  line('deep',5,'M-91-110Q0-66 91-110M-84-88Q0-48 84-88M-18 0 -11 29H11L18 0')+box(-13,25,26,16,'ink')
const chimney = path('lit','M-68 0Q-15-128-24-185L29-181Q33-98 79 0Z')+
  path('mid','M0-177H29Q47-77 79 0H7Z')+
  path('deep','M-52-181 -26-214 17-230 54-181 23-173H-16Z')+arches(-15,-112,2,10,20,18)
plate('tr','Türkiye','Göreme, Cappadocia','desert','rose',true,
  move(190,373,.52,balloon)+move(387,453,1.19,balloon)+move(44,290,.29,balloon)+
  repeat(5,i=>move(61+i*121,732,[.64,1.21,.53,.76,1.08][i],chimney))+
  cliff(268,770,1.39))

plate('gb','United Kingdom','Elizabeth Tower, London','river','midnight',false,
  path('mid','M21 710V543H535V710Z')+panes(39,472,10,13,89,53,'mid')+
  repeat(2,i=>arches(42,562+i*73,20,12,46,24,'lit'))+
  line('deep',10,'M18 547H543M19 622H534')+
  move(242,718,.94,
    box(-57,-312,114,313,'lit')+box(30,-296,28,294,'mid')+
    panes(-43,-284,7,8,279,13,'deep')+
    box(-61,-425,122,116,'mid')+clock(0,-370,1.52)+
    path('deep','M-70-427 -35-481 -21-490 0-594 21-490 34-482 69-427Z')+
    path('mid','M-64-428 -33-479H5L8-429ZM-18-490 0-594V-490Z')+
    panes(-22,-477,5,5,38,10,'lit')+
    line('paper',5,'M-69-425H70M-66-315H66M-40-484H39M-57-210H57M-57-109H57')+
    line('ink',5,'M0-594V-615M-69-420V-479M68-420V-479'))+
  box(0,704,573,15,'ink'))
