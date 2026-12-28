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

const garden = '#1a7268'
const petal = '#ed4937'
const plum = '#8955ad'
const palm = (x,y,s) => move(x,y,s,
  path('ink','M-8 0Q22-112-35-212L-25-217Q34-110 12 0Z')+
  move(-30,-211,1,repeat(7,i=>`<g transform="rotate(${30*i-119})">`+
    path(i%2?'ink':garden,'M0 0Q76-57 114 24L83 7 87 19 65 3 69 13 43 0 48 8Z')+'</g>')))
const shrub = (x,y,s,c='ink')=>move(x,y,s,
  path(c,'M-85 0Q-103-37-60-41Q-63-72-24-66Q-4-108 31-70Q68-74 64-43Q96-38 90 0Z'))
const leaves = (x,y,s) => move(x,y,s, repeat(7,i=>`<g transform="rotate(${23*i-69})">`+
  path(i%2?garden:'deep','M0 0Q-43-72-11-133L-6-104 1-140Q13-132 18-96L4-78 22-86 20-65 8-50 19-52Q23-36 0 0Z')+
  line('ink',2,'M0 0Q-5-30 0-111')+'</g>'))
const blocks = (x,y,n,c='lit')=>repeat(n,i=>move(x+65*i,y,1,
  box(0,-123-(i*57%179),64,123+(i*57%179),i%2?'deep':'mid')+
  repeat(5,j=>panes(6,-22-j*19,4,6,10,15,c))))
const hill = (x,y,s) => move(x,y,s,path('deep','M-290 0-215-76-129-106-64-177 14-158 51-184 123-95 159-88 244-20 301 0Z')+
  path('mid','M-215-76-129-106-64-177-123-45-153-54ZM-41-93 0-132-13-89-63-36ZM51-184 123-95 81-117 104-71 41-152Z')+
  path('ink','M-223 0-171-43-118-33-68-58-16-47 23-110 134-62 101-69 213-8 270 0Z'))
const plates=[]
function add(id,name,landmark,scene,palette,right,art) {
  plates.push({id,name,landmark,scene,palette,art:right?move(1000,0,1,art):art})
}
export default plates

add('ar','Argentina','Obelisco de Buenos Aires','city','rose',true,
  blocks(10,715,9,'lit')+
  path('paper','M254 705 270 194 292 138 314 194 337 705Z')+
  path('mid','M292 138 314 194 337 705H295V194Z')+
  path('lit','M270 194 292 138 295 194Z')+box(280,205,8,19,'ink')+box(301,205,7,19,'deep')+
  box(252,692,87,21,'lit')+
  [75,172,416,518].map((x,i)=>move(x,717,.74+i*.04,
    line('ink',10,'M0 0V-92L35-154M-49-133 1-42')+
    shrub(-17,-97,.93,plum)+shrub(31,-105,.87,'#b580d6')+shrub(-28,-108,.59,'#cf98de'))).join('')+
  path('ink','M3 720 222 679H241L105 720M530 720 345 679H366L610 720Z')+
  line('spark',5,'M140 718 185 700M441 700 502 718'))

add('br','Brazil','Cristo Redentor, Corcovado','coast','tropical',false,
  hill(290,720,1.22)+
  move(278,260,1,
    box(-48,201,96,50,'ink')+box(-69,233,138,25,'deep')+
    path('paper','M-39 208 -33 120 -47 74 -166 53 -199 37 -198 26 -162 27 -45 20 -21 10 -17-3 -24-21 -21-56 -9-70 12-68 24-55 23-16 16-2 19 8 51 21 164 26 198 22 202 35 169 53 47 73 29 140 50 209Z')+
    path('mid','M-2-62 13-67 24-55 23-16 14-2 3-12ZM-177 46 -58 35 -29 62 -36 39 0 88 16 19 44 38 175 45 47 73 29 140 50 209H24L2 137 12 209H-20L-25 143 -38 195 -33 120 -47 74Z')+
    line('paper',4,'M-10 183V96L-26 70M27 56 13 112 33 197'))+
  shrub(104,690,1.24)+leaves(94,724,1.2)+leaves(456,735,.87))

