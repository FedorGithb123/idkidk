'use strict';
// Illustrated classic player identities; uniforms are intentionally era-specific.
const replayPlayers=[
 {name:'Stephen Curry',last:'CURRY',team:'Golden State',kit:['#2459aa','#ffd65b','30'],skin:'#c69268',shadow:'#986644',hair:'curls',beard:'short'},
 {name:'LeBron James',last:'JAMES',team:'Los Angeles',kit:['#edb938','#6b3b91','23'],skin:'#835034',shadow:'#583221',hair:'receding',beard:'full'},
 {name:'Kobe Bryant',last:'BRYANT',team:'Los Angeles',kit:['#613ca0','#ffc640','24'],skin:'#a66b45',shadow:'#76492f',hair:'shaved',beard:'goatee'},
 {name:'Michael Jordan',last:'JORDAN',team:'Chicago',kit:['#b32c3d','#ffffff','23'],skin:'#925a3b',shadow:'#603920',hair:'bald',beard:'none'},
 {name:'Jayson Tatum',last:'TATUM',team:'Boston',kit:['#176b49','#f1f5e8','0'],skin:'#b57c56',shadow:'#83543a',hair:'curls',beard:'full'},
 {name:'Allen Iverson',last:'IVERSON',team:'Philadelphia',kit:['#20232b','#e94b4b','3'],skin:'#a46b48',shadow:'#72452f',hair:'braids',beard:'goatee'}
];
function replayFace(player){
 const {skin,shadow,hair,beard}=player;
 return `<g stroke-linejoin="round">
 <path d="M23 49L21 66Q32 75 44 65L41 49" fill="${shadow}"/>
 <ellipse cx="15" cy="35" rx="4" ry="7" fill="${shadow}"/><ellipse cx="49" cy="35" rx="4" ry="7" fill="${shadow}"/>
 <path d="M16 20Q17 6 32 6Q48 7 49 22L47 44Q43 58 32 60Q20 56 17 43Z" fill="${skin}" stroke="${shadow}" stroke-width=".8"/>
 <path d="M18 23Q21 12 34 11Q24 25 23 39L27 53Q18 48 18 34Z" fill="${shadow}" opacity=".35"/>
 <path d="M37 15Q44 18 44 26" fill="none" stroke="#ffe2ba" stroke-opacity=".24" stroke-width="3" stroke-linecap="round"/>
 ${hair==='curls'?'<path d="M16 24Q10 17 16 13Q12 6 20 7Q21 0 28 4Q34-2 38 4Q45 0 46 8Q54 8 50 17L48 25L44 18Q32 21 21 17Z" fill="#211c19"/><path d="M20 12Q23 7 28 10M31 8Q35 4 38 10M40 12Q46 8 47 15" stroke="#44352b" fill="none" stroke-width="2"/>':hair==='braids'?'<path d="M16 26L16 16Q32-1 48 16L49 28L43 17Q32 9 21 18Z" fill="#201a18"/><path d="M19 18Q32 5 45 18M20 13Q32 1 44 13M23 10Q32 3 41 10" fill="none" stroke="#77553b" stroke-width="1.5"/><path d="M16 21L48 21" stroke="#f1ede1" stroke-width="5"/>':hair==='receding'?'<path d="M16 29L15 19Q16 9 23 9L23 15Q32 12 41 15L42 10Q50 14 50 25L47 31L45 20Q32 15 20 21L19 30Z" fill="#251d18"/>':hair==='shaved'?'<path d="M17 24Q14 8 32 6Q50 8 48 24L44 17Q32 10 21 19Z" fill="#3b2b21" opacity=".65"/>':''}
 <path d="M21 29Q26 26 30 29M35 29Q40 26 44 30" fill="none" stroke="#2b211c" stroke-width="2.1" stroke-linecap="round"/>
 <path d="M21 33Q25 30 29 33Q25 36 21 33M35 33Q39 30 43 33Q39 36 35 33" fill="#e9ddd0"/>
 <circle cx="26" cy="33" r="1.6" fill="#241b16"/><circle cx="40" cy="33" r="1.6" fill="#241b16"/>
 <path d="M33 31L30 41Q33 44 37 41" fill="none" stroke="${shadow}" stroke-width="1.5" stroke-linecap="round"/>
 ${beard==='full'?'<path d="M18 37L23 44L28 43L32 46L37 43L43 44L47 37L46 48Q41 60 32 61Q22 57 18 48Z" fill="#29201b"/><path d="M23 49L26 54M28 51L30 57M36 52L35 57M41 49L39 54" stroke="#5d4030" stroke-width=".8"/>':beard==='short'?'<path d="M19 42Q24 49 28 47L32 49L37 47Q42 47 46 41L44 51Q33 62 22 51Z" fill="#493126" opacity=".8"/>':beard==='goatee'?'<path d="M27 49L38 49L37 57Q32 61 28 56Z" fill="#30221c"/>':''}
 <path d="M27 47Q32 45 38 47" stroke="#3c261e" stroke-width="1.5" fill="none"/>
 <path d="M28 50Q32 52 37 50" stroke="${beard==='none'?shadow:'#c08b69'}" stroke-width="1" fill="none"/>
 </g>`;
}
function shotAnimation(correct,tier){
 const shots=[['Finger roll','Reverse layup','Scooping layup'],['Bank shot','Short floater','Baseline jumper'],['Pull-up jumper','Fadeaway','Elbow jumper'],['Corner three','Step-back three','Catch-and-shoot three'],['Logo three','Deep step-back','Half-court heave']];
 const label=shots[tier][Math.floor(Math.random()*3)];
 const pick=items=>items[Math.floor(Math.random()*items.length)];
 const player=pick(replayPlayers),{kit,skin}=player;
 const uid='shot'+Math.random().toString(36).slice(2);
 const x=[244,196,148,86,36][tier]+Math.floor(Math.random()*18),y=105;
 const apex=[62,36,12,-10,-34][tier];
 const flight=`M ${x} ${y} Q ${(x+335)/2} ${apex} 335 100`;
 const path=correct?'M 335 100 L 335 124 Q 338 172 355 190':'M 335 100 Q 308 65 281 110 Q 251 176 223 190';
 return `<section class="shot-replay ${correct?'shot-made':'shot-missed'}" aria-label="${player.name}, ${label}: ${correct?'made basket':'missed basket'}">
 <div class="shot-caption"><div class="shot-identity"><svg class="shot-portrait" viewBox="0 0 64 80" aria-hidden="true"><rect width="64" height="80" rx="10" fill="${kit[0]}"/><path d="M0 80V71L21 62Q32 71 44 62L64 71V80" fill="${kit[1]}"/>${replayFace(player)}</svg><div><small>${player.team} · #${kit[2]}</small><strong>${player.name}</strong><span>${label}</span></div></div><b>${correct?'GREEN · BUCKET!':'BRICK · MISSED'}</b></div>
 <svg class="shot-court" viewBox="0 0 400 210" aria-hidden="true">
 <defs>
 <linearGradient id="${uid}floor" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#92613d"/><stop offset=".45" stop-color="#d4a976"/><stop offset="1" stop-color="#edc58d"/></linearGradient>
 <linearGradient id="${uid}kit"><stop stop-color="${kit[0]}"/><stop offset=".6" stop-color="${kit[0]}"/><stop offset="1" stop-color="#141923"/></linearGradient>
 <radialGradient id="${uid}light"><stop stop-color="#f5e9b6" stop-opacity=".2"/><stop offset="1" stop-color="#f5e9b6" stop-opacity="0"/></radialGradient>
 <linearGradient id="${uid}shine" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#fff6d8" stop-opacity="0"/><stop offset=".5" stop-color="#fff6d8" stop-opacity=".27"/><stop offset="1" stop-color="#fff6d8" stop-opacity="0"/></linearGradient>
 <radialGradient id="${uid}ball" cx=".3" cy=".25"><stop stop-color="#ffc075"/><stop offset=".65" stop-color="#e68134"/><stop offset="1" stop-color="#93451d"/></radialGradient>
 <pattern id="${uid}wood" width="64" height="12" patternUnits="userSpaceOnUse" patternTransform="skewX(-22)"><rect width="32" height="6" fill="#fff0c0" opacity=".09"/><rect x="32" y="6" width="32" height="6" fill="#6a3415" opacity=".08"/><path d="M0 0H64M0 6H64M0 0V6M32 6V12" fill="none" stroke="#573213" stroke-opacity=".25" stroke-width=".4"/><path d="M2 2Q16 1 29 3M34 9Q44 8 61 10" fill="none" stroke="#77491f" stroke-opacity=".16" stroke-width=".3"/></pattern>
 </defs>
 <rect width="400" height="210" fill="#101722"/>
 <ellipse cx="250" cy="45" rx="200" ry="95" fill="url(#${uid}light)"/>
 <path d="M0 30H400M0 48H400M0 66H400M0 84H400" stroke="#293441" stroke-width="3"/>
 ${Array.from({length:4},(_,row)=>Array.from({length:32},(_,col)=>`<g opacity="${.4+row*.12}"><path d="M${col*13-1} ${43+row*15}q5-10 10 0" fill="${['#5d6673','#6e4a43','#82715a','#335870'][(col+row)%4]}"/><circle cx="${col*13+4}" cy="${34+row*15}" r="2.4" fill="${['#9c7d61','#6c4c39','#bc9271'][(col+row)%3]}"/></g>`).join('')).join('')}
 <path d="M0 6H400" stroke="#7b9eb8" stroke-opacity=".4" stroke-width="2"/>
 ${[35,125,220,310].map(lx=>`<path d="M${lx} 7L${lx-35} 114H${lx+65}Z" fill="url(#${uid}light)" opacity=".25"/><rect x="${lx}" y="5" width="18" height="3" rx="1" fill="#e0eaf1"/>`).join('')}
 <path d="M0 108H400V210H0Z" fill="url(#${uid}floor)"/><path d="M0 108H400V210H0Z" fill="url(#${uid}wood)"/>
 <path d="M0 102H400" stroke="#0b111d" stroke-width="14"/>
 ${[15,115,215].map(px=>`<text x="${px}" y="104" font-size="5" font-weight="bold" fill="#d7e6f0" letter-spacing="2">HOOP FIVE · GAME TIME</text>`).join('')}
 <path d="M282 142L363 137L385 198H277Z" fill="#163f56" fill-opacity=".8"/>
 <path d="M 12 198 H 385 L 361 119 H 96 M 277 198 L 282 142 L 363 137 M282 142C244 143 243 192 277 198 M 70 198 C 81 117 216 111 343 120" fill="none" stroke="#fff3d6" stroke-opacity=".85" stroke-width="1.4"/>
 <path d="M284 141Q319 171 365 137" fill="none" stroke="#fff3d6" stroke-opacity=".4" stroke-dasharray="3 4"/>
 <ellipse cx="165" cy="176" rx="24" ry="11" fill="none" stroke="#6a422b" stroke-opacity=".2" stroke-width="2"/><text x="165" y="179" text-anchor="middle" font-size="9" font-weight="bold" fill="#6a422b" opacity=".25">H5</text>
 <path d="M45 111L174 111L240 209H122Z" fill="url(#${uid}shine)"/>
 <path d="M305 128L348 128L375 200H313Z" fill="url(#${uid}shine)" opacity=".6"/>
 <ellipse cx="${x-5}" cy="195" rx="25" ry="4" fill="#372515" opacity=".35"/>
 <path d="M 366 40 V 192 M 349 43 H 369 V 106 H 349 Z" fill="#bdd9e1" fill-opacity=".16" stroke="#c0ccd4" stroke-width="2"/>
 <path d="M352 78H364V99H352" fill="none" stroke="#f0f1e9" stroke-width="1.5"/>
 <path d="M351 48L366 75M351 54L366 81" stroke="#e1f5ff" stroke-opacity=".22" stroke-width="2"/>
 <rect x="351" y="30" width="21" height="11" rx="2" fill="#090d12" stroke="#3d4d5a" stroke-width="1"/><text x="361.5" y="38.5" text-anchor="middle" font-family="monospace" font-size="8" fill="#ff624d">${correct?'24':'00'}</text>
 <path d="M358 192H380" stroke="#151f2b" stroke-width="8" stroke-linecap="round"/>
 <path class="shot-net" d="M 322 104 L 326 125 H 345 L 349 104 M 326 105 L 342 125 M 343 105 L 329 125" fill="none" stroke="#e1e5d8" stroke-width="1.5"/>
 <path class="shot-net" d="M321 104L329 126M328 105L335 126M335 105L341 126M342 104L346 123M324 111H348M325 117H347M327 123H345" fill="none" stroke="#ecf0eb" stroke-opacity=".7" stroke-width=".65"/>
 <ellipse class="shot-rim" cx="335" cy="101" rx="16" ry="4" fill="none" stroke="#f89542" stroke-width="3"/>
 <path d="${flight}" fill="none" stroke="${correct?'#a4ee79':'#ed8269'}" stroke-opacity=".25" stroke-width="2" stroke-dasharray="3 6"/>
 <g transform="translate(${x} 105) scale(.76)">
 <g class="shot-athlete">
 <path d="M-22 80L-30 96L-31 109 M-9 80L2 94L9 109" fill="none" stroke="${skin}" stroke-width="9" stroke-linecap="round"/>
 <path d="M-31 103L-32 111 M7 103L10 111" stroke="#eee9db" stroke-width="7"/>
 <path d="M-36 109Q-29 108-24 113L-20 117H-39Z M5 109Q12 107 17 113L21 117H3Z" fill="${kit[2]==='30'?'#f5f3df':kit[1]}" stroke="#20252b" stroke-width="1.2"/>
 <path d="M-38 116H-20 M3 116H21" stroke="#fff" stroke-width="2"/>
 <path d="M-29 65L-6 65L-2 86L-15 88L-18 77L-20 88L-33 84Z" fill="${kit[0]}" stroke="#161c23" stroke-width="1.2"/>
 <path d="M-29 68L-31 81 M-7 68L-4 83" stroke="${kit[1]}" stroke-width="3"/>
 <path d="M-27 42Q-34 31-31 21L-17 7 M-8 44Q-1 32-4 18L-1 2" stroke="#302720" stroke-opacity=".3" stroke-width="9" fill="none" stroke-linecap="round"/>
 <path d="M-27 42Q-34 31-31 21L-17 7 M-8 44Q-1 32-4 18L-1 2" stroke="${skin}" stroke-width="7" fill="none" stroke-linecap="round"/>
 <path d="M-17 7L-11 5 M-1 2L5 4" stroke="${skin}" stroke-width="4" stroke-linecap="round"/>
 <path d="M-30 39L-24 36L-12 36L-6 42L-8 69Q-20 73-30 67Z" fill="url(#${uid}kit)" stroke="#1b212b" stroke-width="1"/>
 <path d="M-27 38Q-19 49-11 38 M-30 42L-29 63" fill="none" stroke="${kit[1]}" stroke-width="2"/>
 <text x="-19" y="53" text-anchor="middle" fill="${kit[1]}" font-family="Arial,sans-serif" font-size="3.4" font-weight="bold">${player.last}</text>
 <text x="-19" y="65" text-anchor="middle" fill="${kit[1]}" font-family="Arial,sans-serif" font-size="11" font-weight="bold">${kit[2]}</text>
 <g transform="translate(-31 7) scale(.39)">${replayFace(player)}</g>
 <path d="M-2 17L-3 26" stroke="${kit[1]}" stroke-width="7"/>
 </g>
 </g>
 <g class="shot-ball">
 <g><animateMotion id="${uid}flight" dur="1s" path="${flight}" fill="freeze" calcMode="linear"/>
 <animateMotion id="shotContact" begin="${uid}flight.end" dur=".55s" path="${path}" fill="freeze" calcMode="linear"/>
 <circle r="8" fill="url(#${uid}ball)" stroke="#452619" stroke-width="1.1"/>
 <path d="M -8 0 H 8 M 0 -8 V 8 M -5 -6 Q 4 0 -5 6 M 5 -6 Q -4 0 5 6" fill="none" stroke="#452619" stroke-width="1"/>
 </g></g>
 <circle class="shot-flash" cx="335" cy="102" r="24" fill="none" stroke="${correct?'#a4ee79':'#ed8269'}" stroke-width="3"/>
 <text class="shot-verdict" x="200" y="70" text-anchor="middle" fill="${correct?'#a4ee79':'#ed8269'}">${correct?'SWISH!':'CLANK!'}</text>
 </svg></section>`;
}

