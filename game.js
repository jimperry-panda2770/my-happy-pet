'use strict';
{
const $=i=>document.getElementById(i),popup=()=>!!document.querySelector('dialog[open]'),wait=t=>new Promise(r=>setTimeout(r,t)),rnd=(a,b)=>a+Math.random()*(b-a);
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
/* fur: base, shade, light, line */
const FUR={cat:[['#f79a3c','#dd7a22','#fff1d8','#43203a'],['#9aa6b8','#7c899e','#f4f7fb','#2d2b3a'],['#4a4556','#36313f','#ffffff','#ffe9c2']],
 dog:[['#e9b25c','#c98a35','#fff0cf','#43203a'],['#a4673f','#7f4a2a','#f6dfc4','#33190f'],['#fbf4e8','#c69a72','#ffffff','#43203a']]};
const DEF={cat:'Mittens',dog:'Biscuit'};
/* things to wear, drawn on the pet's 400x420 space; v = icon viewBox */
const WEAR=[
 {n:'bow',v:'140 36 120 70',s:'<path d="M200 72L150 44Q140 72 150 100ZM200 72L250 44Q260 72 250 100Z" fill="#ee3f6b"/><circle cx="200" cy="72" r="13" fill="#b81f49"/>'},
 {n:'party hat',v:'145 -40 110 125',s:'<path d="M200 -28L156 78Q200 94 244 78Z" fill="#5b5bd6"/><path d="M184 11L216 11 227 38 173 38Z" fill="#ffc53d"/><circle cx="200" cy="-28" r="13" fill="#ee3f6b"/>'},
 {n:'sunglasses',v:'125 90 150 100',s:'<path d="M130 134H270" stroke="#22182c" stroke-width="8"/><rect x="132" y="126" width="58" height="42" rx="18" fill="#22182c"/><rect x="210" y="126" width="58" height="42" rx="18" fill="#22182c"/><path d="M146 138l14-4M224 138l14-4" stroke="#fff" stroke-width="5" stroke-linecap="round"/>'},
 {n:'flower',v:'235 45 70 70',s:'<g transform="translate(268 82)"><g fill="#fff">'+[0,72,144,216,288].map(a=>`<circle cx="0" cy="-17" r="13" transform="rotate(${a})"/>`).join('')+'</g><circle r="11" fill="#ffc53d"/></g>'},
 {n:'bandana',neck:1,v:'125 215 150 90',s:'<path d="M130 226Q200 262 270 226L262 246Q236 268 200 300Q164 268 138 246Z" fill="#2f7de1"/><g fill="#fff"><circle cx="170" cy="256" r="5"/><circle cx="200" cy="272" r="5"/><circle cx="230" cy="256" r="5"/></g>'},
 {n:'crown',v:'140 5 120 90',s:'<path d="M150 84L144 26 174 52 200 14 226 52 256 26 250 84Q200 96 150 84Z" fill="#ffc53d"/><path d="M150 84L148 68Q200 80 252 68L250 84Q200 96 150 84Z" fill="#e79a17"/><circle cx="200" cy="58" r="8" fill="#ee3f6b"/>'}];
const mir=s=>s+`<g transform="translate(400 0) scale(-1 1)">${s}</g>`;
function draw(k,f,w=-1,lie=false){
 const[b,d,l,ln]=FUR[k][f],cat=k=='cat',id=k+Math.random().toString(36).slice(2,7),W=WEAR[w],pt=f==2&&!cat;
 const head=cat?[102,84]:[92,88];
 const ear=cat?`<path d="M106 132C94 66 102 26 120 24C142 28 170 56 184 80Z" fill="${b}"/><path d="M118 104C110 70 114 48 122 46C134 50 150 66 158 80Z" fill="#ff9db0"/>`
  :`<path d="M136 80C88 66 58 112 60 172C62 208 96 214 108 188C117 164 118 128 136 104Z" fill="${d}"/>`;
 const eye=cat?`<ellipse cx="157" cy="146" rx="20" ry="21" fill="#a8dc55"/><ellipse cx="158" cy="147" rx="12" ry="17" fill="#22182c"/><circle cx="163" cy="139" r="6" fill="#fff"/>`
  :`<ellipse cx="164" cy="142" rx="15" ry="18" fill="#22182c"/><circle cx="169" cy="135" r="6" fill="#fff"/>`;
 const eye2=eye.replace(/cx="(\d+)"/g,(m,x)=>`cx="${cat?+x+85:+x+70}"`);
 const arc=q=>`<path d="M140 148q20 ${q} 40 0M220 148q20 ${q} 40 0" fill="none" stroke="${ln}" stroke-width="8" stroke-linecap="round"/>`;
 const neck=W?.neck?W.s:`<path d="M142 226Q200 260 258 226" fill="none" stroke="#ee3f6b" stroke-width="15" stroke-linecap="round"/><circle cx="200" cy="252" r="14" fill="#ffc53d"/>`;
 const dirt=a=>'<g class="dirt">'+a.map(([x,y,q])=>`<g transform="translate(${x} ${y}) scale(${q})" fill="#6b4a2f"><path d="M-22 2Q-20-14-4-12Q8-20 18-8Q28 2 16 10Q4 18-8 12Q-22 14-22 2Z"/><circle cx="27" cy="-11" r="4"/><circle cx="-25" cy="15" r="3"/></g>`).join('')+'</g>';
 const lid=x=>{const r=cat?23:18,q=cat?25:22,y=cat?147:143,c=pt&&x>200?d:b,L=x<200?y+9:y-5,R=x<200?y-5:y+9;return`<path d="M${x-r} ${L}V${y-8}A${r} ${q-6} 0 0 1 ${x+r} ${y-8}V${R}Q${x} ${y+9} ${x-r} ${L}Z" fill="${c}"/><path d="M${x-r} ${L}Q${x} ${y+9} ${x+r} ${R}" fill="none" stroke="${ln}" stroke-width="5" stroke-linecap="round"/>`};
 const drop=(x,y,c)=>`<path class="drip ${c}" style="transform-origin:${x}px ${y}px" d="M${x} ${y-12}Q${x+11} ${y+3} ${x} ${y+9}Q${x-11} ${y+3} ${x} ${y-12}Z" fill="#6fd0ff" stroke="#fff" stroke-width="2.5"/>`;
 const HEAD=`<g class="head">${cat?mir(ear):''}<ellipse cx="200" cy="150" rx="${head[0]}" ry="${head[1]}" fill="${b}"/>
 <g clip-path="url(#${id}h)"><path d="M262 50Q306 150 240 250H320V50Z" fill="${d}" opacity=".45"/>${cat?(f==2?`<path d="M200 90Q178 170 120 240H280Q222 170 200 90Z" fill="${l}"/>`:`<path d="M200 60V98M172 62L178 92M228 62L222 92M92 160H122M94 182L122 176M308 160H278M306 182L278 176" stroke="${d}" stroke-width="11" stroke-linecap="round"/>`):(pt?`<ellipse cx="238" cy="132" rx="42" ry="46" fill="${d}"/>`:`<path d="M200 62Q178 130 190 172H210Q222 130 200 62Z" fill="${l}"/>`)}</g>
 ${cat?'':mir(ear)}
 <g fill="#ff7f97" opacity=".55"><ellipse cx="130" cy="180" rx="16" ry="10"/><ellipse cx="270" cy="180" rx="16" ry="10"/></g>
 <g class="open">${eye}${eye2}<g class="lids">${cat?lid(157)+lid(242):lid(164)+lid(234)}</g></g><g class="happy">${arc(-26)}</g><g class="shut">${arc(18)}</g>
 ${cat?`<ellipse cx="183" cy="186" rx="24" ry="18" fill="${l}"/><ellipse cx="217" cy="186" rx="24" ry="18" fill="${l}"/><path d="M188 170H212L200 183Z" fill="#ee6480" stroke="#ee6480" stroke-width="5" stroke-linejoin="round"/><path d="M160 184L98 174M160 193L98 200M240 184L302 174M240 193L302 200" stroke="${f==2?'#cfc8dc':'#fff'}" stroke-width="3.5" stroke-linecap="round"/>`
 :`<ellipse cx="178" cy="190" rx="27" ry="21" fill="${l}"/><ellipse cx="222" cy="190" rx="27" ry="21" fill="${l}"/><ellipse cx="200" cy="170" rx="19" ry="14" fill="#2b1a26"/><ellipse cx="194" cy="165" rx="6" ry="3.5" fill="#fff" opacity=".7"/>`}
 ${cat?`<path class="happy tong" d="M190 199Q195 197.400 200 192Q205 197.400 210 199V205a10 10 0 0 1-20 0Z" fill="#ff6f8d"/>`:`<g class="tong"><path d="M187 199.700Q193.500 199 200 192Q206.500 199 213 199.700V213a13 13 0 0 1-26 0Z" fill="#ff6f8d"/><path d="M200 199v13" stroke="#d9476a" stroke-width="3" stroke-linecap="round"/></g>`}
 <path d="M200 184v8q-13 14-26 3M200 192q13 14 26 3" fill="none" stroke="#43203a" stroke-width="4.5" stroke-linecap="round"/>
 <g class="yawn"><ellipse cx="200" cy="211" rx="17" ry="20" fill="#5a1f33"/><ellipse cx="200" cy="222" rx="11" ry="8" fill="#ff6f8d"/></g>${dirt([[142,104,.8],[248,196,.7],[228,86,.6]])}<g class="sweat">${drop(150,98,'a')}${drop(252,94,'b')}${cat?'':drop(209,236,'c')}</g>${W&&!W.neck?W.s:''}</g>`;
 if(lie==3){const leg=(x,c,q)=>`<g class="lg ${q}" style="transform-origin:${x}px 300px"><path d="M${x} 296V378" stroke="${c}" stroke-width="32" stroke-linecap="round"/><ellipse cx="${x-7}" cy="387" rx="23" ry="14" fill="${l}"/></g>`;return `<svg class="${k} trot" viewBox="0 0 400 410" aria-hidden="true"><defs><clipPath id="${id}b"><rect x="118" y="212" width="246" height="118" rx="58"/></clipPath><clipPath id="${id}h"><ellipse cx="200" cy="150" rx="${head[0]}" ry="${head[1]}"/></clipPath></defs>
 <g class="tail" style="transform-origin:346px 250px" fill="none" stroke-linecap="round"><path d="M344 250C378 238 394 208 388 172" stroke="${pt?d:b}" stroke-width="32"/><path d="M390 186L388 172" stroke="${l}" stroke-width="27"/></g>
 <g class="breathe">${leg(196,d,'b')}${leg(306,d,'a')}<g clip-path="url(#${id}b)"><rect x="110" y="205" width="260" height="130" fill="${b}"/><ellipse cx="240" cy="338" rx="120" ry="34" fill="${l}"/>${pt?`<ellipse cx="280" cy="225" rx="50" ry="36" fill="${d}"/>`:''}</g>${leg(162,b,'a')}${leg(334,b,'b')}
 <path d="M176 268C260 250 340 130 560 -60L2000 -1300" fill="none" stroke="#ee3f6b" stroke-width="8" stroke-linecap="round"/>
 <g transform="translate(-84 32)">${neck}${HEAD}</g></g></svg>`}
 if(lie==2)return `<svg class="${k} down flip" viewBox="0 0 400 410" aria-hidden="true"><defs><clipPath id="${id}b"><path d="M140 400C118 330 170 286 250 284C336 282 388 318 388 360C388 390 372 400 344 400Z"/></clipPath><clipPath id="${id}h"><ellipse cx="200" cy="150" rx="${head[0]}" ry="${head[1]}"/></clipPath></defs>
 <g class="tail" fill="none" stroke-linecap="round"><path d="M360 380C400 392 424 372 426 336" stroke="${pt?d:b}" stroke-width="28"/><path d="M426 348L426 336" stroke="${cat&&f==1?d:l}" stroke-width="26"/></g>
 <g class="breathe"><g class="paws" fill="none" stroke-linecap="round"><path d="M232 310L238 246M344 316L362 262" stroke="${d}" stroke-width="30"/></g>
 <g clip-path="url(#${id}b)"><rect x="90" y="270" width="310" height="140" fill="${b}"/><path d="M120 380Q260 410 400 350V410H120Z" fill="${d}" opacity=".5"/><ellipse cx="268" cy="300" rx="100" ry="46" fill="${l}"/></g>
 <g class="paws" fill="none" stroke-linecap="round"><path d="M206 322L200 250M320 330L330 262" stroke="${b}" stroke-width="33"/><g fill="${l}"><ellipse cx="200" cy="246" rx="20" ry="17"/><ellipse cx="331" cy="258" rx="20" ry="17"/></g><g fill="#ff9db0"><ellipse cx="200" cy="249" rx="9" ry="7"/><ellipse cx="331" cy="261" rx="9" ry="7"/></g></g>
 ${dirt([[262,308,1],[326,346,.8]])}<g transform="translate(112 314) rotate(-68) scale(.92) translate(-200 -150)">${neck}${HEAD}</g></g></svg>`;
 if(lie)return `<svg class="${k} down" viewBox="0 0 400 410" aria-hidden="true"><defs><clipPath id="${id}b"><path d="M96 398C84 306 150 268 226 260C318 250 384 296 386 358C386 386 372 398 348 398Z"/></clipPath><clipPath id="${id}h"><ellipse cx="200" cy="150" rx="${head[0]}" ry="${head[1]}"/></clipPath></defs>
 <g class="tail" fill="none" stroke-linecap="round">${cat?`<path d="M350 372C424 372 428 300 392 262" stroke="${b}" stroke-width="28"/><path d="M400 274L392 262" stroke="${f==1?d:l}" stroke-width="28"/>`:`<path d="M352 350C396 334 412 296 404 256" stroke="${pt?d:b}" stroke-width="33"/><path d="M406 270L404 256" stroke="${l}" stroke-width="28"/>`}</g>
 <g class="breathe"><g clip-path="url(#${id}b)"><rect x="70" y="240" width="330" height="170" fill="${b}"/><path d="M80 398Q230 340 400 372V410H80Z" fill="${l}" opacity=".75"/>${cat&&f!=2?`<path d="M232 250V292M268 250L266 296M304 252L298 296M338 266L326 302" stroke="${d}" stroke-width="13" stroke-linecap="round"/>`:pt?`<ellipse cx="270" cy="270" rx="52" ry="34" fill="${d}"/>`:`<path d="M210 256Q320 244 392 350V240Z" fill="${d}" opacity=".35"/>`}</g>
 <ellipse cx="322" cy="354" rx="54" ry="44" fill="${b}"/><path d="M272 338Q290 306 330 310" fill="none" stroke="${d}" stroke-width="6" stroke-linecap="round"/><rect x="246" y="372" width="96" height="27" rx="13" fill="${b}"/><ellipse cx="262" cy="386" rx="22" ry="13" fill="${l}"/>
 <rect x="84" y="362" width="120" height="30" rx="15" fill="${d}"/><rect x="34" y="368" width="130" height="31" rx="15" fill="${b}"/><ellipse cx="52" cy="384" rx="24" ry="15" fill="${l}"/><path d="M44 379v9M56 379v9" stroke="${d}" stroke-width="3" stroke-linecap="round"/>
 ${dirt([[262,292,1],[336,336,.9],[206,350,.7]])}<g transform="translate(-72 116)">${neck}${HEAD}</g></g></svg>`;
 return `<svg class="${k}" viewBox="0 0 400 410" aria-hidden="true"><defs><clipPath id="${id}b"><path d="M200 200C130 200 105 290 105 340C105 385 140 398 200 398C260 398 295 385 295 340C295 290 270 200 200 200Z"/></clipPath><clipPath id="${id}h"><ellipse cx="200" cy="150" rx="${head[0]}" ry="${head[1]}"/></clipPath></defs>
 <g class="tail" fill="none" stroke-linecap="round">${cat?`<path d="M262 365C350 375 372 296 342 240" stroke="${b}" stroke-width="30"/><path d="M349 256L342 240" stroke="${f==1?d:l}" stroke-width="30"/>`:`<path d="M262 352C318 344 344 300 338 254" stroke="${pt?d:b}" stroke-width="36"/><path d="M340 270L338 254" stroke="${l}" stroke-width="30"/>`}</g>
 <g class="breathe"><g clip-path="url(#${id}b)"><rect x="90" y="190" width="220" height="220" fill="${b}"/><path d="M250 190Q292 300 240 410H320V190Z" fill="${d}" opacity=".55"/><ellipse cx="200" cy="312" rx="50" ry="72" fill="${l}"/></g>
 ${mir(`<ellipse cx="128" cy="386" rx="38" ry="19" fill="${d}"/><path d="M160 300Q160 286 177 286T194 300V384H160Z" fill="${b}"/><ellipse cx="177" cy="387" rx="25" ry="16" fill="${l}"/><path d="M170 382v9M184 382v9" stroke="${d}" stroke-width="3" stroke-linecap="round"/>`)}
 ${dirt([[160,302,.8],[232,352,.8],[226,284,.7]])}
 ${neck}
 ${HEAD}</g></svg>`}

const heart=c=>`<svg viewBox="0 0 32 30"><path d="M16 28C-6 13 4 0 11 2Q15 3 16 8Q17 3 21 2C28 0 38 13 16 28Z" fill="${c}"/></svg>`;
const IC={
 bowl:'<svg viewBox="0 0 120 80"><g class="food"><path d="M20 34Q30 6 60 8T100 34Z" fill="#8a4a25"/><g fill="#c4763c"><circle cx="42" cy="24" r="8"/><circle cx="62" cy="17" r="8"/><circle cx="80" cy="26" r="8"/></g></g><path d="M8 32H112L102 72Q60 82 18 72Z" fill="#2f7de1"/><ellipse cx="60" cy="54" rx="10" ry="8" fill="#fff"/><circle cx="47" cy="44" r="4.5" fill="#fff"/><circle cx="60" cy="41" r="4.5" fill="#fff"/><circle cx="73" cy="44" r="4.5" fill="#fff"/></svg>',
 dog:'<svg viewBox="0 0 80 80"><circle cx="40" cy="40" r="37" fill="#b6e02e"/><path d="M12 16Q36 40 12 64M68 16Q44 40 68 64" fill="none" stroke="#fff" stroke-width="6"/></svg>',
 cat:'<svg viewBox="0 0 80 80"><circle cx="40" cy="40" r="37" fill="#8b5be0"/><path d="M8 32Q38 14 70 26M6 46Q38 26 75 42M12 62Q38 42 72 56M30 6Q58 32 48 74" fill="none" stroke="#c9adff" stroke-width="5" stroke-linecap="round"/></svg>',
 hand:'<svg viewBox="0 0 80 80"><path d="M22 74Q8 56 8 44Q12 36 20 46V18Q25 8 31 18V10Q37 1 43 10V14Q49 6 55 16V24Q62 17 67 27V50Q66 66 58 74Z" fill="#ffd2ae" stroke="#43203a" stroke-width="4" stroke-linejoin="round"/><path d="M31 18V40M43 14V40M55 22V42" stroke="#43203a" stroke-width="3.5" stroke-linecap="round"/></svg>',
 nap:'<svg viewBox="0 0 80 80"><path d="M50 8A34 34 0 1 0 74 54A30 30 0 0 1 50 8Z" fill="#5b5bd6"/><path d="M54 24H70L55 42H71" fill="none" stroke="#ffb400" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
 lie:'<svg viewBox="0 0 80 80"><path d="M66 54Q80 48 73 30" fill="none" stroke="#dd7a22" stroke-width="7" stroke-linecap="round"/><path d="M14 64Q14 34 44 34T72 64Z" fill="#f79a3c"/><path d="M8 24L10 10 20 18H30L40 10 42 24Q46 48 25 48T8 24Z" fill="#dd7a22"/><path d="M15 31q3 4 7 0M28 31q3 4 7 0" fill="none" stroke="#43203a" stroke-width="3" stroke-linecap="round"/><rect x="4" y="56" width="34" height="10" rx="5" fill="#fff1d8" stroke="#dd7a22" stroke-width="2"/></svg>',
 hug:'<svg viewBox="0 0 80 80"><path d="M40 60C-2 30 20 6 32 10Q39 13 40 22Q41 13 48 10C60 6 82 30 40 60Z" fill="#ee3f6b"/><path d="M4 66Q10 42 34 46M76 66Q70 42 46 46" fill="none" stroke="#2f7de1" stroke-width="13" stroke-linecap="round"/><circle cx="34" cy="46" r="7" fill="#ffd2ae"/><circle cx="46" cy="46" r="7" fill="#ffd2ae"/></svg>',
 arms:'<svg viewBox="0 0 400 410"><g id="armL"><path d="M118 296Q136 284 150 290M120 306H154M120 317Q138 324 148 321" stroke="#ffd2ae" stroke-width="15" stroke-linecap="round" fill="none"/><circle cx="112" cy="306" r="24" fill="#ffd2ae"/><path d="M-60 470C-30 380 20 318 92 308" fill="none" stroke="#2f7de1" stroke-width="62"/><path d="M84 279L94 338" stroke="#ffc53d" stroke-width="13" stroke-linecap="round"/></g><g id="armR"><g transform="translate(400 0) scale(-1 1)"><path d="M118 296Q136 284 150 290M120 306H154M120 317Q138 324 148 321" stroke="#ffd2ae" stroke-width="15" stroke-linecap="round" fill="none"/><circle cx="112" cy="306" r="24" fill="#ffd2ae"/><path d="M-60 470C-30 380 20 318 92 308" fill="none" stroke="#2f7de1" stroke-width="62"/><path d="M84 279L94 338" stroke="#ffc53d" stroke-width="13" stroke-linecap="round"/></g></g></svg>',
 water:'<svg viewBox="0 0 120 80"><g class="food"><ellipse cx="60" cy="33" rx="48" ry="13" fill="#58c3ff"/><path d="M34 31q12-6 24 0" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/></g><path d="M8 32Q60 52 112 32L102 72Q60 82 18 72Z" fill="#5b5bd6"/><path d="M60 46Q74 62 60 68Q46 62 60 46Z" fill="#fff"/></svg>',
 treatdog:'<svg viewBox="0 0 80 80"><g transform="rotate(-35 40 40)" fill="#f2c078" stroke="#a8652c" stroke-width="4"><path d="M20 32C4 22 0 40 10 41C0 44 6 60 20 50H60C74 60 80 44 70 41C80 40 76 22 60 32Z" stroke-linejoin="round"/></g></svg>',
 treatcat:'<svg viewBox="0 0 80 80"><path d="M52 40L74 22Q68 40 74 58Z" fill="#e2672f"/><path d="M4 40Q28 10 58 40Q28 70 4 40Z" fill="#ff8f4d"/><circle cx="20" cy="36" r="4" fill="#43203a"/><path d="M32 28q8 12 0 24" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/></svg>',
 brush:'<svg viewBox="0 0 80 80"><g transform="rotate(-20 40 40)"><path d="M14 44V60M22 44V62M30 44V62M38 44V62M46 44V60" stroke="#43203a" stroke-width="4" stroke-linecap="round"/><rect x="6" y="24" width="48" height="22" rx="10" fill="#8b5be0"/><rect x="48" y="29" width="32" height="12" rx="6" fill="#6a3fc0"/></g></svg>',
 belly:'<svg viewBox="0 0 80 80"><ellipse cx="40" cy="48" rx="35" ry="26" fill="#dd7a22"/><ellipse cx="40" cy="44" rx="26" ry="19" fill="#fff1d8"/><path d="M14 30V14M66 30V14" stroke="#f79a3c" stroke-width="12" stroke-linecap="round"/><path d="M40 56C24 44 32 34 40 42C48 34 56 44 40 56Z" fill="#ee3f6b"/></svg>',
 spark:'<svg viewBox="0 0 30 30"><path d="M15 1Q17 13 29 15Q17 17 15 29Q13 17 1 15Q13 13 15 1Z" fill="#fff"/></svg>',
 bath:'<svg viewBox="0 0 80 80"><g fill="#fff" stroke="#58c3ff" stroke-width="3"><circle cx="24" cy="34" r="12"/><circle cx="54" cy="32" r="14"/><circle cx="39" cy="24" r="13"/><circle cx="64" cy="12" r="6"/></g><path d="M4 38H76L68 68Q40 76 12 68Z" fill="#ffc53d"/></svg>',
 tub:'<svg viewBox="0 0 400 200"><g fill="#fff" stroke="#bfe9ff" stroke-width="4"><circle cx="60" cy="62" r="32"/><circle cx="120" cy="50" r="36"/><circle cx="185" cy="60" r="34"/><circle cx="250" cy="48" r="37"/><circle cx="320" cy="58" r="35"/></g><path d="M14 70H386L356 178Q200 204 44 178Z" fill="#ffc53d"/><rect x="2" y="58" width="396" height="26" rx="13" fill="#ffe08a"/><path d="M300 90L286 182Q330 178 356 176L380 90Z" fill="#e79a17" opacity=".5"/></svg>',
 bub:'<svg viewBox="0 0 30 30"><circle cx="15" cy="15" r="12" fill="#ffffffa8" stroke="#fff" stroke-width="2.5"/><circle cx="11" cy="10" r="3" fill="#fff"/></svg>',
 clean:'<svg viewBox="0 0 80 80"><path d="M50 32L70 8" stroke="#2f7de1" stroke-width="10" stroke-linecap="round"/><path d="M8 40Q8 28 22 28H52Q58 30 54 42L46 66Q26 76 14 62Z" fill="#58a6ff"/><path d="M20 40V56M30 40V60M40 40V56" stroke="#fff" stroke-width="5" stroke-linecap="round"/></svg>',
 poop:'<svg viewBox="0 0 80 70"><path d="M40 4Q58 12 50 24Q66 26 62 40Q78 44 72 58Q66 68 40 68T8 58Q2 44 18 40Q14 28 30 24Q36 16 40 4Z" fill="#8a5a34"/><path d="M26 42Q42 48 56 40M32 26Q42 30 50 24" fill="none" stroke="#6d4323" stroke-width="4" stroke-linecap="round"/></svg>',
 nipcat:'<svg viewBox="0 0 80 80"><path d="M40 76Q42 50 40 24" fill="none" stroke="#2f8a4a" stroke-width="6" stroke-linecap="round"/><path d="M40 58Q12 60 8 38Q34 34 40 58ZM40 58Q68 60 72 38Q46 34 40 58Z" fill="#4db868"/><path d="M40 36Q20 34 20 16Q40 16 40 36ZM40 36Q60 34 60 16Q40 16 40 36Z" fill="#7bd88f"/><circle cx="40" cy="12" r="8" fill="#b78cff"/></svg>',
 nipdog:'<svg viewBox="0 0 80 80"><path d="M50 26Q52 8 40 4M54 28Q66 10 76 16M56 32Q74 26 76 36" fill="none" stroke="#4db868" stroke-width="7" stroke-linecap="round"/><path d="M56 24Q64 34 54 44L12 74Q4 76 6 66L36 26Q46 16 56 24Z" fill="#ff8a2b"/><path d="M36 34l8 8M24 48l8 8" stroke="#d8650f" stroke-width="4" stroke-linecap="round"/></svg>',
 walk:'<svg viewBox="0 0 80 80"><path d="M12 14C2 34 30 34 34 48" fill="none" stroke="#ee3f6b" stroke-width="7" stroke-linecap="round"/><rect x="4" y="4" width="22" height="14" rx="7" fill="#b81f49"/><circle cx="50" cy="56" r="18" fill="none" stroke="#2f7de1" stroke-width="9"/><circle cx="36" cy="50" r="7" fill="#ffc53d"/></svg>',
 lap:'<svg viewBox="0 0 80 80"><path d="M16 78V44Q16 34 26 34T37 44V78ZM43 78V44Q43 34 54 34T64 44V78Z" fill="#3b6fc4"/><path d="M10 52Q10 28 40 30Q70 28 70 52Q70 60 58 60H20Q10 60 10 52Z" fill="#f79a3c"/><path d="M8 36L10 14 21 23H31L42 14 43 36Q42 52 25 52T8 36Z" fill="#dd7a22"/><path d="M16 36q3 4 7 0M28 36q3 4 7 0" fill="none" stroke="#43203a" stroke-width="3" stroke-linecap="round"/></svg>',
 food:'<svg viewBox="0 0 24 24"><path d="M3 11Q12 0 21 11Z" fill="#c4763c"/><path d="M1 11H23L20 21H4Z" fill="#58a6ff"/></svg>',
 care:'<svg viewBox="0 0 24 24"><path d="M12 1Q18 9 18 15A6 7 0 0 1 6 15Q6 9 12 1Z" fill="#58c3ff"/><path d="M9 15q0 3 3 4" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round"/></svg>',
 fun:'<svg viewBox="0 0 24 24"><path d="M12 1L15 8.5 23 9 17 14.500 19 22.500 12 18 5 22.500 7 14.500 1 9 9 8.500Z" fill="#ffe27a" stroke="#e79a17" stroke-width="1.500" stroke-linejoin="round"/></svg>',
 game:'<svg viewBox="0 0 80 80"><path d="M22 22H58Q74 22 76 48Q77 64 66 64Q58 64 52 52H28Q22 64 14 64Q3 64 4 48Q6 22 22 22Z" fill="#5b5bd6"/><path d="M24 30V46M16 38H32" stroke="#fff" stroke-width="6" stroke-linecap="round"/><circle cx="54" cy="42" r="5" fill="#ffc53d"/><circle cx="64" cy="34" r="5" fill="#ff6388"/></svg>',
 puzzle:'<svg viewBox="0 0 80 80"><path d="M8 26H26C18 10 44 10 36 26H54V44C70 36 70 62 54 54V72H36C44 58 18 58 26 72H8V54C22 62 22 36 8 44Z" fill="#4db868" stroke="#2f8a4a" stroke-width="4" stroke-linejoin="round"/></svg>',
 sofa:'<svg viewBox="0 0 700 500" aria-hidden="true"><ellipse cx="350" cy="470" rx="360" ry="60" fill="#0002"/><rect x="380" y="40" width="190" height="140" rx="26" fill="#7a3f2c"/><rect x="380" y="40" width="190" height="112" rx="26" fill="#9a5539"/><path d="M110 190Q350 150 590 190V500H110Z" fill="#9a5539"/><path d="M134 214Q350 178 566 214V330H134Z" fill="#b56a48"/><path d="M345 196V330" stroke="#8a4a32" stroke-width="5"/><path d="M400 500L408 120Q432 98 458 120L470 500ZM478 500L484 120Q510 98 534 120L552 500Z" fill="#3b6fc4"/><path d="M446 116L470 500H446ZM522 116L552 500H526Z" fill="#2d569c"/><path d="M406 132V80Q408 44 434 44T460 80V132Q432 142 406 132ZM482 132V80Q484 44 510 44T536 80V132Q508 142 482 132Z" fill="#fff"/><path d="M406 96H460M406 114H460M482 96H536M482 114H536" stroke="#ee3f6b" stroke-width="8"/><path d="M60 230Q60 170 104 170T148 230V500H60ZM552 230Q552 170 596 170T640 230V500H552Z" fill="#7a3f2c"/><path d="M60 230Q60 170 104 170T148 230V252Q104 236 60 252ZM552 230Q552 170 596 170T640 230V252Q596 236 552 252Z" fill="#b56a48"/><path d="M340 420C352 340 380 300 410 282M620 420C608 340 580 300 550 282" fill="none" stroke="#2f7de1" stroke-width="44" stroke-linecap="round"/><path d="M420 222H540Q572 222 578 262Q582 296 560 296Q544 296 532 272H428Q416 296 400 296Q378 296 382 262Q388 222 420 222Z" fill="#5b5bd6"/><path d="M430 236V262M417 249H443" stroke="#fff" stroke-width="8" stroke-linecap="round"/><circle cx="516" cy="256" r="8" fill="#ffc53d"/><circle cx="536" cy="242" r="8" fill="#ff6388"/><g fill="#ffd2ae"><circle cx="398" cy="280" r="22"/><circle cx="562" cy="280" r="22"/><ellipse cx="408" cy="262" rx="9" ry="16" transform="rotate(30 408 262)"/><ellipse cx="552" cy="262" rx="9" ry="16" transform="rotate(-30 552 262)"/></g></svg>',
 gift:'<svg viewBox="0 0 200 180"><path d="M100 50C60 60 40 10 66 6S98 34 100 50C102 34 108 2 134 6S140 60 100 50Z" fill="none" stroke="#ffc53d" stroke-width="13"/><rect x="24" y="80" width="152" height="96" rx="10" fill="#ee3f6b"/><path d="M130 80H176V166Q176 176 166 176H130Z" fill="#c9204e"/><rect x="12" y="50" width="176" height="38" rx="10" fill="#ff6388"/><path d="M86 50h28v126h-28z" fill="#ffc53d"/></svg>',
 on:'<svg viewBox="0 0 24 24"><path d="M9 18V5L20 3V16" fill="none" stroke="#43203a" stroke-width="2.4" stroke-linejoin="round"/><path d="M9 5L20 3V7L9 9Z" fill="#43203a"/><ellipse cx="6" cy="18" rx="3.8" ry="3" fill="#43203a"/><ellipse cx="17" cy="16" rx="3.8" ry="3" fill="#43203a"/></svg>',
 off:'<svg viewBox="0 0 24 24"><path d="M9 18V5L20 3V16" fill="none" stroke="#43203a" stroke-width="2.4" stroke-linejoin="round"/><path d="M9 5L20 3V7L9 9Z" fill="#43203a"/><ellipse cx="6" cy="18" rx="3.8" ry="3" fill="#43203a"/><ellipse cx="17" cy="16" rx="3.8" ry="3" fill="#43203a"/><path d="M3 2L21 22" stroke="#fff6e2" stroke-width="6" stroke-linecap="round"/><path d="M3 2L21 22" stroke="#ee3f6b" stroke-width="3" stroke-linecap="round"/></svg>'};

/* ---- saved state ---- */
const fresh=k=>({name:'',fur:0,got:0,wear:-1,p:0,mess:0,tum:0});
let S={cur:'cat',home:false,sound:true,menu:'food',vg:70,vv:70,size:3,toured:false,t:8,napped:-1,often:'some',cat:fresh(),dog:fresh()};
const KEY='happy-pet-1',save=()=>Saves.write(KEY,JSON.stringify(S));
const P=()=>S[S.cur],nm=()=>P().name.trim()||DEF[S.cur],Z='\u200b',name=()=>Z+nm()+Z,plain=t=>t.replaceAll(Z,'');

/* ---- sound, all made in code ---- */
let ac,loop,vol=1,bus,vox;
/* two volumes: bus = purrs, barks and game sounds; vox = the voice. Sounds dip while the voice talks */
function mix(){bus=ac.createGain();vox=ac.createGain();const c=ac.createDynamicsCompressor();bus.connect(ac.destination);vox.connect(c).connect(ac.destination);level()}
function level(){if(bus){bus.gain.cancelScheduledValues(0);bus.gain.value=S.vg/70;vox.gain.value=S.vv/70*2}}
function A(asked){if(!S.sound&&!asked)return;try{ac??=new(window.AudioContext||webkitAudioContext)();if(!bus)mix();if(ac.state!='running')ac.resume();return ac}catch{}}
const env=(t,v,d)=>{const g=ac.createGain();g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v*vol,t+.02);g.gain.exponentialRampToValueAtTime(.0001,t+d);g.connect(bus);return g};
function tone(type,pts,d,v,filt,at=0){if(!A())return;const t=ac.currentTime+at,o=ac.createOscillator(),g=env(t,v,d);o.type=type;pts.forEach((f,i)=>i?o.frequency.linearRampToValueAtTime(f,t+d*i/(pts.length-1)):o.frequency.setValueAtTime(f,t));
 if(filt){const b=ac.createBiquadFilter();b.type='bandpass';b.Q.value=2;filt.forEach((f,i)=>i?b.frequency.linearRampToValueAtTime(f,t+d*i/(filt.length-1)):b.frequency.setValueAtTime(f,t));o.connect(b).connect(g)}else o.connect(g);o.start(t);o.stop(t+d+.05)}