add('co','Colombia','Torre del Reloj, Cartagena','coast','gold',true,
  palm(100,681,1.12)+palm(538,687,.87)+
  box(34,549,545,169,'#efad46')+box(221,383,157,308,'#f9b945')+
  path('lit','M209 389 237 339H361L391 389Z')+
  box(244,323,111,35,'#e8a13b')+path('paper','M226 327 254 297 298 181 346 295 374 327Z')+
  path('mid','M300 182 346 295 373 327H315Z')+cross(299,184,.75)+
  line('paper',10,'M202 385H396M217 500H384M218 522H382M34 561H579')+
  clock(298,444,1.18)+panes(42,529,8,31,26,69,'#efad46')+
  arches(93,606,3,98,115,156)+arches(246,571,1,104,149,0)+
  panes(204,575,2,18,142,173,'paper')+line('deep',5,'M37 720H572'))

add('pe','Peru','Machu Picchu','alpine','sage',false,
  path(garden,'M-37 653 99 469 141 386 210 319 229 236 287 173 338 228 353 323 431 453 527 571 546 727H-37Z')+
  path('mid','M80 497 210 319 229 236 287 173 264 236 290 249 239 342 229 451 154 522ZM353 323 440 464 366 403 332 415 311 247Z')+
  path('deep','M287 173 338 228 353 323 302 240 305 352 276 434 289 326 267 305Z')+
  repeat(7,i=>move(52-i*9,471+i*29,1,
    path('lit','M-50-2 132 18 305 0 477 38V80L299 46 119 56-50 41Z')+
    path('deep','M-59 7 131 31 305 10 494 55V71L300 34 131 48-50 27Z')))+
  repeat(4,i=>move(42+94*i,497-i*15,1,
    path('paper','M0 0V-58L26-80 63-59H92V-1L21 10Z')+box(52,-56,41,54,'mid')+panes(13,-38,2,8,22,19)))+
  shrub(463,733,.7))

add('bs','Bahamas','Elbow Reef Lighthouse, Hope Town','coast','tropical',true,
  move(296,675,1,
    path('paper','M-79 0 -36-328H36L79 0Z')+
    repeat(5,i=>move(0,-325+66*i,1,path(petal,`M-${36+i*9} 0H${36+i*9}l4 31H-${40+i*9}Z`)))+
    path('deep','M-63-335H63L38-309H-38ZM-52-403Q-32-439 0-440Q32-439 52-403Z')+
    box(-35,-401,70,50,'lit')+panes(-39,-401,4,6,57,24)+line('ink',5,'M0-436V-464M-58-396H58M-62-348H62M-56-339V-366H56V-339')+
    panes(-6,-300,1,13,21,0)+box(-8,-166,15,25,'deep')+arches(-16,-48,1,32,52,0))+
  palm(158,711,.95)+palm(504,695,1.25)+shrub(150,716,.98)+shrub(474,710,1.19)+
  path('ink','M-16 719 268 655 602 699V719Z')+leaves(257,720,.43))

const moai = move(0,0,1,
  path('mid','M-93 0-85-99-46-126-53-312-36-353 27-364 77-337 70-244 44-158 88-121 106 0Z')+
  path('deep','M24-363 78-337 70-244 43-159 29-166 34-240 11-279 12-308Z')+
  path('ink','M-58-308 24-307 16-290-53-276ZM-50-212 3-208-8-200-53-204ZM58-312 59-218 40-231Z')+
  path('lit','M-74-234-42-292-36-231ZM-53-183 20-174-14-152-49-154ZM-88-100-46-126 8-109-19-105-67-60Z')+
  line('deep',6,'M-49-64-49-29 7-35M20-38 71-31 59-68'))
add('cl','Chile','Ahu Tongariki, Rapa Nui','coast','gold',false,
  move(453,664,.71,moai)+move(303,683,.91,moai)+move(123,707,1.13,moai)+
  path('ink','M0 685 223 671 424 659 562 686 593 722H0Z')+
  path('deep','M55 711 87 691 139 684 166 710ZM201 712 238 675 330 699 312 712Z'))

