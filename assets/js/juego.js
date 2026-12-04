'use strict';
// Gradient Quest. Todos los recursos visuales se dibujan con Canvas, sin dependencias externas.
const $=id=>document.getElementById(id);
const canvas=$('gameCanvas'),ctx=canvas.getContext('2d');
let W=1280;
const H=720,G=625,WORLD=2630;
let lastCanvasWidth=0,lastCanvasHeight=0;
function resizeCanvas(){
 const rect=canvas.getBoundingClientRect();
 if(rect.width<1||rect.height<1)return;
 const nextW=Math.max(320,Math.min(2400,Math.round(H*rect.width/rect.height)));
 const dpr=Math.min(window.devicePixelRatio||1,window.matchMedia('(pointer:coarse)').matches?1.35:1.5);
 const targetWidth=Math.round(nextW*dpr),targetHeight=Math.round(H*dpr);
 if(nextW===W&&lastCanvasWidth===targetWidth&&lastCanvasHeight===targetHeight)return;
 W=nextW;lastCanvasWidth=targetWidth;lastCanvasHeight=targetHeight;
 canvas.width=targetWidth;canvas.height=targetHeight;
 ctx.setTransform(dpr,0,0,dpr,0,0);
 ctx.imageSmoothingEnabled=true;
 if(typeof camera==='number')camera=Math.max(0,Math.min(camera,Math.max(0,WORLD-W)));
}
const worlds=[
 {title:'Bosque Esmeralda',short:'Bosque',icon:'🌳',subtitle:'La ruta hacia el origen',a:'#124b50',b:'#172048',sky:['#103c54','#3c8b80','#9de7b4'],ground:'#2d6e65',floor:'#4d9d76',decor:'#c4f1a0',enemy:'#f78aaa'},
 {title:'Desierto Vectorial',short:'Desierto',icon:'🏜️',subtitle:'El avance hacia el este',a:'#965e46',b:'#422c58',sky:['#562c62','#c47567','#ffdd9c'],ground:'#96654e',floor:'#e4a76e',decor:'#fff0b0',enemy:'#a86ffc'},
 {title:'Cumbres Celestes',short:'Montaña',icon:'🏔️',subtitle:'La pendiente más pronunciada',a:'#2e6a9d',b:'#202960',sky:['#1a386f','#5797c7','#d2f0ff'],ground:'#4d7aa0',floor:'#b0d9ed',decor:'#eeffff',enemy:'#6f8ef5'},
 {title:'Océano Térmico',short:'Océano',icon:'🌊',subtitle:'La temperatura en movimiento',a:'#166e7a',b:'#162f64',sky:['#073a68','#127c91','#45d5bb'],ground:'#126a75',floor:'#5fbdab',decor:'#a7fff0',enemy:'#fa9bd7'},
 {title:'Estación Tridimensional',short:'Estación',icon:'🪐',subtitle:'La misión de las tres coordenadas',a:'#413f99',b:'#20224c',sky:['#090d2e','#292668','#725ab0'],ground:'#424e83',floor:'#8391c4',decor:'#c6b4ff',enemy:'#8dceff'},
 {title:'Ciudadela del Caos',short:'Ciudadela',icon:'🏰',subtitle:'La dirección del máximo crecimiento',a:'#743353',b:'#230d38',sky:['#160b2e','#53244e','#ab4c61'],ground:'#543650',floor:'#9a577d',decor:'#ffb4d3',enemy:'#a46afd'}
];
const problems=[
 {title:'El origen perdido',source:'Ejemplo: f(x,y,z) = x² + y² + z²',question:'Kai está en P(2, 1, 3) y camina en dirección al origen. ¿Cuál es la derivada direccional de f en ese punto?',formula:'f(x,y,z) = x² + y² + z²<br>P = (2, 1, 3), &nbsp; Q = (0, 0, 0)',options:['2√14','−2√14','−14','−2/√14'],correct:1,hint:'Calcula ∇f(P) = (4, 2, 6). El vector hacia el origen es (−2, −1, −3), pero debes dividirlo entre su norma √14.',steps:['Gradiente: ∇f = (2x, 2y, 2z). En P(2,1,3): ∇f(P) = (4, 2, 6).','Dirección hacia el origen: v = Q − P = (−2, −1, −3).','Norma: ‖v‖ = √(4 + 1 + 9) = √14. Vector unitario: u = (−2, −1, −3)/√14.','Producto punto: Dᵤf(P) = (4, 2, 6) · u = (−8 − 2 − 18)/√14 = −28/√14 = −2√14.'],result:'Dᵤf(2,1,3) = −2√14 ≈ −7,483. La función disminuye al caminar hacia el origen.'},
 {title:'El sendero del este',source:'Problema 13: superficie de una montaña',question:'En la montaña f(x,y) = 1200 − 3x² − 2y², Kai está en (−10, 5). Si avanza hacia el este, ¿asciende o desciende y a qué razón?',formula:'f(x,y) = 1200 − 3x² − 2y²<br>P = (−10, 5), &nbsp; este = (1, 0)',options:['Desciende a razón de 60','Asciende a razón de 20','Asciende a razón de 60','No cambia de altura'],correct:2,hint:'La dirección este es u = (1, 0). Obtén ∇f = (−6x, −4y), evalúa en (−10, 5) y haz el producto punto.',steps:['Calcula ∇f(x,y) = (−6x, −4y).','En P(−10,5): ∇f(P) = (60, −20).','El este corresponde al vector unitario u = (1, 0).','Dᵤf(P) = (60, −20) · (1, 0) = 60.'],result:'Dᵤf = +60 pies/pie. Como es positiva, Kai asciende hacia el este.'},
 {title:'El ascenso legendario',source:'Problema 13(a): dirección de la ladera más pronunciada',question:'En P(−10, 5), ¿cuál es la dirección unitaria de máximo ascenso de la montaña?',formula:'f(x,y) = 1200 − 3x² − 2y²<br>P = (−10, 5)',options:['(−3, 1)/√10','(3, −1)/√10','(1, 3)/√10','(−1, −3)/√10'],correct:1,hint:'La función crece más rápido en dirección del gradiente. En P, ∇f = (60, −20). Normaliza ese vector.',steps:['Gradiente de la montaña: ∇f(x,y) = (−6x, −4y).','En el punto P(−10,5): ∇f(P) = (60, −20) = 20(3, −1).','Norma del gradiente: ‖∇f(P)‖ = √(60² + (−20)²) = 20√10.','Dirección unitaria del ascenso máximo: u = ∇f/‖∇f‖ = (3, −1)/√10.'],result:'uₘₐₓ = (3, −1)/√10. La mayor razón de ascenso es 20√10 ≈ 63,246 pies/pie.'},
 {title:'El termómetro de la abeja',source:'Problema 12: abeja que se aleja del origen',question:'Una abeja está en P(−1, 0, 1) y vuela en dirección v = (−1, −π, 1). ¿Cuál es la razón de cambio de temperatura?',formula:'T(x,y,z) = 10 / (x² + y² + z²)<br>P = (−1, 0, 1), &nbsp; v = (−1, −π, 1)',options:['10/√(π² + 2)','−10/√(π² + 2)','−5/√(π² + 2)','0'],correct:1,hint:'∇T(P) = (5, 0, −5). Normaliza v usando ‖v‖ = √(π² + 2) y calcula su producto punto.',steps:['Deriva T = 10(x²+y²+z²)⁻¹: ∇T = −20(x,y,z)/(x²+y²+z²)².','En P(−1,0,1), el denominador es (1+0+1)² = 4, así que ∇T(P) = (5, 0, −5).','Vector unitario de vuelo: u = (−1, −π, 1)/√(π² + 2).','DᵤT(P) = (5,0,−5) · u = (−5−5)/√(π² + 2) = −10/√(π² + 2).'],result:'DᵤT = −10/√(π²+2) ≈ −2,903 °C/m. La temperatura disminuye.'},
 {title:'La cámara exponencial',source:'Ejemplo: T = 200e^(−x²−3y²−9z²), de P hacia (3,−3,3)',question:'En P(2, −1, 2), ¿cuál es la derivada direccional de T al avanzar hacia Q(3, −3, 3)?',formula:'T(x,y,z) = 200e<sup>−x²−3y²−9z²</sup><br>P = (2, −1, 2), &nbsp; Q = (3, −3, 3)',options:['+10400e⁻⁴³/√6','−10400e⁻⁴³/√6','−10400e⁻⁴³/6','−200e⁻⁴³/√6'],correct:1,hint:'Primero T(P)=200e⁻⁴³. Después ∇T(P)=200e⁻⁴³(−4,6,−36). La dirección P→Q es (1,−2,1)/√6.',steps:['En P, el exponente vale −(2²)−3(−1)²−9(2²) = −4−3−36 = −43. Por ello T(P) = 200e⁻⁴³.','Regla de la cadena: ∇T = T(−2x, −6y, −18z). Así, ∇T(P) = 200e⁻⁴³(−4, 6, −36).','Vector hacia Q: v = (3,−3,3) − (2,−1,2) = (1,−2,1). Su norma es √6 y u = v/√6.','DᵤT(P) = [200e⁻⁴³/√6](−4 − 12 − 36) = −10400e⁻⁴³/√6.'],result:'DᵤT = −10400e⁻⁴³/√6 °C/m. En esa dirección, la temperatura disminuye.'},
 {title:'El juicio del Rey del Caos',source:'Ejemplo: temperatura exponencial, dirección de máximo incremento',question:'En P(2, −1, 2), ¿qué vector unitario apunta en la dirección donde T aumenta MÁS rápido?',formula:'T(x,y,z) = 200e<sup>−x²−3y²−9z²</sup><br>P = (2, −1, 2)',options:['(2, −3, 18)/√337','(−4, 6, −36)/337','(−2, 3, −18)/√337','(1, −2, 1)/√6'],correct:2,hint:'La dirección de máximo aumento es ∇T/‖∇T‖. Puedes cancelar el factor positivo 400e⁻⁴³; queda el vector (−2,3,−18).',steps:['La función es T = 200e⁻ˣ²⁻³ʸ²⁻⁹ᶻ². Por regla de la cadena: ∇T = T(−2x, −6y, −18z).','En P(2,−1,2), ∇T(P) = 200e⁻⁴³(−4,6,−36) = 400e⁻⁴³(−2,3,−18).','Como 400e⁻⁴³ es positivo, no cambia la dirección. La norma de (−2,3,−18) es √(4+9+324)=√337.','Normaliza el gradiente: uₘₐₓ = (−2,3,−18)/√337. La razón máxima de incremento es ‖∇T(P)‖ = 400√337 e⁻⁴³.'],result:'uₘₐₓ = (−2, 3, −18)/√337. ¡Has encontrado el máximo crecimiento y derrotado el caos!'}
];
const storageKey='gradient-quest-v1';
const saveDefault=()=>({unlocked:0,cleared:[],stars:{},score:0,sound:true});
function loadSave(){try{const raw=JSON.parse(localStorage.getItem(storageKey)||'null');return raw&&Array.isArray(raw.cleared)?{...saveDefault(),...raw}:saveDefault()}catch{return saveDefault()}}
let save=loadSave();
function persist(){try{localStorage.setItem(storageKey,JSON.stringify(save))}catch{}}
let mode='mainMenu',returnScreen='mainMenu',level=0,player=null,levelData=null,enemyList=[],projectiles=[],particles=[],camera=0,t=0,lastTime=0,attackTimer=0,attackCooldown=0,quizMistakes=0,wrongChoice=-1,hintShown=false,quizAnswered=false,damageTaken=0,toastTime=0,queuedJump=false,queuedInteract=false,queuedAttack=false,uiScale=1;
const keys={left:false,right:false,jump:false,attack:false,interact:false};
const clamp=(n,a,b)=>Math.max(a,Math.min(n,b));
const dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
const rand=(x)=>{let y=Math.sin(x*127.1+78.23)*43758.5453;return y-Math.floor(y)};
function show(id){for(const el of document.querySelectorAll('.overlay')) el.hidden=el.id!==id;mode=id;if(id!=='playing'){$('toast').hidden=true;toastTime=0;}let playing=id==='playing';const session=!!(player&&levelData&&['playing','pauseScreen','quizScreen','solutionScreen','journalScreen'].includes(id));$('shell').classList.toggle('game-session',session);$('hud').hidden=!playing;$('gameTip').hidden=!playing;$('mobileControls').hidden=!playing;resizeCanvas();refreshHUD();}
function toast(message,secs=2.2){$('toast').textContent=message;$('toast').hidden=false;toastTime=secs;}
function playTone(freq=440,duration=.12,type='sine',volume=.07){if(!save.sound)return;try{const a=window._audio||(window._audio=new (window.AudioContext||window.webkitAudioContext)());if(a.state==='suspended')a.resume();const o=a.createOscillator(),g=a.createGain();o.type=type;o.frequency.setValueAtTime(freq,a.currentTime);g.gain.setValueAtTime(volume,a.currentTime);g.gain.exponentialRampToValueAtTime(.001,a.currentTime+duration);o.connect(g);g.connect(a.destination);o.start();o.stop(a.currentTime+duration)}catch{}}
function melody(){[440,554,659,880].forEach((f,i)=>setTimeout(()=>playTone(f,.18,'triangle',.048),i*115))}
function addParticles(x,y,color,count=12,power=170){for(let i=0;i<count;i++){let ang=Math.PI*2*rand(i*23+t*90),sp=power*(.25+rand(i+27+t*30));particles.push({x,y,vx:Math.cos(ang)*sp,vy:Math.sin(ang)*sp-40,life:.35+rand(i+5)*.55,max:.75,c:color,r:2+rand(i*3)*4})}}
function nextUnfinished(){for(let i=0;i<6;i++)if(!save.cleared.includes(i))return Math.min(i,save.unlocked);return 5}
function renderMap(){let grid=$('worldGrid');grid.replaceChildren();worlds.forEach((w,i)=>{const done=save.cleared.includes(i),locked=i>save.unlocked;let b=document.createElement('button');b.className='world-card';b.style.setProperty('--world-a',w.a);b.style.setProperty('--world-b',w.b);b.disabled=locked;b.innerHTML=`<span class="world-icon">${w.icon}</span><span class="world-state">${locked?'🔒 Bloqueado':done?'✓ Superado':'▶ Disponible'}</span><span class="world-name">${i+1}. ${w.title}</span><span class="world-detail">${w.subtitle}</span><span class="stars">${done?'★'.repeat(save.stars[i]||1)+'☆'.repeat(3-(save.stars[i]||1)):''}</span>`;b.addEventListener('click',()=>startLevel(i));grid.append(b)});$('playNextBtn').textContent=save.cleared.length===6?'↻ Rejugar el último mundo':'▶ Jugar el próximo mundo';}
function startLevel(n){if(n>save.unlocked)return;level=n;const shift=n*9;levelData={runes:[{x:396,y:494},{x:1110,y:485},{x:1868,y:446}].map((o,i)=>({...o,got:false})),coins:[200,310,565,695,927,1220,1455,1665,2045,2370].map((x,i)=>({x,y: i===1?492:i===5?485:i===7?566:582,got:false})),platforms:[{x:275,y:535,w:220},{x:625,y:510,w:195},{x:1005,y:530,w:205},{x:1395,y:510,w:210},{x:1765,y:492,w:208},{x:2145,y:528,w:170}],spikes:[{x:875,w:100},{x:1560,w:110}],boss:n===5?{x:2260,y:G-112,w:84,h:112,hp:3,hit:0,phase:0,shoot:1.3,alive:true}:null,bossWon:false,clock:0};
 player={x:115,y:G-60,w:43,h:60,vx:0,vy:0,face:1,onGround:false,hp:3,inv:0,walk:0,runes:0,attack:0,completed:false};
 enemyList=[{x:725,base:725,v:55,range:80,h:39,w:48,alive:true,cool:0},{x:1500,base:1500,v:60,range:95,h:40,w:48,alive:true,cool:0},{x:2035,base:2035,v:65,range:80,h:43,w:50,alive:true,cool:0}];
 projectiles=[];particles=[];camera=0;attackTimer=0;attackCooldown=0;quizMistakes=0;damageTaken=0;queuedJump=false;queuedAttack=false;queuedInteract=false;for(const k in keys)keys[k]=false;
 show('playing');toast(`Mundo ${n+1}: ${worlds[n].title} · ¡Recoge 3 cristales!`,3);playTone(440,.19,'triangle');
}
function refreshHUD(){if(!player)return;$('hudWorld').textContent=`${worlds[level].icon} ${level+1}/6 · ${worlds[level].short}`;$('hudHearts').textContent='♥ '.repeat(player.hp)+'♡ '.repeat(3-player.hp);$('hudRunes').textContent=`💎 ${player.runes}/3`;$('hudScore').textContent=`✦ ${save.score}`;$('hudSound').textContent=save.sound?'🔊':'🔇'}
function healthHit(fromX){if(mode!=='playing'||player.inv>0)return;player.hp--;damageTaken++;player.inv=1.5;player.vy=-410;player.vx=fromX<player.x?260:-260;addParticles(player.x+20,player.y+25,'#ff719a',17);playTone(120,.32,'sawtooth',.06);refreshHUD();if(player.hp<=0){player.hp=3;let runes=player.runes;player.x=115;player.y=G-player.h;player.vy=0;player.vx=0;player.inv=2.2;toast(`¡Pixel te rescató! Conservas tus ${runes} cristales.`,3);refreshHUD();}}
function attack(){if(mode!=='playing'||attackCooldown>0)return;attackTimer=.24;attackCooldown=.43;queuedAttack=false;playTone(330,.09,'sawtooth',.022);const px=player.x+player.w/2+player.face*48,py=player.y+30;
 for(let e of enemyList){if(!e.alive)continue;if(Math.abs((e.x+e.w/2)-px)<77&&Math.abs((G-e.h/2)-py)<90){e.alive=false;save.score+=30;addParticles(e.x+20,G-e.h/2,worlds[level].enemy,22);playTone(660,.12,'triangle',.06)}}
 const b=levelData.boss;if(b&&b.alive&&b.hit<=0&&Math.abs(b.x+b.w/2-px)<98&&Math.abs(b.y+b.h/2-py)<95){b.hp--;b.hit=.62;addParticles(b.x+42,b.y+44,'#ffb0d5',25,230);playTone(220,.22,'square',.035);toast(b.hp?'¡Golpe al Rey del Caos! Le quedan '+b.hp+' corazones.':'¡El Rey del Caos ha sido derrotado!',1.8);if(b.hp<=0){b.alive=false;levelData.bossWon=true;save.score+=150;melody();addParticles(b.x+42,b.y+50,'#ffd78c',75,350)}}refreshHUD();}