function hiss(d,v,f,at=0){if(!A())return;const n=ac.sampleRate*d|0,b=ac.createBuffer(1,n,ac.sampleRate),x=b.getChannelData(0);for(let i=0;i<n;i++)x[i]=Math.random()*2-1;const s=ac.createBufferSource(),q=ac.createBiquadFilter(),t=ac.currentTime+at;s.buffer=b;q.type='bandpass';q.frequency.value=f;s.connect(q).connect(env(t,v,d));s.start(t)}
const meow=()=>tone('sawtooth',[480,760,700,430],.65,.4,[800,1900,1500,700]);
const bark=()=>{for(const a of[0,.24]){tone('sawtooth',[330,420,170],.15,.6,[900,1100,500],a);hiss(.1,.25,900,a)}};
const speak=()=>S.cur=='cat'?meow():bark();
const lap=()=>tone('sine',[420,900],.08,.3),swish=()=>hiss(.3,.16,2600);
const chomp=()=>hiss(.09,.5,rnd(900,1700)),boing=()=>tone('sine',[260,620],.16,.22),chime=()=>[523,659,784,1047].forEach((f,i)=>tone('triangle',[f,f],.4,.25,null,i*.11));
/* purr: soft noise pulses about 25 a second; dog: quick happy panting */
function murmur(on){
 if(!on||!S.sound){if(loop){const l=loop;loop=null;l.g.gain.setTargetAtTime(0,ac.currentTime,.12);l.s.stop(ac.currentTime+.8)}return}
 if(loop||!A())return;const r=ac.sampleRate,n=r*2,b=ac.createBuffer(1,n,r),x=b.getChannelData(0),cat=S.cur=='cat';let y=0,z=0;
 for(let i=0;i<n;i++){const t=i/r,w=Math.random()*2-1;if(cat){y+=.09*(w-y);z+=.09*(y-z);const p=(t*25)%1;x[i]=z*4.5*Math.exp(-p*4)*(.65+.35*Math.sin(Math.PI*t))}else{y+=.35*(w-y);const p=(t*4.5)%1;x[i]=(w-y)*.16*Math.max(0,Math.sin(p*Math.PI*1.6))}}
 const s=ac.createBufferSource(),g=ac.createGain();s.buffer=b;s.loop=true;g.gain.value=0;g.gain.setTargetAtTime(cat?.95:.5,ac.currentTime,.12);s.connect(g).connect(bus);s.start();loop={s,g}}

