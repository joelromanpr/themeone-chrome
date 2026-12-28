// Hand-drawn landmarks anchored to a 600 × 720 edge of the print.
const color = token => token.startsWith('#') ? token : 'var(--'+token+')'
const p = (fill,d) => '<path fill="'+color(fill)+'" d="'+d+'"/>'
const l = (fill,w,d) => '<path fill="none" stroke="'+color(fill)+'" stroke-width="'+w+'" d="'+d+'"/>'
const b = (x,y,w,h,c) => p(c,'M'+x+' '+y+'h'+w+'v'+h+'h-'+w+'Z')
const dot = (x,y,r,c) => '<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+color(c)+'"/>'
const at = (x,y,scale,art) => '<g transform="translate('+x+' '+y+') scale('+scale+')">'+art+'</g>'
const many = (n,fn) => Array.from({length:n},(_,i)=>fn(i)).join('')
const windows = (x,y,n,m,step=22,c='lit') => many(n,i=>many(m,j=>b(x+step*i,y+j*step,step*.42,step*.65,c)))
const rock = p('ink','M0 640l68-20 29 12 112-88 110 29 73 68 66 11 47 51 85 20-175 46H0Z')+p('deep','M0 640l68-20 29 12 112-88 110 29 73 68-141-37 72 67-166-54-39 61Z')
const palm = p('ink','M-9 280Q38 99 0 0H8Q48 145 14 280ZM0 0Q-95-121-142 7l49-27-10 18 60-20Q-116 21-90 83l26-39-2 19L0 4q-51 73-9 111L4 22l42 58-1-13 23 22Q66 30 20 7l73 26-13-14 42 15Q87-39 14-9q31-28 81-37Q49-78 7-19Q6-79-83-91l43 33-15-3Z')
const foothill = p('deep','M0 720V553L112 581 226 510 292 586 320 572 485 676 600 721Z')
const waterline=p('ink','M-12 720h570l-118 13-192 14-145-10H0Z')
const peak = (x,y,w,h) => at(x,y,w/400+' '+h/400,p('deep','M0 400L103 180 138 160 194 0 254 94 286 102 440 400Z')+
 p('ink','M194 0l60 94 32 8 154 298H278l-52-155-59-27 53-17-51-60 38-48Z')+
 p('paper','M107 170L138 160 194 0 254 94 286 102 314 159 221 94 222 172 187 99 140 190 161 127Z'))
const spire = p('deep','M-61 0v-290l13-36 12-7 9-83 10-4 17-93 17 93 10 4 9 83 12 7 13 36V0Z')+
 p('paper','M0-513v513h-52v-288l8-38 13-7 8-83 8-4Z')+windows(-40,-280,2,12,20,'ink')
const facade = (x,y,n,h,c='paper')=>at(x,y,1,b(0,0,n*35+15,h,c)+b(-6,-10,n*35+27,12,'lit')+
 many(n,i=>p('ink','M'+(12+35*i)+' '+h+'V38a12 19 0 1 1 24 0V'+h+'Z'))+b(-6,h-3,n*35+27,7,'deep'))
const cross=l('ink',5,'M0 0v-44m-12 12h24')
const steeple= b(0,-175,82,175,'paper')+b(53,-175,29,175,'mid')+
 p('ink','M-8 -171 40-240 90-171ZM20-123a17 27 0 1 1 34 0v23H20Z')+at(40,-233,.68,cross)+b(-8,-90,98,11,'deep')
const places=[]
function add(id,name,landmark,scene,palette,art,right=false) {
 places.push({id,name,landmark,scene,palette,art:right?at(1000,0,1,art):art})
}

// Pacific and Caribbean islands
add('us-gu','Guam','Two Lovers Point','coast','tropical',rock+
 p('deep','M0 359L299 354 445 401 405 463 357 478 287 548 239 673 58 749H0Z')+
 p('mid','M0 399L332 387 445 401 405 463 357 478 287 548 241 591 295 493 218 528 276 418 122 506 182 409Z')+
 p('ink','M0 307Q82 272 148 321Q205 301 267 349L445 401 0 380Z')+at(154,331,.78,facade(90,-44,5,48))+l('ink',7,'M238 344v-42h172v84M264 306v38M295 306v38M329 306v38M362 306v51')+at(88,122,.79,palm))
