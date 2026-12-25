'use strict';
const $=s=>document.querySelector(s), stage=$('#stage'), hostSpeech=$('#hostSpeech'), princess=$('#princess'), world=$('#world');
const worlds=[
 {
  "key": "court",
  "title": "Hall of Fame Court",
  "full": "Hall of Fame Racquet & Pickleball Court",
  "sub": "Court Legends",
  "icon": "🏓",
  "jewel": "💙",
  "light": "#e6f2ff",
  "tile": "#9bc4f2",
  "edge": "#5889c4",
  "dark": "#13356b",
  "accent": "#4d8ce0",
  "deep": "#1b478a",
  "breath": "🏅",
  "breathName": "Champion's Court Breath",
  "items": [
   [
    "Founder's Paddle",
    "🏓"
   ],
   [
    "Pickleball",
    "🟡"
   ],
   [
    "Racquetball Pro",
    "🎾"
   ],
   [
    "Blue Racquetball",
    "🔵"
   ],
   [
    "Hall of Fame Cup",
    "🏆"
   ],
   [
    "Pro Court Shoe",
    "👟"
   ],
   [
    "Coach's Whistle",
    "📯"
   ],
   [
    "Court Visor",
    "🧢"
   ],
   [
    "The Kitchen Net",
    "🥅"
   ],
   [
    "Olympic Gold",
    "🥇"
   ]
  ],
  "affirm": [
   "Fight the good fight, finish the race, and keep believing in what matters.",
   "Run your own race with patience, grit, and a generous heart."
  ]
 },
 {
  "key": "ballpark",
  "title": "Wrigley vs. Fenway",
  "full": "Wrigley vs. Fenway: House Divided",
  "sub": "Cubs & Red Sox",
  "icon": "⚾",
  "jewel": "❤️",
  "light": "#ffecee",
  "tile": "#f0a8b0",
  "edge": "#c8646f",
  "dark": "#7a1c28",
  "accent": "#d45562",
  "deep": "#8f2432",
  "breath": "⚾",
  "breathName": "Seventh-Inning Breath",
  "items": [
   [
    "Fastball",
    "⚾"
   ],
   [
    "Leather Mitt",
    "🧤"
   ],
   [
    "Terry's Red Socks",
    "🧦"
   ],
   [
    "Cubbie Blue",
    "🐻"
   ],
   [
    "Wrigley Ivy Wall",
    "🌿"
   ],
   [
    "Ballpark Hot Dog",
    "🌭"
   ],
   [
    "Bat & Ball",
    "🏏"
   ],
   [
    "Green Monster",
    "🏟️"
   ],
   [
    "House Divided",
    "❤️"
   ],
   [
    "7th Inning Horn",
    "📣"
   ]
  ],
  "affirm": [
   "Two are always better than one—especially when we lift each other up.",
   "A cheerful heart is still the best medicine on and off the court."
  ]
 },
 {
  "key": "sweets",
  "title": "Dad's Candy Stand",
  "full": "Dad's Peanut & Candy Counter",
  "sub": "Sweet Memories",
  "icon": "🥜",
  "jewel": "💛",
  "light": "#fff5dc",
  "tile": "#f2ca85",
  "edge": "#c99642",
  "dark": "#734811",
  "accent": "#e0a94f",
  "deep": "#8f5c18",
  "breath": "🍬",
  "breathName": "Sweet Memory Breath",
  "items": [
   [
    "Dad's Peanuts",
    "🥜"
   ],
   [
    "Roasted Peanuts",
    "🥜"
   ],
   [
    "Gumdrop Jar",
    "🍬"
   ],
   [
    "Peppermint Swirl",
    "🍭"
   ],
   [
    "Caramel Apple",
    "🍎"
   ],
   [
    "Dad's Candy Scale",
    "⚖️"
   ],
   [
    "Fudge Truffle",
    "🍫"
   ],
   [
    "Rainbow Lollipop",
    "🍭"
   ],
   [
    "Striped Sweet",
    "🍬"
   ],
   [
    "Dad's Candy Cart",
    "🎪"
   ]
  ],
  "affirm": [
   "Every good gift in this life is worth pausing and being grateful for.",
   "Today is a brand-new gift—rejoice in it, play hard, and love your people well."
  ]
 },
 {
  "key": "outdoors",
  "title": "Lake & Trail",
  "full": "Lake & Trail Adventures",
  "sub": "Outdoors & Sunshine",
  "icon": "🌲",
  "jewel": "💚",
  "light": "#eafaf1",
  "tile": "#9edbb8",
  "edge": "#5ca87e",
  "dark": "#1c5938",
  "accent": "#58b380",
  "deep": "#246b45",
  "breath": "🌲",
  "breathName": "Lakeside Breeze Breath",
  "items": [
   [
    "Aviator Shades",
    "🕶️"
   ],
   [
    "Red Lake Canoe",
    "🛶"
   ],
   [
    "Morning Bird",
    "🕊️"
   ],
   [
    "Soaring Eagle",
    "🦅"
   ],
   [
    "Trail Lantern",
    "🏮"
   ],
   [
    "Pine Lake View",
    "🌲"
   ],
   [
    "Golden Laurel",
    "🌿"
   ],
   [
    "Full Heart",
    "❤️"
   ],
   [
    "Lakeside Campfire",
    "🔥"
   ],
   [
    "Trail Boots",
    "🥾"
   ]
  ],
  "affirm": [
   "True strength is quiet, steady, and full of grace under pressure.",
   "When you slow down and trust, your strength renews like an eagle catching the wind."
  ]
 },
 {
  "key": "family",
  "title": "Birthday Party",
  "full": "The Birthday Keeper's Celebration",
  "sub": "Family & Joy",
  "icon": "🎂",
  "jewel": "💜",
  "light": "#fff0d6",
  "tile": "#e8c284",
  "edge": "#b88b44",
  "dark": "#5e3f10",
  "accent": "#d4a650",
  "deep": "#7a5618",
  "breath": "✨",
  "breathName": "Gratitude Breath",
  "items": [
   [
    "Birthday Cake",
    "🎂"
   ],
   [
    "Birthday Gifts",
    "🎁"
   ],
   [
    "Party Balloons",
    "🎈"
   ],
   [
    "Snowy Walk Scarf",
    "🧣"
   ],
   [
    "Lakeside Chair",
    "🪑"
   ],
   [
    "Birthday Card",
    "💌"
   ],
   [
    "Trail Bridge",
    "🌉"
   ],
   [
    "Birthday Wish",
    "🧁"
   ],
   [
    "Victory Toast",
    "🥂"
   ],
   [
    "Golden Keepsake",
    "🧭"
   ]
  ],
  "affirm": [
   "Joy isn't something you wait for after the match; joy is your strength right now.",
   "Strength and dignity look good on you—so go ahead and laugh at the days ahead."
  ]
 }
];
const levels=[
 {n:4,label:'Rookie Warm-Up',cut:'Round'},
 {n:6,label:'Club Contender',cut:'Oval'},
 {n:8,label:'Varsity All-Star',cut:'Heart'},
 {n:12,label:'Olympic Finalist',cut:'Princess'},
 {n:16,label:'Hall of Fame Legend',cut:'Marquise'}
];
const rp=RoyalProgress,levelIndex=n=>levels.findIndex(l=>l.n===n),levelName=n=>'Division '+(levelIndex(n)+1),jewelCount=(n=data.level)=>rp.count(data,n);
let data={completed:[],matches:0,rounds:0,affirmations:0,breaths:0,level:4,sound:true,voice:true,music:true,motion:false,usedAff:[],badges:[],players:1,names:[],unlock:false};
try{let saved=JSON.parse(localStorage.getItem('chris-evon-hof-v2')||'null');if(saved)Object.assign(data,saved);}catch(e){}
rp.normalise(data);if(![1,2,3,4].includes(data.players))data.players=1;if(!Array.isArray(data.names))data.names=[];
const save=()=>{try{localStorage.setItem('chris-evon-hof-v2',JSON.stringify(data));}catch(e){}updateHeader()};
const achievements=[
 ['First Dink',()=>data.matches>=1],
 ['Court Competitor',()=>data.rounds>=1],
 ['Out of the Kitchen',()=>data.matches>=10],
 ['Birthday Keeper',()=>data.matches>=25],
 ['Wrigley All-Star',()=>data.matches>=50],
 ['Sister Proven Wrong',()=>data.matches>=100],
 ['Division Gold Medalist',()=>levels.some(l=>jewelCount(l.n)===5)],
 ['Steady Spirit',()=>data.affirmations>=1],
 ['Centered Champion',()=>data.breaths>=1],
 ['Undisputed Hall of Famer',()=>rp.total(data)===25]
];
function badges(){for(const [name,check] of achievements)if(check()&&!data.badges.includes(name))data.badges.push(name);save()}
function updateHeader(){
 document.body.classList.toggle('tiara-earned',jewelCount(16)===5);
 $('#jewelCount').textContent=jewelCount()+' / 5';
 $('#treasure').setAttribute('aria-label',levelName(data.level)+': '+jewelCount()+' of 5 championship gems. Open Hall of Fame Vault');
 $('#soundToggle').textContent=data.sound?'♫':'🔇';
 $('#soundToggle').setAttribute('aria-label',data.sound?'Mute sound':'Unmute sound');
 document.body.classList.toggle('reduce-motion',data.motion);
}
let screen='home', game=null, timer=0, breathTimer=0, voiceReady=false, hintTimer=0, lastAff='', lastWorld=worlds[0];
function setScreen(kind){screen=kind;document.body.dataset.screen=kind;musicMoment='';}
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const musicTracks={
 adventure:new Audio('assets/audio/royal-adventure.mp3'),
 calm:new Audio('assets/audio/quiet-garden.mp3'),
 suspense:new Audio('assets/audio/suspense-waltz.mp3'),
 victory:new Audio('assets/audio/royal-triumph.mp3')
};
for(const t of Object.values(musicTracks)){t.loop=true;t.preload='auto';t.volume=0}
const sfx={};for(const k of ['flip','match','win','miss','hint','tap','deal','chest-charge','jewel-reveal','slow-flip']){const a=new Audio('assets/audio/'+k+'.mp3');a.preload='auto';a.volume=.68;sfx[k]=a}
let breathActive=false,breathAbort=null;
const breathFx={in:new Audio('assets/audio/breath-in.mp3'),out:new Audio('assets/audio/breath-out.mp3')};
for(const a of Object.values(breathFx)){a.preload='auto';a.volume=.72;}
function stopBreathAudio(){for(const a of Object.values(breathFx)){a.pause();try{a.currentTime=0}catch(e){}}}
function playBreathAudio(phase){stopBreathAudio();if(!data.sound||!hasEntered||document.hidden)return;const a=breathFx[phase];if(a)try{a.play().catch(()=>{})}catch(e){}}
function cancelBreath(){clearTimeout(breathTimer);breathTimer=0;breathAbort=null;breathActive=false;stopBreathAudio()}
let currentMusic=null, speaking=false, hasEntered=false, hostVoiceAudio=null,musicMoment='',musicFade=0,cutscenePlaying=false;
const voiceClips=window.chrisVoiceClips||{};
function setMusicVolume(){
 clearInterval(musicFade);
 const targets=Object.values(musicTracks).map(t=>[t,t.volume,t===currentMusic&&!cutscenePlaying?(speaking?.10:breathActive?.085:musicMoment==='suspense'?.24:.32):0]);
 let step=0;musicFade=setInterval(()=>{step++;const p=Math.min(1,step/12);for(const [t,from,to] of targets){t.volume=from+(to-from)*p;if(p===1&&to===0&&t!==currentMusic)t.pause()}if(p===1)clearInterval(musicFade)},45);
}
function musicKind(){if(musicMoment)return musicMoment;if(['celebrate','coronation','wardrobe'].includes(screen))return 'victory';return ['affirm','breath','calm','done'].includes(screen)?'calm':'adventure'}
const warmed=new Map();
function warmImages(list){for(const u of list)if(!warmed.has(u)){const i=new Image();i.decoding='async';i.src=u;warmed.set(u,i)}}
function warmVoice(lines){for(const l of lines){const u=voiceClips[l];if(u&&!warmed.has(u)){const a=new Audio();a.preload='auto';a.src=u;warmed.set(u,a)}}}
function audioInit(){voiceReady=true;if(hasEntered&&data.sound&&data.music)startMusic()}
function startMusic(){if(!hasEntered||!data.sound||!data.music||document.hidden||cutscenePlaying)return;const t=musicTracks[musicKind()];if(currentMusic!==t){currentMusic=t;if(t.paused)t.volume=0;setMusicVolume()}if(t.paused)t.play().catch(()=>{})}
function stopMusic(){clearInterval(musicFade);for(const t of Object.values(musicTracks)){t.pause();t.volume=0}currentMusic=null}
function sound(which){audioInit();if(!data.sound||!hasEntered)return;const a=sfx[which]||sfx.tap;try{a.currentTime=0;a.play().catch(()=>{})}catch(e){}}
let lastSpoken=null,voiceRun=0,voiceWait=0;
function talk(message,read=true){lastSpoken=message;hostSpeech.textContent=Array.isArray(message)?message.filter(x=>typeof x==='string').join(' '):message;startMusic();if(read)speak(message)}
function speak(message){if(!data.sound||!data.voice||!voiceReady||!hasEntered)return;stopVoice();const token=voiceRun;let queue=Array.isArray(message)?[...message]:[message];speaking=true;setMusicVolume();
 function finish(){if(token!==voiceRun)return;speaking=false;setMusicVolume();hostVoiceAudio=null}
 function next(){if(token!==voiceRun)return;if(!queue.length){finish();return}const line=queue.shift();if(typeof line==='number'){voiceWait=setTimeout(next,line);return}const src=voiceClips[line];if(!src){console.warn('No recorded Coach Terry clip:',line);next();return}const a=warmed.get(src)||new Audio(src);hostVoiceAudio=a;a.preload='auto';try{a.currentTime=0}catch(e){}a.volume=.95;a.onended=next;a.onerror=()=>{console.warn('Coach Terry clip unavailable:',src);next()};a.play().catch(()=>{if(token===voiceRun)next()})}
 next()}
