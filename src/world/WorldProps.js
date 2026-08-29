import * as THREE from 'three';
import { MAP } from '../data/gameConfig.js';
const mat=c=>new THREE.MeshStandardMaterial({color:c,roughness:.86,flatShading:true});
const add=(scene,g,c,x,y,z,s=1)=>{const m=new THREE.Mesh(g,mat(c));m.position.set(x,y,z);m.scale.setScalar(s);m.castShadow=true;m.receiveShadow=true;scene.add(m);return m;};
export function addLivingProps(scene, game){
  const butterflies=[];
  // The arrival square is intentionally kept open. It is the first place the
  // player sees and must remain free of props, prompts and spawn collisions.
  const isArrivalSquare=(x,z,padding=7)=>Math.hypot(x-MAP.playerStart.x,z-MAP.playerStart.z)<padding;
  const pathMat=mat(0xe4bd79);for(const [x,z,w,l,r] of [[0,-5,3,35,.08],[0,18,3,35,-.12],[12,27,3,26,.35],[-7,25,3,25,-.25],[8,44,3,25,.18]]){const p=new THREE.Mesh(new THREE.BoxGeometry(w,.05,l),pathMat);p.position.set(x,.08,z);p.rotation.y=r;p.receiveShadow=true;scene.add(p)}
  for(const [x,z] of [[2,9],[2,17],[-3,23],[8,31],[-10,31],[13,41]]){
    if(isArrivalSquare(x,z)) continue;
    const b=new THREE.Group();b.position.set(x,.1,z);b.add(add(new THREE.Scene(),new THREE.BoxGeometry(1.8,.55,.45),0x91644e,0,.6,0));for(const dx of [-.7,.7])add(b,new THREE.BoxGeometry(.12,.9,.12),0x76513f,dx,.35,0);scene.add(b);
    if(game){
      game.interactions.add({
        position: new THREE.Vector3(x,0,z),
        active: true,
        priority: 4,
        label: () => game.player.action === 'sit' ? null : 'Sit on Bench  🪑',
        interact: (player) => {
          player.group.position.set(x, 0, z);
          player.playAction('sit');
          game.hud.feedback('✦ Resting on the wooden bench.');
          return true;
        }
      });
    }
  }
  for(const [x,z] of [[-3,-16],[3,-17],[-4,15],[17,27],[-18,28]]){
    if(isArrivalSquare(x,z))continue;
    const l=new THREE.Group();l.position.set(x,0,z);
    l.add(add(l,new THREE.CylinderGeometry(.12,.15,2.6,7),0x76513f,0,1.3,0));
    const bulb=add(l,new THREE.SphereGeometry(.32,8,6),0xffd981,0,2.55,0);
    bulb.material.emissive.setHex(0xffb83e);bulb.material.emissiveIntensity=0;
    bulb.name='streetLampBulb';
    const light=new THREE.PointLight(0xffc766,0,13,1.7);light.position.set(0,2.45,0);light.name='streetLampLight';
    l.add(light);scene.add(l);
  }
  for(const [x,z] of [[-4,-19],[4,10],[16,30],[-17,33]]){if(isArrivalSquare(x,z))continue;const box=add(scene,new THREE.BoxGeometry(.75,.8,.6),0x79b99d,x,.45,z);box.rotation.y=Math.random()*.4;}
  for(let i=0;i<38;i++){const x=-42+Math.random()*84,z=-42+Math.random()*84;if(Math.abs(x+12)<5||isArrivalSquare(x,z))continue;const c=[0xf08e80,0xf0cf67,0x82b4d9,0xd899bd][i%4];add(scene,new THREE.SphereGeometry(.12,7,5),c,x,.25,z);add(scene,new THREE.ConeGeometry(.08,.55,4),0x5c9b61,x,.1,z)}
  for(const [x,z,s] of [[-22,18,1],[-20,15,.8],[25,8,1.1],[20,6,.8],[-29,-9,1]])add(scene,new THREE.DodecahedronGeometry(.75,0),0x5b9f65,x,.6,z,s);
  const bell=new THREE.Group();bell.position.set(-6,0,19);bell.add(add(bell,new THREE.CylinderGeometry(.16,.18,3.2,8),0x8a5b43,0,1.6,0));bell.add(add(bell,new THREE.SphereGeometry(.65,12,8),0xf4c86a,0,3.25,0));scene.add(bell);
  for(let i=0;i<3;i++){const wing=new THREE.Group();wing.position.set(-5+i*1.6,.8,25+i*.6);wing.add(add(wing,new THREE.SphereGeometry(.11,6,5),i?0xf6ba73:0x9ac8e5,-.14,0,0));wing.add(add(wing,new THREE.SphereGeometry(.11,6,5),i?0xf6ba73:0x9ac8e5,.14,0,0));scene.add(wing);butterflies.push({g:wing,base:wing.position.clone(),phase:i*2});}
 return {update(dt,player){const t=performance.now()*.001;butterflies.forEach(b=>{b.g.position.y=.8+Math.sin(t*3+b.phase)*.28;b.g.position.x=b.base.x+Math.sin(t+b.phase)*.8;b.g.rotation.y=t*4;});}};
}