add('us-as','American Samoa','Pola Island','coast','sage',waterline+p('deep','M58 720l51-81 49-151 19-15 31-129 54-70 45-9 46 27 23 92 40 89 8 115 42 89 84 43Z')+
 p('mid','M307 265l46 27 23 92 40 89 8 115 42 89-62-58-75-214-55-58-55 122 36-157Z')+
 p('ink','M58 720l99-163 48-77-32 133 92-66-17 80 62-195 13 103 66 120 161 65Z')+at(40,380,1.35,palm),true)
add('us-mp','Northern Mariana Islands','House of Taga · Tinian','coast','sunset',at(46,310,1.42,palm)+at(480,438,.98,palm)+
 many(4,i=>at(92+i*121,720,1-i*.12,p('ink','M-54 0l27-225h61L52 0ZM-96-289h192q-3 85-96 85t-96-85')+
 p('mid','M-54 0l27-225H3L-9 0ZM-96-289h128l-45 76q-70-9-83-76')+b(-94,-293,186,8,'lit')))+waterline)
add('us-vi','U.S. Virgin Islands','Trunk Bay, St. John','coast','tropical',at(430,99,2.25,palm)+at(578,301,1.55,palm)+
 p('deep','M-500 700q74-122 161-99 141-184 232 0 87-40 147 112Z')+p('mid','M-419 661q122-91 172-106 56-30 119 58l-114-32Z')+
 p('paper','M-661 900Q134 831 245 696L491 720 600 900Z')+p('mid','M-330 900Q151 793 286 712L630 703V900Z'),true)
add('us-um','U.S. Minor Outlying Islands','Laysan albatross · Midway Atoll','coast','blue',at(0,0,1,p('paper','M15 283Q111 327 226 422Q263 426 288 393Q298 380 315 391l47 12-48 11-18 33Q345 412 400 338L595 170 457 369 297 497 267 516 203 483 232 455 96 392Z')+
 p('ink','M15 283Q111 327 226 422L130 379 96 392ZM594 170L457 369 309 480 386 375 446 327ZM230 455l36 61-63-33Z')+dot(306,397,4,'ink'))+waterline+at(162,507,.73,palm))
add('pw','Palau','Rock Islands','coast','tropical',many(4,i=>at(19+i*149,713,1+(i%3)*.4,p('deep','M0 0Q-24-48 11-98Q18-180 94-160Q216-119 166-24L153 0Z')+p('mid','M13-84Q42-197 115-151Q43-85 41-27Z')+b(8,-10,151,10,'ink')))+waterline)
add('fm','Micronesia','Nan Madol','bayou','sage',at(409,137,1.62,palm)+many(13,i=>at(i*14,711-i*24,1,b(0,-17,470-i*14,22,'deep')+b(0,-17,470-i*14,4,'lit')+many(4,j=>dot(15+j*(105-i*3),-8,12,'ink'))))+waterline)
add('mh','Marshall Islands','Outrigger canoe','coast','gold',p('ink','M39 651Q263 718 516 609L433 700 130 722ZM247 229L268 669H240Z')+p('paper','M255 220Q364 352 471 548L266 641Q382 520 255 220Z')+p('pop','M251 249L61 618 238 646 141 586Z')+l('deep',7,'M251 222 53 621 257 650 473 552M153 687l-44 45h296l48-59'),true)

// Indo-Pacific & Oceania
add('au','Australia','Sydney Opera House','coast','blue',waterline+b(29,643,506,75,'deep')+
 many(3,i=>at(30+112*i,655,.63+i*.27,p('paper','M0 0Q-15-163-117-298Q76-287 195 0Z')+
 p('mid','M-117-298Q95-240 195 0H146Q83-162-117-298Z')+p('ink','M0 0Q70-88 195 0Z')+l('lit',3,'M3-8Q-7-136-91-272M35-4Q5-166-80-256')))+
 p('paper','M340 655Q377 436 573 411Q475 535 465 655Z')+p('ink','M342 655Q390 567 466 655Z')+b(30,654,498,13,'lit'))
