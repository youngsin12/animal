import { MAP } from '../data/gameConfig.js';

export class MiniMap {
  constructor(game) { this.game=game;this.canvas=document.querySelector('#mini-map-canvas');this.ctx=this.canvas?.getContext('2d');this.timer=0; }
  update(dt) { if(!this.ctx)return;this.timer-=dt;if(this.timer>0)return;this.timer=.08;this.draw(); }
  draw() {
    const c=this.canvas,ctx=this.ctx,w=c.width,h=c.height,cx=w/2,cy=h/2;
    ctx.clearRect(0,0,w,h);ctx.fillStyle='#75cbd8';ctx.fillRect(0,0,w,h);
    if(this.game.interiorOpen){ctx.fillStyle='#fff8df';ctx.font='800 13px Nunito';ctx.textAlign='center';ctx.fillText('INDOOR',cx,cy);return;}
    const scale=(Math.min(w,h)-14)/(MAP.shore*2),point=(x,z)=>[cx+x*scale,cy+z*scale];
    ctx.beginPath();ctx.arc(cx,cy,MAP.shore*scale,0,Math.PI*2);ctx.fillStyle='#8acb73';ctx.fill();ctx.lineWidth=4;ctx.strokeStyle='#f2d293';ctx.stroke();
    const riverLeft=point(-16.5,-MAP.shore),riverRight=point(-7.5,MAP.shore);ctx.fillStyle='#65cbd7';ctx.fillRect(riverLeft[0],riverLeft[1],riverRight[0]-riverLeft[0],riverRight[1]-riverLeft[1]);
    const pond=point(22,20);ctx.beginPath();ctx.arc(pond[0],pond[1],7.5*scale,0,Math.PI*2);ctx.fillStyle='#65cbd7';ctx.fill();
    [[0,-12],[-30,35],[27,39],[39,25],[9,12],[25,-16],[-18,-24]].forEach(([x,z])=>{const [px,py]=point(x,z);ctx.fillStyle='#fff4cf';ctx.fillRect(px-2.5,py-2.5,5,5);});
    this.game.villagers.forEach(npc=>{if(!npc.group.visible)return;const [x,y]=point(npc.position.x,npc.position.z);ctx.beginPath();ctx.arc(x,y,2.2,0,Math.PI*2);ctx.fillStyle=npc===this.game.miro?'#f6db6c':'#32537b';ctx.fill();});
    const p=this.game.player.group.position,[px,py]=point(p.x,p.z),angle=this.game.player.group.rotation.y;
    ctx.save();ctx.translate(px,py);ctx.rotate(Math.PI-angle);ctx.beginPath();ctx.moveTo(0,-7);ctx.lineTo(5,5);ctx.lineTo(0,3);ctx.lineTo(-5,5);ctx.closePath();ctx.fillStyle='#ef6f61';ctx.fill();ctx.lineWidth=1.5;ctx.strokeStyle='#fff';ctx.stroke();ctx.restore();
  }
}