add('cr','Costa Rica','Arenal Volcano','forest','tropical',true,
  path('deep','M-100 720 53 520 177 343 224 251 305 249 425 442 605 720Z')+
  path('mid','M-68 703 175 340 224 251 284 249 162 479 172 405 83 617ZM305 249 426 446 328 339 353 449Z')+
  path('lit','M224 251 274 252 221 329 239 275 174 352Z')+
  path('paper','M222 244Q170 232 194 206Q109 222 132 171Q45 186 87 131Q133 105 176 148Q225 136 213 179Q263 164 249 211L287 243Z')+
  shrub(235,729,1.43)+palm(117,710,1.29)+leaves(89,722,1.26)+leaves(499,723,1.3)+
  move(424,544,1,path('ink','M-22 112Q4 48-20 7Q-55-63-104-13Q-148 34-115 86L-159 180-71 96Q-31 90-22 112Z')+
    path('lit','M-103-7Q-73-41-45-15Q-12 38-56 76Q-80 93-89 52Z')+
    path('pop','M-79-14Q74-76 100 39Q12 36-69 19Z')+
    path('ink','M54-20Q90-8 100 39L69 36Z')+dot(-85,0,9,'ink')+dot(-83,-2,3,'spark')))


add('do','Dominican Republic','Monument to the Heroes of the Restoration, Santiago','city','blue',false,
  palm(119,638,1.18)+palm(461,646,1.23)+
  box(159,473,251,157,'paper')+box(332,473,78,157,'mid')+
  panes(181,503,5,16,97,32,'deep')+panes(347,503,2,12,94,27,'ink')+
  box(142,462,280,16,'lit')+box(180,440,210,22,'paper')+
  line('mid',8,'M178 457H390M155 488H408')+
  path('paper','M242 448 261 240H308L324 448Z')+path('mid','M290 240H308L324 448H296Z')+
  box(250,226,67,18,'lit')+
  move(282,228,1,dot(0,-61,8,'ink')+
    path('ink','M-18 0 -9-39-36-63-43-91-1-50 33-77 58-78 13-37 18 0Z'))+
  hill(291,728,.7)+box(124,597,318,42,'lit')+
  repeat(8,i=>box(128-i*10,624+i*12,307+i*20,12,i%2?'mid':'paper')))

const spire = move(0,0,1,
  box(-42,-85,84,248,'paper')+box(10,-85,32,248,'lit')+
  arches(-30,-57,2,21,54,37,'deep')+arches(-27,19,2,16,53,37,'deep')+
  path('paper','M-51-83 -31-138 -14-150 0-231 15-150 29-137 52-83Z')+
  path('mid','M0-231 15-150 29-137 52-83H10Z')+
  line('mid',7,'M-54-83H54M-44-69H44M-46 3H46M-47 84H46')+cross(0,-232,.7))
add('sv','El Salvador','Santa Ana Cathedral','city','violet',true,
  path('lit','M76 720V519L294 386 503 519V720Z')+
  path('paper','M143 710V567L294 375 457 567V710Z')+
  move(116,516,1.25,spire)+move(480,516,1.25,spire)+
  line('mid',7,'M206 552 294 406 394 552M151 566H442M149 581H447')+
  dot(295,495,47,'ink')+
  repeat(10,i=>`<g transform="translate(295 495) rotate(${36*i})">`+dot(0,-31,8,'paper')+'</g>')+
  dot(295,495,19,'mid')+cross(294,390,1.63)+
  repeat(3,i=>move(192+i*104,719,i===1?1.27:.88,path('deep','M-36 0V-72L0-113 36-72V0Z')+
    path('ink','M-24 0V-64L0-96 24-64V0Z')))+
  path('ink','M39 719H543V726H37Z'))