add('nz','New Zealand','Mitre Peak','alpine','sage',peak(-38,235,495,484)+peak(290,443,279,273)+p('ink','M0 626l53-82 95 84 224 78 208 27H0Z'),true)
add('jp','Japan','Mount Fuji & Chureito','alpine','rose',peak(6,313,615,406)+at(205,720,1,many(5,i=>at(0,-52*(i+1),1-i*.095,b(-71,-26,142,52,'#b93228')+windows(-55,-19,5,1,24,'paper')+
 p('ink','M-142-31Q-60-32 0-90 60-32 142-31L92-15H-92Z')+l('pop',5,'M-130-26H128M-85 13H85')))+l('ink',5,'M0-300V-411')+many(7,i=>b(-10+i,-316-i*9,20-i,4,'ink')))+waterline)
add('kr','South Korea','N Seoul Tower','city','violet',foothill+at(273,557,1,p('ink','M-30 0l17-284h26L30 0Z')+b(-3,-480,6,218,'paper')+b(-9,-402,18,103,'pop')+p('deep','M-46-332H46L58-272 22-252H-22L-58-272Z')+b(-56,-311,112,24,'lit')+b(-64,-293,128,7,'ink')+windows(-47,-307,8,1,12,'deep')+dot(0,-482,6,'pop')),true)
add('tw','Taiwan','Taipei 101','city','midnight',at(280,721,1,b(-60,-112,120,112,'ink')+many(8,i=>at(0,-105-i*47,1,p('deep','M-56-52H56L44 0H-44Z')+p('mid','M-56-52H-4V0H-44Z')+b(-59,-52,118,5,'paper')+windows(-35,-43,6,2,13)))+b(-19,-517,38,50,'deep')+l('paper',4,'M0-516V-621')+dot(0,-621,6,'pop')))
add('ph','Philippines','Mayon Volcano','forest','sage',p('deep','M-97 720Q172 530 276 246L311 246Q417 535 706 720Z')+p('mid','M276 246L176 592 248 472 219 570 303 296 349 387 311 246Z')+p('lit','M276 246h35l-65 110Z')+at(376,357,1.35,palm)+at(533,507,.78,palm),true)
const chedi = at(0,0,1,p('paper','M-79 0l12-48 27-12 16-110 24-107 27 107 16 110 27 12 12 48Z')+many(8,i=>b(-52+i*5,-45-23*i,104-i*10,9,'lit'))+p('deep','M0-264L22-45 62-15V0H0Z')+l('ink',4,'M0-275V-311'))
add('th','Thailand','Wat Arun','river','gold',at(111,720,.9,chedi)+at(268,720,1.69,chedi)+at(431,720,.82,chedi)+waterline)

// North Africa and the Middle East
const minaret = b(-23,-321,46,321,'paper')+b(4,-321,19,321,'mid')+b(-30,-306,60,11,'deep')+b(-16,-355,32,34,'lit')+p('ink','M-24-355 0-421 24-355Z')+windows(-14,-283,2,2,17,'ink')
add('eg','Egypt','Giza Plateau','desert','gold',many(3,i=>at(30+218*i,720,[.73,1.45,.53][i],p('lit','M-243 0 0-297 236 0Z')+p('deep','M0-297 44 0H236Z')+p('paper','M0-297l8 59-8-11-13 9-6-8-27 12Z'))))
add('ma','Morocco','Koutoubia Mosque','city','rose',facade(34,573,14,148,'lit')+at(270,720,1.29,b(-65,-324,130,324,'lit')+b(29,-324,36,324,'deep')+b(-39,-390,68,64,'lit')+b(-67,-311,131,20,'pop')+windows(-57,-274,4,7,20,'deep')+l('ink',4,'M-1-393v-85')+many(3,i=>dot(-1,-405-i*21,13-3*i,'paper')))+at(95,424,1.07,palm))
add('tn','Tunisia','Sidi Bou Said','coast','blue',many(4,i=>at(131*i,540+31*i,1,b(0,0,134,240,'paper')+b(-7,-8,151,12,'spark')+windows(12,12,3,1,37,'#0956bf')+p('#124e96','M33 178V93a30 30 0 0 1 60 0v85Z')))+at(165,540,.93,minaret)+at(426,387,1.31,palm))
add('il','Israel','Old Jaffa clock tower','coast','sunset',facade(31,574,14,147)+at(272,721,1,b(-61,-320,122,320,'lit')+b(31,-320,30,320,'deep')+p('ink','M-78-320 0-481 78-320Z')+dot(0,-272,37,'deep')+dot(0,-272,30,'paper')+l('ink',6,'M-17-281 0-272 14-291')+b(-70,-223,140,13,'paper')+windows(-42,-180,3,5,31,'deep')+at(-25,-5,.86,b(0,-98,62,98,'ink'))),true)
add('jo','Jordan','Petra Treasury','desert','sunset',p('deep','M0 720V180L147 475 275 319 522 500 632 770Z')+
 at(82,720,.91,b(0,-375,430,375,'mid')+b(165,-120,93,120,'ink')+many(2,j=>many(6,i=>at(26+73*i,-200*j,1,b(0,-154,19,154,'lit')+b(-6,-160,32,12,'paper')+b(-5,-10,32,11,'paper')))+b(0,-200*(j+1),430,39,'lit'))+
 p('lit','M-10-395 123-473 129-395ZM440-395 307-473 301-395ZM145-408 215-503 285-408Z')+b(206,-538,18,46,'lit')+dot(215,-538,15,'paper'))+p('ink','M0 143V741H145L91 493 108 324Z'))
