'use strict';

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
function render(){ensureQuestionDeadline();updateStats();$('steps').innerHTML=gameLevels().map((l,i)=>`<div class="step ${i===state.index?'active':''} ${state.answers[i]!==undefined?(state.answers[i]===questions[i][2]?'correct':'wrong'):''}"><i>${state.answers[i]!==undefined?(state.answers[i]===questions[i][2]?'✓':'×'):i+1}</i><span>${l.toUpperCase()}</span></div>`).join('');if(state.index>=5){results();return}const i=state.index,q=questions[i],answered=state.answers[i]!==undefined;const footer=`<div class="gamefooter"><span class="hint">${answered?'✓ Answer locked in':'◉ One shot. Make it count.'}</span><button class="primary" id="submit" ${!answered&&selected===null?'disabled':''}>${answered?(i===4?'See my results':'Next question'):'Lock in answer'} <span style="margin-left:16px">→</span></button></div>`;$('question').innerHTML=`<div class="qmeta"><span>QUESTION ${i+1} OF 5</span><span class="difficulty">${'▮'.repeat(practicePools[mode]?({easy:1,medium:3,hard:5}[mode]):i+1)} ${gameLevels()[i].toUpperCase()}</span></div><div class="shot-clock"><span>SHOT CLOCK</span><strong id="questionTimer" role="timer" aria-label="Time remaining for this question"></strong></div><div class="shot-track" aria-hidden="true"><div id="questionTimerBar"></div></div><h2>${q[0]}</h2>${answered?footer:''}<div class="options">${q[1].map((a,j)=>`<button class="option ${selected===j?'selected':''} ${answered&&j===q[2]?'right':''} ${answered&&j===state.answers[i]&&j!==q[2]?'wrong':''}" data-choice="${j}" ${answered?'disabled':''}><span class="letter">${'ABCD'[j]}</span>${a}</button>`).join('')}</div>${answered?`<div class="feedback" role="status"><b>${state.answers[i]===-1?'Time’s up.':state.answers[i]===q[2]?'Nothing but net.':'Off the rim.'}</b> ${q[3]}${q[4]?'<a class="fact-source" href="https://www.kaggle.com/datasets/justinas/nba-players-data" target="_blank" rel="noopener noreferrer">Historical stats source ↗</a>':''}</div>`:''}${answered?'':footer}`;if(answered){playAnswerSound(state.answers[i]===q[2]);$('submit').scrollIntoView?.({block:'nearest'})}document.querySelectorAll('[data-choice]').forEach(b=>b.onclick=()=>{ensureQuestionDeadline();if(state.answers[i]!==undefined){render();return}selected=Number(b.dataset.choice);render()});updateQuestionClock();$('submit').onclick=()=>{if(!answered){ensureQuestionDeadline();if(state.answers[i]!==undefined){render();return}}if(answered){state.index++;selected=null;if(state.index===5)record()}else if(selected!==null){state.answers[i]=selected}save();if(mode==="archive")updateArchive();render()}}
function score(){return state.answers.filter((a,i)=>a===questions[i][2]).length}
function record(){if(mode!=="daily"||state.recorded)return;const yesterday=new Date(Date.parse(day)-dayMs).toISOString().slice(0,10);stats.streak=stats.last===yesterday?stats.streak+1:1;stats.last=day;stats.played++;stats.total+=score();state.recorded=true}
function results(){const s=score();$('question').innerHTML=`<div class="result"><div class="eyebrow" style="justify-content:center">FINAL BUZZER</div><h2>${['Back to the practice court.','Keep putting up shots.','You know the game.','A solid starting five.','All-Star performance.','Certified hoops legend.'][s]}</h2><div class="score">${s}<span style="font-size:32px;color:var(--muted)"> / 5</span></div><div class="tiles" aria-label="${s} out of 5 correct">${state.answers.map((a,i)=>a===questions[i][2]?'🟩':'🟥').join('')}</div><p class="sub" style="font-size:13px;margin-bottom:24px">${mode==="daily"?"Your daily game is in the books.<br>A new five drops at midnight EST.":mode==="archive"?"Archive quiz complete. Pick another date to keep playing.":"Practice complete. Try another five or choose a different level."}</p>${mode==="daily"?`<div class="replay-timer"><span>Play again in</span><strong class="tomorrow" id="resultCountdown" role="timer" aria-label="Time until the next daily quiz">${countdownText()}</strong><small>New questions at 12:00 AM EST</small></div>`:`<button class="primary" id="playMore" style="margin-bottom:16px">${mode==="archive"?"Replay this date →":"Play another five →"}</button><br>`}<button class="primary" id="share" aria-expanded="false" aria-controls="shareOptions">Share my score ↗</button> <button class="secondary" id="copyResultLink">Copy result link</button><p style="overflow-wrap:anywhere"><a id="resultLink" style="color:var(--green)"></a></p><div id="shareOptions" class="share-options" hidden><a class="secondary" id="shareMessages">Messages</a><a class="secondary" id="shareWhatsApp" target="_blank" rel="noopener noreferrer">WhatsApp</a><a class="secondary" id="shareSnapchat" target="_blank" rel="noopener noreferrer">Snapchat</a><button class="secondary" id="shareNative" hidden>More apps</button></div><p id="shareStatus" role="status" style="font-size:12px;color:var(--muted)"></p><div id="shareFallback"></div></div>`;if(mode!=="daily")$("playMore").onclick=()=>{setup(mode,mode==="archive"?day:quizDay(),true)};
 const marks=state.answers.map((answer,i)=>answer===questions[i][2]?'1':'0').join('');
 const link=location.href.split(/[?#]/)[0]+'#result='+mode+','+day+','+marks;
 $('resultLink').href=link;
 $('resultLink').textContent=link;
 const text=`HOOP FIVE · ${modeLabel()} · ${day}\n${s}/5 ${resultTiles(marks)}\n${link}`;
 const encodedText=encodeURIComponent(text);
 const appleMobile=/iPhone|iPad|iPod/.test(navigator.userAgent||'')||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
 $('shareMessages').href=(appleMobile?'sms:&body=':'sms:?body=')+encodedText;
 $('shareWhatsApp').href='https://wa.me/?text='+encodedText;
 $('shareSnapchat').href='https://www.snapchat.com/share?link='+encodeURIComponent(link);
 $('shareOptions').hidden=true;
 $('share').onclick=()=>{
  const opening=$('shareOptions').hidden;
  $('shareOptions').hidden=!opening;
  $('share').setAttribute('aria-expanded',String(opening));
 };
 $('shareNative').hidden=!navigator.share;
 $('shareNative').onclick=async()=>{
  if(navigator.share){
   try{await navigator.share({title:'Hoop Five result',text});return}
   catch(error){if(error.name==='AbortError')return}
  }
  await copyResult(text,'Score copied.');
 };
 $('copyResultLink').onclick=()=>copyResult(link,'Result link copied.');
}
function resultTiles(marks){return [...marks].map(mark=>mark==='1'?'🟩':'🟥').join('')}
async function copyResult(value,message){
 $('shareFallback').textContent='';
 try{await navigator.clipboard.writeText(value);$('shareStatus').textContent=message}
 catch{
  $('shareStatus').textContent='Copy the text below:';
  $('shareFallback').innerHTML='<textarea class="sharebox" rows="4" aria-label="Shareable result" readonly></textarea>';
  const field=$('shareFallback').firstChild;
  field.value=value;field.select();
 }
}
function showSharedResult(){
 const result=location.href.split('#')[1]?.match(/^result=(daily|archive|easy|medium|hard),(\d{4}-\d{2}-\d{2}),([01]{5})$/);
 if(!result)return;
 const [,sharedMode,date,marks]=result;
 const timestamp=Date.parse(date);
 if(!Number.isFinite(timestamp)||new Date(timestamp).toISOString().slice(0,10)!==date)return;
 const label=sharedMode==='daily'?'Daily challenge':sharedMode==='archive'?'Archive quiz':sharedMode[0].toUpperCase()+sharedMode.slice(1)+' practice';
 const score=[...marks].filter(mark=>mark==='1').length;
 modal(`<h2>Shared Hoop Five result</h2><p>${label} · <time datetime="${date}">${date}</time></p><p><strong>${score} / 5</strong> correct</p><p aria-hidden="true">${resultTiles(marks)}</p><button class="primary" id="playSharedResult">Play Hoop Five</button>`);
 $('playSharedResult').onclick=()=>$('modal').close();
}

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
$('backHome').onclick=showHome;
showHome();showSharedResult();tick();setInterval(tick,250);
document.addEventListener('visibilitychange',()=>{if(!document.hidden)tick()});

// Draw from the saved deadline each frame, without rounding the bar to seconds.
function animateShotClock(){if(view==='game'&&!document.hidden&&state&&state.index<5&&state.answers[state.index]===undefined)updateQuestionClock();requestAnimationFrame(animateShotClock)}
requestAnimationFrame(animateShotClock);