add('gt','Guatemala','Santa Catalina Arch, Antigua','alpine','sunset',false,
  path('deep','M-65 640 270 184 323 195 557 593V721H-65Z')+
  path('mid','M4 569 270 184 323 195 248 291 226 288 157 429 113 441Z')+
  path('ink','M145 721 287 614 384 720Z')+
  path('#edac34','M0 719V410H556V719H410V605C407 447 143 446 141 605V719Z')+
  line('paper',10,'M134 719V603C135 435 416 433 420 602V719M0 469H555M4 415H559')+
  box(204,320,144,107,'#f5ba4f')+
  path('#eea330','M185 327Q226 320 233 287Q250 304 274 256Q307 299 315 288Q326 327 367 328Z')+
  line('paper',8,'M187 327H366M211 318V415M339 318V415')+clock(274,370,1.1)+
  box(0,526,119,190,'mid')+box(445,552,131,164,terracotta)+panes(11,577,3,19,76,40)+
  path('ink','M434 559 580 582V555L434 528ZM0 504 124 532V555L0 531Z')+panes(459,593,3,16,59,33,'deep'))

add('ht','Haiti','Citadelle Laferrière','forest','gold',true,
  path('mid','M49 616 85 373 184 296 316 390 469 339 536 604Z')+
  path('deep','M185 296 351 362 354 555 137 606Z')+
  path('lit','M85 372 185 296 137 606 40 639Z')+
  path('ink','M174 295 337 354 394 336V387L322 401 184 339Z')+
  path('mid','M358 428 474 382 532 592 370 579Z')+
  line('lit',7,'M194 303 328 356 469 334M365 431 480 395')+
  repeat(3,i=>panes(200,392+i*46,5,13,16,30)+panes(379,454+i*34,4,15,12,24))+
  panes(240,291,3,11,62,29,'deep')+box(221,287,96,11,'deep')+
  hill(263,721,1.2)+leaves(511,727,.97)+leaves(109,730,.76))

add('hn','Honduras','Maya Stelae of Copán','forest','sage',false,
  repeat(9,i=>box(175-i*19,456+i*29,209+i*39,29,i%2?'deep':'mid'))+
  box(190,385,184,70,'mid')+box(179,372,200,14,'deep')+panes(217,401,3,24,57,51)+
  move(176,701,1,path('lit','M-73 0V-383L-44-422H43L78-389V0Z')+box(54,-373,25,369,'mid')+
    repeat(10,i=>panes(-63,-364+i*35,2,16,24,97,'deep'))+
    path('deep','M-42-273V-333H29V-274L0-245Z')+
    path('lit','M-30-310Q-6-322 20-309V-274H-28Z')+
    line('ink',6,'M-30-297H-11M2-297H19M-5-289V-310M-20-279H10')+
    [0,1,2].map(i=>move(-6,-225+i*76,1,
      path('mid','M-34 0 -5-18 30-10 19 40 -3 57 -34 33Z')+
      dot(0,16,21,'deep')+dot(0,16,9,'lit'))).join('')+dot(-5,-369,36,'mid')+dot(-5,-369,24,'deep')+dot(-5,-369,13,'lit'))+
  shrub(330,720,.61)+leaves(72,730,1.15)+leaves(465,723,.91))

add('pa','Panama','Bridge of the Americas','river','blue',true,
  blocks(176,654,7,'lit')+
  move(0,53,1,box(46,463,28,197,'deep')+box(488,463,27,190,'deep')+
    line('ink',15,'M-108 474H608M52 521Q275-65 502 521M52 523Q275 117 502 523')+
    line('paper',4,'M-108 467H608M52 510Q275-76 501 512')+
    repeat(16,i=>move(99+i*24,463,1,
      line('deep',3,`M0 0V-${Math.round(143-(i-7.5)**2*2.04)}`)))+
    line('ink',5,'M69 480 135 346 140 393 177 270 198 344 239 236 271 318 317 236 348 349 381 272 412 396 432 344 484 489'))+
  move(265,675,1,path('ink','M-211-29H259L224 15H-153Z')+
    repeat(7,i=>box(-132+i*38,-66,34,36,i%2?terracotta:'lit'))+
    box(-86,-91,145,24,'mid')+box(142,-87,55,55,'paper')+box(138,-98,61,17,'deep')+panes(147,-94,4,6,8,13,'spark')))