add('kw','Kuwait','Kuwait Towers','city','blue',many(3,i=>at(144+131*i,720,[.81,1.18,.62][i],p('paper','M-24 0 0-442 24 0Z')+(i===2?'':dot(0,-208,57,'mid')+dot(-13,-216,39,'deep')+b(-54,-219,108,10,'lit'))+(i===1?dot(0,-334,34,'paper')+b(-36,-341,72,14,'ink'):''))))
add('qa','Qatar','Museum of Islamic Art','coast','gold',b(17,601,512,121,'lit')+b(331,601,198,122,'deep')+b(80,513,359,109,'paper')+b(263,513,176,106,'mid')+p('lit','M118 514V413l127-72 123 72v101Z')+p('deep','M245 341l123 72v101H245Z')+b(184,290,112,112,'paper')+p('ink','M196 349l40-13v18h-40ZM282 349l-33-13v18h33Z')+windows(29,638,9,2,31,'ink')+waterline,true)
add('bh','Bahrain','Bahrain World Trade Center','city','midnight',at(275,719,1,many(2,i=>at(0,0,i?'-1 1':1,p('mid','M-196 0Q-211-237-69-463L-39 0Z')+p('paper','M-69-463-39 0H-58Z')+many(15,j=>b(-150+j*5,-14-19*j,74-j*4,4,'lit'))))+many(3,i=>at(0,-126-i*91,.68,l('ink',9,'M-92 0H92')+p('paper','M0-36 5-4 32 24 0 4-31 20-5-5Z')))))
add('sa','Saudi Arabia','Kingdom Centre','city','violet',p('ink','M170 720 137 196H400L366 720ZM167 216H371Q268 538 167 216Z')+b(136,195,266,17,'lit')+many(19,i=>l('mid',4,'M'+(157+11*i)+' 720v-'+(416-Math.sin(i/18*Math.PI)*86))),true)
add('pk','Pakistan','Faisal Mosque','alpine','blue',many(4,i=>at(91+i*127,725,i===1||i===2?.77:1,minaret))+p('paper','M47 720L255 453 483 720Z')+p('mid','M255 453L279 720H483L431 580Z')+p('deep','M255 453 125 720H270Z')+l('lit',5,'M255 453v-64'))
add('ke','Kenya','Amboseli elephants','prairie','gold',peak(-18,354,464,366)+at(285,716,1.1,p('ink','M-131-54q-47-170 109-141l42 8q97-47 113 50l15 113 21-10q-6 53-42 34l-36-94-19 94H33l-8-76-82 5L-71 0h-41Z')+p('deep','M0-177q105-46 74 78Q5-56 0-177Z')+p('paper','M91-106q33 35 84 6-34 49-78 15Z')+dot(95,-141,4,'lit'))+p('ink','M74 719L107 435 34 396 12 330Q203 229 292 352L137 401 100 718Z'))
export default places