function overlap(a,b){return a.x<b.x+b.w&&a.x+a.w>b.x&&a.y<b.y+b.h&&a.y+a.h>b.y}
function updateGame(dt){levelData.clock+=dt;player.inv=Math.max(0,player.inv-dt);attackCooldown=Math.max(0,attackCooldown-dt);attackTimer=Math.max(0,attackTimer-dt);
 let move=(keys.right?1:0)-(keys.left?1:0);if(move){player.face=move;player.vx+=((move*290)-player.vx)*Math.min(1,11*dt)}else player.vx*=Math.max(0,1-11*dt);
 if(queuedJump||keys.jump&&player.onGround){if(player.onGround){player.vy=-710;player.onGround=false;playTone(540,.09,'sine',.035)}queuedJump=false;}
 if(queuedAttack||keys.attack){attack();queuedAttack=false;keys.attack=false}
 let oldY=player.y;player.vy+=1850*dt;player.x=clamp(player.x+player.vx*dt,0,WORLD-player.w);player.y+=player.vy*dt;player.onGround=false;
 let prevBottom=oldY+player.h,newBottom=player.y+player.h;
 for(const p of levelData.platforms){if(player.vy>=0&&player.x+player.w>p.x+5&&player.x<p.x+p.w-5&&prevBottom<=p.y+7&&newBottom>=p.y){player.y=p.y-player.h;player.vy=0;player.onGround=true;newBottom=p.y;}}
 if(player.y+player.h>=G){player.y=G-player.h;player.vy=0;player.onGround=true}
 player.walk+=Math.abs(player.vx)*dt/27;
 for(let r of levelData.runes){if(r.got)continue;if(Math.hypot(player.x+player.w/2-r.x,player.y+player.h/2-r.y)<57){r.got=true;player.runes++;save.score+=50;addParticles(r.x,r.y,'#99f9f2',22);playTone(700,.14,'triangle');refreshHUD();toast(`Cristal obtenido: ${player.runes}/3`,1.45)}}
 for(let c of levelData.coins){if(c.got)continue;if(Math.hypot(player.x+player.w/2-c.x,player.y+player.h/2-c.y)<39){c.got=true;save.score+=10;addParticles(c.x,c.y,'#ffdc7c',9,90);playTone(820,.07,'sine',.028);refreshHUD()}}
 for(const sp of levelData.spikes){if(player.onGround&&player.x+player.w>sp.x+8&&player.x<sp.x+sp.w-8&&player.y+player.h>G-8)healthHit(sp.x+sp.w/2)}
 for(let e of enemyList){if(!e.alive)continue;e.x+=e.v*dt;if(e.x>e.base+e.range||e.x<e.base-e.range)e.v*=-1;if(overlap(player,{x:e.x,y:G-e.h,w:e.w,h:e.h}))healthHit(e.x+e.w/2)}
 const b=levelData.boss;if(b&&b.alive){b.phase+=dt;b.hit=Math.max(0,b.hit-dt);b.shoot-=dt;b.x+=Math.sin(b.phase*1.3)*34*dt;if(b.shoot<=0){b.shoot=2.05;const dx=player.x-(b.x+40),dy=player.y+20-(b.y+43);const magnitude=Math.max(1,Math.hypot(dx,dy));projectiles.push({x:b.x+40,y:b.y+45,vx:dx/magnitude*240,vy:dy/magnitude*240,r:11,age:0});playTone(180,.15,'sawtooth',.018)}if(overlap(player,b))healthHit(b.x+40)}
 for(let i=projectiles.length-1;i>=0;i--){const p=projectiles[i];p.age+=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;if(Math.hypot(p.x-(player.x+20),p.y-(player.y+30))<p.r+22){healthHit(p.x);projectiles.splice(i,1);continue}if(p.age>5||p.x<0||p.x>WORLD)projectiles.splice(i,1)}
 if(queuedInteract){queuedInteract=false;attemptPortal()}
 camera+=(clamp(player.x-W*.36,0,Math.max(0,WORLD-W))-camera)*Math.min(1,dt*4.5);
}
function attemptPortal(){if(mode!=='playing')return;if(Math.abs((player.x+21)-2496)>130){toast('Acércate al portal luminoso para entrar.',1.6);return}if(player.runes!==3){toast(`Necesitas ${3-player.runes} cristales más para abrir este portal.`,2.3);return}if(level===5&&levelData.boss?.alive){toast('¡Debes vencer al Rey del Caos antes de abrir el portal!',2.4);return}openQuiz()}
function openQuiz(){quizMistakes=0;wrongChoice=-1;hintShown=false;quizAnswered=false;let p=problems[level];$('quizStage').textContent=`PORTAL ${level+1} DE 6 · ${worlds[level].title.toUpperCase()}`;$('quizTitle').textContent=p.title;$('quizQuestion').textContent=p.question;$('quizFormula').innerHTML=p.formula;$('quizAttempt').textContent='Intentos: 0';$('quizFeedback').textContent='💡 Usa Dᵤf(P) = ∇f(P) · u, con ‖u‖ = 1.';$('quizFeedback').classList.remove('error');$('quizHintBtn').disabled=false;renderAnswers();show('quizScreen');playTone(670,.13,'triangle')}
function renderAnswers(){let target=$('answerGrid');target.replaceChildren();const p=problems[level];p.options.forEach((label,i)=>{let b=document.createElement('button');b.className='answer'+(wrongChoice===i?' wrong':'');b.innerHTML=`<span class="answer-index">${'ABCD'[i]}</span><span>${label}</span>`;b.addEventListener('click',()=>answer(i));target.append(b)})}
function answer(i){if(quizAnswered||mode!=='quizScreen')return;const p=problems[level];if(i===p.correct){quizAnswered=true;for(let b of $('answerGrid').children)b.disabled=true;$('answerGrid').children[i].classList.add('correct');const stars=quizMistakes===0&&damageTaken<=1?3:quizMistakes<=1&&damageTaken<=3?2:1;save.cleared=[...new Set([...save.cleared,level])].sort((a,b)=>a-b);save.unlocked=Math.max(save.unlocked,Math.min(5,level+1));save.stars[level]=Math.max(save.stars[level]||0,stars);save.score+=100+stars*30;persist();refreshHUD();addParticles(player.x,player.y,'#a7ffe8',20);melody();populateSolution(stars);setTimeout(()=>show('solutionScreen'),260)}else{quizMistakes++;wrongChoice=i;$('quizAttempt').textContent=`Intentos: ${quizMistakes}`;$('quizFeedback').classList.add('error');$('quizFeedback').textContent=quizMistakes===1?'✖ Esa opción no es correcta. Revisa el signo y la normalización del vector. Puedes pedir una pista.':`✖ Inténtalo de nuevo. ${p.hint}`;playTone(180,.14,'triangle',.055);renderAnswers()}}
function populateSolution(stars){const p=problems[level];$('solutionTitle').textContent=level===5?'¡Has restaurado el reino!':'¡Cristal del conocimiento recuperado!';$('solutionStars').textContent='⭐'.repeat(stars)+'☆'.repeat(3-stars);$('solutionSubtitle').textContent=`${p.source}. Aquí está el procedimiento completo:`;let ol=$('solutionSteps');ol.replaceChildren();for(const s of p.steps){let li=document.createElement('li');li.textContent=s;ol.append(li)}$('solutionResult').textContent=p.result;$('nextWorldBtn').textContent=level===5?'👑 Ver victoria':'Continuar al siguiente mundo →'}
function finishSolution(){if(level===5){$('victoryScore').textContent=save.score;$('victoryStars').textContent=Object.values(save.stars).reduce((a,b)=>a+b,0)+'/18';show('victoryScreen');melody()}else startLevel(level+1)}
function openJournal(from){returnScreen=from;const wrap=$('journalEntries');wrap.replaceChildren();for(let i=0;i<6;i++){let e=document.createElement('article');e.className='journal-entry';if(!save.cleared.includes(i)){e.innerHTML=`<h3>${worlds[i].icon} ${i+1}. ${worlds[i].title}</h3><div class="muted">🔒 Completa el portal para desbloquear la solución.</div>`}else{let p=problems[i];e.innerHTML=`<h3>${worlds[i].icon} ${i+1}. ${p.title} &nbsp; <span style="color:#ffe8a3;font-size:.87rem">${'★'.repeat(save.stars[i]||1)}</span></h3><div class="tiny">${p.source}</div><div class="mathline">${p.result}</div>`;let details=document.createElement('details');details.innerHTML='<summary>Ver procedimiento paso a paso</summary>';let list=document.createElement('ol');for(const step of p.steps){let li=document.createElement('li');li.textContent=step;list.append(li)}details.append(list);e.append(details)}wrap.append(e)}show('journalScreen')}
// ====== MOTOR GRÁFICO: seis paisajes y personajes originales dibujados por código ======
function rr(x,y,w,h,r,fill,stroke){ctx.beginPath();ctx.roundRect(x,y,w,h,Math.min(r,w/2,h/2));if(fill){ctx.fillStyle=fill;ctx.fill()}if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=2;ctx.stroke()}}
function ellipse(x,y,rx,ry,color){ctx.beginPath();ctx.ellipse(x,y,Math.max(.1,rx),Math.max(.1,ry),0,0,Math.PI*2);ctx.fillStyle=color;ctx.fill()}
function poly(points,color){ctx.beginPath();ctx.moveTo(...points[0]);for(let i=1;i<points.length;i++)ctx.lineTo(...points[i]);ctx.closePath();ctx.fillStyle=color;ctx.fill()}
function line(points,color,width=2){ctx.beginPath();ctx.moveTo(...points[0]);for(let i=1;i<points.length;i++)ctx.lineTo(...points[i]);ctx.strokeStyle=color;ctx.lineWidth=width;ctx.lineCap='round';ctx.lineJoin='round';ctx.stroke()}
function glow(x,y,r,c,alpha=.5){ctx.save();const g=ctx.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,c);g.addColorStop(1,'transparent');ctx.globalAlpha=alpha;ctx.fillStyle=g;ctx.fillRect(x-r,y-r,r*2,r*2);ctx.restore()}
function drawCloud(x,y,s,color='#ffffff66'){ctx.save();ctx.translate(x,y);ctx.scale(s,s);ellipse(-36,8,48,17,color);ellipse(-11,-8,35,26,color);ellipse(24,-1,34,23,color);ellipse(53,9,28,14,color);ctx.restore()}
function drawBackground(wi,tm,cam){const w=worlds[wi];let sky=ctx.createLinearGradient(0,0,0,H);sky.addColorStop(0,w.sky[0]);sky.addColorStop(.55,w.sky[1]);sky.addColorStop(1,w.sky[2]);ctx.fillStyle=sky;ctx.fillRect(0,0,W,H);
 const sunX=960-cam*.018,sunY=150+Math.sin(tm*.09)*8;
 if(wi<4){glow(sunX,sunY,190,wi===1?'#ffd9a0':wi===3?'#8ffff2':'#c5ffff',.25);ellipse(sunX,sunY,wi===1?63:45,wi===1?63:45,wi===1?'#fff0bb':wi===3?'#acfef2':'#e7faff')}else{for(let i=0;i<90;i++){let sx=rand(i+2)*W,sy=rand(i*3+4)*470;ellipse(sx,sy,rand(i*13+2)*1.6+.3,rand(i*13+2)*1.6+.3,`rgba(238,231,255,${.35+rand(i+8)*.55})`)}glow(1000-cam*.018,156,160,wi===4?'#a9a3ff':'#ffb2c8',.33);ellipse(1000-cam*.018,156,72,72,wi===4?'#9782dd':'#fd91aa')}
 if(wi===0){for(let j=0;j<13;j++){let x=(j*155-cam*.14)%1750-220;poly([[x-130,455],[x+30,235+rand(j)*120],[x+185,455]],j%2?'#285f68':'#276d72')}for(let j=0;j<18;j++){let x=j*116-cam*.30-150,ay=440+Math.sin(j*2)*35;poly([[x-85,580],[x,ay-55],[x+85,580]],j%2?'#1b6670':'#2b7976')}for(let i=0;i<8;i++)drawCloud(i*230-cam*.08,85+i%3*40,.45+rand(i)*.55)}
 if(wi===1){for(let j=0;j<9;j++){let x=j*270-cam*.16-350;poly([[x-180,518],[x+40,240+rand(j)*140],[x+230,518]],j%2?'#ad6c78':'#9b5c73')}for(let j=0;j<12;j++){let x=j*260-cam*.34-300;poly([[x-90,560],[x+10,355+(j%3)*30],[x+120,560]],j%2?'#d28d77':'#bd7f7b');line([[x+10,355+(j%3)*30],[x+62,461]],'#fff0bb32',3)}for(let i=0;i<6;i++)drawCloud(i*300-cam*.05,94+i%2*42,.7,'#ffebda45')}
 if(wi===2){for(let j=0;j<13;j++){let x=j*200-cam*.13-250,y=215+rand(j)*130;poly([[x-190,575],[x,y],[x+190,575]],j%2?'#467eb6':'#4d89b6');poly([[x-57,y+90],[x,y],[x+60,y+100],[x+10,y+87],[x-17,y+105]],'#e4f4ffb3')}for(let j=0;j<15;j++){let x=j*160-cam*.31-200,y=340+rand(j*6)*90;poly([[x-85,589],[x,y],[x+85,589]],j%2?'#497da1':'#628dae');poly([[x-28,y+45],[x,y],[x+31,y+44]],'#e4f9ffbd')}for(let i=0;i<8;i++)drawCloud(i*230-cam*.065,98+i%3*31,.5,'#ffffff70')}
 if(wi===3){for(let i=0;i<22;i++){let x=i*110-cam*.17-100,y=180+Math.sin(i*1.7)*65;ctx.save();ctx.globalAlpha=.24;ellipse(x,y,20+rand(i)*23,20+rand(i)*23,'#efffff');ctx.restore()}for(let j=0;j<7;j++){let x=j*350-cam*.23-220;poly([[x-150,560],[x-80,450],[x+40,480],[x+130,360],[x+250,560]],j%2?'#146b81':'#1b7f8e')}for(let j=0;j<16;j++){let x=j*155-cam*.31-170;line([[x,540],[x+3,475],[x+20,440]],'#84e1c23c',7);ellipse(x+20,440,19,9,'#78cfb844')}for(let i=0;i<25;i++){let x=(i*59+tm*(5+i%5))-cam*.1,y=(i*137)%520;ctx.strokeStyle='#d5fff577';ctx.lineWidth=1.5;ctx.beginPath();ctx.arc(x%W,y,3+i%5,0,7);ctx.stroke()}}
 if(wi===4){for(let j=0;j<9;j++){let x=j*325-cam*.18-220;ellipse(x,455+(j%3)*34,130,42,j%2?'#4f397c':'#414078');rr(x-35,330+(j%3)*30,70,124,12,'#473b77','#9bb6ff33');ellipse(x,330+(j%3)*30,62,23,'#9685cf');line([[x-80,400],[x+80,400]],'#9d9fff80',4)}for(let i=0;i<15;i++){let x=(i*98-cam*.28)%1440;ctx.strokeStyle='#a2c5ff33';ctx.lineWidth=1;ctx.beginPath();ctx.arc(x,492,12+rand(i)*16,0,Math.PI*2);ctx.stroke()}}
 if(wi===5){for(let j=0;j<13;j++){let x=j*185-cam*.17-240;rr(x,340+(j%3)*20,108,225,0,j%2?'#352344':'#3e2549');poly([[x-9,348+(j%3)*20],[x+20,295+(j%3)*20],[x+50,345+(j%3)*20],[x+80,295+(j%3)*20],[x+116,348+(j%3)*20]],'#49284f');rr(x+35,390+(j%3)*20,18,38,9,'#f46c9a8a');rr(x+70,420+(j%3)*20,17,33,8,'#f46c9a65')}for(let j=0;j<12;j++){let x=j*160-cam*.30-170;poly([[x-95,590],[x,395+rand(j)*90],[x+95,590]],j%2?'#513154':'#632e55')}if(Math.sin(tm*.83)>.992){line([[690,0],[640,122],[698,157],[642,282]],'#fee1ff',4);glow(662,177,130,'#fff0ff',.7)}}
 // Viento / luces fantásticas que conectan visualmente los seis reinos
 for(let i=0;i<38;i++){let x=(rand(i*29+wi)*1450-cam*.09+tm*(6+i%3))%1450,y=120+rand(i*3+wi)*450;let a=.12+.2*Math.sin(tm*2.2+i)**2;ellipse(x,y,1+rand(i)*2,1+rand(i)*2,`rgba(238,253,255,${a})`)}
}
function drawTree(wx,base,kind,scale=1){ctx.save();ctx.translate(wx,base);ctx.scale(scale,scale);if(kind===0){line([[0,0],[0,-86]],'#735f65',12);for(let j=0;j<3;j++){ellipse(0,-104+j*14,43-j*4,28-j*3,j===0?'#42b89a':j===1?'#2b997e':'#378477')}ellipse(-18,-105,15,9,'#a0f6b765')}else if(kind===1){line([[0,0],[0,-70]],'#715a60',9);for(let j=0;j<3;j++)poly([[-38+j*6,-37-j*25],[0,-122+j*14],[38-j*6,-37-j*25]],j===0?'#327e7e':j===1?'#50a8a1':'#6dc6b3')}else{line([[0,0],[0,-79]],'#73506d',11);ellipse(0,-98,43,40,'#7d5a99');ellipse(-12,-110,18,10,'#c89bcc')}ctx.restore()}
function drawWorldScenery(wi,tm,cam){ctx.save();ctx.translate(-cam,0);for(let j=0;j<24;j++){const x=90+j*113+(j%2)*29;if(x<cam-180||x>cam+W+180)continue;let s=.65+rand(j*11+wi)*.52;switch(wi){case 0:drawTree(x,G-4,j%2,s);if(j%3===0){rr(x+33,G-14,17,14,7,'#e885aa');ellipse(x+40,G-14,19,8,'#f5aac5');ellipse(x+39,G-16,2,2,'#fff')}break;case 1:line([[x,G],[x,G-58*s]],'#568d6e',7);line([[x,G-22*s],[x-18,G-35*s],[x-18,G-46*s]],'#568d6e',6);line([[x,G-37*s],[x+16,G-51*s],[x+16,G-63*s]],'#568d6e',6);ellipse(x+30,G-7,20,7,'#ffd49770');break;case 2:drawTree(x,G-4,1,s*.7);break;case 3:line([[x,G],[x+7,G-33*s],[x+19,G-44*s]],'#77d1af',4);line([[x,G],[x-8,G-47*s],[x-21,G-61*s]],'#ff8da0',5);ellipse(x+20,G-44*s,9,5,'#9cefc4');break;case 4:rr(x-19,G-30*s,40,28*s,4,'#464d8a','#b7ceff70');rr(x-10,G-24*s,19,10,3,'#75ecf599');line([[x,G-28*s],[x,G-66*s]],'#a09ec3',3);ellipse(x,G-69*s,9,9,'#9fdcfa');break;case 5:rr(x-15,G-37*s,30,35*s,4,'#3b2a48','#ef84b17a');poly([[x-24,G-35*s],[x,G-67*s],[x+24,G-35*s]],'#603657');ellipse(x,G-21*s,6,13,'#fa8199a6');break}}
 ctx.restore()}