add('py','Paraguay','Palacio de los López, Asunción','river','gold',false,
  palm(88,651,1.42)+palm(478,654,1.39)+
  box(29,525,509,171,'paper')+box(18,515,532,11,'lit')+
  arches(42,614,14,24,81,35,'deep')+panes(46,552,14,15,43,35,'mid')+
  box(195,453,174,242,'lit')+box(232,326,100,148,'paper')+
  box(224,313,116,18,'mid')+panes(246,348,3,13,68,30,'deep')+
  box(218,435,131,10,'mid')+box(176,467,213,17,'paper')+
  line('ink',4,'M280 313V207')+
  [petal,'paper','#315995'].map((c,i)=>path(c,`M282 ${207+i*17}q23 12 49 4t49 8v17q-24-16-50-9t-48-3Z`)).join('')+
  panes(204,484,6,12,207,28,'paper')+panes(216,501,5,12,63,28,'deep')+
  arches(263,584,1,38,103,0,'ink')+
  box(16,688,543,33,'mid')+line('paper',5,'M23 702H544M11 714H559'))

const ibis = move(0,0,1,
  line('ink',4,'M0 0 1-78M16 0 10-77M46-160Q96-153 102-105')+
  path('#ef252a','M-87-70 -63-75Q-30-141 18-119Q-14-188 43-176L55-158Q7-158 42-117Q64-64 1-56Z')+
  path('#ff613b','M-73-76Q-26-128 12-102Q29-92-18-74Z')+
  dot(38,-166,4,'ink'))
add('tt','Trinidad and Tobago','Scarlet Ibis, Caroni Swamp','bayou','tropical',false,
  line('ink',24,'M36 720Q48 509 68 409L54 297M78 412 216 313M65 471 253 522 416 507')+
  line('deep',9,'M32 542 83 635 117 720M24 720 71 492 160 717M414 507 503 453')+
  shrub(88,340,1.2)+shrub(219,323,1.15,garden)+shrub(161,279,1.01)+
  move(348,510,1.19,ibis)+move(195,503,.88,ibis)+
  repeat(4,i=>move(356+i*54,188+i*27,.5,path('#e73632','M-56-21Q-16-24 0-6Q12-32 54-38L1 6Z')))+
  leaves(62,724,.91)+leaves(152,728,.63))


const punta = move(0,0,1,
  box(-21,-64,41,81,'lit')+arches(-15,-45,3,6,28,10,'deep')+
  path('deep','M-25-65Q-23-94 0-94Q28-93 23-65Z')+line('ink',3,'M0-95V-114'))
add('uy','Uruguay','Palacio Salvo, Montevideo','city','sunset',true,
  blocks(11,711,9,'paper')+
  move(260,715,1,
    box(-125,-201,344,206,'mid')+repeat(4,i=>panes(-113,-183+i*38,13,13,23,25))+
    box(-100,-291,205,294,'lit')+box(-71,-374,151,376,'paper')+
    box(7,-371,73,371,'mid')+box(-39,-445,87,104,'lit')+
    path('deep','M-53-440Q-47-499 4-504Q55-497 56-440Z')+line('ink',5,'M4-490V-566')+
    move(-86,-286,.73,punta)+move(99,-286,.73,punta)+
    move(-63,-368,.77,punta)+move(76,-368,.77,punta)+
    repeat(8,j=>panes(-54,-337+j*36,6,12,26,21))+
    line('lit',7,'M-93-268H102M-108-173H107M-110-123H113M-119-61H140')+
    arches(-79,-56,5,17,57,35,'deep')+arches(-24,-426,1,52,55,0))+
  box(4,708,554,13,'ink'))

add('ve','Venezuela','Angel Falls, Auyán-tepui','forest','midnight',false,
  path(terracotta,'M-28 246 112 221 158 249 211 221 276 208 371 223 401 275 456 266 461 470 558 591 551 705H-33Z')+
  path('deep','M-1 222 112 218 147 287 137 439 180 480 126 652 0 712ZM355 224 390 282 448 277 472 469 534 535 484 704 334 711 376 467Z')+
  path('mid','M175 253 236 222 191 320 213 485 162 539ZM321 317 342 503 391 516 350 585 319 537Z')+
  path(garden,'M-8 222 112 212 180 242 223 210 306 197 360 218 340 251 276 229 217 253 125 271 102 241 0 261Z')+
  path('paper','M244 232Q269 323 255 409T209 677H341Q256 500 287 407Q309 279 278 215Z')+
  path('lit','M258 246Q286 315 256 500Q299 356 258 246Z')+
  line('spark',5,'M291 245Q328 328 279 481M231 282Q251 406 230 506')+
  shrub(199,658,.58,'paper')+shrub(307,680,.96,'paper')+
  repeat(6,i=>shrub(32+i*92,724,.7+i%2*.5,i%2?'deep':'ink'))+leaves(81,733,1.2))