function stopVoice(){voiceRun++;clearTimeout(voiceWait);voiceWait=0;if(hostVoiceAudio){hostVoiceAudio.onended=null;hostVoiceAudio.onerror=null;hostVoiceAudio.pause();hostVoiceAudio=null}speaking=false;setMusicVolume()}
function eventBurst(x,y,num=24){MagicFX.spark(x,y,num,num>40?1.45:1)}
let cheerTimer=0;
function happy(){clearTimeout(cheerTimer);princess.classList.remove('happy','celebrating');void princess.offsetWidth;princess.classList.add('celebrating');const r=princess.getBoundingClientRect();MagicFX.spark(r.left+r.width*.48,r.top+r.height*.38,24,.8);cheerTimer=setTimeout(()=>princess.classList.remove('celebrating'),1900)}
function cleanup(){cancelBreath();stopRoyalFilm();clearTimeout(timer);clearTimeout(breathTimer);clearTimeout(hintTimer);clearTimeout(cheerTimer);timer=breathTimer=hintTimer=0;dismissCinematic();MagicFX.clear();princess.classList.remove('celebrating');stopVoice()}
function theme(w){world.dataset.theme=w?w.key:'';document.documentElement.style.setProperty('--accent',w?w.accent:'#3f7ad6');document.documentElement.style.setProperty('--accent2',w?w.deep:'#153268')}
function art(w,i){return '<span class="face-art living" aria-hidden="true">'+Living.critter(worlds.indexOf(w),i)+'</span>'}
function nextWorld(){return worlds.find(w=>!rp.earned(data,data.level,w.key))}
function playerPicker(){return '<div class="player-picker" role="group" aria-label="How many players?">'+[1,2,3,4].map(n=>'<button class="player-count '+(data.players===n?'active':'')+'" data-players="'+n+'" aria-pressed="'+(data.players===n)+'" aria-label="'+n+(n===1?' player':' players')+'"><span aria-hidden="true">'+Gifts.crests.slice(0,n).map(c=>c.icon).join('')+'</span><small>'+n+(n===1?' Solo':' Doubles/'+n+'P')+'</small></button>').join('')+'</div>'}