function drawGround(wi,cam){const w=worlds[wi];ctx.save();ctx.translate(-cam,0);let gradient=ctx.createLinearGradient(0,G,0,H);gradient.addColorStop(0,w.ground);gradient.addColorStop(1,'#131a36');ctx.fillStyle=gradient;ctx.fillRect(-10,G,WORLD+30,H-G+10);rr(-10,G-6,WORLD+30,13,5,w.floor);for(let x=0;x<WORLD;x+=56){if(x<cam-60||x>cam+W+60)continue;rr(x+6,G+22,22,5,2,'#ffffff12');rr(x+25,G+56,34,4,2,'#ffffff10');line([[x+rand(x)*15,G+6],[x+14,G+16]],'#ffffff15',2)}for(const p of levelData.platforms){ctx.shadowColor='#0005';ctx.shadowBlur=13;ctx.shadowOffsetY=12;rr(p.x,p.y,p.w,22,8,w.ground,'#ffffff28');ctx.shadowBlur=0;ctx.shadowOffsetY=0;rr(p.x-3,p.y-6,p.w+6,12,6,w.floor,'#ffffff4d');for(let z=p.x+16;z<p.x+p.w-12;z+=33)ellipse(z,p.y+5,3,2,'#f1fff069');if(wi===3){for(let z=p.x+16;z<p.x+p.w;z+=40)line([[z,p.y+16],[z+12,p.y+28]],'#b7fff64d',3)}}ctx.restore()}
function drawSpikes(wi,cam){ctx.save();ctx.translate(-cam,0);for(let patch of levelData.spikes){for(let x=patch.x;x<patch.x+patch.w;x+=17){poly([[x,G-1],[x+8,G-32],[x+17,G-1]],wi===4?'#c4b6fc':'#ffafd1');line([[x+8,G-31],[x+5,G-17]],'#fff8',2)}}ctx.restore()}
function drawRune(x,y,tm,shrink=1){let bob=Math.sin(tm*3+x*.1)*6;ctx.save();ctx.translate(x,y+bob);ctx.scale(shrink,shrink);glow(0,0,53,'#69fff2',.38);ctx.shadowColor='#88ffee';ctx.shadowBlur=26;poly([[0,-25],[17,-9],[12,15],[0,26],[-13,13],[-18,-9]],'#79f5fc');ctx.shadowBlur=0;poly([[0,-25],[0,26],[-18,-9]],'#35a6e5');poly([[0,-25],[17,-9],[0,26]],'#c2fff4');line([[0,-24],[0,24]],'#ffffffbd',2);ctx.restore()}
function drawCoin(x,y,tm){ctx.save();ctx.translate(x,y+Math.sin(tm*3+x)*3);ctx.scale(.78+.2*Math.abs(Math.cos(tm*2+x)),1);glow(0,0,23,'#fff1a0',.28);ellipse(0,0,13,13,'#ffe49a');ellipse(0,0,9,9,'#d7a34b');ctx.font='bold 15px system-ui';ctx.fillStyle='#fff4ca';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('✦',0,1);ctx.restore()}
function drawPortal(x,y,wi,tm,ready){ctx.save();ctx.translate(x,y);let pulse=.5+.5*Math.sin(tm*2.5);glow(0,-74,ready?180:100,ready?'#88fff3':'#9d8be9',ready?.48:.2);ctx.shadowColor=ready?'#78fff4':'#d1a6fd';ctx.shadowBlur=ready?26:12;rr(-48,-150,96,158,46,'#3c3b6d','#a1b5ed');ctx.shadowBlur=0;rr(-39,-143,78,141,40,ready?'#183c6f':'#31315c',ready?'#8affea':'#8a91bb');ctx.save();ctx.beginPath();ctx.roundRect(-34,-138,68,132,37);ctx.clip();const g=ctx.createLinearGradient(0,-132,0,8);g.addColorStop(0,ready?'#a6a2ff':'#3b3b82');g.addColorStop(.52,ready?'#42d6e0':'#45436c');g.addColorStop(1,ready?'#073c78':'#21234c');ctx.fillStyle=g;ctx.fillRect(-35,-140,70,140);for(let i=0;i<8;i++){ctx.strokeStyle=`rgba(224,255,255,${ready?.2+pulse*.1:.12})`;ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(0,-34+i*5,24+i*3,51-i*3,0,0,Math.PI*2);ctx.stroke()}ctx.restore();for(let s of [-1,1]){poly([[s*48,-133],[s*63,-161],[s*69,-130]],'#dac7ed');ellipse(s*52,-142,8,8,ready?'#97fff3':'#b0a1cf')}ellipse(0,-169,20,18,ready?'#99fff1':'#8a83cd');ctx.restore()}
function drawEnemy(e,wi,tm){const x=e.x+e.w/2,y=G-3;ctx.save();ctx.translate(x,y);let bounce=Math.sin(tm*5+x)*3;ellipse(0,6,33,8,'#00000037');ellipse(0,-18+bounce,24,23,worlds[wi].enemy);ellipse(-7,-24+bounce,6,9,'#ffffff');ellipse(9,-24+bounce,6,9,'#ffffff');ellipse(-6,-23+bounce,2.7,5,'#19233d');ellipse(10,-23+bounce,2.7,5,'#19233d');ellipse(2,-10+bounce,7,3,'#963c72');for(let i=-1;i<=1;i++){poly([[i*13,-34+bounce],[i*13-6,-44+bounce],[i*13+4,-40+bounce]],worlds[wi].enemy)}ellipse(-20,-2+bounce,8,5,worlds[wi].enemy);ellipse(20,-2+bounce,8,5,worlds[wi].enemy);ctx.restore()}
function drawPixel(x,y,tm,scale=1){ctx.save();ctx.translate(x,y+Math.sin(tm*4)*8);ctx.scale(scale,scale);glow(0,0,43,'#80fdff',.3);ellipse(-14,18,9,4,'#70fbff45');rr(-19,-16,38,33,12,'#bceffa','#ffffffaa');rr(-15,-12,30,24,9,'#35598c');ellipse(-7,-3,4,6,'#a8ffff');ellipse(7,-3,4,6,'#a8ffff');ellipse(0,8,5,2,'#9dfcff');line([[0,-17],[0,-25]],'#ccfaff',3);ellipse(0,-27,5,5,'#ffd99a');for(let k of [-1,1])poly([[k*19,-5],[k*28,-11],[k*22,6]],'#78d3e2');ctx.restore()}
function drawKai(x,y,scale,walk,face,atk,inv,tm){if(inv>0&&Math.sin(tm*20)>0.35)return;ctx.save();ctx.translate(x+21*scale,y+60*scale);ctx.scale(face*scale,scale);
 ellipse(0,4,22,5,'#00000035');let bounce=Math.sin(walk*2)*2;const s=Math.sin(walk)*10; // piernas con animación
 // capa escarlata
 poly([[-14,-39],[11,-40],[24,-9],[6,-18],[-17,-10]],'#8d346f');poly([[-14,-36],[7,-41],[17,-11],[-6,-20]],'#d94b86');
 // botas y pantalón
 line([[-8,-20],[-9+s*.52,-5]],'#34477d',10);line([[8,-20],[9-s*.52,-5]],'#34477d',10);
 rr(-18+s*.50,-9,18,11,5,'#312f5b','#6f88bb');rr(1-s*.50,-9,19,11,5,'#312f5b','#6f88bb');
 // torso
 rr(-16,-47+bounce,31,30,11,'#413e9e','#afa1ec');poly([[-15,-44+bounce],[5,-46+bounce],[14,-28+bounce],[-9,-28+bounce]],'#625be0');line([[-13,-23+bounce],[14,-23+bounce]],'#f2bd6a',4);
 // hands / sword
 line([[-13,-42+bounce],[-21,-27+bounce]],'#755ec5',9);ellipse(-22,-25+bounce,6,6,'#ffd1a8');line([[13,-41+bounce],[20,-28+bounce]],'#775ecd',9);ellipse(20,-29+bounce,6,6,'#ffd1a8');
 // head
 ellipse(0,-56+bounce,18,19,'#f7c49c');ellipse(-14,-54+bounce,4,6,'#f6b68b');ellipse(14,-54+bounce,4,6,'#f6b68b');
 // hair
 poly([[-20,-66+bounce],[-17,-80+bounce],[-7,-72+bounce],[3,-84+bounce],[12,-73+bounce],[22,-74+bounce],[17,-56+bounce],[11,-62+bounce],[-4,-61+bounce],[-13,-57+bounce]],'#24304f');ellipse(-11,-66+bounce,8,9,'#273356');line([[-13,-67+bounce],[-3,-75+bounce]],'#608eab',3);
 // bandana
 line([[-16,-69+bounce],[15,-67+bounce]],'#ed5c98',4);poly([[14,-68+bounce],[25,-62+bounce],[15,-61+bounce]],'#f65e90');
 // eyes, nose, confident smile
 ellipse(-6,-56+bounce,3.5,5,'#fff');ellipse(7,-56+bounce,3.5,5,'#fff');ellipse(-5,-56+bounce,1.8,3.6,'#21304a');ellipse(8,-56+bounce,1.8,3.6,'#21304a');line([[-2,-49+bounce],[4,-48+bounce]],'#a75e68',1.5);
 // sword glowing
 ctx.save();ctx.translate(22,-29+bounce);ctx.rotate(atk>0?-.9+Math.sin(atk*13)*1.6:.45);rr(-3,-5,6,19,3,'#d6a555');rr(-11,-8,22,5,3,'#ffe9af');poly([[-4,-8],[-4,-39],[0,-47],[4,-39],[4,-8]],'#b7fcff');line([[0,-40],[0,-9]],'#ffffffc9',2);if(atk>0){ctx.strokeStyle='#b6fffa99';ctx.lineWidth=6;ctx.beginPath();ctx.arc(0,-12,51,-2.2,.4);ctx.stroke()}ctx.restore();ctx.restore()}