add('ec','Ecuador','Mitad del Mundo','alpine','gold',true,
  box(125,624,314,85,'deep')+box(165,561,237,78,'mid')+
  path('lit','M189 568 216 348H356L384 568Z')+path('deep','M298 350H356L384 568H307Z')+
  box(182,344,208,19,'mid')+box(202,328,169,18,'paper')+
  dot(287,254,74,'deep')+dot(277,246,65,'#739eaa')+
  path('paper','M237 193 279 190 291 205 280 218 288 226 271 231 278 246 242 232 234 215ZM278 247 305 251 321 267 304 273 292 298 275 281 269 258Z')+
  line('lit',4,'M209 243Q278 301 364 271')+
  box(238,409,39,119,'mid')+dot(258,437,15,'lit')+
  panes(143,643,6,18,68,51,'ink')+
  path('#ffdf41','M287 705 126 754 97 754 282 705Z')+
  line('lit',5,'M133 634H433M158 605H412M193 560H394'))

add('mx','Mexico','El Castillo, Chichén Itzá','forest','gold',false,
  box(212,274,151,117,'lit')+box(315,274,47,105,'mid')+
  box(205,267,167,18,'paper')+box(200,292,174,14,'deep')+
  box(250,321,33,60,'ink')+box(325,319,21,55,'deep')+
  repeat(9,i=>move(177-i*19,381+i*37,1,
    box(0,0,214+i*38,38,'lit')+box(0,0,214+i*38,12,'deep')+
    path('mid',`M${158+i*26} 12H${213+i*38}V38H${161+i*26}Z`)))+
  path('paper','M237 376H304L371 718H164Z')+
  repeat(26,i=>box(248-2*i,384+i*13,48+4*i,8,'mid'))+
  box(16,713,536,10,'deep')+leaves(14,730,.8)+leaves(496,723,.59))

const hibiscus = (x,y,s) => move(x,y,s,
  repeat(5,i=>`<g transform="rotate(${i*72})">`+
    path(i%2?petal:'#ff7847','M0 0Q-53-28-17-64Q12-83 31-44Q39-28 0 0Z')+'</g>')+
  dot(0,0,13,'lit')+line('lit',4,'M0 0 46-56')+dot(46,-56,6,'paper'))
add('jm','Jamaica','Doctor Bird, Blue Mountains','forest','tropical',true,
  line(garden,12,'M534 713Q410 611 469 376M442 522 358 452')+
  leaves(565,701,1.29)+leaves(412,723,1.37)+hibiscus(492,385,1.11)+hibiscus(385,493,.73)+
  move(288,349,1,
    path('ink','M-47 69Q-139 194-288 169Q-163 245-51 93Q-115 263-234 314Q-88 291-29 97Z')+
    path('mid','M-5 20Q53-69-27-230Q-71-52-5 20Z')+
    path('ink','M-13 30Q-77-131-228-145Q-204-66-142-35L-155-27Q-97 23-13 30Z')+
    line(garden,6,'M-192-116-65-6M-134-81-28 21')+
    path(garden,'M-116 124Q-83 44-11 1Q62-47 77-14L52 45Q30 89-38 97Z')+
    path('#8de15b','M-78 110 17 52 66-15Q75 71-29 102Z')+
    path('ink','M-11 3Q16-34 4-63L41-40Q76-55 87-13L59 16 38 11 22 29Z')+
    path(petal,'M81-16 174 13 72-4Z')+dot(57,-21,7,'spark')+dot(58,-21,5,'ink'))+
  leaves(75,747,.97))
