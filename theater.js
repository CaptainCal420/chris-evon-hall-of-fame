/* Highlight Reels: replay every division celebration film & listen to Coach Terry's voice lines. */
const Theater=(()=>{
 const open=n=>rp.count(data,n)===5&&data.celebratedLevels.includes(n);
 const groups=()=>[['Champion Gear',Gifts.outfit.map(g=>g.say)],...levels.map((l,i)=>['Division '+(i+1)+' Coach Wisdom',Gifts.wisdom[i]]),['Coach Terry Lines',['together','newGift','helpReady','teamDone','nextPlayer','nextLevel','wardrobe','complete'].map(k=>Gifts.lines[k])]];
 function show(){
  cleanup();setScreen('theater');game=null;theme(null);
  const any=levels.some(l=>open(l.n));
  stage.innerHTML='<div class="panel ceremony theater"><h1>Highlight Reels</h1><div class="show-row">'+levels.map((l,i)=>{const mine=open(l.n),can=mine||data.unlock,g=Gifts.outfit[mine?Gifts.slot(data,l.n):i];
   return '<button class="show'+(can?'':' locked')+'" data-show-level="'+l.n+'" aria-label="'+(can?'Watch the Division '+(i+1)+' celebration':'Division '+(i+1)+' celebration, still to earn')+'"><span class="show-screen"><img src="assets/theater/level-'+(i+1)+'.webp" alt="">'+(can?'<i class="show-play" aria-hidden="true">▶</i>':'<i class="show-lock" aria-hidden="true">🔒</i>')+'</span><img class="show-gift" src="'+Gifts.item(Gifts.outfit.indexOf(g))+'" alt=""><strong>Division '+(i+1)+'</strong>'+(can&&!mine?'<small>Preview</small>':'')+'</button>'}).join('')+'</div>'+
   (data.unlock?'<details class="voice-check"><summary>Listen to Coach Terry’s voice lines</summary>'+groups().map(([t,list],a)=>'<p>'+t+'</p><div>'+list.map((line,b)=>'<button class="voice-line" data-line="'+a+'-'+b+'">▶ '+esc(line)+'</button>').join('')+'</div>').join('')+'</details>':'')+
   '<div class="btn-row"><button class="primary" id="theaterBack">🏛️ Pavilion Map</button></div></div>';
  $('#theaterBack').onclick=()=>drawHome(false);
  stage.querySelectorAll('[data-show-level]').forEach(b=>b.onclick=()=>{const n=+b.dataset.showLevel;audioInit();if(open(n)||data.unlock)showCoronation(n,show,!open(n));else{b.classList.remove('nudge');void b.offsetWidth;b.classList.add('nudge');sound('tap')}});
  stage.querySelectorAll('[data-line]').forEach(b=>b.onclick=()=>{const[a,c]=b.dataset.line.split('-');audioInit();stage.querySelectorAll('.voice-line.on').forEach(x=>x.classList.remove('on'));b.classList.add('on');talk(groups()[a][1][c])});
  if(!any&&!data.unlock)hostSpeech.textContent='Sweep a division to unlock your first Coach Terry celebration film!'}
 stage.addEventListener('click',e=>{if(e.target.closest('#theaterBtn')){audioInit();show()}});
 if(location.hash==='#grownups'){data.unlock=true;save();for(const[id,q]of[['#enterGame',false],['#enterQuiet',true]])$(id).onclick=()=>{enter(q);show()}}
 return {show,open};
})();
