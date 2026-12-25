/* Champion Kit: Aunt Chris's 5 progressive Hall of Fame gear pieces, 25 wisdom gems, and 1-4 players on one screen. */
const Gifts=(()=>{
 const outfit=[
  {n:4,name:'Pro Court Sneakers',say:"First up: your Pro Court Sneakers. Every championship starts from the ground up—and keeps your toes safely out of the kitchen!",words:'Every championship starts from the ground up — toes safely out of the kitchen!'},
  {n:6,name:'Hall of Fame Warm-Up Suit',say:"Next: your Hall of Fame Olympic Warm-Up Suit! Looking sharp in championship navy and gold—with just enough Cubs blue to make me smile.",words:'Championship navy and gold — with just enough Cubs blue to make Terry smile.'},
  {n:8,name:'Team Evon Victory Jacket',say:"Here's your Team Evon Olympic Victory Jacket! Draped over the shoulders of a pioneer who built courts and communities.",words:'Draped over the shoulders of a pioneer who built courts and communities.'},
  {n:12,name:"Golden Founder's Paddle",say:"Now take your Golden Founder's Paddle! From the Women's Racquetball Hall of Fame to founding the U.S. Open of Pickleball, nobody swings it better.",words:'From the Racquetball Hall of Fame to founding the US Open of Pickleball — nobody swings it better.'},
  {n:16,name:'Olympic Gold Laurel & Medal',say:"And finally, the Olympic Gold Laurel Crown and Hall of Fame Medal. You never needed gold to be my champion, Chris—you always were.",words:'You never needed gold to be our champion, Chris — you always were.'}
 ];
 const wisdom=[
  [
    "Champions don't just play for trophies on a shelf—they play for the people and purpose that last.",
    "Two are always better than one—even when one cheers for Wrigley and one cheers for Fenway!",
    "Life's sweetest moments usually start with a generous scoop and a grateful heart.",
    "Out by the lake or out on the trail, a quiet moment in the sun renews your strength every time.",
    "Remembering everybody's birthday is really just your way of reminding people they matter."
  ],
  [
    "Whatever court you step onto, bring your whole heart and leave nothing in the bag.",
    "A cheerful heart really is the best medicine—especially during extra innings!",
    "Every good gift in life gets sweeter when you share it, just like your dad did behind that counter.",
    "Steady steps carry you across any bridge—you never have to rush to go the distance.",
    "Today is a gift, sweetheart. Soak it in, smile big, and have a blast."
  ],
  [
    "Run your race with patience and grit—Hall of Famers are built one rally at a time.",
    "Patience, grit, and love—and lucky for me, love even survives Cubs versus Red Sox!",
    "Kind words are like honeycomb from a candy shop—sweet to the soul and good for the spirit.",
    "When you rest your mind and trust your footing, your energy comes soaring right back.",
    "Here's to every year ahead being full of laughter, good health, and family who adore you."
  ],
  [
    "Never get tired of doing good and building communities—the harvest always shows up right on time.",
    "Stay joyful in big moments, patient in tough rallies, and grateful after the buzzer.",
    "Count the sweet blessings twice—once for where you started, and once for who's walking beside you.",
    "Strength and dignity are your real signature outfit, Chris—so laugh at the days to come!",
    "Good company and a warm word from someone who loves you make every season brighter."
  ],
  [
    "Strong and courageous—from the racquetball Hall of Fame to founding the U.S. Open of Pickleball, and every day since.",
    "Wherever the road goes, I'm right there in your corner—from Chicago to Boston and back.",
    "A joyful spirit is real competitive strength—nobody plays looser than someone who's grateful.",
    "One clear, steady step down the trail at a time—grace carries you the rest of the way.",
    "Mind sharp, heart full, sister officially proven wrong—forever my Hall of Fame champion!"
  ]
];
 const lines={
  newGift:"Step up to the podium, champ! New Champion gear unlocked!",
  helpReady:"Coach's whistle is ready! Tap the golden star if you want a doubles assist.",
  together:"Doubles mode! Take turns finding the pairs—Cubs and Red Sox on the same team!",
  teamDone:"Every match cleared together! Now that is championship doubles!",
  nextPlayer:"Rotate the serve—next player's turn!",
  nextLevel:"Moving up a division! Ready for the next championship tier, Chris!",
  wardrobe:"Welcome to your Champion Locker! Look at all the Hall of Fame gear you've earned.",
  complete:"Full Hall of Fame Champion! Five for five—call your sister and tell her your memory is undefeated!"
 };
 const clips=window.chrisVoiceClips||(window.chrisVoiceClips={}),dir='assets/voice/';
 outfit.forEach((g,i)=>clips[g.say]=dir+'gift-'+(i+1)+'.mp3');
 wisdom.forEach((row,l)=>row.forEach((s,w)=>clips[s]=dir+'wisdom-'+(l+1)+'-'+(w+1)+'.mp3'));
 for(const [k,s] of Object.entries(lines))clips[s]=dir+(k==='together'?'together-play':k)+'.mp3';

 const level=n=>outfit.findIndex(g=>g.n===n);
 const owned=(data,n)=>data.celebratedLevels.includes(n);
 const dressed=data=>Math.min(5,data.celebratedLevels.length);
 const pieces=data=>outfit.slice(0,dressed(data));
 const slot=(data,n)=>{const i=data.celebratedLevels.indexOf(n);return Math.min(4,i<0?data.celebratedLevels.length:i)};
 const item=i=>'assets/outfit/item-'+(i+1)+'.webp';
 const doll=i=>'assets/outfit/chris-'+i+'.webp';
 function shelf(data,fresh=-1){return '<div class="outfit-shelf" role="list" aria-label="Champion kit">'+outfit.map((g,i)=>{const has=i<dressed(data)||i===fresh;return '<button type="button" role="listitem" class="outfit-item '+(has?'owned':'waiting')+(i===fresh?' fresh':'')+'" data-piece="'+i+'" aria-label="'+g.name+(has?'':', still to earn')+'"><img src="'+item(i)+'" alt=""><span>'+g.name+'</span></button>'}).join('')+'</div>'}

 const crests=[
  {icon:'🏆',name:'Chris',color:'#f6c75b'},
  {icon:'❤️',name:'Terry',color:'#e0535c'},
  {icon:'🎁',name:'Sister',color:'#6fd39a'},
  {icon:'⚾',name:'Cubbie',color:'#62a8ff'}
 ];
 const playerName=(data,i)=>(Array.isArray(data.names)&&typeof data.names[i]==='string'&&data.names[i].trim())||crests[i].name;
 return {outfit,wisdom,lines,level,owned,slot,pieces,item,dressed,doll,shelf,crests,playerName};
})();