/* ---- drawing the room ---- */
let lying=false;
const cls=(c,on)=>$('hop').firstElementChild?.classList.toggle(c,on);
function dress(){const p=P(),old=[...($('hop').firstElementChild?.classList||[])].filter(c=>!['cat','dog','down','flip','trot'].includes(c));$('hop').innerHTML=draw(S.cur,p.fur,p.wear,lying);old.forEach(c=>cls(c,true));
 if(S.menu=='gifts'&&$('btns'))menu()}
function meter(){const p=P().p;$('meter').innerHTML=[0,1,2,3,4].map(i=>heart(i<p?'#ee3f6b':'#e6cfc4')).join('')+IC.gift;$('meter').setAttribute('aria-label',`${p} of 5 hearts until a present`)}
const icon=k=>({feed:IC.bowl,nip:IC['nip'+S.cur],love:heart('#ee3f6b'),gifts:IC.gift,treat:IC['treat'+S.cur],play:IC[S.cur],stroke:IC.hand})[k]||IC[k];
let lastSay=['Choose your pet!'];
const again=()=>{$('say').animate([{transform:'none'},{transform:'scale(1.08)'},{transform:'none'}],{duration:260});QUIET.has(lastSay[0])?speak():voice(...lastSay)};
// a name that a child typed is always covered in a picture for Feedback
const cover=(id,t)=>$(id).toggleAttribute('data-private',!!P().name.trim()&&plain(t).includes(nm()));
const say=(t,parts)=>{lastSay=[t,parts];cover('say',t);$('say').classList.toggle('quiet',QUIET.has(t));$('say').textContent=plain(t);voice(t,parts)};
/* ---- reading aloud: recorded clips in the voice-*.json files. The names in FULL have every phrase recorded; any other name is read as your kitty or your puppy ---- */
const slug=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,''),clips={},packs={};
const FULL=['mittens','biscuit','bella','stella','pinto'],QUIET=new Set(['Purrrrrr...','Wag wag wag!','Rolly, polly, purrrr!','Squeak! Squeak!','Slurp, slurp, slurp!','Crunch, crunch, yum!']);
let vid=0,vt,on=[];
const pack=g=>packs[g]??=fetch(`voice-${g}.json`).then(r=>r.ok?r.json():Promise.reject()).catch(()=>{delete packs[g];return{}});
async function clip(g,t){const k=g+'/'+(t=slug(t));if(clips[k])return clips[k];const d=(await pack(g))[t];if(!d)return null;try{return clips[k]=await ac.decodeAudioData(Uint8Array.from(atob(d),c=>c.charCodeAt(0)).buffer)}catch{return null}}
async function parts1(p){const m=p.match(/^(.*?)\u200b(.*?)\u200b(.*)$/);if(!m)return clip('common',p);const n=slug(m[2]),w=S.cur=='cat'?'your-kitty':'your-puppy';return FULL.includes(n)&&await clip(n,plain(p))||clip(w,m[1]+w+m[3])}
const ready=()=>{const n=slug(nm());pack('common');pack(FULL.includes(n)?n:S.cur=='cat'?'your-kitty':'your-puppy')};
function hush(){vid++;clearTimeout(vt);for(const x of on)try{x.stop()}catch{}on=[];if(bus){bus.gain.cancelScheduledValues(0);bus.gain.setTargetAtTime(S.vg/70,ac.currentTime,.1)}}
function voice(t,parts){hush();if(S.sound&&!QUIET.has(t))vt=setTimeout(()=>talk(t,parts),70)}
async function talk(t,parts,asked){const id=vid;if(!S.vv||!A(asked))return;const bs=await Promise.all((parts||[t]).map(parts1));
 if(id!=vid||!S.sound&&!asked)return;let at=ac.currentTime+.02;for(const b of bs)if(b){const x=ac.createBufferSource();x.buffer=b;x.connect(vox);x.start(at);on.push(x);at+=b.duration+.02}
 const q=bus.gain,v=S.vg/70;q.cancelScheduledValues(0);q.setTargetAtTime(v*.4,ac.currentTime,.05);q.setTargetAtTime(v,at,.15)}
