import * as THREE from 'three';
import { dialogues } from '../data/dialogues.js';

function bubbleTexture(symbol){const c=document.createElement('canvas');c.width=96;c.height=68;const x=c.getContext('2d');x.fillStyle='#fff9df';x.beginPath();x.roundRect(6,6,84,48,16);x.fill();x.fillStyle='#365c56';x.font='bold 28px sans-serif';x.textAlign='center';x.fillText(symbol,48,40);return new THREE.CanvasTexture(c);}
export class Villager {
  constructor(name,position,color,spots=[]){
    this.name=name;this.group=new THREE.Group();this.group.position.copy(position);this.position=this.group.position;this.home=position.clone();this.spots=spots;this.radius=.7;this.color=color;this.active=true;this.state='IDLE';this.wait=2;this.target=position.clone();this.lineIndex=-1;this.bubbleTimer=3+Math.random()*5;this.bubbleLife=0;
    const body=new THREE.Mesh(new THREE.CapsuleGeometry(.43,.6,4,9),new THREE.MeshStandardMaterial({color,roughness:.8}));body.position.y=.85;body.castShadow=true;const head=new THREE.Mesh(new THREE.SphereGeometry(.52,14,12),new THREE.MeshStandardMaterial({color:0xf1d0ad}));head.position.y=1.62;head.castShadow=true;const ears=new THREE.Mesh(new THREE.ConeGeometry(.18,.6,6),new THREE.MeshStandardMaterial({color}));ears.position.set(0,2.1,0);this.group.add(body,head,ears);
    this.bubble=new THREE.Sprite(new THREE.SpriteMaterial({map:bubbleTexture('…'),transparent:true,depthWrite:false}));this.bubble.position.y=2.8;this.bubble.scale.set(.9,.64,1);this.bubble.visible=false;this.group.add(this.bubble);
  }
  label(){return `Talk to ${this.name}`;}
  interact(player,game){this.state='TALK';this.group.lookAt(player.group.position.x,this.group.position.y,player.group.position.z);player.group.lookAt(this.group.position.x,this.group.position.y,this.group.position.z);const lines=game.hud.data.picnicComplete?(dialogues.picnic[this.name]??dialogues[this.name]):dialogues[this.name];this.lineIndex=(this.lineIndex+1)%lines.length;game.dialogue.open(this.name,lines[this.lineIndex],'#'+this.color.toString(16));return true;}
  chooseTarget(game){const isSpot=this.spots.length&&Math.random()<.55;const next=isSpot?this.spots[Math.floor(Math.random()*this.spots.length)].clone():new THREE.Vector3(this.home.x+(Math.random()-.5)*14,0,this.home.z+(Math.random()-.5)*14);if(!game.island.isNpcSafe(next)){this.state='LOOK_AROUND';this.wait=2+Math.random()*3;return;}this.target.copy(next);this.state=isSpot?'VISIT_SPOT':'WANDER';}
  update(dt,game){
    if(game.dialogue.active){this.state='TALK';return;}
    if(this.state==='TALK'){this.state='IDLE';this.wait=1.2;}
    this.wait-=dt;
    if(this.wait<=0){if(this.state==='IDLE'||this.state==='LOOK_AROUND')this.chooseTarget(game);else{this.state=Math.random()<.45?'LOOK_AROUND':'IDLE';this.wait=2+Math.random()*5;}}
    if(this.state==='WANDER'||this.state==='VISIT_SPOT'){
      const d=this.target.clone().sub(this.position);
      if(d.length()<.25){this.state='LOOK_AROUND';this.wait=2+Math.random()*4;}
      else {d.normalize();const next=this.position.clone().addScaledVector(d,dt*.75);if(game.island.isNpcSafe(next)){this.position.copy(next);this.group.rotation.y=Math.atan2(d.x,d.z);}else{this.state='LOOK_AROUND';this.wait=2;}}
    }
    if(this.state==='LOOK_AROUND')this.group.rotation.y+=dt*.35;
    this.group.position.y=Math.sin(performance.now()*.002+this.position.x)*.025;
    this.bubbleTimer-=dt;if(this.bubbleTimer<=0){this.bubbleTimer=6+Math.random()*8;this.bubbleLife=1.5;this.bubble.material.map=bubbleTexture(['…','♪','!'][Math.floor(Math.random()*3)]);this.bubble.material.needsUpdate=true;this.bubble.visible=true;}
    if(this.bubbleLife>0){this.bubbleLife-=dt;this.bubble.position.y=2.8+Math.sin(performance.now()*.006)*.05;if(this.bubbleLife<=0)this.bubble.visible=false;}
  }
}
