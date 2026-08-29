import * as THREE from 'three';
import { COLORS } from '../data/gameConfig.js';
import { Water } from './Water.js';
import { Tree } from '../entities/Tree.js';
import { Bamboo } from '../entities/Bamboo.js';
import { addLivingProps } from './WorldProps.js';
const material = color => new THREE.MeshStandardMaterial({ color, roughness: .86, flatShading: true });
function house(x,z,color,{home=false}={}) { const g=new THREE.Group();g.position.set(x,0,z);const walls=new THREE.Mesh(new THREE.BoxGeometry(5,3.2,4.2),material(color));walls.position.y=1.6;walls.castShadow=true;const roof=new THREE.Mesh(new THREE.ConeGeometry(3.8,2.5,4),material(home?0xf3c965:0xd97961));roof.position.y=4.45;roof.rotation.y=Math.PI/4;roof.castShadow=true;const door=new THREE.Mesh(new THREE.BoxGeometry(.85,1.55,.1),material(0x7d5948));door.position.set(0,.78,2.12);const window=new THREE.Mesh(new THREE.BoxGeometry(1.1,1,.11),material(0x9bd4c6));window.position.set(-1.5,1.85,2.12);g.add(walls,roof,door,window);return g; }
function createPandaHouse(x, z) {
  const g = new THREE.Group(); g.position.set(x, 0, z);
  const base = new THREE.Mesh(new THREE.BoxGeometry(5.4, .5, 4.4), material(0x4a525d)); base.position.y = .25; base.castShadow = true; base.receiveShadow = true;
  const walls = new THREE.Mesh(new THREE.BoxGeometry(5, 3.4, 4.2), material(0xf5f5eb)); walls.position.y = 2.1; walls.castShadow = true;
  const beamMat = material(0x3a2215);
  for (const px of [-2.45, 2.45]) for (const pz of [-2.05, 2.05]) { const post = new THREE.Mesh(new THREE.BoxGeometry(.32, 3.5, .32), beamMat); post.position.set(px, 2.1, pz); g.add(post); }
  const roofMat = material(0x1a2b4c);
  const roof = new THREE.Mesh(new THREE.BoxGeometry(5.8, .8, 4.8), roofMat); roof.position.y = 4.1; roof.castShadow = true;
  const upperRoof = new THREE.Mesh(new THREE.ConeGeometry(3.6, 2.2, 4), roofMat); upperRoof.position.y = 5.2; upperRoof.rotation.y = Math.PI / 4; upperRoof.castShadow = true;
  for (let rx = -2.6; rx <= 2.6; rx += .65) { const tileRib = new THREE.Mesh(new THREE.CylinderGeometry(.08, .08, 4.9, 8), material(0x132038)); tileRib.rotation.x = Math.PI / 2; tileRib.position.set(rx, 4.15, 0); g.add(tileRib); }
  const lantern = new THREE.Group(); lantern.position.set(-1.8, 3.4, 2.25);
  const lanternBody = new THREE.Mesh(new THREE.CylinderGeometry(.22, .22, .55, 12), material(0xee3b3b));
  const lanternCap = new THREE.Mesh(new THREE.CylinderGeometry(.24, .24, .08, 12), material(0x1a1a1a)); lanternCap.position.y = .3;
  const lanternBottom = lanternCap.clone(); lanternBottom.position.y = -.3;
  const lanternLight = new THREE.PointLight(0xff6b35, 0, 6); lanternLight.position.y = 0; lanternLight.name = 'streetLampLight';
  lantern.add(lanternBody, lanternCap, lanternBottom, lanternLight); g.add(lantern);
  const winFrame = new THREE.Mesh(new THREE.CylinderGeometry(.45, .45, .08, 16), beamMat); winFrame.rotation.x = Math.PI / 2; winFrame.position.set(-1.3, 2.3, 2.12);
  const winGlass = new THREE.Mesh(new THREE.CircleGeometry(.38, 16), material(0x3d405b)); winGlass.position.set(-1.3, 2.3, 2.17); g.add(winFrame, winGlass);
  const doorGroup = new THREE.Group(); doorGroup.position.set(.5, 1.6, 2.12);
  const doorMat = material(0xebebeb);
  const doorL = new THREE.Mesh(new THREE.BoxGeometry(.78, 2.2, .1), doorMat); doorL.position.x = -.4;
  const doorR = new THREE.Mesh(new THREE.BoxGeometry(.78, 2.2, .1), doorMat); doorR.position.x = .4;
  const ironMat = material(0x1a1a1a);
  for (const dx of [-.4, .4]) for (const dy of [-.5, 0, .5]) { const stud = new THREE.Mesh(new THREE.SphereGeometry(.05, 8, 6), ironMat); stud.position.set(dx, dy, .06); doorGroup.add(stud); }
  doorGroup.add(doorL, doorR); g.add(doorGroup);
  const step = new THREE.Mesh(new THREE.BoxGeometry(2.2, .25, .8), material(0x3e444c)); step.position.set(.5, .12, 2.5); g.add(base, walls, roof, upperRoof, step);
  return g;
}
export class Island {
  constructor(scene,game){this.scene=scene;this.game=game;this.water=new Water();this.trees=[];this.bamboos=[];this.create();}
  create(){
    const ocean=this.water.add(this.scene,new THREE.PlaneGeometry(220,220),new THREE.Vector3(0,-.2,0));ocean.rotation.x=-Math.PI/2;
    const island=new THREE.Mesh(new THREE.CylinderGeometry(78,82,1.8,72),material(COLORS.grass));island.position.y=-1;island.receiveShadow=true;this.scene.add(island);
    const beach=new THREE.Mesh(new THREE.RingGeometry(75,81,72),material(COLORS.sand));beach.rotation.x=-Math.PI/2;beach.position.y=-.05;this.scene.add(beach);
    this.water.add(this.scene,new THREE.BoxGeometry(9,.12,145),new THREE.Vector3(-12,.04,0));this.water.add(this.scene,new THREE.CylinderGeometry(7,8,.13,18),new THREE.Vector3(22,.05,20));
    const square=new THREE.Mesh(new THREE.CylinderGeometry(10,10,.15,32),material(0xe9c579));square.position.set(2,.04,12);this.scene.add(square);
    this.livingProps=addLivingProps(this.scene,this.game);
    for(const [x,z,c,isHome,ownerName,label] of [
      [-30,35,0xf2c585,false,'Moru','Enter Moru\'s Cozy Cabin 🏡'],
      [27,39,0xd2a1c7,false,'Rumi','Enter Rumi\'s Floral Cottage 🌸'],
      [39,25,0x96c6b5,false,'Nori','Enter Nori\'s Sea House ⚓'],
      [-18,-28,0x4c5b70,false,'Wolfgang','Enter Wolfgang\'s Slate Studio 🐺'],
      [9,12,0x32537b,false,'Miro','Enter Miro\'s Music Lounge 🎶'],
      [0,-22,0xa8dec2,true,null,'Enter Lumo\'s cottage']
    ]){
      this.scene.add(house(x,z,c,{home:isHome}));
      // Buildings remain visible destinations, but do not create a hard
      // invisible wall. Entry is handled by the nearby E interaction.
      this.game.collision.add(new THREE.Vector3(x,0,z),2.4,{passThrough:true});
      if(isHome){
        this.home={position:new THREE.Vector3(x,0,z+3.1),active:true,priority:5,label:()=>this.game.interiorOpen?null:label,interact:()=>{this.game.enterInterior();return true;}};
        this.game.interactions.add(this.home);
      } else if (ownerName) {
        this.game.interactions.add({
          position: new THREE.Vector3(x,0,z+3.1),
          active: true,
          priority: 5,
          label: () => this.game.interiorOpen ? null : label,
          interact: () => {
            this.game.enterVillagerInterior(ownerName);
            return true;
          }
        });
      }
    }

    this.pandaHouse = createPandaHouse(25, -20);
    this.scene.add(this.pandaHouse);
    this.game.collision.add(new THREE.Vector3(25, 0, -20), 2.6,{passThrough:true});
    this.pandaHouseEntrance = {
      position: new THREE.Vector3(25.5, 0, -17.5),
      active: true,
      priority: 5,
      label: () => this.game.interiorOpen ? null : 'Enter Panda\'s Bamboo House 🎋',
      interact: () => {
        this.game.enterPandaInterior();
        return true;
      }
    };
    this.game.interactions.add(this.pandaHouseEntrance);

    // Harvestable Bamboo Stalks around Panda's House
    let bambooIndex = 0;
    const bambooAt = (x, z) => {
      const id = `bamboo-${bambooIndex++}`;
      const b = new Bamboo(new THREE.Vector3(x, 0, z), {
        id,
        state: this.game.hud.data.treeStates?.[id],
        onStateChange: (key, state) => this.game.hud.setTreeState(key, state)
      });
      this.scene.add(b.group);
      this.bamboos.push(b);
      this.game.interactions.add(b);
      this.game.collision.add(b.position, b.radius, { passThrough: true });
    };
    [ [20, -24], [30, -22], [18, -17], [31, -16], [22, -14], [28, -26] ].forEach(p => bambooAt(...p));

    // Outdoor Workbench prop
    const workbenchGroup = new THREE.Group();
    // Keep the arrival square open; crafting is a short walk away instead of
    // being the first interaction prompt at spawn.
    workbenchGroup.position.set(12, 0, 5);
    const tableTop = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.25, 1.4), material(0x76513f));
    tableTop.position.y = 0.9;
    for (const dx of [-1.0, 1.0]) {
      for (const dz of [-0.5, 0.5]) {
        const leg = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.9, 0.18), material(0x56382a));
        leg.position.set(dx, 0.45, dz);
        workbenchGroup.add(leg);
      }
    }
    const vice = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.3, 0.3), material(0x3a525d));
    vice.position.set(0.8, 1.05, 0.4);
    workbenchGroup.add(tableTop, vice);
    this.scene.add(workbenchGroup);
    // Workbenches are usable, but should never form an invisible movement wall.

    this.workbenchInteraction = {
      position: new THREE.Vector3(12, 0, 5),
      active: true,
      priority: 5,
      label: () => this.game.interiorOpen ? null : '[E] Use Workbench 🔨',
      interact: () => {
        this.game.crafting.open();
        return true;
      }
    };
    this.game.interactions.add(this.workbenchInteraction);

    // Outdoor Cooking Station prop
    const cookingGroup = new THREE.Group();
    cookingGroup.position.set(14, 0, 3);
    // Firepit ring
    for(let i = 0; i < 8; i++) {
      const stone = new THREE.Mesh(new THREE.DodecahedronGeometry(0.2, 0), material(0x7a838a));
      stone.position.set(Math.cos(i * Math.PI / 4) * 0.6, 0.1, Math.sin(i * Math.PI / 4) * 0.6);
      stone.castShadow = true;
      cookingGroup.add(stone);
    }
    // Cooking Pot
    const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.4, 0.35, 12), material(0x2a3b45));
    pot.position.set(0, 0.25, 0);
    // Fire
    const fire = new THREE.PointLight(0xff6b35, 0.8, 4);
    fire.position.set(0, 0.4, 0);
    const logs = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.8, 6), material(0x4a2a18));
    logs.rotation.x = Math.PI / 2;
    logs.rotation.y = Math.PI / 4;
    logs.position.set(0, 0.05, 0);
    cookingGroup.add(pot, fire, logs);
    this.scene.add(cookingGroup);

    this.cookingInteraction = {
      position: new THREE.Vector3(14, 0, 3),
      active: true,
      priority: 5,
      label: () => this.game.interiorOpen ? null : '[E] Cook Food 🍲',
      interact: () => {
        this.game.cooking.open();
        return true;
      }
    };
    this.game.interactions.add(this.cookingInteraction);

    let treeIndex=0;const treeAt=(x,z,fruit=false)=>{const id=`${fruit?'fruit':'tree'}-${treeIndex++}`;const t=new Tree(new THREE.Vector3(x,0,z),{id,fruit,state:this.game.hud.data.treeStates?.[id],onStateChange:(key,state)=>this.game.hud.setTreeState(key,state),onDropWood:()=>this.game.hud.add('wood'),onDropFruit:()=>this.game.hud.add('fruit')});this.scene.add(t.group);this.trees.push(t);this.game.interactions.add(t);this.game.collision.add(t.position,t.radius,{passThrough:true});};

    [[-41,42],[-36,31],[-45,22],[-30,49],[-23,43],[-42,-5],[-33,-14],[35,-15],[44,-7],[37,-28],[28,-37],[44,-38],[14,45],[-32,18],[-28,5],[-35,-25],[-24,-39],[18,35],[25,44],[40,12],[31,-33],[12,-42],[45,34],[-64,34],[-58,55],[-40,65],[-4,66],[19,63],[48,56],[65,32],[64,-8],[57,-42],[34,-62],[-2,-67],[-34,-61],[-60,-38],[-68,-4]].forEach(p=>treeAt(...p));[[-1,35],[8,37],[14,31],[5,27],[-20,25],[17,37],[28,31],[34,5],[16,-5],[38,20],[-15,40],[-38,15],[22,42],[40,-20],[-25,-10],[30,15],[-10,18],[42,28],[-52,48],[5,61],[55,42],[59,-25],[19,-61],[-48,-49],[-63,13]].forEach(p=>treeAt(...p,true));
    // Random rocks used to be allowed to appear at the exact start point.
    // Reserve a generous clear circle around the arrival square.
    let rocksPlaced=0;
    for(let attempts=0;rocksPlaced<12&&attempts<120;attempts++){
      const x=-50+Math.random()*100,z=-48+Math.random()*96;
      if(Math.hypot(x-0,z-12)<9)continue;
      const rock=new THREE.Mesh(new THREE.DodecahedronGeometry(.45+Math.random()*.35,0),material(0x91a0a0));
      rock.position.set(x,.25,z);rock.castShadow=true;this.scene.add(rock);
      // Rocks are scenic/jumpable props, never movement blockers.
      this.game.collision.add(rock.position,.6,{passThrough:true,jumpable:true,jumpClearance:.55});
      rocksPlaced++;
    }
    this.fishingZones=[];
    const addFishingZone=(zone,x,z)=>{
      const position=new THREE.Vector3(x,0,z),marker=new THREE.Group();marker.position.copy(position);
      const ring=new THREE.Mesh(new THREE.RingGeometry(.42,.58,20),new THREE.MeshBasicMaterial({color:0x65d5e8,transparent:true,opacity:.72,side:THREE.DoubleSide,depthWrite:false}));ring.rotation.x=-Math.PI/2;ring.position.y=.035;
      const post=new THREE.Mesh(new THREE.CylinderGeometry(.035,.045,.72,8),material(0xe9d19b));post.position.set(.62,.36,0);
      const fishSign=new THREE.Mesh(new THREE.SphereGeometry(.13,10,7),material(0x4aa6bd));fishSign.scale.set(1.5,.7,.45);fishSign.position.set(.62,.78,0);
      marker.add(ring,post,fishSign);this.scene.add(marker);
      const target={position,active:true,priority:3,label:()=>this.game.player.tool==='rod'?(this.game.fishing.canCast(zone)?'낚시하기 🎣':'낚시 중...'):null,interact:()=>this.game.fishing.cast(zone)};
      this.fishingZones.push(target);this.game.interactions.add(target);
    };
    [[-6.8,-18],[-6.8,0],[-17.2,20],[-17.2,36]].forEach(([x,z])=>addFishingZone('river',x,z));
    [[22,11.7],[30.3,20],[22,28.3],[13.7,20]].forEach(([x,z])=>addFishingZone('pond',x,z));
    [[-45,-66],[0,-73],[45,-66]].forEach(([x,z])=>addFishingZone('ocean',x,z));
    this.bridgeZ=8;const bridge=new THREE.Group();bridge.position.set(-12,.18,this.bridgeZ);for(let x=-4.2;x<=4.2;x+=.85){const plank=new THREE.Mesh(new THREE.BoxGeometry(.7,.22,3.25),material(0x9a704c));plank.position.x=x;plank.castShadow=true;bridge.add(plank);}for(const z of [-1.35,1.35]){const rail=new THREE.Mesh(new THREE.BoxGeometry(9.2,.12,.12),material(0x75533c));rail.position.set(0,.72,z);bridge.add(rail);}this.scene.add(bridge);
    this.picnicRoot=new THREE.Group();this.picnicRoot.position.set(6,0,17);const blanket=new THREE.Mesh(new THREE.CylinderGeometry(1.5,1.5,.06,24),material(0xf2a77b));blanket.position.y=.08;const basket=new THREE.Mesh(new THREE.CylinderGeometry(.32,.25,.36,10),material(0x9b6b45));basket.position.set(0,.26,0);const sign=new THREE.Mesh(new THREE.BoxGeometry(.6,.55,.08),material(0xffefd2));sign.position.set(-1.25,.65,0);this.picnicRoot.add(blanket,basket,sign);this.picnicRoot.visible=false;this.scene.add(this.picnicRoot);
    this.picnic={position:this.picnicRoot.position,active:true,priority:2,label:()=>this.game.player.tool==='hands'?(this.game.hud.data.picnicComplete?'Rest at the shared picnic':'Prepare shared picnic  W2 F1 F1'):null,interact:(player)=>{if(this.game.hud.data.picnicComplete){player.playAction('sit');this.game.hud.feedback('A quiet moment together.');return true;}if(!this.game.hud.spend({wood:2,fruit:1,fish:1})){this.game.hud.feedback('NEED: WOOD 2  FRUIT 1  FISH 1');return true;}this.game.hud.data.picnicComplete=true;this.game.hud.setData();this.completePicnic();player.playAction('wave');this.game.hud.feedback('SHARED PICNIC READY!');return true;}};this.game.interactions.add(this.picnic);
  }
  completePicnic(){this.picnicRoot.visible=true;}
  isRiver(position,padding=0){return position.x>-16.5-padding&&position.x<-7.5+padding;}
  isPlayerWalkable(position){if(Math.hypot(position.x,position.z)>74)return false;if(Math.hypot(position.x-22,position.z-20)<7.7)return false;if(!this.isRiver(position))return true;return Math.abs(position.z-this.bridgeZ)<1.45;}
  // Shared navigation guard for all wandering NPCs.  Several NPC classes use
  // this method when selecting their next destination; keeping it here avoids
  // an uncaught missing-method error that previously stopped the whole frame
  // loop as soon as an NPC tried to wander.
  isNpcSafe(position){
    if(!position||!Number.isFinite(position.x)||!Number.isFinite(position.z))return false;
    if(Math.hypot(position.x,position.z)>73)return false;
    // NPCs do not cross the river or walk through the pond; the player still
    // has the bridge route supplied by isPlayerWalkable.
    if(this.isRiver(position,.35))return false;
    if(Math.hypot(position.x-22,position.z-20)<8.2)return false;
    return true;
  }
  update(dt){this.water.update(dt);this.trees.forEach(t=>t.update(dt,this.game));this.bamboos.forEach(b=>b.update(dt,this.game));this.livingProps.update(dt,this.game.player);}
}