/* the pet's own day: one hour passes every 40 seconds, only while the app is open and not paused */
const hr=()=>S.t%24,night=()=>hr()>=20||hr()<6,due=()=>night()||(hr()>=13&&hr()<16&&S.napped!=Math.floor(S.t/24));
const tell=()=>{const m=Math.floor(hr()*6+.001)*10,h=m/60|0;return`${h%12||12}:${String(m%60).padStart(2,'0')} ${h<12?'AM':'PM'}`};
const blend=(st,h)=>{let i=0;while(st[i+1][0]<h)i++;const[a,x]=st[i],[b,y]=st[i+1],f=(h-a)/(b-a),c=q=>[1,3,5].map(n=>parseInt(q.slice(n,n+2),16)),X=c(x),Y=c(y);return`rgb(${X.map((v,n)=>Math.round(v+(Y[n]-v)*f))})`};
const day=(n,d,l,e)=>[[-1,n],[5,n],[6.3,d],[8,l],[17,l],[18.6,e],[20,n],[25,n]];
const SKY=day('#16264f','#ffb38a','#bdeaff','#ff9e6e'),OUT=day('#16264f','#c9705a','#4fa9e0','#c9604f'),HILL=day('#234a45','#5a9a5f','#6cc067','#6f8f4d');
function sky(){const h=hr(),r=$('room').style,moon=h<6||h>=19,f=moon?((h+5)%24)/11:(h-6)/13,up=Math.sin(Math.PI*f),n=h<5||h>20?1:h<8?(8-h)/3:h>17?(h-17)/3:0;
 r.setProperty('--sky',blend(SKY,h));r.setProperty('--out',blend(OUT,h));r.setProperty('--hill',blend(HILL,h));r.setProperty('--sun',moon?'#fdf3c4':h>17||h<7.5?'#ffb02e':'#ffd84a');r.setProperty('--sx',8+f*68+'%');r.setProperty('--sy',46-up*22+'%');
 $('sun').setAttribute('transform',`translate(${14+f*144} ${142-up*104})`);$('sun').firstElementChild.style.display=moon?'none':'';$('moon').style.display=moon?'':'none';$('stars').style.opacity=n>.6?(n-.6)*2.5:0;$('dusk').style.opacity=n*.36;
 $('hh').style.transform=`rotate(${S.t*30}deg)`;$('mh').style.transform=`rotate(${S.t*360}deg)`;const t=tell();if($('tm').textContent!=t){$('tm').textContent=t;$('clock').setAttribute('aria-label',`Clock: ${t}`)}
 if(dark0!==night()){dark0=night();if(S.menu=='care'&&$('btns'))menu()}}
let ticks=0;setInterval(()=>{if(!S.home||document.hidden||paused||popup())return;if(glide){const f=Math.min(1,(Date.now()-glide.at)/glide.ms);S.t=glide.a+(glide.b-glide.a)*f}else S.t+=.25/40;sky();if(wish=='nap'&&!napping&&!due())unwish();if(++ticks%16==0)save()},250);
function rest(on){paused=on;if(on){if($('tv').hidden)reset(!!lying);murmur(false);voice(`${name()} is happy and cozy. Come back any time!`);$('rp').textContent=`${nm()} is happy and cozy. Come back any time!`;$('rq').textContent=`How often should ${nm()} ask for things?`;cover('rp',nm());cover('rq',nm());
  $('often').innerHTML=[['lots','A lot'],['some','A little'],['none','Never']].map(([k,t])=>`<button data-o="${k}" aria-pressed="${S.often==k}">${t}</button>`).join('');save()}
 if(on)nudge();$('rest').hidden=!on;$('top').inert=$('acts').inert=on;if(on)$('on').focus({preventScroll:true});else{lastAct=wishEnd=Date.now();say(`${name()} is happy to see you!`);speak();hop(1);cheer(1500)}need()}
const MENU={food:['Food',{feed:'Feed',water:'Water',treat:'Treat'}],care:['Care',{brush:'Brush',bath:'Bath',clean:'Clean up',nap:'Nap'}],love:['Love',{stroke:'Pet',belly:'Belly rub',hug:'Hug',lap:'On lap',lie:'Lie down'}],fun:['Fun',{play:'Play',nip:'Catnip',walk:'Walk',game:'Game',puzzle:'Puzzle'}],gifts:['Gifts',{}]};
const skip=()=>S.cur=='cat'?'walk':'lap';
let hint=false;
function menu(m){if(m){S.menu=m;save()}const its=Object.entries(MENU[S.menu][1]).filter(a=>a[0]!=skip());
 $('acts').innerHTML='<div id="btns">'+(S.menu=='gifts'?WEAR.map((w,i)=>i<P().got?`<button data-w="${i}" aria-label="Wear the ${w.n}" aria-pressed="${P().wear==i}"><svg viewBox="${w.v}">${w.s}</svg></button>`:`<button class="lock" data-w="${i}" aria-label="A present to earn">${IC.gift}</button>`).join(''):'')+its.map(([k,t])=>`<button id="${k}">${icon(k)}<span>${k=='nip'&&S.cur=='dog'?'Squeaky':k=='lie'&&lying?'Sit up':k=='nap'&&night()?'Bedtime':t}</span></button>`).join('')+'</div><div id="tabs">'+Object.entries(MENU).map(([k,v])=>`<button data-m="${k}" aria-pressed="${k==S.menu}">${icon(k)}${v[0]}</button>`).join('')+'</div>';glow()}
/* helps find a wish: first the right menu wiggles, then the right button */
function glow(){document.querySelectorAll('#acts .ask').forEach(e=>e.classList.remove('ask'));if(!wish||!hint)return;const m=Object.keys(MENU).find(k=>MENU[k][1][wish]);(m==S.menu?$(wish):document.querySelector(`[data-m=${m}]`))?.classList.add('ask')}
const heap=n=>[[84,30],[150,40],[208,28]].slice(0,n).map(([x,y])=>`<svg x="${x-24}" y="${y-18}" width="58" height="50" viewBox="0 0 80 70">${IC.poop}</svg>`).join('');
const box=n=>S.cur=='cat'?`<svg viewBox="0 0 300 130" aria-hidden="true"><path d="M20 40H280L266 60H34Z" fill="#e9dcc0"/><path d="M24 48Q80 34 150 46T276 46V70H24Z" fill="#f6ecd4"/>${heap(n)}<path d="M8 52H292L272 122Q150 132 28 122Z" fill="#5b5bd6"/><rect x="2" y="50" width="296" height="16" rx="8" fill="#8484ef"/></svg>`
 :`<svg viewBox="0 0 300 130" aria-hidden="true"><path d="M44 30H256L294 112H6Z" fill="#5fbf5a"/><path d="M6 112H294V122Q150 130 6 122Z" fill="#3e8f45"/><path d="M60 60l5-12 5 12M120 96l5-12 5 12M190 66l5-12 5 12M236 98l5-12 5 12M50 100l5-12 5 12" fill="none" stroke="#3e8f45" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>${heap(n)}</svg>`;
const tray=()=>$('tray').innerHTML=box(P().mess);
function home(hi=true){ready();S.home=true;$('pick').hidden=true;$('room').hidden=false;$('title').textContent=nm();cover('title',nm());$('snd').innerHTML=S.sound?IC.on:IC.off;$('snd').setAttribute('aria-pressed',S.sound);
 $('pet').setAttribute('aria-label',`${nm()} the ${S.cur}`);$('hop').innerHTML='';unwish();wishEnd=Date.now()-GAP.some+12000;
 sky();menu();tray();
 reset();dress();meter();$('gift').hidden=P().p<5;say(P().p<5?`${name()} is happy to see you!`:'A present! Tap it!');if(hi){speak();cheer(1200)}save();need()}

/* ---- the phone's Back button. Choosing a pet and Pause are the first screens, and leaving from them takes two presses ---- */
function depth(){return !$('tour').hidden?(S.toured?2:1)+(ti<0?0:ti-tmin+(S.toured?0:1)):!S.home||paused?1:$('puz').hidden?2:$('ppl').hidden||won?3:4}
function goBack(){
 if(!$('tour').hidden){if(ti>tmin)step(ti-1);else if(S.toured)tourEnd();else if(ti>=0)step(-1);else return false;return true}
 if(!S.home||paused)return false;
 $('puz').hidden?rest(true):$('pbk').click();return true}
const need=()=>Back.need(depth());

/* ---- moments ---- */
let glide=null,paused=false,wishEnd=0,dark0=null,lastAct=0,wish=null,lastWish,wishAt=0,run=0,playing=false,napping=false,busyPet=false;
function pose(l){lying=l;$('pet').classList.toggle('low',!!l);dress();const e=$('lie');if(e)e.lastChild.textContent=l?'Sit up':'Lie down'}
function reset(keep){run++;glide=null;lastAct=Date.now();if(lying==3)keep=false;if(lying&&!keep)pose(0);if(!keep)$('seat').hidden=true;$('out').hidden=$('job').hidden=$('couch').hidden=$('tv').hidden=$('puz').hidden=true;$('room').classList.remove('game');$('bowl').classList.remove('tub');document.querySelectorAll('.find').forEach(e=>e.remove());$('arms').hidden=true;playing=napping=false;$('room').classList.remove('sleepy');for(const c of['eat','chew','nap','glad','hugged','munch'])cls(c,false);$('bowl').hidden=$('toy').hidden=$('hand').hidden=true;$('pet').style.setProperty('--x','0px');murmur(false);return run}
function bits(n,x,y,svg,up=150){if($('room').childElementCount>70)return;for(let i=0;i<n;i++){const e=document.createElement('div');e.className='bit';e.innerHTML=typeof svg=='function'?svg():svg;e.style.left=x+'px';e.style.top=y+'px';$('puz').hidden?$('room').insertBefore(e,$('gift')):$('puz').append(e);const dx=calm?0:rnd(-90,90);e.animate([{transform:'scale(.3)',opacity:1},{transform:`translate(${dx}px,${-up*rnd(.6,1.1)}px) scale(1.2)`,opacity:1,offset:.7},{transform:`translate(${dx*1.2}px,${-up*1.2}px)`,opacity:0}],{duration:rnd(1000,1700),delay:i*60,easing:'ease-out',fill:'backwards'}).onfinish=()=>e.remove()}}
const mid=()=>{const r=$('pet').getBoundingClientRect();return lying?[r.left+r.width*.62,r.top+r.height*.62]:[r.left+r.width/2,r.top+r.height*.3]};
const hearts=n=>bits(n,...mid(),heart('#ee3f6b'));
const conf=()=>`<svg viewBox="0 0 30 30"><rect x="8" y="5" width="13" height="20" rx="3" fill="${['#ffc53d','#ee3f6b','#5b5bd6','#fff','#b6e02e'][rnd(0,5)|0]}" transform="rotate(${rnd(0,180)|0} 15 15)"/></svg>`;
function hop(n=2){if(!calm)$('hop').animate([{transform:'none'},{transform:'scale(1.06,.92)',offset:.2},{transform:'translateY(-16%) scale(.97,1.05)',offset:.55},{transform:'none'}],{duration:430,iterations:n,easing:'ease-in-out'})}
let gladT;function cheer(ms){cls('glad',true);clearTimeout(gladT);gladT=setTimeout(()=>{if(!loop)cls('glad',false)},ms)}
function potty(who){if(!S.home||S.cur!=who||!$('job').hidden)return;const p=P();p.mess=Math.min(3,p.mess+2);save();tray();tone('sine',[300,120],.2,.3);if(!loop&&!napping)say(`Oops! ${name()} went potty!`)}
/* a wish never runs out and nothing bad happens if it waits; granting it earns an extra heart */
const GAP={lots:12000,some:45000,none:Infinity};
const WISH={nap:'',puzzle:'wants to do a puzzle with you!',game:'wants to watch you play a game!',feed:'would love some dinner!',water:'would love some water!',treat:'would love a treat!',play:'wants to play!',brush:'wants to be brushed!',bath:'wants a bubble bath!',stroke:'wants you to pet them!',belly:'wants a belly rub!',hug:'wants a hug!',lap:'wants to sit on your lap!',walk:'wants to go for a walk!',nip:'wants something silly!',clean:'made a mess! Can you clean it?'};
let puffT;
const look=()=>{cls('dirty',wish=='bath');cls('tired',wish=='nap'&&!napping)};
function puff(on){clearTimeout(puffT);cls('puffed',on);if(on)puffT=setTimeout(()=>cls('puffed',false),20000)}
function unwish(){if(wish)wishEnd=Date.now();wish=null;hint=false;$('wish').hidden=true;glow();look()}
function ask(){const ks=Object.keys(WISH).filter(k=>k!=lastWish&&k!=skip()&&k!='clean'&&k!='nap');wish=lastWish=due()?'nap':P().mess&&lastWish!='clean'?'clean':ks[Math.random()*ks.length|0];wishAt=Date.now();look();$('wish').innerHTML=icon(wish);$('wish').hidden=false;say(wish=='nap'?`${night()?'Bedtime':'Nap time'}! ${name()} is sleepy.`:`${name()} ${WISH[wish]}`);if(wish!='nap'){speak();hop(1)}}
setInterval(()=>{if(!S.home||paused||popup()||document.hidden||napping||loop||!$('gift').hidden||!$('out').hidden||!$('job').hidden||!$('tv').hidden||!$('puz').hidden)return;const n=Date.now();if(!wish){if(S.often!='none'&&n-lastAct>7000&&(due()||n-wishEnd>GAP[S.often]))ask()}else if(n-wishAt>10000&&n-lastAct>5000)if(!hint){hint=true;glow()}},1000);
function care(k){const p=P(),yes=!!wish&&[].concat(k).includes(wish);lastAct=Date.now();if(['feed','water','treat'].includes(k)&&++p.tum>2){p.tum=0;setTimeout(potty,4500,S.cur)}
 if(yes){unwish();say(`Hooray! An extra heart!`);const loud=()=>{vol=1.6;speak();vol=1};loud();setTimeout(()=>S.home&&loud(),650);hop(4);hearts(14);chime();cheer(4500)}
 if(p.p>=5)return yes;const n=p.p+(yes?2:1);p.p=Math.min(5,n);p.over=n-p.p;save();meter();
 if(p.p==5)setTimeout(()=>{if(S.home&&P().p==5){$('gift').hidden=false;say('A present! Tap it!');chime()}},yes?2200:900);return yes}