function drawBoss(b,tm){if(!b.alive)return;ctx.save();ctx.translate(b.x+b.w/2,b.y+b.h);if(b.hit>0&&Math.sin(tm*32)>0)ctx.globalAlpha=.48;ellipse(0,6,58,13,'#09071c88');const sway=Math.sin(tm*2.1)*4;poly([[-37,-79],[31,-81],[48,-12],[-39,-11]],'#442356');poly([[-30,-90],[35,-87],[34,-25],[-26,-25]],'#623274');rr(-38,-89,76,68,17,'#543172','#d988df');rr(-28,-84,56,51,14,'#6f3887','#e7acff');rr(-30,-19,24,20,7,'#302045','#9f76bd');rr(10,-19,24,20,7,'#302045','#9f76bd');ellipse(0,-106+sway,33,34,'#7d4ca0');ellipse(-13,-106+sway,8,10,'#ffc8ec');ellipse(14,-106+sway,8,10,'#ffc8ec');ellipse(-12,-105+sway,4,6,'#db3d76');ellipse(15,-105+sway,4,6,'#db3d76');line([[-9,-91+sway],[10,-91+sway]],'#44233b',3);poly([[-30,-134+sway],[-24,-165+sway],[-9,-144+sway],[0,-171+sway],[14,-142+sway],[29,-164+sway],[33,-134+sway]],'#f5bc74');ellipse(0,-143+sway,7,7,'#f886b7');line([[40,-90],[57,-37]],'#312545',12);ellipse(57,-37,11,11,'#e7a7d6');line([[58,-34],[68,-131]],'#e8bef8',7);glow(69,-133,50,'#ed8cf9',.5);ellipse(69,-133,13,14,'#fc9fe2');ctx.restore();
 // barra de vida del jefe
 rr(b.x-7,b.y-190,98,13,6,'#120d2c','#e0a1da');rr(b.x-4,b.y-187,92*b.hp/3,7,4,'#f88cb0');ctx.save();ctx.textAlign='center';ctx.font='bold 15px system-ui';ctx.fillStyle='#ffeaf6';ctx.shadowColor='#000';ctx.shadowBlur=7;ctx.fillText('REY DEL CAOS',b.x+42,b.y-199);ctx.restore()}