const HOME_LINE="Welcome back to the Hall of Fame Pavilion, Chris! Pick your event—let's show 'em how a champion plays.";
const INTRO_LINE="Hey sweetheart! It's Coach Terry. Your sister got you this memory game—so apparently she thinks your memory is going! Let's step onto the court and prove her wrong.";
const WORLD_INTROS={
 court:"Welcome to the Hall of Fame Court, champ! From racquetball legend to U.S. Open Pickleball founder—flip two cards and stay out of the kitchen!",
 ballpark:"Welcome to Wrigley versus Fenway! Cubs blue meets my Boston Red Sox. May the best ballpark win, babe!",
 sweets:"Welcome to Dad's Peanut and Candy Stand! Every sweet card here is a tribute to your dad's counter.",
 outdoors:"Welcome to Lake and Trail Adventures, sweetheart! Sun on the water, aviator shades on the bridge—flip two cards and enjoy the view!",
 family:"Welcome to the Birthday Keeper's Party! You remember every birthday on earth—so let's make your sister eat her words!"
};
const MATCH_LINES=["Stay out of the kitchen! What a clean match, babe!","Hall of Fame reflexes! You knew right where that was.","Dinked it right over the net! Pure founder's touch!","Ceiling shot winner! Nobody reads the court like Chris Evon!"];
const STREAK_LINE="Three in a row! Zero, zero, two—your sister doesn't stand a chance!";
const MISS_LINES=["Hinder! Replay the point—we'll grab it next rally.","Just wide of the baseline! Shake it off, champ.","Hit the tape! Take your time—don't let your sister see that one!"];
const HINT_LINE="Coach's timeout! Follow the golden spotlight—even Hall of Famers get a good doubles partner!";
const VICTORY_GRIT="Gritty comeback win, Chris! That's why your name is in the Hall of Fame!";
const VICTORY_CLEAN="Clean sweep, sweetheart! Every single pair matched—memory sharp as ever!";