const feed=()=>meal('feed'),water=()=>meal('water');
async function meal(k){const r=reset(),b=$('bowl');b.innerHTML=icon(k);b.hidden=false;say(k=='feed'?'Yum, dinner!':'Slurp, slurp, slurp!');if(!calm)b.animate([{transform:'translate(-50%,-300%)'},{transform:'translate(-50%,0)',offset:.7},{transform:'translate(-50%,-18%)',offset:.85},{transform:'translate(-50%,0)'}],{duration:600,easing:'ease-in'});
 await wait(750);if(r!=run)return;cls('eat',true);const f=b.querySelector('.food');f.style.cssText='transform-origin:60px 36px;transition:transform .25s';
 for(let i=5;i--;){await wait(330);if(r!=run)return;cls('chew',true);k=='feed'?chomp():lap();f.style.transform=`scaleY(${i/5})`}
 await wait(300);if(r!=run)return;cls('chew',false);cls('eat',false);if(k=='water')puff(false);say(`${name()} says thank you!`);speak();hop();hearts(6);cheer(2600);care(k);await wait(1700);if(r==run)b.hidden=true}

async function toss(cx){const r=++run;lastAct=Date.now();playing=true;const t=$('toy'),W=$('room').clientWidth,pw=$('pet').offsetWidth,lim=Math.max(20,(W-pw*.75)/2);
 const x=Math.max(-lim,Math.min(lim,cx??(Math.random()<.5?-1:1)*rnd(lim*.6,lim))),side=x<0?-1:1,tx=Math.max(-W/2+45,Math.min(W/2-45,x+side*pw*.26));
 t.innerHTML=IC[S.cur];t.hidden=false;t.style.transform=`translateX(${tx}px)`;boing();
 if(!calm)t.animate([{transform:'translate(0,120%) scale(1.6)',easing:'ease-out'},{transform:`translate(${tx*.6}px,-330%) rotate(${side*300}deg)`,offset:.45,easing:'ease-in'},{transform:`translate(${tx*.9}px,0) rotate(${side*520}deg)`,offset:.75,easing:'ease-out'},{transform:`translate(${tx*.96}px,-60%) rotate(${side*600}deg)`,offset:.87,easing:'ease-in'},{transform:`translateX(${tx}px) rotate(${side*720}deg)`}],{duration:900});
 say('Go get it!');await wait(420);if(r!=run)return;cls('glad',true);$('pet').style.setProperty('--x',x+'px');hop(2);await wait(620);if(r!=run)return;boing();speak();hearts(4);cheer(2200);puff(true);if(!care('play')&&P().p<5)say('Got it! Tap the room to throw again')}

async function stroke(){const r=reset(true),h=$('hand');if(lying==2)pose(1);h.innerHTML=IC.hand;h.hidden=false;const R=$('pet').getBoundingClientRect();h.style.top=R.top+R.height*(lying?.5:.02)+'px';h.style.marginLeft=(lying?R.width*.25:0)-39+'px';murmur(true);cls('glad',true);say(!$('seat').hidden?`${name()} loves your lap!`:lying?'Ahhh, a back rub!':S.cur=='cat'?'Purrrrrr...':'Wag wag wag!');if(!calm)h.animate([{transform:'translateX(-60px) rotate(-14deg)'},{transform:'translateX(60px) rotate(14deg)'}],{duration:520,iterations:5,direction:'alternate',easing:'ease-in-out'});
 for(let i=0;i<5;i++){hearts(2);await wait(520);if(r!=run)return}
 h.hidden=true;murmur(false);cheer(1200);if(!care($('seat').hidden?'stroke':['lap','stroke'])&&P().p<5)say('You can rub with your finger too!')}

async function nap(){if(napping)return wake();const r=reset(!$('seat').hidden);napping=true;pose(1);look();puff(false);$('room').classList.add('sleepy');cls('nap',true);const nt=night();say(nt?`Good night, ${name()}. Sleep tight!`:`Shhh, ${name()} is having a nap`);if(!nt)S.napped=Math.floor(S.t/24);glide={a:S.t,b:nt?S.t+(31-hr())%24:S.t+1,at:Date.now(),ms:6400};if(S.cur=='cat')murmur(true);
 for(let i=0;i<6;i++){const[x,y]=mid();bits(1,x+50,y,'<svg viewBox="0 0 30 30"><path d="M6 6H24L6 24H24" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></svg>',120);await wait(1100);if(r!=run)return}
 wake()}
function lie(){const l=lying?0:1;reset(!!l);pose(l);if(l)say(`Rub ${name()}'s back!`);else{say(`${name()} sits up!`);speak()}hop(1);cheer(1500)}
async function treat(){const r=reset(),t=$('toy'),R=$('pet').getBoundingClientRect();say('Catch!');t.innerHTML=icon('treat');t.style.transform='none';t.hidden=false;const T=t.getBoundingClientRect(),up=R.top+R.height*.48-T.top-T.height/2;boing();
 if(!calm)t.animate([{transform:'translateY(120%) scale(1.5)',easing:'ease-out'},{transform:`translateY(${up-R.height*.55}px) rotate(300deg)`,offset:.6,easing:'ease-in'},{transform:`translateY(${up}px) rotate(400deg) scale(.7)`}],{duration:950});
 await wait(560);if(r!=run)return;hop(1);await wait(380);if(r!=run)return;t.hidden=true;cls('glad',true);cls('munch',true);say('Crunch, crunch, yum!');for(let i=0;i<4;i++){chomp();await wait(280);if(r!=run)return}
 cls('munch',false);speak();hop();hearts(5);cheer(2400);care('treat')}
async function brush(){const r=reset(true),h=$('hand');if(lying==2)pose(1);const R=$('pet').getBoundingClientRect();h.innerHTML=IC.brush;h.hidden=false;h.style.top=R.top+R.height*(lying?.62:.58)+'px';h.style.marginLeft=(lying?R.width*.2:0)-39+'px';murmur(true);cls('glad',true);say('Brush, brush, brush!');
 if(!calm)h.animate([{transform:'translate(-55px,-14px) rotate(-10deg)'},{transform:'translate(55px,22px) rotate(8deg)'}],{duration:480,iterations:6,direction:'alternate',easing:'ease-in-out'});
 for(let i=0;i<6;i++){swish();const m=mid();bits(3,m[0]+rnd(-60,60),m[1]+(lying?0:R.height*.25),IC.spark,110);await wait(480);if(r!=run)return}
 h.hidden=true;murmur(false);cheer(1800);if(!care('brush')&&P().p<5)say(`${name()} is so soft and shiny!`)}
async function belly(){const r=reset(true),h=$('hand');pose(2);hop(1);const R=$('pet').getBoundingClientRect();h.innerHTML=IC.hand;h.hidden=false;h.style.top=R.top+R.height*.56+'px';h.style.marginLeft=R.width*.165-39+'px';murmur(true);cls('glad',true);say('Hee hee, that tickles!');
 if(!calm)h.animate([{transform:'translateX(-26px) rotate(-14deg)'},{transform:'translateX(26px) rotate(14deg)'}],{duration:300,iterations:10,direction:'alternate',easing:'ease-in-out'});
 for(let i=0;i<5;i++){hearts(2);await wait(600);if(r!=run)return}
 h.hidden=true;murmur(false);cheer(1500);if(!care('belly')&&P().p<5)say('Rub that belly with your finger too!')}
async function bath(){const r=reset(),b=$('bowl');b.classList.add('tub');b.innerHTML=IC.tub;b.hidden=false;say('Splish, splash, splosh!');puff(false);hop(1);cls('glad',true);murmur(true);
 for(let i=0;i<9;i++){const m=mid();if(i==5)cls('dirty',false);bits(4,m[0]+rnd(-90,90),m[1]+$('pet').offsetHeight*.3,IC.bub,230);tone('sine',[rnd(400,700),rnd(900,1300)],.08,.18);await wait(430);if(r!=run)return}
 murmur(false);b.hidden=true;b.classList.remove('tub');say('Shake, shake, shake!');if(!calm)$('hop').animate([{transform:'rotate(-5deg)'},{transform:'rotate(5deg)'}],{duration:80,iterations:12,direction:'alternate'});hiss(.8,.2,1500);for(let i=0;i<3;i++)bits(6,...mid(),IC.bub,170);cls('glad',true);await wait(1000);if(r!=run)return;
 bits(10,...mid(),IC.spark,200);speak();cheer(2400);if(!care('bath')&&P().p<5)say(`${name()} is squeaky clean!`)}
async function clean(){const r=reset(),p=P(),j=$('job');if(!p.mess){hop(1);cheer(1500);const t=$('tray').getBoundingClientRect();bits(5,t.left+t.width/2,t.top+20,IC.spark,90);return say('All clean already. Great job!')}
 say('Tap each one to scoop it up!');j.innerHTML=box(0)+[15,39,62].slice(0,p.mess).map(x=>`<button aria-label="Scoop" style="left:${x}%">${IC.poop}</button>`).join('');j.hidden=false;
 j.querySelectorAll('button').forEach(b=>b.onclick=()=>{if(b.dataset.x)return;b.dataset.x=1;hiss(.18,.4,1100);tone('sine',[300,800],.16,.25,null,.12);lastAct=Date.now();
  b.insertAdjacentHTML('beforeend',`<div style="position:absolute;inset:20% -30% -30% 0">${IC.clean}</div>`);b.style.pointerEvents='none';const q=b.getBoundingClientRect();bits(4,q.left+q.width/2,q.top,IC.spark,120);
  b.animate([{transform:'none',opacity:1},{transform:'translateY(-20px) rotate(-12deg)',opacity:1,offset:.4},{transform:'translate(60px,-260px) rotate(20deg)',opacity:0}],{duration:calm?200:800,easing:'ease-in'}).onfinish=()=>{b.remove();if(r!=run)return;p.mess=Math.max(0,p.mess-1);save();tray();if(!p.mess){j.hidden=true;speak();hop();hearts(6);chime();cheer(2600);if(!care('clean')&&P().p<5)say('All clean! Thank you!')}}})}
async function zoom(r){const m=Math.max(24,($('room').clientWidth-$('pet').offsetWidth*.7)/2);say('Zoom! Zoom! Zoom!');for(const x of[-m,m,-m,m,0]){$('pet').style.setProperty('--x',x+'px');hop(1);boing();hearts(1);await wait(480);if(r!=run)return false}return true}
async function nip(){const r=reset(),b=$('bowl'),cat=S.cur=='cat';b.innerHTML=icon('nip');b.hidden=false;say(cat?'Ooh, catnip!':'Squeak! Squeak!');if(!calm)b.animate([{transform:'translate(-50%,-300%)'},{transform:'translate(-50%,0)',offset:.7},{transform:'translate(-50%,-15%)',offset:.85},{transform:'translate(-50%,0)'}],{duration:600});
 await wait(700);if(r!=run)return;cls('eat',true);for(let i=0;i<4;i++){cat?hiss(.14,.2,3200):tone('square',[900,1500,1000],.13,.12);bits(2,innerWidth/2,$('room').clientHeight*.7,cat?IC.nipcat:heart('#ee3f6b'),130);await wait(330);if(r!=run)return}
 cls('eat',false);b.hidden=true;if(cat){pose(2);cls('glad',true);murmur(true);say('Rolly, polly, purrrr!');if(!calm)$('hop').animate([{transform:'rotate(-5deg)'},{transform:'rotate(5deg)'}],{duration:260,iterations:8,direction:'alternate',easing:'ease-in-out'});hearts(6);await wait(2100);if(r!=run)return;murmur(false);pose(0)}
 cls('glad',true);if(!await zoom(r))return;speak();cheer(2400);if(!care('nip')&&P().p<5)say(`${name()} is so silly!`)}
function sit(){if(!$('seat').hidden)return stroke();reset();$('seat').innerHTML=`<svg viewBox="0 0 700 500" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><path d="M-400 90Q350 -50 1100 90V500H-400Z" fill="#b7486b"/><path d="M-400 140Q350 10 1100 140V500H-400Z" fill="#d9658a"/><path d="M190 520V170Q190 104 262 104T340 170V520ZM360 520V170Q360 104 436 104T510 170V520Z" fill="#3b6fc4"/><path d="M300 110Q340 122 340 170V520H306ZM470 110Q510 122 510 170V520H476Z" fill="#2d569c"/></svg>`;$('seat').hidden=false;pose(1);hop(1);stroke()}
/* the dog trots in place while the park rolls by; tapping what goes past is a bonus */
const SEE=[['A butterfly!',52,'<svg viewBox="0 0 80 80"><path d="M40 40Q6 -4 6 30Q8 48 40 42Q12 54 20 68Q34 76 40 44Q46 76 60 68Q68 54 40 42Q72 48 74 30Q74 -4 40 40Z" fill="#ff8fab"/><circle cx="18" cy="26" r="6" fill="#fff"/><circle cx="62" cy="26" r="6" fill="#fff"/><path d="M40 28V60" stroke="#43203a" stroke-width="6" stroke-linecap="round"/></svg>'],
 ['A pretty flower!',25,'<svg viewBox="0 0 80 80"><path d="M40 78V36" stroke="#2f8a4a" stroke-width="7"/><g fill="#fff"><circle cx="40" cy="12" r="12"/><circle cx="57" cy="24" r="12"/><circle cx="51" cy="43" r="12"/><circle cx="29" cy="43" r="12"/><circle cx="23" cy="24" r="12"/></g><circle cx="40" cy="29" r="10" fill="#ffc53d"/></svg>'],
 ['Hello, birdie!',58,'<svg viewBox="0 0 80 80"><path d="M10 40Q8 14 36 16Q60 18 60 40L78 34Q74 64 44 64Q14 64 10 40Z" fill="#2f7de1"/><path d="M34 36Q56 30 58 46Q44 58 34 36Z" fill="#7db4ff"/><circle cx="25" cy="32" r="4" fill="#22182c"/><path d="M11 32L0 38 11 42Z" fill="#ffc53d"/></svg>'],
 ['What a good stick!',22,'<svg viewBox="0 0 80 80"><path d="M8 62L70 28M40 44L38 22" stroke="#8a5a34" stroke-width="11" stroke-linecap="round"/></svg>']];