function drawLabel(text,x,y,color='#fff',size=18){ctx.save();ctx.font=`900 ${size}px system-ui`;ctx.textAlign='center';ctx.strokeStyle='#0c143cbd';ctx.lineWidth=5;ctx.strokeText(text,x,y);ctx.fillStyle=color;ctx.fillText(text,x,y);ctx.restore()}
function drawGame(tm){const wi=level;drawBackground(wi,tm,camera);drawWorldScenery(wi,tm,camera);drawGround(wi,camera);drawSpikes(wi,camera);
 ctx.save();ctx.translate(-camera,0);
 for(let c of levelData.coins)if(!c.got&&c.x>camera-60&&c.x<camera+W+60)drawCoin(c.x,c.y,tm);
 for(let r of levelData.runes)if(!r.got)drawRune(r.x,r.y,tm);
 const ready=player.runes===3&&(!levelData.boss||!levelData.boss.alive);
 drawPortal(2492,G-8,wi,tm,ready);if(player.x>2100){drawLabel(ready?'E  ·  ABRIR PORTAL':player.runes<3?'FALTAN CRISTALES':'VENCE AL JEFE',2492,G-183,ready?'#c1fff5':'#ffebba',14)}
 for(let e of enemyList)if(e.alive)drawEnemy(e,wi,tm);
 if(levelData.boss?.alive)drawBoss(levelData.boss,tm);
 for(const orb of projectiles){glow(orb.x,orb.y,30,'#ff91da',.47);ellipse(orb.x,orb.y,orb.r,'#fa99e6');ellipse(orb.x-3,orb.y-3,3,3,'#fff')}
 drawKai(player.x,player.y,1,player.walk,player.face,attackTimer,player.inv,tm);
 drawPixel(player.x+61,player.y+2,tm,.8);
 ctx.restore();
 // Marcador diegético del progreso, sobre el terreno
 if(player.x<290){drawLabel('KAI  +  PIXEL',173-camera,480,'#e4fff9',17);drawLabel('RECOGE 3 CRISTALES  →',267-camera,508,'#c6e7ff',13)}
 // oscurecimiento de la parte inferior para mantener legibles los botones táctiles
 const g=ctx.createLinearGradient(0,H-80,0,H);g.addColorStop(0,'transparent');g.addColorStop(1,'#06102477');ctx.fillStyle=g;ctx.fillRect(0,H-80,W,80);
}
function drawMenuScene(tm){
 const wi=mode==='victoryScreen'?4:mode==='mapScreen'?2:mode==='helpScreen'?1:0;
 drawBackground(wi,tm,tm*3);
 ctx.save();let g=ctx.createLinearGradient(0,0,Math.min(700,W),0);g.addColorStop(0,'#080d28d9');g.addColorStop(1,'#141b4100');ctx.fillStyle=g;ctx.fillRect(0,0,Math.min(800,W),H);ctx.restore();
 let ground=worlds[wi];let gg=ctx.createLinearGradient(0,575,0,H);gg.addColorStop(0,ground.ground);gg.addColorStop(1,'#0c1432');ctx.fillStyle=gg;ctx.fillRect(0,593,W,140);rr(0,586,W,17,9,ground.floor);
 const compact=W<850;
 if(compact){
  for(let i=0;i<4;i++)drawTree(i*W/3+22,592,i%2,.72);
  drawPortal(W*.78,600,wi,tm,true);
  drawKai(W*.28,550,1.7,Math.sin(tm*1.7)*.9,1,0,0,tm);
  drawPixel(W*.59,422,tm,1.18);
  for(let i=0;i<9;i++){let x=20+i*W/9,y=220+Math.sin(tm*1.4+i)*42+(i%3)*83;glow(x,y,22,'#9bfff6',.17);ellipse(x,y,2+i%3,2+i%3,'#e4ffff8c')}
 }else{
  for(let i=0;i<5;i++)drawTree(i*250+50,592,wi===1?1:i%2,.83);
  drawPortal(W-155,600,wi,tm,true);drawKai(W-365,550,2.05,Math.sin(tm*1.7)*.9,1,0,0,tm);drawPixel(W-235,400,tm,1.45);
  for(let i=0;i<12;i++){let x=W-595+i*44,y=210+Math.sin(tm*1.4+i)*42+(i%3)*86;glow(x,y,22,'#9bfff6',.18);ellipse(x,y,2+i%3,2+i%3,'#e4ffff8c')}
 }
}
function tick(now){let dt=Math.min((now-lastTime)/1000||.016,.033);lastTime=now;t+=dt;
 if(toastTime>0){toastTime-=dt;if(toastTime<=0)$('toast').hidden=true}
 for(let i=particles.length-1;i>=0;i--){let p=particles[i];p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=370*dt;p.life-=dt;if(p.life<=0)particles.splice(i,1)}
 if(mode==='playing'&&player&&levelData)updateGame(dt);
 ctx.clearRect(0,0,W,H);
 if(player&&levelData&&['playing','pauseScreen','quizScreen','solutionScreen','journalScreen'].includes(mode))drawGame(t);else drawMenuScene(t);
 if(particles.length){ctx.save();ctx.translate((player&&levelData&&['playing','pauseScreen','quizScreen','solutionScreen','journalScreen'].includes(mode))?-camera:0,0);for(let p of particles){ctx.globalAlpha=Math.max(0,p.life/p.max);ellipse(p.x,p.y,p.r,p.r,p.c)}ctx.restore()}
 requestAnimationFrame(tick)}