function drawHome(read=false){
 cleanup();setScreen('home');game=null;const suggest=nextWorld();theme(null);
 talk(HOME_LINE,read);
 stage.innerHTML='<div class="panel castle-menu"><div class="panel-heading"><h1>Chris Evon Hall of Fame</h1><p>Pick your division and step onto an event court — let’s prove your sister wrong!</p></div><div class="world-grid">'+worlds.map((w,i)=>'<button class="kingdom'+(w===suggest?' suggested':'')+'" data-world="'+i+'" style="--light:'+w.light+';--tile:'+w.tile+';--edge:'+w.edge+';--dark:'+w.dark+'" aria-label="Play '+w.full+', '+levelName(data.level)+'"><span class="world-icon">'+art(w,0)+'</span><span class="world-title">'+w.title+'</span><span class="world-sub">'+w.sub+'</span>'+(rp.earned(data,data.level,w.key)?'<span class="earned" title="Gem earned">'+gemArt(w,data.level)+'</span>':'')+'</button>').join('')+'</div><div class="difficulty royal-levels"><label>Championship Division</label><div class="level-choices">'+levels.map((l,i)=>'<button class="level '+(data.level===l.n?'active':'')+'" aria-pressed="'+(data.level===l.n)+'" data-level="'+l.n+'"><strong>Division '+(i+1)+'</strong><span>'+l.n+' cards</span><small>'+jewelCount(l.n)+'/5 gems</small></button>').join('')+'</div></div><p class="level-description" id="level-description">'+levels[levelIndex(data.level)].label+' · '+data.level/2+' pairs · '+jewelCount()+' of 5 gems</p><div class="home-extras">'+playerPicker()+'<button class="wardrobe-button" id="wardrobeBtn" aria-label="Open Build-a-Champion Locker"><img src="'+Gifts.doll(Gifts.dressed(data))+'" alt=""><span>Champion Kit<small>'+Gifts.pieces(data).length+' of 5</small></span></button><button class="theater-button" id="theaterBtn" aria-label="Watch Coach Terry celebration films">🎬 Highlight Reels</button></div>'+(rp.pending(data,data.level)?'<button id="pendingCoronation" class="primary pending-coronation">Celebrate with Coach Terry</button>':'')+'</div>';
 stage.querySelectorAll('[data-world]').forEach(b=>b.addEventListener('click',()=>startGame(worlds[+b.dataset.world])));
 stage.querySelectorAll('[data-level]').forEach(b=>b.addEventListener('click',()=>{sound('tap');data.level=+b.dataset.level;save();drawHome(false);stage.querySelector('[data-level="'+data.level+'"]').focus({preventScroll:true})}));
 $('#wardrobeBtn').onclick=()=>{audioInit();sound('tap');wardrobe()};
 stage.querySelectorAll('[data-players]').forEach(b=>b.onclick=()=>{audioInit();sound('tap');data.players=+b.dataset.players;save();stage.querySelectorAll('[data-players]').forEach(x=>{const on=x===b;x.classList.toggle('active',on);x.setAttribute('aria-pressed',on)});if(data.players>1)talk(Gifts.lines.together)});
 const pending=$('#pendingCoronation');if(pending)pending.onclick=()=>showCoronation(data.level,()=>drawHome(false));
}
function shuffle(a){a=[...a];for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
let firstPlayer=0,dealsSeen=0;
function warmBoard(w,n){const l=levelIndex(n),k=worlds.indexOf(w);warmImages(['assets/jewels/jewel-'+(l+1)+'-'+(k+1)+'.webp','assets/chest.webp','assets/chest-closed.webp','assets/princess-cheer.webp']);warmVoice([Gifts.wisdom[l][k],Gifts.lines.helpReady,Gifts.lines.nextPlayer]);if(jewelCount(n)>=4&&!rp.earned(data,n,w.key)){const s=Gifts.slot(data,n);warmImages([Gifts.item(s),Gifts.doll(s),Gifts.doll(s+1)]);warmVoice([Gifts.lines.newGift,Gifts.outfit[s].say]);const src='assets/'+films[l].src;if(!warmed.has(src)){const v=document.createElement('video');v.preload='auto';v.muted=true;v.src=src;warmed.set(src,v)}}}
function playerBar(g){return g.players<2?'':'<div class="player-bar" id="playerBar">'+g.score.map((n,i)=>'<div class="player-chip" data-player="'+i+'" style="--who:'+Gifts.crests[i].color+'"><span class="player-icon" aria-hidden="true">'+Gifts.crests[i].icon+'</span><b>'+esc(Gifts.playerName(data,i))+'</b><span class="player-score">0</span></div>').join('')+'</div>'}
function showTurn(g,announce=true){if(g.players<2)return;const c=Gifts.crests[g.turn],name=Gifts.playerName(data,g.turn);stage.querySelectorAll('.player-chip').forEach((el,i)=>{el.classList.toggle('active',i===g.turn);el.querySelector('.player-score').textContent=g.score[i]});$('.board-panel').style.setProperty('--who',c.color);$('#boardPrompt').textContent=c.icon+' '+name+', your serve — pick a card!';if(!announce)return;stage.querySelector('.turn-flag')?.remove();const f=document.createElement('div');f.className='turn-flag';f.style.setProperty('--who',c.color);f.setAttribute('role','status');f.innerHTML='<span aria-hidden="true">'+c.icon+'</span>'+esc(name)+'’s serve!';$('.board-panel').append(f);f.addEventListener('animationend',()=>f.remove())}
function prompt(g,text){if(g.players>1){const c=Gifts.crests[g.turn];$('#boardPrompt').textContent=c.icon+' '+text}else $('#boardPrompt').textContent=text}
function hintButton(g){const b=$('#hint');if(!b)return;b.hidden=!g.hintReady;b.disabled=g.locked}
function unlock(g){$('.card-grid')?.classList.add('settled');g.locked=false;hintButton(g);const q=g.queued;g.queued=null;if(q!==null)flip(q)}
function startGame(w){
 cleanup();audioInit();setScreen('game');lastWorld=w;theme(w);
 let count=data.level,pairs=count/2;
 let chosen=shuffle([...Array(5).keys()]).slice(0,Math.min(pairs,5));
 if(pairs>5)chosen.push(...shuffle([5,6,7,8,9]).slice(0,pairs-5));
 let deck=shuffle(chosen.flatMap(v=>[v,v]));
 const many=data.players>1;
 game={w,level:count,deck,pairs,flipped:[],matched:new Set(),locked:false,attempts:0,streak:0,hints:0,misses:0,missesSinceHint:0,hintReady:false,queued:null,players:data.players,turn:many?firstPlayer%data.players:0,score:Array(data.players).fill(0)};
 if(many)firstPlayer++;
 warmBoard(w,count);
 let cols=count===4?2:count===6?3:count===8?4:count===12?4:count===16?4:5;
 stage.innerHTML='<div class="panel board-panel"><div class="board-head"><div><span class="eyebrow">'+levelName(count)+' · '+w.sub+'</span><h1>'+w.full+'</h1></div><button class="back-button" id="boardBack">🏛️ Pavilion</button></div><div class="progress-block"><strong id="pairCount">0 / '+pairs+' pairs</strong><div class="progress-track" role="progressbar" aria-label="Pairs found" aria-valuenow="0" aria-valuemin="0" aria-valuemax="'+pairs+'"><div class="progress-fill" id="progressFill" style="width:0%"></div></div><span class="progress-stars" aria-hidden="true">✦</span></div>'+playerBar(game)+'<div class="card-grid" data-count="'+count+'" style="--cols:'+cols+'">'+deck.map((v,i)=>'<button class="memory-card" style="--i:'+i+'" data-card="'+i+'" aria-label="Hidden card '+(i+1)+'"><span class="card-inner"><span class="card-face card-back"><span class="back-star">✦</span><span class="back-medallion">🏅</span></span><span class="card-face card-front">'+art(w,v)+'<span class="card-name">'+esc(w.items[v][0])+'</span><span class="match-tick">✓</span></span></span></button>').join('')+'</div><div class="board-tools"><p id="boardPrompt">Zero-zero-two! Flip any card to start the rally.</p><button class="hint-btn" id="hint" hidden>🌟 Coach’s Assist</button></div></div>';
 stage.querySelectorAll('.memory-card').forEach(b=>b.addEventListener('click',()=>flip(+b.dataset.card)));
 $('#hint').addEventListener('click',hint);
 $('#boardBack').addEventListener('click',()=>drawHome(true));
 talk(WORLD_INTROS[w.key]);
 let g=game,delay=dealsSeen++?0:dealCinema(w);
 showTurn(g,!delay);
 if(delay){g.locked=true;$('.card-grid').classList.add('deal-pending');sound('chest-charge');timer=setTimeout(()=>{if(game!==g||screen!=='game')return;$('.card-grid').classList.remove('deal-pending');$('.card-grid').classList.add('dealt');timer=setTimeout(()=>{if(game!==g||screen!=='game')return;unlock(g);showTurn(g)},MagicFX.reduced()?0:Math.min(1800,950+(g.deck.length-1)*64))},delay)}else sound('deal');
}
function cardEl(i){return stage.querySelector('[data-card="'+i+'"]')}
function flip(i){
 if(screen!=='game'||!game||game.matched.has(i)||game.flipped.includes(i))return;
 let g=game;if(g.locked){if(g.flipped.length<2)g.queued=i;return}
 let b=cardEl(i),slow=!MagicFX.reduced(),turn=slow?620:100;
 g.locked=true;hintButton(g);sound('flip');b.classList.remove('hint');b.classList.add('flipped');revealCardFX(b);
 b.setAttribute('aria-label',g.w.items[g.deck[i]][0]+', revealed');g.flipped.push(i);
 if(g.flipped.length===1){prompt(g,'Find its matching pair — stay out of the kitchen!');timer=setTimeout(()=>{if(game!==g||screen!=='game')return;unlock(g)},slow?220:60);return}
 g.attempts++;let [a,c]=g.flipped;prompt(g,'Down the line…');
 timer=setTimeout(()=>{
  if(game!==g||screen!=='game')return;
  if(g.deck[a]===g.deck[c]){
   g.matched.add(a);g.matched.add(c);g.flipped=[];g.streak++;g.score[g.turn]++;
   let ra=cardEl(a).getBoundingClientRect(),rb=cardEl(c).getBoundingClientRect();MagicFX.arc(ra.left+ra.width/2,ra.top+ra.height/2,rb.left+rb.width/2,rb.top+rb.height/2);
   [a,c].forEach(k=>{let el=cardEl(k);el.classList.add('matched');if(g.players>1){el.style.setProperty('--who',Gifts.crests[g.turn].color);el.classList.add('claimed')}el.disabled=true;el.setAttribute('aria-label',g.w.items[g.deck[k]][0]+', matched');let r=el.getBoundingClientRect();eventBurst(r.left+r.width/2,r.top+r.height/2,g.streak>=3?24:12)});
   data.matches++;badges();let found=g.matched.size/2;$('#pairCount').textContent=found+' / '+g.pairs+' pairs';$('#progressFill').style.width=found/g.pairs*100+'%';$('.progress-track').setAttribute('aria-valuenow',found);
   if(g.players>1)showTurn(g,false);
   sound('match');happy();let revealDelay=matchCinema(g.w,g.deck[a],g.streak);
   if(found===g.pairs){$('#boardPrompt').textContent='Game, set, match — Hall of Fame sweep!';stopVoice();timer=setTimeout(()=>finishRound(g),Math.max(slow?1500:200,revealDelay+100))}
   else{let praise=g.streak===3?STREAK_LINE:MATCH_LINES[Math.floor(Math.random()*MATCH_LINES.length)];talk(praise);prompt(g,g.players>1?'Keep serving!':'Find the next pair!');timer=setTimeout(()=>{if(game!==g||screen!=='game')return;unlock(g)},Math.max(revealDelay,slow?900:160))}
  }else{
   g.streak=0;g.misses++;g.missesSinceHint++;const help=!g.hintReady&&g.missesSinceHint>=HINT_AFTER;if(help)g.hintReady=true;
   prompt(g,'Hinder! Replay the point.');talk(help?Gifts.lines.helpReady:g.players>1?Gifts.lines.nextPlayer:MISS_LINES[Math.floor(Math.random()*MISS_LINES.length)]);sound('miss');
   timer=setTimeout(()=>{if(game!==g||screen!=='game')return;[a,c].forEach(k=>{let el=cardEl(k);el.classList.remove('flipped');el.setAttribute('aria-label','Hidden card '+(k+1))});g.flipped=[];if(g.players>1){g.turn=(g.turn+1)%g.players;showTurn(g)}else prompt(g,help?'Tap Coach’s Assist for a doubles spotlight!':'Flip two cards to rally on.');timer=setTimeout(()=>{if(game!==g||screen!=='game')return;unlock(g);if(help){const r=$('#hint').getBoundingClientRect();MagicFX.spark(r.left+r.width/2,r.top+r.height/2,26,.9)}},slow?380:100)},slow?1350:900)
  }
 },turn+(slow?160:0));
}
const HINT_AFTER=3;
function hint(){if(screen!=='game'||!game||game.locked||!game.hintReady)return;let g=game;audioInit();let a=g.flipped.length?g.flipped[0]:g.deck.findIndex((_,i)=>!g.matched.has(i));if(a<0)return;let b=g.deck.findIndex((v,i)=>i!==a&&!g.matched.has(i)&&v===g.deck[a]);if(b<0)return;g.hints++;g.hintReady=false;g.missesSinceHint=0;hintButton(g);sound('hint');talk(HINT_LINE);let targets=g.flipped.length?[b]:[a,b];targets.forEach(i=>cardEl(i)?.classList.add('hint'));clearTimeout(hintTimer);hintTimer=setTimeout(()=>stage.querySelectorAll('.memory-card.hint').forEach(e=>e.classList.remove('hint')),4500)}

function finishRound(g){
 if(game!==g||screen!=='game')return;cleanup();setScreen('celebrate');
 const {newJewel,completed}=rp.award(data,g.level,g.w.key);data.rounds++;
 if(g.misses>0&&!data.badges.includes('Gritty Hall of Famer'))data.badges.push('Gritty Hall of Famer');
 if(completed&&!data.badges.includes(levelName(g.level)+' Gold Sweep'))data.badges.push(levelName(g.level)+' Gold Sweep');
 badges();
 const all=rp.pending(data,g.level),slow=!MagicFX.reduced(),wise=Gifts.wisdom[levelIndex(g.level)][worlds.indexOf(g.w)],best=Math.max(...g.score),msg=g.players>1?Gifts.lines.teamDone:g.misses?VICTORY_GRIT:VICTORY_CLEAN;
 sound('chest-charge');
 stage.innerHTML='<div class="panel ceremony reward-ceremony"><span class="eyebrow">'+levelName(g.level)+' · '+(newJewel?'Championship Gem Earned!':'Sharp Rally!')+'</span>'+rewardVisual(g.w,false,g.level)+'<h1>'+(all?'All Five Division Gems!':g.players>1?'Championship Doubles!':'Point, Set & Match, Chris!')+'</h1>'+(g.players>1?'<div class="team-row">'+g.score.map((n,i)=>'<div class="team-card'+(n===best?' star':'')+'" style="--who:'+Gifts.crests[i].color+'"><span aria-hidden="true">'+Gifts.crests[i].icon+'</span><b>'+esc(Gifts.playerName(data,i))+'</b><small>'+n+(n===1?' pair':' pairs')+'</small></div>').join('')+'</div>':'')+'<p class="wisdom"><small>Coach Terry’s Wisdom</small>'+esc(wise)+'</p>'+jewelRow(g.level)+'<div class="btn-row"><button class="primary" id="power" '+(slow?'disabled':'')+'>'+(all?'🏅 Step Up to the Podium':'✨ Recovery Moment')+'</button></div></div>';
 const next=$('#power');next.onclick=()=>all?showCoronation(g.level,()=>{const up=levels.find(l=>jewelCount(l.n)<5);if(up)data.level=up.n;save();drawHome(false);if(up)talk(Gifts.lines.nextLevel)}):showAffirm(g.w);
 timer=setTimeout(()=>{if(screen!=='celebrate')return;sound('jewel-reveal');talk([msg,350,wise]);happy();let r=$('.royal-reward').getBoundingClientRect();MagicFX.confetti(r.left+r.width/2,r.top+r.height*.8);MagicFX.spark(r.left+r.width/2,r.top+r.height*.28,70,1.5);timer=setTimeout(()=>{if(screen==='celebrate'){next.disabled=false;next.classList.add('ready')}},slow?600:0);},slow?1900:0);
}

const AFFIRM_INTRO="Timeout on the court, babe. Let's take a breath and lock in a little champion perspective.";
const YOUR_TURN="Let that sit right in your corner.";
const BREATH_INTRO="Let's take a slow Champion's Recovery Breath between sets. Stop anytime you're ready.";
const BREATH_DONE="Centered, loose, and ready for the next rally. Love watching you play.";
const ROUND_DONE="Great set, Chris! Mind sharp, spirit bright—that's Hall of Fame form.";
const FAREWELL="Great game today, sweetheart! Go grab some roasted peanuts, and I'll meet you back on the court anytime.";
const COLLECTION_LINE="Welcome to your Hall of Fame Trophy Vault, Chris! Tap any gem to hear a little championship wisdom from your favorite coach.";
const CALM_LINE="Welcome to Coach Terry's Recovery Huddle. Take a timeout for a champion mindset check or a slow recovery breath anytime.";

function nextAff(w){let choices=w.affirm.filter(s=>!data.usedAff.includes(s));if(!choices.length)choices=w.affirm.filter(s=>s!==lastAff);let a=choices[Math.floor(Math.random()*choices.length)]||w.affirm[0];lastAff=a;return a}
function showAffirm(w,practice=false){
 cleanup();audioInit();setScreen('affirm');theme(w);const phrase=nextAff(w);
 warmVoice([phrase]);talk([AFFIRM_INTRO,500,phrase,1100,YOUR_TURN]);
 stage.innerHTML='<div class="panel ceremony affirmation-ceremony"><span class="eyebrow">Between Sets · Champion Mindset</span><h2>Coach’s Corner</h2><div class="affirm-card"><span>✦</span><strong>'+esc(phrase)+'</strong></div><p>Take a breath and carry that perspective into your next rally.</p><div class="btn-row"><button class="primary now-breathe" id="nowBreathe">Recovery Breath →</button></div></div>';
 $('#nowBreathe').addEventListener('click',()=>{data.affirmations++;if(!data.usedAff.includes(phrase))data.usedAff.push(phrase);badges();showBreath(w,practice)},{once:true});
}
function breathInstruction(w,phase){
 if(w.key==='court')return phase==='in'?'Breathe in focus before the serve.':'Exhale steady and loose.';
 if(w.key==='ballpark')return phase==='in'?'Breathe in that ballpark summer breeze.':'Exhale slowly across the outfield.';
 if(w.key==='sweets')return phase==='in'?'Breathe in warm memories of Dad’s counter.':'Exhale with a grateful smile.';
 if(w.key==='outdoors')return phase==='in'?'Breathe in that fresh pine-and-lake air.':'Exhale slowly across the quiet water.';
 return phase==='in'?'Breathe in gratitude for family and love.':'Exhale peace and joy.';
}
function showBreath(w,practice=false){
 cleanup();audioInit();setScreen('breath');theme(w);
 talk(BREATH_INTRO);
 const wind=Array.from({length:8},(_,i)=>'<i class="wind-stream" style="--i:'+i+';--angle:'+(i*45)+'deg"></i>').join('')+Array.from({length:6},(_,i)=>'<i class="wind-mote" style="--i:'+i+';--angle:'+(i*60+15)+'deg"></i>').join('');
 stage.innerHTML='<div class="panel ceremony breathing-ceremony"><span class="eyebrow">Between Sets · Recovery</span><h2>'+w.breathName+'</h2><div class="breath-visual wind-orb-wrap" id="windOrb" data-phase="idle"><div class="wind-halo" aria-hidden="true"></div><div class="wind-streams" aria-hidden="true">'+wind+'</div><button type="button" class="breath-orb wind-orb" id="orb" aria-label="Begin recovery breath"><span class="breath-symbol" aria-hidden="true">'+w.breath+'</span><span class="orb-action" id="orbAction">Begin breath</span><small id="orbHint" aria-hidden="true"></small></button></div><p class="breath-state" id="breathState" aria-live="polite">Ready when you are, champ</p><div class="cycle-dots" id="breathDots" aria-label="Three steady breaths"><span></span><span></span><span></span></div><p id="breathCue" class="breath-cue">Slow, steady recovery breathing — tap anytime to continue.</p></div>';
 const orb=$('#orb'),wrap=$('#windOrb'),action=$('#orbAction'),hint=$('#orbHint'),state=$('#breathState'),cue=$('#breathCue'),dots=$('#breathDots');let n=0,mode='idle';
 function continueOn(){practice?drawHome(true):roundDone(w)}
 function complete(finished){
  if(mode!=='running'||screen!=='breath')return;
  cancelBreath();mode='complete';wrap.dataset.phase='done';orb.className='breath-orb wind-orb';action.textContent='Continue';hint.textContent='';orb.setAttribute('aria-label','Continue');if(finished)timer=setTimeout(()=>{if(screen==='breath'&&mode==='complete')continueOn()},MagicFX.reduced()?9000:5500);
  if(finished){data.breaths++;badges();state.textContent='Centered & Ready!';cue.textContent='A calm mind never misses a dink.';talk(BREATH_DONE)}
  else{state.textContent='Ready for the next set!';cue.textContent='Move at your own pace, champ.';stopVoice()}
  setMusicVolume();
 }
 function phase(which){
  if(mode!=='running'||screen!=='breath')return;
  const inhale=which==='in';wrap.dataset.phase=inhale?'inhale':'exhale';orb.className='breath-orb wind-orb '+(inhale?'inhale':'exhale');
  action.textContent=inhale?'Breathe in':'Breathe out';hint.textContent='Tap to skip';orb.setAttribute('aria-label',(inhale?'Breathe in':'Breathe out')+'. Tap to skip.');
  state.textContent=inhale?'Breathe in peace & strength…':'Slowly exhale with gratitude…';cue.textContent=breathInstruction(w,which);
  playBreathAudio(which);
  breathTimer=setTimeout(()=>{if(mode!=='running'||screen!=='breath')return;if(inhale){phase('out')}else{dots.children[n].classList.add('done');n++;if(n===3)complete(true);else phase('in')}},inhale?3500:4000);
 }
 orb.addEventListener('click',()=>{
  if(mode==='complete'){continueOn();return}
  if(mode==='running'){complete(false);return}
  mode='running';n=0;breathActive=true;breathAbort=()=>complete(false);stopVoice();setMusicVolume();phase('in')
 });
}
function sayJewel(e){const j=e.target.closest?.('.jewel-slot.unlocked');if(!j)return;const row=Gifts.wisdom[+j.dataset.row],line=row&&row[+j.dataset.col];if(!line)return;audioInit();sound('hint');const r=j.getBoundingClientRect();MagicFX.spark(r.left+r.width/2,r.top+r.height/2,18,.8);const w=stage.querySelector('.wisdom');if(w)w.lastChild.textContent=line;talk(line)}
stage.addEventListener('click',sayJewel);
function jewelRow(n=data.level){return '<div class="jewels-row" aria-label="'+levelName(n)+' gems">'+worlds.map(w=>'<div data-row="'+levelIndex(n)+'" data-col="'+worlds.indexOf(w)+'" class="jewel-slot '+(rp.earned(data,n,w.key)?'unlocked':'locked')+'" title="'+w.title+': '+(rp.earned(data,n,w.key)?'earned':'not earned')+'" aria-label="'+w.title+' '+(rp.earned(data,n,w.key)?'earned':'not earned')+'">'+gemArt(w,n)+'</div>').join('')+'</div>'}

const royalSpeech="Five championship gems in the books, Chris! Not bad for someone whose sister bought her a memory game! Between the racquetball court, pickleball, and remembering every birthday in the family, I knew you'd crush Level One. So proud of you, sweetheart!";
const films=[
 {src:'level-one-coronation.mp4',cues:[[0,'Entering the Hall of Fame Pavilion…'],[3,'Five championship gems in the books, Chris!'],[5.9,'Not bad for someone whose sister bought her a memory game!'],[9.2,'Between the racquetball court, pickleball,'],[11.3,'and remembering every birthday in the family,'],[13.8,"I knew you'd crush Level One."],[15.7,'So proud of you, sweetheart!'],[17.9,'']],speech:royalSpeech},
 {src:'level-2-coronation.mp4',cues:[[2.4,'Level Two swept clean!'],[4.95,'Five more gems shining on the board.'],[7.4,'Even as a loyal Boston Red Sox fan,'],[9.7,'I have to fly the W for my favorite Cubs fan today!'],[13.6,'']],speech:"Level Two swept clean! Five more gems shining on the board. Even as a loyal Boston Red Sox fan, I have to fly the W for my favorite Cubs fan today!"},
 {src:'level-3-coronation.mp4',cues:[[2.4,'Look at those heart-cut championship gems, babe!'],[5.8,'Level Three is yours.'],[7.65,'Your dad would be smiling behind that peanut and candy counter'],[10.6,'watching you compete with so much joy.'],[13.5,'']],speech:"Look at those heart-cut championship gems, babe! Level Three is yours. Your dad would be smiling behind that peanut and candy counter watching you compete with so much joy."},
 {src:'level-4-coronation.mp4',cues:[[2.4,'Twelve cards on the court and you didn’t miss a beat!'],[5.7,'Level Four complete.'],[7.4,'You fight the good fight, you keep the faith,'],[9.8,'and I have something golden waiting for you at the podium.'],[13,'']],speech:"Twelve cards on the court and you didn't miss a beat! Level Four complete. You fight the good fight, you keep the faith, and I have something golden waiting for you at the podium."},
 {src:'level-5-coronation.mp4',cues:[[3.0,'Sixteen cards, five divisions, twenty-five gems—'],[7.5,'Chris Evon, you did it!'],[9.6,'Tell your sister her little memory test officially backfired!'],[13.45,'For your Hall of Fame grit, your generous faith,'],[16.1,'and loving me even when Boston plays Chicago,'],[19.1,'step up and claim your Olympic Gold Laurel.'],[21.8,'I love you, champ!'],[23.8,'']],speech:"Sixteen cards, five divisions, twenty-five gems—Chris Evon, you did it! Tell your sister her little memory test officially backfired! For your Hall of Fame grit, your generous faith, and loving me even when Boston plays Chicago, step up and claim your Olympic Gold Laurel. I love you, champ!"}
];
films.forEach((f,i)=>{if(i)voiceClips[f.speech]='assets/voice/level-'+(i+1)+'.mp3'});

let royalFilm=null,royalFilmEscape=null;
function stopRoyalFilm(){
 if(royalFilmEscape)document.removeEventListener('keydown',royalFilmEscape);
 royalFilmEscape=null;
 const old=royalFilm;royalFilm=null;
 if(old){old.querySelectorAll('video,audio').forEach(m=>{m.pause();m.removeAttribute('src');m.load()});old.remove();$('.game-shell').inert=false}
 cutscenePlaying=false;
}
function playRoyalFilm(n,onFinish){
 stopRoyalFilm();stopVoice();stopMusic();cutscenePlaying=true;
 const i=levelIndex(n),spec=films[i],film=document.createElement('div');
 royalFilm=film;film.className='royal-film';film.setAttribute('role','dialog');film.setAttribute('aria-modal','true');
 film.setAttribute('aria-label','Coach Terry’s '+levelName(n)+' celebration');
 film.innerHTML='<video playsinline preload="auto" poster="assets/castle-hall.jpg"></video><audio preload="auto"></audio><div class="royal-film-shade"></div><button class="journey-control" id="royalSkip">Skip celebration</button><button class="primary film-start" hidden>Play celebration</button><p class="royal-film-caption" hidden></p>';
 document.body.append(film);$('.game-shell').inert=true;
 const movie=film.querySelector('video'),skip=$('#royalSkip'),play=film.querySelector('.film-start'),caption=film.querySelector('p'),score=film.querySelector('audio');
 movie.muted=!data.sound||!data.voice;movie.volume=.92;
 const music=i>0&&data.sound&&data.music;
 if(music)score.src='assets/audio/fanfare-'+(i+1)+'.mp3';
 function done(error=false){
  if(royalFilm!==film)return;
  stopRoyalFilm();onFinish();startMusic();$('#royalContinue')?.focus({preventScroll:true});
  if(error)console.warn('Celebration film unavailable:',spec.src);
 }
 function showPlay(){if(royalFilm===film&&!movie.ended){score.pause();play.hidden=false;play.focus({preventScroll:true})}}
 function sync(){if(music&&royalFilm===film&&!movie.paused){if(Math.abs(score.currentTime-movie.currentTime)>.24)score.currentTime=movie.currentTime;if(score.paused)score.play().catch(()=>{})}}
 function run(){play.hidden=true;skip.focus({preventScroll:true});movie.play().catch(showPlay);if(music)score.play().catch(()=>{})}
 royalFilmEscape=e=>{if(e.key==='Escape'){e.preventDefault();done()}else if(e.key==='Tab'){e.preventDefault();(!play.hidden&&document.activeElement===skip?play:skip).focus()}};
 document.addEventListener('keydown',royalFilmEscape);skip.onclick=()=>done();play.onclick=run;
 movie.onplaying=()=>{play.hidden=true;sync()};movie.onwaiting=()=>score.pause();movie.onpause=showPlay;
 movie.ontimeupdate=()=>{let line='';for(const [time,words] of spec.cues)if(movie.currentTime>=time)line=words;caption.hidden=!line;caption.textContent=line;if(movie.readyState>=3)sync()};
 movie.onended=()=>done();movie.onerror=()=>done(true);
 movie.src='assets/'+spec.src;run();
}
function bindShelf(){stage.querySelectorAll('[data-piece]').forEach(b=>b.onclick=()=>{const g=Gifts.outfit[+b.dataset.piece];if(!b.classList.contains('owned')){b.classList.remove('nudge');void b.offsetWidth;b.classList.add('nudge');sound('tap');return}sound('hint');const r=b.getBoundingClientRect();MagicFX.spark(r.left+r.width/2,r.top+r.height/2,26,.9);const w=stage.querySelector('.wisdom');if(w)w.innerHTML='<small>'+g.name+'</small>'+esc(g.words);talk(g.say)})}
function wardrobe(){
 cleanup();setScreen('wardrobe');game=null;theme(null);const have=Gifts.pieces(data).length;
 stage.innerHTML='<div class="panel ceremony royal-coronation wardrobe"><h1>'+(have===5?'Hall of Fame Champion Chris!':'Build a Champion Locker')+'</h1><div class="gift-stage worn"><img class="doll doll-after" src="'+Gifts.doll(Gifts.dressed(data))+'" alt="Little Chrissy wearing '+have+' of 5 Champion kit pieces"></div><p class="wisdom"><small>'+have+' of 5 Champion Gear Pieces</small>'+(have?'Tap any piece to hear Coach Terry’s tribute.':'Sweep a division to unlock your first piece of Champion gear!')+'</p>'+Gifts.shelf(data)+'<div class="btn-row"><button class="primary" id="wardrobeBack">🏛️ Pavilion Map</button><button class="secondary" id="wardrobeJewels">🏅 Trophy Vault</button></div></div>';
 $('#wardrobeBack').onclick=()=>drawHome(false);$('#wardrobeJewels').onclick=collection;bindShelf();talk(Gifts.lines.wardrobe);
}
function showCoronation(n,onContinue=()=>drawHome(false),demo=false){
 if(jewelCount(n)!==5&&!demo)return;
 cleanup();setScreen('coronation');theme(null);
 const i=levelIndex(n),spec=films[i];
 const mark=()=>{if(demo)return;rp.celebrate(data,n);save()};
 let given=false;
 const again=demo||Gifts.owned(data,n),s=demo?i:Gifts.slot(data,n),crown=s===4,gift=Gifts.outfit[s],before=again?s:Gifts.dressed(data);
 const give=()=>{if(screen!=='coronation')return;mark();const st=$('.gift-stage');if(!st)return;const after=st.querySelector('.doll-after');after.src=Gifts.doll(again?s+1:Gifts.dressed(data));st.classList.add('giving');sound('jewel-reveal');if(!given)talk([Gifts.lines.newGift,300,gift.say].concat(crown?[500,Gifts.lines.complete]:[]));given=true;const wear=()=>{if(!st.isConnected)return;st.classList.add('worn');sound('match');const r=st.getBoundingClientRect();MagicFX.confetti(r.left+r.width/2,r.top+r.height*.7);MagicFX.spark(r.left+r.width/2,r.top+r.height*(crown?.2:.5),crown?90:55,1.5);$('#royalContinue').classList.add('ready')};timer=setTimeout(wear,MagicFX.reduced()?0:3000)};
 const celebrate=give;
 const illustration='<div class="gift-stage" data-show="'+n+'"><img class="doll doll-before" src="'+Gifts.doll(before)+'" alt=""><img class="doll doll-after" src="'+Gifts.doll(before)+'" alt="Champion Aunt Chris on the podium"><div class="gift-reveal"><span class="gift-halo"></span><img src="'+Gifts.item(s)+'" alt="'+gift.name+'"></div></div>';
 stage.innerHTML='<div class="panel ceremony royal-coronation '+(crown?'final-gift':'')+'"><div class="eyebrow">'+levelName(n)+' Champion</div><h1>'+gift.name+'</h1>'+illustration+'<p class="wisdom"><small>Coach Terry’s Tribute</small>'+esc(gift.words)+'</p>'+Gifts.shelf({celebratedLevels:Array(s)},s)+'<p class="royal-quote" hidden></p><div class="btn-row"><button class="primary" id="royalContinue">'+(crown?'Claim My Gold Laurel':'Continue')+'</button><button class="secondary" id="royalReplay">Watch again</button></div></div>';
 $('#royalContinue').onclick=()=>{mark();onContinue()};bindShelf();
 $('#royalReplay').onclick=()=>playRoyalFilm(n,celebrate);
 if(MagicFX.reduced()){mark();const quote=$('.royal-quote');quote.textContent=spec.speech;quote.hidden=false;$('#royalReplay').textContent='Watch celebration';give()}
 else playRoyalFilm(n,celebrate);
}
function roundDone(w){
 cleanup();setScreen('done');const onward=nextWorld();talk(ROUND_DONE);
 stage.innerHTML='<div class="panel ceremony">'+(jewelCount(16)===5?'<img class="collection-tiara" src="assets/crystal-tiara.webp" alt="Your Olympic Gold Laurel">':'')+'<h2>Hall of Fame Form, Chris!</h2><p>Mind sharp, spirit strong — your sister’s memory test doesn’t stand a chance.</p>'+jewelRow()+'<p>'+jewelCount()+' of 5 division gems earned</p>'+(onward?'<button class="next-kingdom" id="nextKingdom" style="--light:'+onward.light+';--tile:'+onward.tile+';--dark:'+onward.dark+'"><span class="world-icon">'+art(onward,0)+'</span><span><small>Next Event</small>'+onward.title+'</span><i aria-hidden="true">▶</i></button>':'')+'<div class="btn-row"><button class="'+(onward?'secondary':'primary')+'" id="playAgain">Play again</button><button class="secondary" id="chooseWorld">🏛️ Other Events</button><button class="secondary" id="rest">🥜 Take Five</button></div></div>';
 if(onward)$('#nextKingdom').onclick=()=>startGame(onward);
 $('#playAgain').onclick=()=>startGame(w);
 $('#chooseWorld').onclick=()=>drawHome(true);
 $('#rest').onclick=()=>{drawHome(false);talk(FAREWELL)};
}
function collection(){
 cleanup();setScreen('collection');game=null;theme(null);talk(COLLECTION_LINE);
 stage.innerHTML='<div class="panel ceremony training-collection">'+(jewelCount(16)===5?'<button class="tiara-keepsake" data-celebrate="16"><img class="collection-tiara" src="assets/crystal-tiara.webp" alt=""><span>Olympic Gold Laurel</span></button>':'')+'<h2>Chris Evon’s Trophy Vault</h2><p class="wisdom"><small>'+rp.total(data)+' of 25 Championship Gems</small>Tap any earned gem to hear Coach Terry’s wisdom.</p><div class="level-collection">'+levels.map((l,i)=>'<section class="collection-level"><div><strong>Division '+(i+1)+' · '+l.n+' cards</strong><small>'+l.cut+' cut · '+jewelCount(l.n)+'/5</small></div>'+jewelRow(l.n)+(jewelCount(l.n)===5?'<button data-celebrate="'+l.n+'" class="secondary">Watch</button>':'')+'</section>').join('')+'</div><div class="btn-row"><button class="primary" id="collectionBack">🏛️ Pavilion Map</button><button class="secondary" id="collectionOutfit">🏅 Champion Kit</button><button class="secondary" id="theaterBtn">🎬 Highlight Reels</button></div></div>';
 $('#collectionBack').onclick=()=>drawHome(true);$('#collectionOutfit').onclick=wardrobe;stage.querySelectorAll('[data-celebrate]').forEach(b=>b.onclick=()=>showCoronation(+b.dataset.celebrate,collection));
}
function calmCorner(){
 cleanup();setScreen('calm');game=null;theme(null);talk(CALM_LINE);
 stage.innerHTML='<div class="panel ceremony"><span class="eyebrow">Timeout · Reset Between Sets</span><div class="reward-gem">🏅</div><h2>Coach’s Recovery Huddle</h2><p>Step off the court for a quick champion mindset check or a slow recovery breath with Coach Terry.</p><div class="btn-row"><button class="primary" id="practiceAff">💬 Champion Mindset</button><button class="secondary" id="practiceBreath">🌬️ Recovery Breath</button></div><button class="footer-btn" id="calmBack" style="margin-top:20px">🏛️ Pavilion Map</button></div>';
 $('#practiceAff').onclick=()=>showAffirm(worlds[Math.floor(Math.random()*worlds.length)],true);
 $('#practiceBreath').onclick=()=>showBreath(worlds[Math.floor(Math.random()*worlds.length)],true);
 $('#calmBack').onclick=()=>drawHome(true);
}
function settings(){
 audioInit();const m=$('#modal');m.hidden=false;
 m.innerHTML='<div role="dialog" aria-modal="true" aria-labelledby="settingsTitle" tabindex="-1" class="dialog"><h2 id="settingsTitle">Game & Preview Settings</h2><p>Customize audio, motion, player names, or preview all 5 celebration films.</p>'+[['sound','Sound effects and audio'],['voice','Coach Terry’s voice (ElevenLabs)'],['music','1960s Soul & Oldies Groove'],['motion','Reduce motion'],['unlock','Preview Mode: unlock all 5 celebrations & voice check']].map(([key,label])=>'<label class="setting-row" for="setting-'+key+'">'+label+'<input id="setting-'+key+'" type="checkbox" '+(data[key]?'checked':'')+'></label>').join('')+'<p class="names-title">Doubles / Family Player Names</p><div class="name-grid">'+Gifts.crests.map((c,i)=>'<label><span aria-hidden="true">'+c.icon+'</span><input type="text" maxlength="12" autocomplete="off" data-name="'+i+'" aria-label="Name for player '+(i+1)+'" placeholder="'+c.name+'" value="'+esc(typeof data.names[i]==="string"?data.names[i]:"")+'"></label>').join('')+'</div><p class="muted">Made with love for Aunt Chris & Aunt Terry. Progress saves locally on this device.</p><div class="btn-row"><button class="primary" id="closeSettings">Done</button></div></div>';
 let last=document.activeElement;
 function close(){m.hidden=true;document.removeEventListener('keydown',trap);last?.focus?.()}
 function trap(e){if(e.key==='Escape'){close();return}if(e.key==='Tab'){let a=[...m.querySelectorAll('input,button')],i=a.indexOf(document.activeElement);if(e.shiftKey&&i<=0){e.preventDefault();a.at(-1).focus()}else if(!e.shiftKey&&i===a.length-1){e.preventDefault();a[0].focus()}}}
 m.querySelector('.dialog').focus();document.addEventListener('keydown',trap);
 m.querySelectorAll('[data-name]').forEach(input=>input.oninput=()=>{const names=Gifts.crests.map((_,i)=>typeof data.names[i]==='string'?data.names[i]:'');names[+input.dataset.name]=input.value.trim().slice(0,12);data.names=names;save()});
 m.querySelectorAll('input[type=checkbox]').forEach(input=>input.onchange=()=>{data[input.id.slice(8)]=input.checked;if(!data.sound||!data.voice)stopVoice();if(!data.sound)stopBreathAudio();if(!data.sound||!data.music)stopMusic();else startMusic();save()});
 $('#closeSettings').onclick=close;m.onclick=e=>{if(e.target===m)close()};
}
$('#brand').onclick=()=>{audioInit();drawHome(true)};$('#homeBtn').onclick=()=>{audioInit();drawHome(true)};$('#treasure').onclick=()=>{audioInit();collection()};$('#practiceBtn').onclick=()=>{audioInit();calmCorner()};$('#settingsBtn').onclick=settings;
$('#soundToggle').onclick=()=>{data.sound=!data.sound;if(!data.sound){stopVoice();stopBreathAudio();stopMusic()}else{audioInit();sound('tap')}save()};
$('#speakBtn').onclick=()=>{audioInit();speak(lastSpoken||hostSpeech.textContent)};
princess.querySelector('img').addEventListener('error',()=>princess.classList.add('asset-missing'));
if(princess.querySelector('img').complete&&!princess.querySelector('img').naturalWidth)princess.classList.add('asset-missing');
document.addEventListener('visibilitychange',()=>{if(document.hidden){if(breathAbort)breathAbort();stopVoice();stopBreathAudio();stopMusic()}else if(hasEntered){startMusic()}});
function enter(quiet){hasEntered=true;document.body.classList.add('menu-reveal');if(quiet){data.sound=false;stopMusic()}else{data.sound=true;data.music=true;data.voice=true}save();$('#entrance').hidden=true;document.querySelector('.game-shell').inert=false;audioInit();talk(INTRO_LINE,false);$('#main').focus({preventScroll:true})}
$('#enterGame').onclick=()=>ChrisJourney.start({quiet:false,motion:data.motion,onArrive:()=>enter(false)});
$('#enterQuiet').onclick=()=>ChrisJourney.start({quiet:true,motion:data.motion,onArrive:()=>enter(true)});
updateHeader();drawHome();
addEventListener('load',()=>setTimeout(()=>{warmImages(['assets/critters.webp','assets/chest.webp','assets/chest-closed.webp','assets/princess-cheer.webp',Gifts.doll(Gifts.dressed(data))]);warmVoice(Object.values(Gifts.lines))},400));