async function walk(){const r=reset(),o=$('out');
 const tr=[60,250,470,680].map((x,i)=>`<g transform="translate(${x} 0)"><path d="M-9 250V130H9V250Z" fill="#8a5433"/>${i%2?'<path d="M0 10L62 160H-62Z" fill="#2f8a4a"/><path d="M0 10L62 160H14Z" fill="#23703a"/>':'<circle cy="90" r="62" fill="#4db868"/><path d="M20 32A62 62 0 0 1 20 149Q50 90 20 32Z" fill="#37974f"/>'}</g>`).join('')+'<g fill="#fff6e2">'+[330,356,382,550,576,602].map(x=>`<path d="M${x} 250V196l9-11 9 11V250Z"/>`).join('')+'<path d="M322 210H408V220H322ZM542 210H628V220H542Z"/></g>';
 const pb=[40,180,330,460,600,740].map((x,i)=>`<ellipse cx="${x}" cy="${20+i%3*28}" rx="16" ry="6" fill="#d9b878"/>`).join(''),two=(c,h,q)=>`<div class="strip ${c}">${`<svg viewBox="0 0 850 ${h}">${q}</svg>`.repeat(2)}</div>`;
 o.innerHTML='<div class="sun"></div>'+two('trees',250,tr)+'<div class="g"></div><div class="path"></div>'+two('peb',96,pb);o.hidden=false;pose(3);cls('glad',true);speak();say(`Walkies with ${name()}!`);
 const mine=[...SEE].sort(()=>Math.random()-.5);
 for(const[t,y,v]of mine){await wait(1100);if(r!=run)return;const e=document.createElement('button');e.className='find';e.setAttribute('aria-label',t);e.innerHTML=v;e.style.bottom=y+'%';const W=$('room').clientWidth;e.style.left=calm?'20%':'0';$('room').insertBefore(e,$('gift'));
  if(!calm)e.animate([{transform:'translateX(-60px)'},{transform:`translateX(${W*.5}px) translateY(-14px)`},{transform:`translateX(${W+60}px)`}],{duration:4200,fill:'both'}).onfinish=()=>e.remove();else setTimeout(()=>e.remove(),4000);
  e.onclick=()=>{const q=e.getBoundingClientRect();e.remove();say(t);bits(6,q.left+42,q.top+30,IC.spark,120);speak();hop(1)};await wait(1500);if(r!=run)return}
 await wait(3000);if(r!=run)return;reset();puff(true);speak();hop();hearts(6);cheer(2600);if(!care('walk')&&P().p<5)say('Phew! What a great walk!')}
/* the TV game: hop, catch stars, never lose. Bumping a block just bounces you over it */
let G=null;
function jump(){if(!G||paused||popup())return;lastAct=Date.now();if(G.j<2){G.j++;G.vy=-560;tone('sine',[340,640],.12,.13)}}
function game(){if(!$('tv').hidden)return jump();const r=reset(),c=$('cv').getContext('2d');$('couch').innerHTML=IC.sofa;$('couch').hidden=$('tv').hidden=false;$('room').classList.add('game');cheer(2000);say('Tap the TV to jump!');
 G={y:280,vy:0,j:0,x:0,next:420,it:[],n:0,done:false};let was=0;
 const star=(x,y,q)=>{c.beginPath();for(let i=0;i<10;i++){const a=i*Math.PI/5-Math.PI/2,R=i%2?q*.48:q;c.lineTo(x+R*Math.cos(a),y+R*Math.sin(a))}c.closePath();c.fill()};
 const disc=(x,y,q)=>{c.beginPath();c.arc(x,y,q,0,7);c.fill()};
 const step=now=>{if(r!=run){G=null;return}requestAnimationFrame(step);const d=Math.min(.04,(now-was)/1000);was=now;if(paused||popup()||document.hidden)return;
  G.x+=170*d;G.vy+=1500*d;G.y+=G.vy*d;if(G.y>280){G.y=280;G.vy=0;G.j=0}
  if(G.x>G.next-420){const b=Math.random()<.5,x=G.next+300;if(b)G.it.push({x,b:1});G.it.push({x,y:b?130:Math.random()<.5?265:170});G.next+=rnd(190,300)}
  G.it=G.it.filter(o=>o.x-G.x>-60&&!o.got);
  for(const o of G.it){const x=o.x-G.x;if(o.b){if(Math.abs(x-150)<44&&G.y>232&&G.vy>=0){G.vy=-480;G.j=1;boing()}}else if(Math.hypot(x-150,o.y-G.y+4)<50){o.got=1;G.n++;tone('triangle',[784,1175],.16,.2);if(G.n%5==0){hearts(5);hop(2);cheer(2400);speak();if(!(!G.done&&care('game')))say(`${G.n} stars! ${name()} is cheering!`,[`${G.n} stars!`,`${name()} is cheering!`]);G.done=true}}}
  c.fillStyle='#8fdcff';c.fillRect(0,0,640,360);c.fillStyle='#fff';for(const[a,y]of[[60,60],[330,95],[560,45]]){const x=((a-G.x*.15)%720+720)%720-40;disc(x,y,20);disc(x+24,y-8,26);disc(x+50,y,20)}
  c.fillStyle='#a5e07f';for(let i=0;i<5;i++){const x=((i*200-G.x*.4)%1000+1000)%1000-160;disc(x,360,130)}
  c.fillStyle='#4db868';c.fillRect(0,312,640,48);c.fillStyle='#37974f';for(let x=-(G.x%80);x<640;x+=80)c.fillRect(x,312,40,10);
  for(const o of G.it){const x=o.x-G.x;if(o.b){c.fillStyle='#e2672f';c.fillRect(x-26,262,52,50);c.fillStyle='#ff9a5c';c.fillRect(x-26,262,52,12)}else{c.fillStyle='#e79a17';star(x,o.y+3,27);c.fillStyle='#ffdf3d';star(x,o.y,25)}}
  const y=G.y,q=G.vy?4:0;c.fillStyle='#5b2fb0';c.beginPath();c.ellipse(150,y+4,30-q,30+q,0,0,7);c.fill();c.fillStyle='#8b5be0';c.beginPath();c.ellipse(147,y,28-q,28+q,0,0,7);c.fill();c.fillStyle='#fff';disc(148,y-6,8);disc(166,y-6,8);c.fillStyle='#22182c';disc(151,y-6,4);disc(169,y-6,4);
  c.fillStyle='#22182c';c.font='600 34px Fredoka,sans-serif';c.fillText(G.n,66,46);c.fillStyle='#ffdf3d';star(38,34,20)};
 requestAnimationFrame(t=>{was=t;step(t)})}