// Historical facts remain fixed; each EST date deterministically selects one per tier.
const legacyBank=[
[
['Which team did Michael Jordan lead to six NBA championships?',['Chicago Bulls','Boston Celtics','Los Angeles Lakers','Miami Heat'],0,'Jordan won six titles with Chicago: 1991–1993 and 1996–1998.'],
['Which NBA team plays its home games at Madison Square Garden?',['Brooklyn Nets','New York Knicks','Boston Celtics','Chicago Bulls'],1,'Madison Square Garden has been the Knicks’ home since 1968.'],
['What is the maximum value of a single made field goal in the NBA?',['1 point','2 points','3 points','4 points'],2,'A basket made from beyond the three-point line is worth three points.'],
['Which player is famously nicknamed “King James”?',['James Harden','LeBron James','James Worthy','James Jones'],1,'LeBron James has been known as King James since his high-school years.'],
['How many players per team are on the court during normal NBA play?',['4','5','6','7'],1,'Each team fields five players at a time.'],
['Which team selected Kobe Bryant before trading him to the Lakers in 1996?',['Charlotte Hornets','Miami Heat','Phoenix Suns','Utah Jazz'],0,'Charlotte drafted Bryant 13th overall, then traded him for Vlade Divac.'],
['What color is a traditional basketball?',['Blue','Green','Orange','White'],2,'The traditional leather basketball is orange-brown.']
],
[
['Which franchise won the 2016 NBA Finals after trailing 3–1?',['Golden State Warriors','Cleveland Cavaliers','San Antonio Spurs','Miami Heat'],1,'Cleveland became the first team to overcome a 3–1 deficit in the NBA Finals.'],
['Who was named NBA MVP for the 2010–11 season?',['LeBron James','Kevin Durant','Derrick Rose','Kobe Bryant'],2,'At age 22, Derrick Rose became the youngest NBA MVP.'],
['Which team won the 2023 NBA championship?',['Denver Nuggets','Miami Heat','Boston Celtics','Milwaukee Bucks'],0,'Denver defeated Miami in five games for the franchise’s first NBA title.'],
['Who scored 81 points against Toronto in January 2006?',['Allen Iverson','Kobe Bryant','Tracy McGrady','Vince Carter'],1,'Bryant scored 81 in a 122–104 Lakers win on January 22, 2006.'],
['Which player was nicknamed “The Big Fundamental”?',['Shaquille O’Neal','Tim Duncan','Kevin Garnett','Dirk Nowitzki'],1,'Tim Duncan’s nickname reflected his precise, fundamentally sound game.'],
['Which team drafted Stephen Curry in 2009?',['Minnesota Timberwolves','New York Knicks','Golden State Warriors','Sacramento Kings'],2,'Golden State selected Curry seventh overall in 2009.'],
['Who won the 2011 NBA Finals MVP award?',['Dirk Nowitzki','Dwyane Wade','Jason Kidd','LeBron James'],0,'Nowitzki led Dallas past Miami in six games.']
],
[
['Which player recorded a quadruple-double for San Antonio in February 1994?',['Tim Duncan','David Robinson','Dennis Rodman','Sean Elliott'],1,'Robinson recorded 34 points, 10 rebounds, 10 assists and 10 blocks against Detroit.'],
['Who was the first unanimous MVP in NBA history?',['Michael Jordan','LeBron James','Stephen Curry','Shaquille O’Neal'],2,'Curry received every first-place vote for the 2015–16 award.'],
['Which team ended the Lakers’ 33-game winning streak in January 1972?',['Boston Celtics','Milwaukee Bucks','New York Knicks','Chicago Bulls'],1,'Kareem Abdul-Jabbar and Milwaukee ended the streak on January 9, 1972.'],
['Who was the first European-born player to win NBA MVP?',['Pau Gasol','Tony Parker','Dirk Nowitzki','Dražen Petrović'],2,'Germany’s Dirk Nowitzki won the 2006–07 MVP award.'],
['Which player won both MVP and Defensive Player of the Year in 1994?',['Michael Jordan','Hakeem Olajuwon','David Robinson','Scottie Pippen'],1,'Olajuwon also won the championship and Finals MVP that season.'],
['Which franchise originally drafted Scottie Pippen in 1987?',['Chicago Bulls','Seattle SuperSonics','Portland Trail Blazers','Houston Rockets'],1,'Seattle selected Pippen fifth, then traded him to Chicago on draft night.'],
['Who won the first NBA three-point contest in 1986?',['Craig Hodges','Dale Ellis','Larry Bird','Mark Price'],2,'Bird won the inaugural contest and the following two editions.']
],
[
['Who was the NBA Finals MVP in 1979?',['Dennis Johnson','Gus Williams','Jack Sikma','Elvin Hayes'],0,'Dennis Johnson won Finals MVP as Seattle defeated Washington.'],
['Which player was selected immediately before Michael Jordan in the 1984 draft?',['Hakeem Olajuwon','Sam Bowie','Charles Barkley','Sam Perkins'],1,'Portland selected Sam Bowie second; Chicago selected Jordan third.'],
['Which player scored the first basket in BAA history in 1946?',['George Mikan','Joe Fulks','Ossie Schectman','Dolph Schayes'],2,'New York’s Ossie Schectman scored first against the Toronto Huskies.'],
['Who was the first guard to win NBA Defensive Player of the Year?',['Michael Jordan','Sidney Moncrief','Gary Payton','Alvin Robertson'],1,'Moncrief won the inaugural award for the 1982–83 season.'],
['Which team drafted Dirk Nowitzki in 1998 before trading him to Dallas?',['Milwaukee Bucks','Boston Celtics','Phoenix Suns','Indiana Pacers'],0,'Milwaukee selected Nowitzki ninth overall before the draft-night trade.'],
['Which player won the 1997 NBA Sixth Man of the Year award?',['Toni Kukoč','John Starks','Dell Curry','Danny Manning'],1,'John Starks won as a member of the New York Knicks.'],
['Which team won the final ABA championship in 1976?',['Indiana Pacers','New York Nets','Denver Nuggets','Kentucky Colonels'],1,'Julius Erving led the New York Nets past Denver in six games.']
],
[
['Who is the only player to win Finals MVP while on the losing team in the 1969 Finals?',['Wilt Chamberlain','Jerry West','Elgin Baylor','John Havlicek'],1,'Jerry West won the inaugural Finals MVP award despite the Lakers losing to Boston.'],
['Who recorded the first officially recognized NBA quadruple-double?',['Alvin Robertson','Nate Thurmond','Hakeem Olajuwon','David Robinson'],1,'Thurmond recorded 22 points, 14 rebounds, 13 assists and 12 blocks on October 18, 1974.'],
['Which player won NBA MVP as a rookie in the 1968–69 season?',['Kareem Abdul-Jabbar','Wes Unseld','Elvin Hayes','Dave Cowens'],1,'Baltimore’s Wes Unseld won both Rookie of the Year and MVP in 1969.'],
['Who scored 73 points for Denver against Detroit in April 1978?',['David Thompson','Alex English','Dan Issel','George Gervin'],0,'Thompson scored 73 on April 9, 1978, during a close scoring-title race with Gervin.'],
['Which player was the first NBA draft pick in 1950?',['Bob Cousy','Chuck Share','Paul Arizin','Bill Sharman'],1,'Boston selected Chuck Share first overall; Cousy was selected third by Tri-Cities.'],
['Who coached the Portland Trail Blazers to their 1977 championship?',['Jack Ramsay','Lenny Wilkens','Rick Adelman','Jack McKinney'],0,'Jack Ramsay coached Portland to its first title in his first season with the team.'],
['Which player was nicknamed “Mr. Mean” during his NBA career?',['Rick Mahorn','Larry Smith','Charles Oakley','Xavier McDaniel'],1,'Larry Smith, known for his rebounding, was nicknamed Mr. Mean.']
]
];
const bank=yearQuestionBank;
const levels=['Rookie','Starter','All-Star','MVP','Legend'];
const $=id=>document.getElementById(id);const dayMs=86400000;
// EST is UTC−05:00 year-round, as requested.
const estOffsetMs=5*3600000;
function quizDay(now=Date.now()){return new Date(now-estOffsetMs).toISOString().slice(0,10)}
function countdownText(now=Date.now()){const seconds=Math.ceil((dayMs-(now-estOffsetMs)%dayMs)/1000);return [Math.floor(seconds/3600),Math.floor(seconds%3600/60),seconds%60].map(v=>String(v).padStart(2,"0")).join(":")}
let day,questions,state,stats,selected=null,mode="daily",view="home",homeDay;
const archiveStart="2026-10-14";
const practicePools={easy:[...legacyBank[0],...bank[0]],medium:[...legacyBank[1],...legacyBank[2],...bank[1],...bank[2]],hard:[...legacyBank[3],...legacyBank[4],...bank[3],...bank[4]]};
const yearScheduleStart='2026-10-20';
function dailyQuestionsFor(date){
 const n=Math.floor(Date.parse(date)/dayMs);
 if(date<yearScheduleStart)return legacyBank.map((pool,tier)=>pool[((n+Math.floor(n/Math.pow(7,tier+1))+tier*3)%pool.length+pool.length)%pool.length]);
 const offset=Math.floor((Date.parse(date)-Date.parse(yearScheduleStart))/dayMs);
 return bank.map(pool=>pool[((offset%pool.length)+pool.length)%pool.length]);
}
function gameKey(){return mode==="daily"||mode==="archive"?"hoop5:"+day:"hoop5:practice:"+mode}
function modeLabel(){return mode==="daily"?"Daily challenge":mode==="archive"?"Archive · "+day:mode[0].toUpperCase()+mode.slice(1)+" practice"}
function gameLevels(){return practicePools[mode]?Array(5).fill(mode.toUpperCase()):levels}
function shuffle(pool){const copy=[...pool];for(let i=copy.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[copy[i],copy[j]]=[copy[j],copy[i]]}return copy.slice(0,5)}
function read(key,fallback){try{return JSON.parse(localStorage.getItem(key))||fallback}catch{return fallback}}
function save(){try{localStorage.setItem(gameKey(),JSON.stringify(state));localStorage.setItem('hoop5:stats',JSON.stringify(stats))}catch{}}
const questionLimitMs=15000;
// Original arcade-style cues, synthesized locally without audio downloads.
let answerAudio;
async function prepareAnswerAudio(){
 try{
  const AudioContext=globalThis.AudioContext||globalThis.webkitAudioContext;
  if(!AudioContext)return;
  if(!answerAudio)answerAudio=new AudioContext();
  if(answerAudio.state!=='running')await answerAudio.resume();
 }catch{}
}
async function playAnswerSound(correct){
 try{
  await prepareAnswerAudio();if(!answerAudio||answerAudio.state!=='running')return;
  const ctx=answerAudio,t=ctx.currentTime;
  function tone(frequency,start,duration,volume,type='sine',endFrequency=frequency){
   const oscillator=ctx.createOscillator(),gain=ctx.createGain();
   oscillator.type=type;oscillator.frequency.setValueAtTime(frequency,start);
   oscillator.frequency.exponentialRampToValueAtTime(endFrequency,start+duration);
   gain.gain.setValueAtTime(0,start);gain.gain.linearRampToValueAtTime(volume,start+0.005);
   gain.gain.exponentialRampToValueAtTime(0.001,start+duration);
   oscillator.connect(gain);gain.connect(ctx.destination);
   oscillator.start(start);oscillator.stop(start+duration+0.02);
   oscillator.onended=()=>{oscillator.disconnect();gain.disconnect()};
  }
  if(correct){
   // Bright rising shimmer for a green release.
   tone(1046.5,t,0.18,0.13,'sine',1568);
   tone(1568,t+0.07,0.4,0.12);tone(2093,t+0.1,0.45,0.07);
  }else{
   // Low basketball thud plus a short metallic rim rattle.
   tone(180,t,0.22,0.22,'sine',48);
   [0,0.045,0.095].forEach((delay,i)=>{
    tone(420-i*35,t+delay,0.1,0.07,'triangle',290);
    tone(1160-i*80,t+delay,0.065,0.035,'square',760);
   });
  }
 }catch{/* Audio must never interrupt an answer or its saved progress. */}
}
document.addEventListener('pointerdown',prepareAnswerAudio);
document.addEventListener('keydown',prepareAnswerAudio);
function syncShotSound(correct){
 const contact=$('shotContact');if(!contact)return;
 const replayState=state,replayIndex=state.index;
 prepareAnswerAudio();
 // Listen to the ball's actual rim-contact frame, rather than a separate timer.
 contact.addEventListener('beginEvent',()=>{
  if(state!==replayState||state.index!==replayIndex||view!=='game'||document.hidden)return;
  document.querySelector('.shot-replay')?.classList.add('shot-landed');
  playAnswerSound(correct);
 },{once:true});
}
const ownerKeyHash='df26b1efd4b0b085aee5f693f547d9d3d1266d667c19bd6bda2e440692ee38ab';
let ownerUnlocked=false;
function ensureQuestionDeadline(){
 if(!state||state.index>=5||state.answers[state.index]!==undefined)return;
 if(!Array.isArray(state.deadlines))state.deadlines=[];
 if(!Number.isFinite(state.deadlines[state.index])){state.deadlines[state.index]=Date.now()+questionLimitMs;save()}
 if(Date.now()>=state.deadlines[state.index]){state.answers[state.index]=-1;selected=null;save();if(mode==='archive')updateArchive()}
}
function shotClockDigits(value){
 const digits=['abcdef','bc','abged','abgcd','fgbc','afgcd','afgecd','abc','abcdefg','abcdfg'];
 const paths={a:'5,2 19,2 22,5 19,8 5,8 2,5',b:'20,9 23,6 25,9 25,19 22,22 19,19 19,12',c:'22,24 25,27 25,37 22,40 19,37 19,27',d:'5,38 19,38 22,41 19,44 5,44 2,41',e:'1,27 4,24 7,27 7,37 4,40 1,37',f:'1,9 4,6 7,9 7,19 4,22 1,19',g:'5,20 19,20 22,23 19,26 5,26 2,23'};
 return '<svg viewBox="0 0 62 48" aria-hidden="true" focusable="false">'+value.split('').map((digit,i)=>'<g transform="translate('+(i*31+2)+' 1)">'+Object.entries(paths).map(([segment,points])=>'<polygon points="'+points+'" fill="'+(digits[Number(digit)].includes(segment)?'currentColor':'#301010')+'"/>').join('')+'</g>').join('')+'</svg>';
}
function updateQuestionClock(){
 if(!state||state.index>=5)return;
 const wasUnanswered=state.answers[state.index]===undefined;
 ensureQuestionDeadline();
 if(wasUnanswered&&state.answers[state.index]!==undefined){render();return}
 const timer=$('questionTimer');if(!timer)return;
 const remaining=state.answers[state.index]===undefined?Math.max(0,Math.ceil((state.deadlines[state.index]-Date.now())/1000)):state.answers[state.index]===-1?0:Math.max(0,Math.ceil(((state.deadlines||[])[state.index]-Date.now())/1000)||0);
 const label=state.answers[state.index]===-1?'00':state.answers[state.index]!==undefined?'Locked in':String(remaining).padStart(2,'0');
 if(timer.dataset.value!==label){timer.dataset.value=label;timer.textContent=label;if(/^\d{2}$/.test(label))timer.innerHTML='<span class="clock-readable">'+label+'</span>'+shotClockDigits(label);timer.classList.toggle('settled',label==='Locked in')}
 timer.classList.toggle('urgent',state.answers[state.index]===undefined&&remaining<=5);
 const fraction=state.answers[state.index]===undefined?Math.max(0,Math.min(1,(state.deadlines[state.index]-Date.now())/questionLimitMs)):0;
 const bar=$('questionTimerBar');if(bar)bar.style.transform='scaleX('+fraction+')';
}
async function unlockOwner(key){
 try{const digest=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(key.trim()));const hash=Array.from(new Uint8Array(digest),b=>b.toString(16).padStart(2,'0')).join('');ownerUnlocked=hash===ownerKeyHash;return ownerUnlocked}catch{return false}
}
function undoDailyResult(){
 if(mode!=='daily'||!state.recorded)return;
 if(state.statsBeforeDaily)stats=state.statsBeforeDaily;
 else{
  stats.played=Math.max(0,stats.played-1);stats.total=Math.max(0,stats.total-score());
  if(stats.last===day){const yesterday=new Date(Date.parse(day)-dayMs).toISOString().slice(0,10),prior=read('hoop5:'+yesterday,null);stats.last=prior&&prior.recorded?yesterday:null;stats.streak=stats.last?Math.max(0,stats.streak-1):0}
 }
 state.recorded=false;delete state.statsBeforeDaily;
}
function ownerResetFrom(index){
 if(!state||!ownerUnlocked||!Number.isInteger(index)||index<0||index>Math.min(state.index,4))return false;
 if(mode==='daily'&&day!==quizDay()){setup();return false}
 undoDailyResult();state.answers=state.answers.slice(0,index);state.index=index;state.deadlines=(state.deadlines||[]).slice(0,index);selected=null;save();updateArchive();showGame();render();return true;
}
function showOwnerControls(){
 if(!state){modal('<h2>Owner controls</h2><p>Start or resume a quiz first, then return Home to reset it.</p>');return}
 if(!ownerUnlocked){
  modal('<h2>Owner controls</h2><p>Enter your private owner key to reset questions on this browser.</p><form id="ownerForm"><label for="ownerKey">Owner key</label><input id="ownerKey" type="password" autocomplete="off" required><button class="primary" type="submit">Unlock resets</button><p id="ownerError" role="status"></p></form>');
  $('ownerForm').onsubmit=async e=>{e.preventDefault();const ok=await unlockOwner($('ownerKey').value);$('ownerKey').value='';if(ok)showOwnerControls();else $('ownerError').textContent='Key not recognized. Check your private OWNER-KEY.txt file.'};return;
 }
 modal('<h2>Owner controls</h2><p>Reset the active quiz from a question of your choice. That answer and all later answers will be cleared, with a fresh 15-second timer. Earlier answers stay saved.</p><label for="resetQuestion">Start again from</label><select id="resetQuestion">'+Array.from({length:Math.min(state.index+1,5)},(_,i)=>'<option value="'+i+'" '+(i===Math.min(state.index,4)?'selected':'')+'>Question '+(i+1)+'</option>').join('')+'</select><div class="owner-actions"><button class="primary" id="resetOne">Reset from this question</button><button class="secondary" id="resetAll">Reset entire quiz</button><button class="secondary" id="lockOwner">Lock owner controls</button></div><p>These controls change only this browser’s saved progress.</p>');
 $('resetOne').onclick=()=>{if(ownerResetFrom(Number($('resetQuestion').value)))$('modal').close()};$('resetAll').onclick=()=>{if(ownerResetFrom(0))$('modal').close()};$('lockOwner').onclick=()=>{ownerUnlocked=false;$('modal').close()};
}
function showGame(){view='game';$('homeView').hidden=true;$('gameView').hidden=false;$('homeNav').hidden=true;$('gameMode').focus?.()}
function updateHome(){
 stats=read('hoop5:stats',{played:0,total:0,streak:0,last:null});updateStats();
 const today=quizDay();homeDay=today;const daily=read('hoop5:'+today,null);
 $('dailyPlay').textContent=daily&&daily.index>=5?'View today’s results →':daily&&(daily.answers.length||daily.deadlines)?'Continue daily challenge →':'Play daily challenge →';
 $('edition').textContent='DAILY CHALLENGE';$('date').textContent=new Date(today+'T12:00:00Z').toLocaleDateString('en-US',{month:'long',day:'numeric',year:'numeric',timeZone:'UTC'});
}
function showHome(){
 view='home';$('homeView').hidden=false;$('gameView').hidden=true;$('homeNav').hidden=false;
 $('archivePanel').hidden=true;$('archiveToggle').setAttribute('aria-expanded','false');
 if(!state)day=quizDay();updateHome();updateArchive();$('homeTitle').focus?.();
}
function setup(nextMode='daily',date=quizDay(),fresh=false){
 if(!['daily','archive','easy','medium','hard'].includes(nextMode))return;
 if(nextMode==='archive'&&(!/^\d{4}-\d{2}-\d{2}$/.test(date)||date<archiveStart||date>=quizDay()||!Number.isFinite(Date.parse(date))||new Date(date).toISOString().slice(0,10)!==date))return;
 mode=nextMode;day=mode==='archive'?date:quizDay();const n=Math.floor(Date.parse(day)/dayMs);
 state=fresh?{answers:[],index:0,recorded:false}:read(gameKey(),{answers:[],index:0,recorded:false});
 if(practicePools[mode]){if(!state.practiceQuestions)state.practiceQuestions=shuffle(practicePools[mode]);questions=state.practiceQuestions}
 else questions=dailyQuestionsFor(day);
 stats=read('hoop5:stats',{played:0,total:0,streak:0,last:null});selected=null;
 $('edition').textContent=modeLabel().toUpperCase();$('date').textContent=new Date(day+'T12:00:00Z').toLocaleDateString('en-US',{month:'long',day:'numeric',year:'numeric',timeZone:'UTC'});
 $('gameMode').textContent=modeLabel();$('gameNote').textContent=mode==='daily'?'Five levels. One daily score.':mode==='archive'?'Past daily quiz · saved separately from today’s streak.':'Five questions at your chosen level · play as often as you like.';
 document.querySelectorAll('[data-mode]').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.mode===mode)));
 showGame();updateArchive();save();render();
}
function updateArchive(){const yesterday=new Date(Date.parse(quizDay())-dayMs).toISOString().slice(0,10);$('archiveDate').min=archiveStart;$('archiveDate').max=yesterday;$('archiveDate').value=mode==='archive'?day:yesterday;const days=[];for(let d=yesterday;d>=archiveStart&&days.length<14;d=new Date(Date.parse(d)-dayMs).toISOString().slice(0,10))days.push(d);$('archiveList').innerHTML=days.map(d=>{const past=read('hoop5:'+d,null),label=past?(past.index===5?past.answers.filter((a,i)=>a===dailyQuestionsFor(d)[i][2]).length+'/5 · Completed':'In progress'):'Not played';return '<button class="archive-day" data-date="'+d+'" aria-pressed="'+(mode==='archive'&&day===d)+'"><b>'+new Date(d+'T12:00:00Z').toLocaleDateString('en-US',{month:'short',day:'numeric',timeZone:'UTC'})+'</b><small>'+label+'</small></button>'}).join('');document.querySelectorAll('[data-date]').forEach(b=>b.onclick=()=>setup('archive',b.dataset.date))}
function updateStats(){$('played').textContent=stats.played;$('average').textContent=stats.played?(stats.total/stats.played).toFixed(1)+'/5':'—';const distance=stats.last?(Date.parse(quizDay())-Date.parse(stats.last))/dayMs:Infinity;$('streak').innerHTML=(distance<=1?stats.streak:0)+'<span style="font-size:16px;color:var(--orange)"> ↟</span>'}
function render(){ensureQuestionDeadline();updateStats();$('steps').innerHTML=gameLevels().map((l,i)=>`<div class="step ${i===state.index?'active':''} ${state.answers[i]!==undefined?(state.answers[i]===questions[i][2]?'correct':'wrong'):''}"><i>${state.answers[i]!==undefined?(state.answers[i]===questions[i][2]?'✓':'×'):i+1}</i><span>${l.toUpperCase()}</span></div>`).join('');if(state.index>=5){results();return}const i=state.index,q=questions[i],answered=state.answers[i]!==undefined;$('question').innerHTML=`<div class="qmeta"><span>QUESTION ${i+1} OF 5</span><span class="difficulty">${'▮'.repeat(practicePools[mode]?({easy:1,medium:3,hard:5}[mode]):i+1)} ${gameLevels()[i].toUpperCase()}</span></div><div class="shot-clock"><span>SHOT CLOCK</span><strong id="questionTimer" role="timer" aria-label="Time remaining for this question"></strong></div><div class="shot-track" aria-hidden="true"><div id="questionTimerBar"></div></div><h2>${q[0]}</h2><div class="options">${q[1].map((a,j)=>`<button class="option ${selected===j?'selected':''} ${answered&&j===q[2]?'right':''} ${answered&&j===state.answers[i]&&j!==q[2]?'wrong':''}" data-choice="${j}" ${answered?'disabled':''}><span class="letter">${'ABCD'[j]}</span>${a}</button>`).join('')}</div>${answered?`${shotAnimation(state.answers[i]===q[2],practicePools[mode]?({easy:0,medium:2,hard:4}[mode]):i)}<div class="feedback" role="status"><b>${state.answers[i]===-1?'Time’s up.':state.answers[i]===q[2]?'Nothing but net.':'Off the rim.'}</b> ${q[3]}${q[4]?'<a class="fact-source" href="https://www.kaggle.com/datasets/justinas/nba-players-data" target="_blank" rel="noopener noreferrer">Historical stats source ↗</a>':''}</div>`:''}<div class="gamefooter"><span class="hint">${answered?'✓ Answer locked in':'◉ One shot. Make it count.'}</span><button class="primary" id="submit" ${!answered&&selected===null?'disabled':''}>${answered?(i===4?'See my results':'Next question'):'Lock in answer'} <span style="margin-left:16px">→</span></button></div>`;if(answered)syncShotSound(state.answers[i]===q[2]);document.querySelectorAll('[data-choice]').forEach(b=>b.onclick=()=>{ensureQuestionDeadline();if(state.answers[i]!==undefined){render();return}selected=Number(b.dataset.choice);render()});updateQuestionClock();$('submit').onclick=()=>{if(!answered){ensureQuestionDeadline();if(state.answers[i]!==undefined){render();return}}if(answered){state.index++;selected=null;if(state.index===5)record()}else if(selected!==null){state.answers[i]=selected}save();if(mode==="archive")updateArchive();render()}}
function score(){return state.answers.filter((a,i)=>a===questions[i][2]).length}
function record(){if(mode!=="daily"||state.recorded)return;state.statsBeforeDaily=JSON.parse(JSON.stringify(stats));const yesterday=new Date(Date.parse(day)-dayMs).toISOString().slice(0,10);stats.streak=stats.last===yesterday?stats.streak+1:1;stats.last=day;stats.played++;stats.total+=score();state.recorded=true}
function results(){const s=score();$('question').innerHTML=`<div class="result"><div class="eyebrow" style="justify-content:center">FINAL BUZZER</div><h2>${['Back to the practice court.','Keep putting up shots.','You know the game.','A solid starting five.','All-Star performance.','Certified hoops legend.'][s]}</h2><div class="score">${s}<span style="font-size:32px;color:var(--muted)"> / 5</span></div><div class="tiles" aria-label="${s} out of 5 correct">${state.answers.map((a,i)=>a===questions[i][2]?'🟩':'🟥').join('')}</div><p class="sub" style="font-size:13px;margin-bottom:24px">${mode==="daily"?"Your daily game is in the books.<br>A new five drops at midnight EST.":mode==="archive"?"Archive quiz complete. Pick another date to keep playing.":"Practice complete. Try another five or choose a different level."}</p>${mode==="daily"?`<div class="replay-timer"><span>Play again in</span><strong class="tomorrow" id="resultCountdown" role="timer" aria-label="Time until the next daily quiz">${countdownText()}</strong><small>New questions at 12:00 AM EST</small></div>`:`<button class="primary" id="playMore" style="margin-bottom:16px">${mode==="archive"?"Replay this date →":"Play another five →"}</button><br>`}<button class="primary" id="share">Share my score ↗</button><p id="shareStatus" role="status" style="font-size:12px;color:var(--muted)"></p><div id="shareFallback"></div></div>`;if(mode!=="daily")$("playMore").onclick=()=>{setup(mode,mode==="archive"?day:quizDay(),true)};$('share').onclick=async()=>{const text=`HOOP FIVE · ${modeLabel()} · ${day}\n${score()}/5 ${state.answers.map((a,i)=>a===questions[i][2]?'🟩':'🟥').join('')}\n${location.origin}`;try{await navigator.clipboard.writeText(text);$('shareStatus').textContent='Score copied. Send it to your starting five.'}catch{$('shareStatus').textContent='Copy your score below:';$('shareFallback').innerHTML='<textarea class="sharebox" rows="4" aria-label="Shareable score" readonly></textarea>';$('shareFallback').firstChild.value=text;$('shareFallback').firstChild.select()}}}
function modal(html){$('modalContent').innerHTML=html;$('modal').showModal()}
$('help').onclick=()=>modal('<h2>Welcome to Hoop Five.</h2><p>Everyone gets the same five NBA questions each day. The challenge climbs from Rookie to Legend.</p><p>Choose one answer, then lock it in. You get 15 seconds and one attempt per question. Running out of time counts as incorrect. Reloading or switching modes does not restart the clock. After each shot, learn the answer and move to the next round.</p><p>Complete all five to save your score and build a daily streak. Share your spoiler-free results with friends.</p><p>Choose Easy, Medium, or Hard for unlimited practice. Open Past quizzes to choose a previous daily challenge. Practice and archive results do not change your daily streak.</p><p>New questions arrive at midnight EST. Your progress and stats are saved in this browser.</p>');$('statsBtn').onclick=()=>{updateStats();modal(`<h2>Your season so far.</h2><p><b>${stats.played}</b> daily games completed<br><b>${stats.played?(stats.total/stats.played).toFixed(1):'—'}</b> average correct answers out of 5<br><b>${$('streak').textContent.replace(' ↟','')}</b> day streak</p><p>Finish today’s five questions to add to your season. Statistics are stored on this device.</p>`)};document.querySelector('.close').onclick=()=>$('modal').close();$('modal').onclick=e=>{if(e.target===$('modal'))$('modal').close()};function tick(){
 if(view==="home"&&homeDay!==quizDay()){updateHome();updateArchive()}
 if(state&&mode==='daily'&&quizDay()!==day){if(view==='game')setup();else{state=null;day=quizDay();updateHome();updateArchive()}}
 const text=countdownText();$('countdown').textContent=text;
 const resultTimer=$('resultCountdown');if(resultTimer)resultTimer.textContent=text;
 if(view==='game')updateQuestionClock();else if(state){const answered=state.answers.length;ensureQuestionDeadline();if(state.answers.length!==answered)updateHome()}
}

document.querySelectorAll('[data-mode]').forEach(b=>b.onclick=()=>setup(b.dataset.mode));
$('archiveToggle').onclick=()=>{const open=$('archivePanel').hidden;$('archivePanel').hidden=!open;$('archiveToggle').setAttribute('aria-expanded',String(open));updateArchive()};
$('archiveForm').onsubmit=e=>{e.preventDefault();setup('archive',$('archiveDate').value)};
$('backHome').onclick=showHome;$('ownerBtn').onclick=showOwnerControls;showHome();tick();setInterval(tick,250);
document.addEventListener('visibilitychange',()=>{if(!document.hidden)tick()});

// Draw from the saved deadline each frame, without rounding the bar to seconds.
function animateShotClock(){if(view==='game'&&!document.hidden&&state&&state.index<5&&state.answers[state.index]===undefined)updateQuestionClock();requestAnimationFrame(animateShotClock)}
requestAnimationFrame(animateShotClock);