// ====== INTERACCIONES / NAVEGACIÓN ======
$('startBtn').addEventListener('click',()=>startLevel(nextUnfinished()));
$('mapBtn').addEventListener('click',()=>{renderMap();show('mapScreen')});
$('helpBtn').addEventListener('click',()=>show('helpScreen'));
$('helpPlayBtn').addEventListener('click',()=>startLevel(nextUnfinished()));
for(let b of document.querySelectorAll('[data-goto]'))b.addEventListener('click',()=>show(b.dataset.goto));
$('playNextBtn').addEventListener('click',()=>startLevel(nextUnfinished()));
$('mapJournalBtn').addEventListener('click',()=>openJournal('mapScreen'));
$('hudJournal').addEventListener('click',()=>openJournal('playing'));
$('hudSound').addEventListener('click',()=>{save.sound=!save.sound;persist();refreshHUD();if(save.sound)playTone(700,.08)});
$('hudPause').addEventListener('click',()=>show('pauseScreen'));
$('resumeBtn').addEventListener('click',()=>show('playing'));
$('restartBtn').addEventListener('click',()=>startLevel(level));
$('pauseJournalBtn').addEventListener('click',()=>openJournal('pauseScreen'));
$('pauseMapBtn').addEventListener('click',()=>{renderMap();show('mapScreen')});
$('quizHintBtn').addEventListener('click',()=>{hintShown=true;$('quizFeedback').classList.remove('error');$('quizFeedback').textContent='✨ '+problems[level].hint;$('quizHintBtn').disabled=true});
$('quizReturnBtn').addEventListener('click',()=>show('playing'));
$('nextWorldBtn').addEventListener('click',finishSolution);
$('solutionJournalBtn').addEventListener('click',()=>openJournal('solutionScreen'));
$('victoryMapBtn').addEventListener('click',()=>{renderMap();show('mapScreen')});
$('victoryJournalBtn').addEventListener('click',()=>openJournal('victoryScreen'));
$('victoryReplayBtn').addEventListener('click',()=>startLevel(0));
function journalBack(){if(returnScreen==='playing'&&player&&levelData)show('playing');else if(returnScreen==='pauseScreen')show('pauseScreen');else if(returnScreen==='solutionScreen')show('solutionScreen');else if(returnScreen==='victoryScreen')show('victoryScreen');else{renderMap();show('mapScreen')}}
$('closeJournalBtn').addEventListener('click',journalBack);$('journalBackBtn').addEventListener('click',journalBack);
const mapKeys={ArrowLeft:'left',KeyA:'left',ArrowRight:'right',KeyD:'right',ArrowUp:'jump',KeyW:'jump',Space:'jump',KeyX:'attack',KeyJ:'attack',KeyE:'interact'};
window.addEventListener('keydown',ev=>{if(ev.code==='Escape'){ev.preventDefault();if(mode==='playing')show('pauseScreen');else if(mode==='pauseScreen')show('playing');else if(mode==='journalScreen')journalBack();return}if(mode==='quizScreen'&&['Digit1','Digit2','Digit3','Digit4'].includes(ev.code)){answer(Number(ev.code.slice(-1))-1);return}let k=mapKeys[ev.code];if(!k)return;ev.preventDefault();if(mode!=='playing')return;if(!ev.repeat){if(k==='jump')queuedJump=true;if(k==='attack')queuedAttack=true;if(k==='interact')queuedInteract=true}keys[k]=true});
window.addEventListener('keyup',ev=>{let k=mapKeys[ev.code];if(k){keys[k]=false;if(k==='attack')queuedAttack=false}});
window.addEventListener('blur',()=>{for(const k in keys)keys[k]=false;if(mode==='playing')show('pauseScreen')});
for(const b of document.querySelectorAll('[data-control]')){let key=b.dataset.control;const activate=(e)=>{e.preventDefault();if(mode!=='playing')return;b.classList.add('active');keys[key]=true;if(key==='jump')queuedJump=true;if(key==='attack')queuedAttack=true;if(key==='interact')queuedInteract=true;try{b.setPointerCapture(e.pointerId)}catch{}};const deactivate=(e)=>{e.preventDefault();b.classList.remove('active');keys[key]=false};b.addEventListener('pointerdown',activate);b.addEventListener('pointerup',deactivate);b.addEventListener('pointercancel',deactivate);b.addEventListener('lostpointercapture',()=>{keys[key]=false;b.classList.remove('active')})}
// Mini visual animado en los menús, y juego a 60 fps en los niveles.
window.addEventListener('resize',resizeCanvas,{passive:true});
window.addEventListener('orientationchange',()=>requestAnimationFrame(resizeCanvas),{passive:true});
if(typeof ResizeObserver!=='undefined'){new ResizeObserver(resizeCanvas).observe(canvas)}
renderMap();resizeCanvas();requestAnimationFrame(tick);