/* ---- puzzles: every scene drawn as one square picture of this very pet, cut into jigsaw pieces ---- */
const put=(v,x,y,w,h=w)=>v.replace('<svg ',`<svg x="${x}" y="${y}" width="${w}" height="${h}" `);
function scene(k){const p=P(),pet=(l,c,x=130,y=165,w=340)=>put(draw(S.cur,p.fur,p.wear,l),x,y,w).replace(/class="(cat|dog)/,`class="$1 ${c}`),dark=k=='nap',sky=dark?'#16264f':'#bdeaff';
 const room=`<rect width="600" height="600" fill="#62cbc6"/>${[0,2,4,6].map(i=>`<rect x="${i*90}" width="45" height="600" fill="#4dbab5"/>`).join('')}<rect x="36" y="36" width="170" height="160" rx="12" fill="#fff6e2"/><rect x="48" y="48" width="146" height="136" fill="${sky}"/><circle cx="150" cy="86" r="19" fill="${dark?'#fdf3c4':'#ffd84a'}"/><path d="M48 156Q92 112 130 148T194 140V184H48Z" fill="${dark?'#234a45':'#6cc067'}"/><path d="M121 48V184M48 116H194" stroke="#fff6e2" stroke-width="8"/><rect x="26" y="190" width="190" height="16" rx="7" fill="#ffc53d"/><circle cx="500" cy="106" r="62" fill="#ffc53d"/><circle cx="500" cy="106" r="50" fill="#fff"/><path d="M500 106V70M500 106L${dark?'476 124':'526 118'}" stroke="#43203a" stroke-width="7" stroke-linecap="round"/><rect y="390" width="600" height="210" fill="#e39a5b"/><path d="M0 440H600M0 490H600M0 545H600" stroke="#d08748" stroke-width="4"/><rect y="380" width="600" height="14" fill="#fff6e2"/><ellipse cx="300" cy="500" rx="270" ry="78" fill="#fff6e2"/><ellipse cx="300" cy="500" rx="256" ry="68" fill="#ffc53d"/><ellipse cx="300" cy="500" rx="244" ry="60" fill="#ee3f6b"/>`;
 const hs=[[90,260,40],[480,230,52],[520,310,32],[420,150,36]].map(([x,y,w])=>put(heart('#ee3f6b'),x,y,w)).join('');
 const tree=(x,q)=>`<path d="M${x-10} 400V250H${x+10}V400Z" fill="#8a5433"/>${q?`<path d="M${x} 90L${x+75} 300H${x-75}Z" fill="#2f8a4a"/>`:`<circle cx="${x}" cy="210" r="78" fill="#4db868"/>`}`;
 const B={home:()=>room+pet(0,'')+hs,dinner:()=>room+pet(0,'glad')+put(IC.bowl,215,440,170,113)+hs,play:()=>room+pet(0,'glad',90)+put(IC[S.cur],430,440,96)+put(IC.spark,60,300,40)+put(IC.spark,500,270,50),
  bath:()=>room+pet(0,'glad',130,130)+put(IC.tub,90,360,420,210)+[[80,250,50],[470,220,64],[430,120,38],[120,170,34],[520,320,40]].map(([x,y,w])=>put(IC.bub,x,y,w)).join(''),
  belly:()=>room+pet(2,'glad',80,130,440)+put(IC.hand,330,300,90)+hs,
  nap:()=>room+'<rect width="600" height="600" fill="#141c55" opacity=".32"/>'+pet(1,'nap',80,130,440)+[[400,230,40],[450,170,54]].map(([x,y,w])=>`<svg x="${x}" y="${y}" width="${w}" height="${w}" viewBox="0 0 30 30"><path d="M6 6H24L6 24H24" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></svg>`).join(''),
  game:()=>`<rect width="600" height="600" fill="#62cbc6"/><rect y="340" width="600" height="260" fill="#e39a5b"/><rect y="330" width="600" height="13" fill="#fff6e2"/><rect x="110" y="30" width="380" height="226" rx="18" fill="#22182c"/><rect x="124" y="44" width="352" height="190" fill="#8fdcff"/><circle cx="200" cy="260" r="0"/><path d="M124 200Q190 140 260 196T400 190T476 180V234H124Z" fill="#a5e07f"/><rect x="124" y="208" width="352" height="26" fill="#4db868"/><ellipse cx="206" cy="150" rx="19" ry="22" fill="#8b5be0"/><circle cx="208" cy="146" r="6" fill="#fff"/><circle cx="221" cy="146" r="6" fill="#fff"/><circle cx="210" cy="146" r="3" fill="#22182c"/><circle cx="223" cy="146" r="3" fill="#22182c"/><rect x="330" y="176" width="34" height="34" fill="#e2672f"/>${put(IC.fun,280,96,44)}${put(IC.fun,385,110,44)}`+put(IC.sofa,-50,190,700,500)+pet(0,'glad',60,205,270),
  walk:()=>`<rect width="600" height="600" fill="#6fbfee"/><circle cx="490" cy="90" r="48" fill="#ffd84a"/>${tree(80,1)}${tree(290,0)}${tree(500,1)}<rect y="380" width="600" height="220" fill="#6cc067"/><rect y="460" width="600" height="90" fill="#f0d49a"/>`+pet(3,'glad',110,150,390)+put(SEE[0][2],60,90,90)+put(SEE[1][2],20,470,90),
  lap:()=>`<rect width="600" height="600" fill="#62cbc6"/><path d="M0 170Q300 60 600 170V600H0Z" fill="#b7486b"/><path d="M0 215Q300 110 600 215V600H0Z" fill="#d9658a"/><path d="M130 600V260Q130 190 205 190T285 260V600ZM310 600V260Q310 190 390 190T470 260V600Z" fill="#3b6fc4"/>`+pet(1,'glad',80,130,440)+hs};
 return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600" width="900" height="900"><style>svg{overflow:visible}.happy,.shut,.dirt,.lids,.yawn,.sweat,.glad .open,.nap .open{display:none}.glad .happy,.nap .shut{display:block}.nap .head{transform:translateY(34px) rotate(7deg);transform-origin:200px 235px}</style>${B[k]()}</svg>`}
const PICS={home:'At home',dinner:'Dinner',play:'Play time',bath:'Bath',belly:'Belly rub',nap:'Nap',game:'Game time',walk:'Walk',lap:'Lap time'},pic=k=>'data:image/svg+xml,'+encodeURIComponent(scene(k));
let won=false,zi=1,prize=0;
function head(t){$('ptl').textContent=t;lastSay=[t];voice(t)}
function sizes(){$('psz').innerHTML=[[2,'4 pieces'],[3,'9 pieces'],[4,'16 pieces']].map(([n,t])=>`<button data-n="${n}" aria-pressed="${S.size==n}">${t}</button>`).join('')}
function puzzle(){reset();won=false;$('puz').hidden=false;$('ppl').hidden=true;$('pch').hidden=false;$('ppl').innerHTML='';sizes();$('pgr').innerHTML=Object.keys(PICS).filter(k=>k!=skip()).map(k=>`<button data-k="${k}"><img alt="" src="${pic(k)}">${PICS[k]}</button>`).join('');head('Pick a picture!');need()}
function leave(){const w=prize;won=false;prize=0;$('puz').hidden=true;lastAct=Date.now();if(w){speak();hop();hearts(6);cheer(2400);let y=care('puzzle');for(let i=1;i<w;i++)care('puzzle');if(!y&&P().p<5)say(`${name()} loves you!`)}else say(`${name()} is happy to see you!`)}
async function cut(k){const n=S.size,src=pic(k),im=new Image();im.src=src;try{await im.decode()}catch{await new Promise(r=>{im.onload=r;setTimeout(r,800)})}if($('puz').hidden)return;
 $('pch').hidden=true;const pl=$('ppl');pl.hidden=false;pl.innerHTML=`<div id="pbd"><img alt="" src="${src}"></div>`;head('Put the pieces back together!');need();
 const W=$('puz').clientWidth,H=$('puz').clientHeight,side=W>H*1.05,bs=Math.floor(side?Math.min(W*.52,H-110):Math.min(W-28,(H-90)*.56)),c=bs/n,m=c*.26,bx=side?W*.05:(W-bs)/2,by=side?(H+64-bs)/2:78,bd=$('pbd');bd.style.cssText=`left:${bx}px;top:${by}px;width:${bs}px;height:${bs}px`;
 const sg=()=>Math.random()<.5?1:-1,V=[...Array(n)].map(()=>[...Array(n)].map(sg)),U=[...Array(n)].map(()=>[...Array(n)].map(sg)),dp=2;let left=n*n;const pcs=[];
 for(let r=0;r<n;r++)for(let q=0;q<n;q++){const e=document.createElement('canvas'),z=c+2*m;e.className='pc';e.width=e.height=z*dp;e.style.width=e.style.height=z+'px';const g=e.getContext('2d');g.scale(dp,dp);
  const ed=(x0,y0,x1,y1,s)=>{const a=x1-x0,b=y1-y0,Q=(t,h)=>[x0+a*t+b*h*s,y0+b*t-a*h*s];if(s){g.lineTo(...Q(.4,0));g.bezierCurveTo(...Q(.47,0),...Q(.28,.24),...Q(.5,.24));g.bezierCurveTo(...Q(.72,.24),...Q(.53,0),...Q(.6,0))}g.lineTo(x1,y1)};
  g.beginPath();g.moveTo(m,m);ed(m,m,m+c,m,r?-U[r-1][q]:0);ed(m+c,m,m+c,m+c,q<n-1?V[r][q]:0);ed(m+c,m+c,m,m+c,r<n-1?U[r][q]:0);ed(m,m+c,m,m,q?-V[r][q-1]:0);g.closePath();
  g.save();g.clip();g.drawImage(im,m-q*c,m-r*c,bs,bs);g.restore();g.lineWidth=2;g.strokeStyle='#fff';g.stroke();
  e.setAttribute('role','img');e.setAttribute('aria-label','Puzzle piece');pcs.push({e,hx:bx+q*c-m,hy:by+r*c-m,z});pl.append(e)}
 const mixd=[...pcs].sort(()=>Math.random()-.5),ax=side?bx+bs+14:8,ay=side?84:by+bs+8,aw=W-ax-8,ah=H-ay-8,cols=n==2?(side?2:4):n==3?(side?3:4):(side?4:6),rows=Math.ceil(n*n/cols),sc=Math.min(1,aw/cols/(c*1.2),ah/rows/(c*1.2));
 mixd.forEach((o,i)=>{const w=aw/cols,h=ah/rows,x=ax+(i%cols+.5)*w-o.z/2,y=ay+((i/cols|0)+.5)*h-o.z/2;o.x=x;o.y=y;const e=o.e,go=(s)=>{e.style.left=o.x+'px';e.style.top=o.y+'px';e.style.transform=`scale(${s})`};go(sc);let d=null;
  e.onpointerdown=v=>{if(o.ok)return;e.setPointerCapture(v.pointerId);d=[v.clientX-o.x,v.clientY-o.y];e.style.zIndex=++zi;go(1);tone('sine',[420,520],.06,.1);A()};
  e.onpointermove=v=>{if(!d)return;o.x=v.clientX-d[0];o.y=v.clientY-d[1];go(1)};
  e.onpointercancel=()=>{d=null};
  e.onpointerup=()=>{if(!d)return;d=null;if(Math.hypot(o.x-o.hx,o.y-o.hy)<c*.38){o.ok=1;o.x=o.hx;o.y=o.hy;go(1);e.style.zIndex=0;e.style.cursor='default';tone('triangle',[660,990],.16,.25);bits(3,o.hx+o.z/2,o.hy+o.z/2,IC.spark,70);
    if(!--left){won=true;prize++;bd.classList.add('won');setTimeout(()=>{pcs.forEach(p=>p.e.remove())},500);chime();speak();for(let i=0;i<4;i++)bits(7,W*(.2+.2*i),H*.6,conf,320);head('You did it! What a great puzzle!');pl.insertAdjacentHTML('beforeend','<div id="pwin"><button id="pmore">Another puzzle</button><button id="pend">All done</button></div>');$('pmore').onclick=puzzle;$('pend').onclick=leave}}
   else{o.x=Math.max(-m,Math.min(W-o.z+m,o.x));o.y=Math.max(60,Math.min(H-o.z+m,o.y));go(o.y>by+bs-c*.5&&!side||side&&o.x>bx+bs-c*.5?sc:1)}}})}
async function hug(){const r=reset(),h=$('arms');h.innerHTML=IC.arms;h.hidden=false;say(`Big hug for ${name()}!`);cls('glad',true);cls('hugged',true);murmur(true);
 if(!calm){const o={duration:550,easing:'cubic-bezier(.3,1.4,.6,1)'};h.querySelector('#armL').animate([{transform:'translate(-190px,120px)'},{transform:'none'}],o);h.querySelector('#armR').animate([{transform:'translate(190px,120px)'},{transform:'none'}],o);
  $('pet').animate([{scale:1,rotate:'0deg'},{scale:1.13,rotate:'-3deg',offset:.18},{scale:1.13,rotate:'3deg',offset:.4},{scale:1.13,rotate:'-3deg',offset:.62},{scale:1.13,rotate:'3deg',offset:.84},{scale:1,rotate:'0deg'}],{duration:3600,easing:'ease-in-out'})}
 for(let i=0;i<6;i++){await wait(560);if(r!=run)return;hearts(3)}
 await wait(240);if(r!=run)return;h.hidden=true;cls('hugged',false);murmur(false);speak();hop();cheer(2000);if(!care('hug')&&P().p<5)say(`${name()} loves you!`)}
function wake(){reset();say(hr()>=5&&hr()<10?`Good morning, ${name()}!`:`${name()} feels all rested!`);speak();hop();hearts(4);cheer(2200);care('nap')}

function open(){const p=P();if(p.p<5)return;reset();$('gift').hidden=true;p.p=p.over||0;p.over=0;const w=WEAR[p.got];if(w){p.wear=p.got++;}save();dress();meter();chime();hop(4);cheer(4000);const W=$('room').clientWidth;for(let i=0;i<4;i++)bits(8,W*(.2+.2*i),$('room').clientHeight*.55,conf,300);say(w?`${name()} got a ${w.n}!`.replace('a sung','sung'):`Party time for ${name()}!`)}

/* ---- touching ---- */
let last,far=0,rubT;
const pet=$('pet');
pet.addEventListener('pointerdown',e=>{last=[e.clientX,e.clientY];far=0;try{pet.setPointerCapture(e.pointerId)}catch{}if(napping)return;cheer(900)});
pet.addEventListener('pointermove',e=>{if(!last||napping)return;const d=Math.hypot(e.clientX-last[0],e.clientY-last[1]);last=[e.clientX,e.clientY];const o=far;far+=d;if(far<25)return;
 if(!busyPet){busyPet=true;say(lying==2?'Hee hee, that tickles!':lying?'Ahhh, a back rub!':S.cur=='cat'?'Purrrrrr...':'Wag wag wag!')}
 murmur(true);cls('glad',true);if((o/80|0)!=(far/80|0))bits(1,e.clientX,e.clientY,heart('#ee3f6b'));lastAct=Date.now();if((o/900|0)!=(far/900|0))care(lying==2?'belly':$('seat').hidden?'stroke':['lap','stroke']);
 clearTimeout(rubT);rubT=setTimeout(rubEnd,900)});
const rubEnd=()=>{busyPet=false;if($('hand').hidden&&$('arms').hidden&&!napping){murmur(false);cheer(900)}};
const lift=()=>{if(!last)return;last=null;if(napping)return wake();if(far<25){speak();hop(1);hearts(2)}};
pet.addEventListener('pointerup',lift);pet.addEventListener('pointercancel',()=>last=null);
$('room').addEventListener('click',e=>{if(e.target.closest('button,#pet,#top'))return;if(napping)wake();else if(playing)toss(e.clientX-$('room').clientWidth/2)});
$('acts').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.m)return menu(b.dataset.m);if(b.dataset.w)return wear(+b.dataset.w);if(b.id=='play'){if(!playing)reset();toss()}else({feed,water,treat,brush,bath,clean,stroke,belly,lie,hug,lap:sit,nap,nip,walk,game,puzzle})[b.id]()});
$('say').onclick=again;$('say').onkeydown=e=>{if(e.key=='Enter'||e.key==' '){e.preventDefault();again()}};$('pick').querySelector('h2').onclick=()=>voice('Choose your pet!');$('rp').onclick=()=>voice(`${name()} is happy and cozy. Come back any time!`);
$('clock').onclick=()=>{const h=hr(),z=h<6||h>=20?'Time for bed!':h<13?'Nap time is at 1.':'Bedtime is at 8.',[a,m]=tell().split(/[: ]/);say(`It's ${tell()}. ${z}`,[`It's ${a}`,m=='00'?"o'clock":m,h<12?'in the morning':h<18?'in the afternoon':'at night',z])};$('pz').onclick=()=>rest(true);$('on').onclick=()=>rest(false);
$('often').onclick=e=>{const b=e.target.closest('button');if(!b)return;S.often=b.dataset.o;if(S.often=='none')unwish();save();for(const x of $('often').children)x.setAttribute('aria-pressed',x==b)};
for(const k of['tv','couch'])$(k).addEventListener('pointerdown',jump);addEventListener('keydown',e=>{if(G&&!popup()&&(e.key==' '||e.key=='ArrowUp')&&!e.target.closest('button')){e.preventDefault();jump()}});
$('pbk').onclick=()=>{!$('ppl').hidden&&!won?puzzle():leave()};$('ptl').onclick=()=>voice(...lastSay);
$('psz').onclick=e=>{const b=e.target.closest('button');if(b){S.size=+b.dataset.n;save();sizes();boing()}};$('pgr').onclick=e=>{const b=e.target.closest('button');if(b)cut(b.dataset.k)};
$('tray').onclick=()=>clean();$('gift').innerHTML=IC.gift;$('gift').onclick=open;
const wear=i=>{const p=P();if(i>=p.got){boing();return say('Fill 5 hearts to get a present!')}p.wear=p.wear==i?-1:i;save();dress();boing();hop(1)};
$('snd').onclick=()=>{S.sound=!S.sound;if(!S.sound){murmur(false);hush()}$('snd').innerHTML=S.sound?IC.on:IC.off;$('snd').setAttribute('aria-pressed',S.sound);save();if(S.sound)speak()};
$('swap').onclick=()=>{reset();unwish();S.home=false;save();choose();voice('Choose your pet!')};

/* ---- choosing ---- */
function choose(){nudge();$('room').hidden=true;$('pick').hidden=false;$('two').innerHTML=['cat','dog'].map(k=>`<button data-k="${k}" aria-pressed="${S.cur==k}">${draw(k,S[k].fur,S[k].wear)}${k=='cat'?'Cat':'Dog'}</button>`).join('');
 $('furs').innerHTML=FUR[S.cur].map((f,i)=>`<button data-f="${i}" aria-label="Fur color ${i+1}" aria-pressed="${P().fur==i}" style="background:${f[0]} linear-gradient(120deg,${f[0]} 50%,${f[1]} 50%)"></button>`).join('');
 $('nm').value=P().name;$('nm').placeholder=DEF[S.cur];need()}
$('two').onclick=e=>{const b=e.target.closest('button');if(!b)return;S.cur=b.dataset.k;choose();speak();$('two').querySelector('[aria-pressed=true] svg').classList.add('glad')};
$('furs').onclick=e=>{const b=e.target.closest('button');if(b){P().fur=+b.dataset.f;choose();boing()}};
$('nm').oninput=()=>{P().name=$('nm').value;save()};
$('nm').onkeydown=e=>{if(e.key=='Enter')$('nm').blur()};
$('go').onclick=()=>home();
document.addEventListener('visibilitychange',()=>{if(document.hidden){murmur(false);hush()}});

/* ---- the tour: rings one real thing at a time and reads the step aloud. The pet's day waits meanwhile ---- */
const TOUR=[['#two','Pick a cat or a dog!'],['#furs,#nm','Choose a color and give your pet a name!'],['#go',"Then tap Let's play!"],
 ['#pet','Rub your pet with your finger. Pets love that!'],['#tabs','These are your menus. Tap one to see what is inside!'],['#btns','Tap a button to do something fun together!'],
 ['#wish','When your pet wants something, a bubble pops up. Help out to get an extra heart!'],['#meter','Fill five hearts to get a present!'],['[data-m=gifts]','Your presents go in here. You can dress up your pet!'],
 ['#clock',"This is your pet's clock. It shows nap time and bedtime!"],['#say','Tap any message to hear it again!'],['#pz','Need a break? Tap pause. Your pet will wait for you!'],['#swap','Tap the little house to choose a different pet!'],
 ['',"That's it! Have fun with your pet!"]],HELLO='Welcome! Do you want me to show you how to play?',ROOM=3;
let ti=-1,tmin=0;
function place(){if($('tour').hidden)return;const sel=ti<0?'':TOUR[ti][0],es=sel?[...document.querySelectorAll(sel)]:[],W=innerWidth,H=innerHeight,g=$('ring'),c=$('card');g.classList.toggle('none',!es.length);
 if(!es.length){g.style.cssText=`left:${W/2}px;top:${H/2}px;width:0;height:0`;c.style.top=Math.max(8,(H-c.offsetHeight)/2)+'px';return}
 const b=es.map(e=>e.getBoundingClientRect()),l=Math.max(3,Math.min(...b.map(r=>r.left))-8),t=Math.max(3,Math.min(...b.map(r=>r.top))-8),r=Math.min(W-3,Math.max(...b.map(r=>r.right))+8),m=Math.min(H-3,Math.max(...b.map(r=>r.bottom))+8),h=c.offsetHeight;
 g.style.cssText=`left:${l}px;top:${t}px;width:${r-l}px;height:${m-t}px`;c.style.top=(m+14+h<H-6?m+14:t-14-h>6?t-14-h:H-h-12)+'px'}
