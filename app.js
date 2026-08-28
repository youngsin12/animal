const canvas = document.querySelector('#scene');
const ctx = canvas.getContext('2d');
const SCALE = 1;
const player = { x: 470, y: 365, dir: 'down', step: 0 };
const keys = new Set();
const quests = { fish:false, fruit:false, talk:false };
const items = [];
let noticeTimeout, lastTime = 0, audioCtx;

const interactables = [
  { type:'fish', x:155, y:288, label:'낚시하기', emoji:'🐟', name:'은빛 송사리', coins:140 },
  { type:'fruit', x:685, y:170, label:'과일 줍기', emoji:'🍑', name:'복숭아', coins:90 },
  { type:'talk', x:425, y:186, label:'말 걸기', emoji:'💬', name:'마루', coins:0 },
];

function roundRect(x,y,w,h,r,fill){ctx.beginPath();ctx.roundRect(x,y,w,h,r);if(fill)ctx.fill();else ctx.stroke()}
function text(t,x,y,size,color,align='center'){ctx.fillStyle=color;ctx.font=`${size}px 'Gowun Dodum'`;ctx.textAlign=align;ctx.fillText(t,x,y)}
function tree(x,y,fruit=false){ctx.fillStyle='#85583e';roundRect(x-7,y+14,14,30,5,true);ctx.fillStyle='#4aa76d';ctx.beginPath();ctx.arc(x,y,26,0,Math.PI*2);ctx.fill();ctx.fillStyle='#65bb71';ctx.beginPath();ctx.arc(x-11,y-7,16,0,Math.PI*2);ctx.arc(x+14,y-6,15,0,Math.PI*2);ctx.fill();if(fruit){ctx.fillStyle='#f49170';[[x-11,y+7],[x+13,y+6],[x+4,y-9]].forEach(([a,b])=>{ctx.beginPath();ctx.arc(a,b,4,0,7);ctx.fill()})}}
function house(x,y){ctx.fillStyle='#f8e3b1';roundRect(x,y,92,72,8,true);ctx.fillStyle='#dc725b';ctx.beginPath();ctx.moveTo(x-9,y+10);ctx.lineTo(x+46,y-30);ctx.lineTo(x+101,y+10);ctx.closePath();ctx.fill();ctx.fillStyle='#b96a52';roundRect(x+38,y+37,18,35,5,true);ctx.fillStyle='#87c6ca';roundRect(x+10,y+30,18,17,4,true);roundRect(x+64,y+30,18,17,4,true);}
function flower(x,y,c){ctx.fillStyle=c;for(let i=0;i<5;i++){let a=i*1.256;ctx.beginPath();ctx.arc(x+Math.cos(a)*5,y+Math.sin(a)*5,4,0,7);ctx.fill()}ctx.fillStyle='#f6d467';ctx.beginPath();ctx.arc(x,y,3,0,7);ctx.fill()}
function drawWorld(){
  ctx.clearRect(0,0,960,600);ctx.fillStyle='#92dcdd';ctx.fillRect(0,0,960,600);
  ctx.fillStyle='#f7dba3';ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(225,0);ctx.bezierCurveTo(250,100,218,147,260,218);ctx.bezierCurveTo(321,315,250,367,282,470);ctx.lineTo(230,600);ctx.lineTo(0,600);ctx.closePath();ctx.fill();
  ctx.beginPath();ctx.moveTo(960,0);ctx.lineTo(775,0);ctx.bezierCurveTo(746,80,787,145,733,216);ctx.bezierCurveTo(685,280,757,337,713,413);ctx.bezierCurveTo(676,481,726,536,691,600);ctx.lineTo(960,600);ctx.closePath();ctx.fill();
  ctx.fillStyle='#99c96b';roundRect(215,0,530,600,56,true);ctx.fillStyle='#e5bb78';ctx.beginPath();ctx.moveTo(477,0);ctx.lineTo(535,0);ctx.lineTo(556,600);ctx.lineTo(499,600);ctx.closePath();ctx.fill();ctx.beginPath();ctx.moveTo(215,340);ctx.bezierCurveTo(350,315,512,360,745,315);ctx.lineTo(745,365);ctx.bezierCurveTo(510,410,350,365,215,392);ctx.closePath();ctx.fill();
  house(325,395);house(568,398);tree(296,105);tree(655,146,true);tree(700,280);tree(278,510);tree(660,530);tree(415,80);tree(595,89);
  for(const [x,y,c] of [[336,169,'#f38a80'],[363,184,'#f6d45d'],[618,255,'#f38a80'],[640,250,'#f6d45d'],[305,298,'#8bbbe0'],[585,330,'#f38a80'],[690,470,'#8bbbe0'],[344,545,'#f6d45d']])flower(x,y,c);
  ctx.fillStyle='#709fc4';ctx.beginPath();ctx.ellipse(155,288,54,24,0,0,7);ctx.fill();ctx.strokeStyle='#d2f2e9';ctx.lineWidth=2;ctx.beginPath();ctx.arc(140,283,10,.2,3);ctx.arc(170,292,12,3.2,6);ctx.stroke();
  drawVillager(425,186); drawPlayer(); drawPrompt();
}
function drawVillager(x,y){ctx.fillStyle='#8065ae';ctx.beginPath();ctx.arc(x,y-17,16,0,7);ctx.fill();ctx.fillStyle='#f6d7b4';ctx.beginPath();ctx.arc(x,y-20,10,0,7);ctx.fill();ctx.fillStyle='#fff';roundRect(x-13,y-4,26,25,10,true);text('마루',x,y+38,11,'#48645e')}
function drawPlayer(){const bob=Math.sin(player.step*.22)*2;ctx.fillStyle='#f4b248';ctx.beginPath();ctx.arc(player.x,player.y-15+bob,17,0,7);ctx.fill();ctx.fillStyle='#f8d5b4';ctx.beginPath();ctx.arc(player.x,player.y-18+bob,11,0,7);ctx.fill();ctx.fillStyle='#f37c62';roundRect(player.x-13,player.y-3+bob,26,25,10,true);ctx.fillStyle='#5a745e';ctx.fillRect(player.x-12,player.y+20+bob,8,8);ctx.fillRect(player.x+4,player.y+20+bob,8,8)}
function nearest(){return interactables.find(o=>Math.hypot(player.x-o.x,player.y-o.y)<53)}
function drawPrompt(){const o=nearest();if(!o)return;const y=o.y-54;ctx.fillStyle='#fffbed';roundRect(o.x-45,y-17,90,25,10,true);ctx.strokeStyle='#d9e0b9';ctx.stroke();text(`E  ${o.label}`,o.x,y,11,'#48645e')}
function message(html){document.querySelector('#notice').innerHTML=`<span class="notice-icon">✦</span><p>${html}</p>`;clearTimeout(noticeTimeout);noticeTimeout=setTimeout(()=>document.querySelector('#notice').innerHTML='<span class="notice-icon">✦</span><p><b>마을 안내</b><br />연못가에서 낚시를, 나무 곁에서 채집을 해 보세요.</p>',4500)}
function updateUI(){const inv=document.querySelector('#inventory');inv.innerHTML=items.length?items.map(i=>`<span class="item"><span>${i.emoji}</span>${i.name}</span>`).join(''):'<p class="empty">아직 주운 것이 없어요</p>';const count=Object.values(quests).filter(Boolean).length;document.querySelector('#questProgress').textContent=`${count} / 3`;document.querySelector('#coinText').textContent=`🔔 ${items.reduce((s,i)=>s+i.coins,0)}`;for(const [key,done] of Object.entries(quests)){const el=document.querySelector(`[data-quest="${key}"]`);el.classList.toggle('done',done);el.querySelector('span').textContent=done?'✓':'○'}}
function interact(){const o=nearest();if(!o){message('<b>천천히 걸어 볼까요?</b><br />반짝이는 곳 가까이에서 E를 눌러 보세요.');return}if(o.type==='talk'){quests.talk=true;message('<b>마루</b><br />“오늘은 바람이 과일 향을 실어 와요. 좋은 날이네요!”')}else{items.push(o);quests[o.type]=true;message(`<b>${o.name} 획득!</b><br />주머니에 넣었어요. 내일도 섬을 둘러봐요.`);o.x=-100;o.y=-100}updateUI()}
function tick(t){const delta=Math.min((t-lastTime)/16,2);lastTime=t;let dx=0,dy=0;if(keys.has('ArrowUp')||keys.has('w'))dy--;if(keys.has('ArrowDown')||keys.has('s'))dy++;if(keys.has('ArrowLeft')||keys.has('a'))dx--;if(keys.has('ArrowRight')||keys.has('d'))dx++;if(dx||dy){const len=Math.hypot(dx,dy);player.x=Math.max(245,Math.min(715,player.x+dx/len*2.2*delta));player.y=Math.max(70,Math.min(550,player.y+dy/len*2.2*delta));player.step+=delta}drawWorld();requestAnimationFrame(tick)}
function move(dir){const m={up:[0,-1],down:[0,1],left:[-1,0],right:[1,0]}[dir];player.x=Math.max(245,Math.min(715,player.x+m[0]*16));player.y=Math.max(70,Math.min(550,player.y+m[1]*16))}
addEventListener('keydown',e=>{if(['ArrowUp','ArrowDown','ArrowLeft','ArrowRight',' ','e','E'].includes(e.key))e.preventDefault();if(e.key.toLowerCase()==='e'||e.key===' ')interact();else keys.add(e.key)});addEventListener('keyup',e=>keys.delete(e.key));document.querySelectorAll('[data-move]').forEach(b=>b.addEventListener('click',()=>move(b.dataset.move)));document.querySelector('#soundButton').addEventListener('click',e=>{const on=e.currentTarget.classList.toggle('active');e.currentTarget.setAttribute('aria-pressed',on);if(on){audioCtx ??=new AudioContext();const osc=audioCtx.createOscillator(),gain=audioCtx.createGain();osc.frequency.value=523;gain.gain.setValueAtTime(.025,audioCtx.currentTime);gain.gain.exponentialRampToValueAtTime(.001,audioCtx.currentTime+.6);osc.connect(gain).connect(audioCtx.destination);osc.start();osc.stop(audioCtx.currentTime+.6)}});updateUI();requestAnimationFrame(tick);