function step(i){ti=i;const hi=i<0,last=i==TOUR.length-1;if(i>=ROOM&&!S.home)home();else if(!hi&&i<ROOM&&S.home){reset();unwish();S.home=false;choose()}
 $('pick').inert=$('room').inert=true;if(S.home){$('wish').innerHTML=icon('hug');$('wish').hidden=TOUR[i]?.[0]!='#wish'}
 const t=hi?HELLO:TOUR[i][1];$('tt').textContent=t;$('dots').innerHTML=hi?'':TOUR.slice(tmin).map((_,k)=>`<i class="${k+tmin==i?'now':''}"></i>`).join('');
 $('tn').textContent=hi?'Show me!':last?"Let's play!":'Next';$('ts').textContent=hi?'Not now':'Skip';$('ts').hidden=last;$('tk').hidden=hi||i<=tmin;
 if(!hi&&TOUR[i][0]&&i<ROOM)document.querySelector(TOUR[i][0]).scrollIntoView({block:'center'});place();requestAnimationFrame(place);if(!hi)voice(t);$('tn').focus({preventScroll:true});need()}
function tour(i){paused=true;if(S.home){reset();unwish()}tmin=S.home?ROOM:0;$('tour').hidden=false;step(i)}
function tourEnd(){hush();S.toured=true;$('tour').hidden=true;$('pick').inert=$('room').inert=false;paused=false;if(S.home){$('wish').hidden=true;lastAct=Date.now();wishEnd=Date.now()-GAP.some+12000;say(`${name()} is happy to see you!`);speak();hop(1);cheer(1500)}save()}
$('tn').onclick=()=>ti<0?step(tmin):ti==TOUR.length-1?tourEnd():step(ti+1);$('tk').onclick=()=>step(ti-1);$('ts').onclick=tourEnd;$('tt').onclick=$('ta').onclick=()=>{hush();talk($('tt').textContent,null,true)}; // asked for, so it speaks with the sound off too
$('ta').innerHTML=Kit.icon('aloud');
/* ---- menus for children and for grown-ups. The game waits while one is open ---- */
const LOOKS={sunny:'Sunny',garden:'Garden',seaside:'Seaside',bedtime:'Bedtime',snow:'Snow',fantastic:'Fantastic'};
let L={look:'sunny',text:'normal',mode:'auto',contrast:false};
const known=(set,k,z)=>typeof k==='string'&&Object.hasOwn(set,k)?k:z,cleanLook=o=>({look:known(LOOKS,o?.look,'sunny'),text:known(TEXTS,o?.text,'normal'),mode:known(MODES,o?.mode,'auto'),contrast:o?.contrast===true});
function paint(){const d=document.documentElement.dataset;d.look=L.look;d.text=L.text;d.mode=L.mode;d.contrast=L.contrast?'high':'';store.set('look',L);document.querySelector('meta[name=theme-color]').content=blendable()}
const blendable=()=>{const c=getComputedStyle($('pick')).backgroundColor;return c.startsWith('rgb')?c:'#62cbc6'};
const quiet=new MutationObserver(()=>{if(popup()){hush();murmur(false)}});for(const d of[Kit.sheet,Kit.feed])quiet.observe(d,{attributeFilter:['open']});
ACTIONS.settings=()=>{kitOpen('Rooms and sound',`<form id="set" data-saved>${looks(LOOKS,L.look)}<h3>Light or dark</h3>${seg('mode',MODES,L.mode)}<label class="field">Game sounds<input type="range" id="vg" min="0" max="100" step="5" value="${S.vg}"></label><label class="field">Voice<input type="range" id="vv" min="0" max="100" step="5" value="${S.vv}"></label></form>`,'Done');allSafe();
 const f=$('set');f.onsubmit=e=>e.preventDefault();f.oninput=e=>{const k=e.target.id;if(k!='vg'&&k!='vv')return;S[k]=+e.target.value;S.sound=true;level();save();$('snd').innerHTML=IC.on;$('snd').setAttribute('aria-pressed',true)};
 f.onchange=e=>{const k=e.target.id;if(e.target.name=='look'||e.target.name=='mode'){L[e.target.name]=e.target.value;paint();boing()}else{hush();level();k=='vg'?speak():voice('This is how loud I am!')}}};
ACTIONS.help=()=>{kitOpen('Help',`<p class="ver" data-read="My happy pet, version ${APP.version}">Version ${APP.version}</p><button class="btn main" type="button" data-do="tour">Show me how to play</button><button class="btn" type="button" data-do="settings">Pick a room</button><button class="btn" type="button" data-do="grown">For grown-ups</button>`);allSafe()};
ACTIONS.tour=()=>{close();$('rest').hidden=true;$('top').inert=$('acts').inert=false;tour(S.home?ROOM:0)};
ACTIONS.grownmenu=()=>{kitOpen('For grown-ups',`<div class="menu">${row('help','Help and privacy','bighelp',APP.version)}${row('gear','Text size and backup','grownset')}${row('talk','Feedback and rating','feedback')}${Vote.mark(row('talk','Vote on ideas','vote'))}${row('share','Share this app','share')}${row('phone','Put it on your phone','install')}${row('news','What’s new','news')}${row('apps','More of our apps','apps')}${row('info','About this app','credits')}</div>`);allSafe()};
ACTIONS.grownset=()=>{kitOpen('Text size and backup',`<form id="set" data-saved><h3>Text</h3>${seg('text',TEXTS,L.text)}${tick('contrast',L.contrast,'High contrast')}<h3>Backup</h3>${backupHtml('both pets, their hearts and presents')}</form>`,'Done');allSafe();
 const f=$('set');f.onsubmit=e=>e.preventDefault();f.onchange=async e=>{const t=e.target;if(t.type!='file'){L[t.name]=t.type=='checkbox'?t.checked:t.value;return paint()}
  const d=await readFile(t);if(!d?.cat||!d.dog){close();return kitToast('That isn’t a My happy pet backup.')}
  if(S.home)reset();S={...S,...take(d),home:false};L=cleanLook(d.look);paint();save();close();$('rest').hidden=true;$('top').inert=$('acts').inert=false;paused=false;unwish();choose();kitToast('Your pets are back.')}};
ACTIONS.bksave=()=>{saveFile({...S,look:L},'my-happy-pet-backup.json');close();kitToast('Backup saved to your downloads.')};
const TOPICS=[
['Taking care of your pet',['Pick a menu at the bottom, then a button. Food, Care, Love and Fun each have different things to do. You can also rub your pet with a finger.','Your pet never gets sick or sad, even if you are away for a long time.']],
['Wishes, hearts and presents',['When your pet wants something, a bubble shows a picture of it. If you wait, the right button wiggles. Granting a wish gives an extra heart. There is no wrong answer.','Five hearts earn a present. Open the Gifts menu to put it on your pet, and tap it again to take it off.','Pause has a setting for how often the pet asks for things: a lot, a little or never.']],
['The clock and sleep',['The clock shows your pet’s own day, which lasts about 16 minutes. Nap time is at 1:00 and bedtime is at 8:00. Time stops when the app is closed or paused.']],
['Games and puzzles',['Under Fun, Game sits you both in the recliner with a jumping game you can’t lose. Puzzle turns pictures of your own pet into jigsaws with 4, 9 or 16 pieces.']],
['Rooms, sound and voice',['The gear on the home screen has six rooms, and separate volumes for game sounds and the voice. Pause has the same button.','Choose System, Light or Dark there too. System matches your phone. The rooms keep their own colors, except Sunny.','The music note turns all sound on or off. Tap any message to hear it again.','The letter A with sound waves on this screen reads it in your phone’s own voice. To change that voice or its speed, use your phone’s text-to-speech settings.']],
['The Back button',['Your phone’s Back button pauses the game, or closes what’s open. In a puzzle or the walkthrough, it goes back a step.','From Pause, or from choosing a pet, press it twice to leave. Nothing is lost.']],
['Feedback',['Tap the speech bubble, or <b>Feedback</b> on Pause. Children can use it too.','It can say which screen and settings you were using. You see it first, and can untick it.','You can add a picture of the screen. It goes only if you tick its box, and tapping it shows all of it first. From Pause, it shows the room. Your pet’s name is covered.']],
Vote.topic('<b>Vote on ideas</b> is in this grown-ups part.'),
['Saving, backups and privacy',['Names, hearts, presents and settings are saved only on this device. There are no accounts, ads or tracking. Clearing the browser’s data erases the pets.','Text size and backup, in this part, can save a backup and bring it back on any phone.','If you send feedback, it includes your stars, your comment, the game’s version and a random number that stays the same for this game on this phone. It also says which screen and settings you were using, unless you untick that. You can add a picture of the screen. It goes only if you tick its box, and your pet’s name is covered. Your name and email aren’t included.',Vote.privacy]],
['Installing and updates',['<button class="btn" type="button" data-do="install">Put it on your phone</button>','When there’s an update, a message says which version you have, which one is ready and the main change. It waits for the home screen or Pause, and installs only when you tap Update now.']]];
ACTIONS.bighelp=()=>{kitHelp(TOPICS);allSafe()};
APP.invite='Try My happy pet, a gentle virtual pet for young children.';
APP.thanks='With thanks to the makers of the Kokoro voice and the Fredoka font. Read aloud icon by Microsoft, from Fluent System Icons.';
APP.busy=()=>(S.home&&!paused)||!$('tour').hidden||popup();
let pend=false;APP.waiting=()=>{pend=true};const nudge=()=>{if(pend){pend=false;Kit.banner()}};
addEventListener('resize',place);$('tour').addEventListener('keydown',e=>{if(e.key=='Escape')tourEnd()});

/* the old address hands the pets over in the link, after the #, so they never pass through a server. Every value is checked */
function arrive(){const m=location.hash.match(/^#pets=([\w-]+)$/);if(!m)return null;history.replaceState(history.state,'',location.pathname+location.search);
 try{const o=JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(m[1].replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0))));return{...take(o),home:!!o.home}}catch{return null}}
/* only known fields and sensible values get in, from the old link or from a backup */
function take(o){const n=(v,a,b,z)=>Number.isInteger(v)&&v>=a&&v<=b?v:z,one=q=>{const got=n(q?.got,0,WEAR.length,0);return{...fresh(),name:String(q?.name??'').replace(/[<>&\u200b]/g,'').slice(0,14),fur:n(q?.fur,0,2,0),got,wear:n(q?.wear,-1,got-1,-1),p:n(q?.p,0,5,0),mess:n(q?.mess,0,3,0)}};
  return{cur:o.cur=='dog'?'dog':'cat',toured:!!o.toured,cat:one(o.cat),dog:one(o.dog),vg:n(o.vg,0,100,70),vv:n(o.vv,0,100,70),size:n(o.size,2,4,3),sound:o.sound!==false,often:['lots','some','none'].includes(o.often)?o.often:'some',t:typeof o.t=='number'&&o.t>=0&&o.t<1e7?o.t:8,napped:n(o.napped,-1,1e6,-1)}}
/* what the device already holds gets the same care, so a damaged part can't stop the game. Everything that makes sense stays exactly as it was, also parts this version doesn't know */
function mend(s){const k=take(s),few=(v,b)=>Number.isInteger(v)&&v>=0&&v<=b?v:0,one=c=>{const was=s[c],o=was&&typeof was=='object'?was:{};return{...fresh(),...o,...k[c],name:typeof o.name=='string'?o.name:'',tum:few(o.tum,2),...('over'in o?{over:few(o.over,2)}:{})}};
 return{...S,...s,...k,home:!!s.home,menu:Object.hasOwn(MENU,s.menu)?s.menu:'food',cat:one('cat'),dog:one('dog')}}
function start(){let s=Saves.read(KEY,x=>x?.cat&&x.dog);
 const from=arrive(),kept=s&&(s.cat?.got||s.dog?.got||s.cat?.p||s.dog?.p||s.cat?.name||s.dog?.name);if(from&&!kept)s=from;
 if(s?.cat&&s?.dog)S=mend(s);S.home?home(false):choose();if(!S.toured)tour(-1);const was=S.ver;delete S.ver;delete S.was;delete S.told;save();L=cleanLook(store.get('look'));paint();Kit.startUpdates(was)}
/* ---- what Feedback can say about the game. Never the pets, their names or anything a child typed ---- */
const screenName=()=>document.querySelector('#ksheet[open] #sheet-title')?.textContent||(!$('tour').hidden?ti<0?'Welcome':`Walkthrough, step ${ti-tmin+1} of ${TOUR.length-tmin}`:!S.home?'Choosing a pet':paused?'Pause':!$('puz').hidden?$('ppl').hidden?'Puzzle pictures':`Puzzle, ${S.size*S.size} pieces`:'Playing');
APP.context=()=>`Screen: ${screenName()}.${S.home&&!$('tv').hidden?' TV game on.':''} Room: ${LOOKS[L.look]}, menus ${MODES[L.mode]}, text ${TEXTS[L.text]}${L.contrast?', high contrast':''}. Sound ${S.sound?`on, game sounds ${S.vg}, voice ${S.vv}`:'off'}. Asks for things: ${{lots:'a lot',some:'a little',none:'never'}[S.often]}.`;
/* The picture for Feedback. Pause is left out, so it shows the game behind it. The kit draws every shape of the pet, also ones inside a part that is hidden now, such as mud or closed eyes. So those are left out for a moment */
APP.picture=()=>{const off=[...document.querySelectorAll('svg g *')].filter(e=>!e.getClientRects().length&&!e.style.display);for(const e of off)e.style.display='none';
 try{return Snapshot.take('#rest, #update, #ktoast, #kfeed, #leave, #backnote, .working, .sr')?Snapshot.data():''}finally{for(const e of off){e.style.removeProperty('display');if(!e.getAttribute('style'))e.removeAttribute('style')}}};
start();Back.start({back:goBack,depth});need();
}
