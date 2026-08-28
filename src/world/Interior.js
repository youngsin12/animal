import * as THREE from 'three';

const mat = color => new THREE.MeshStandardMaterial({ color, roughness: .82, flatShading: true });
const mesh = (geometry, color, x, y, z) => { const m = new THREE.Mesh(geometry, mat(color)); m.position.set(x, y, z); m.castShadow = true; m.receiveShadow = true; return m; };

export class Interior {
  constructor(scene, game) { this.game = game; this.group = new THREE.Group(); this.group.position.x = 200; this.group.visible = false; scene.add(this.group); this.create(); }
  create() {
    const g = this.group; const warm = new THREE.PointLight(0xffd88d, 24, 25, 2); warm.position.set(0, 6, 1); g.add(warm);
    g.add(mesh(new THREE.BoxGeometry(20, .25, 18), 0xb6d9d4, 0, 0, 0));
    g.add(mesh(new THREE.BoxGeometry(20, 8, .3), 0xf2d2b3, 0, 4, -8.8));
    g.add(mesh(new THREE.BoxGeometry(.3, 8, 18), 0xf2d2b3, -9.8, 4, 0));
    g.add(mesh(new THREE.BoxGeometry(.3, 8, 18), 0xf2d2b3, 9.8, 4, 0));
    for (let x = -8; x <= 8; x += 2) { const seam = mesh(new THREE.BoxGeometry(.04, 7.8, .05), 0xd9ab91, x, 4, -8.6); g.add(seam); }
    const rug = mesh(new THREE.CylinderGeometry(3.4, 3.4, .07, 24), 0xf8e9bd, 1, .18, 1); g.add(rug);
    const bed = new THREE.Group(); bed.position.set(-5.7, .2, -4.7); bed.add(mesh(new THREE.BoxGeometry(3.6, .55, 5.1), 0x74c6ae, 0, .35, 0)); bed.add(mesh(new THREE.BoxGeometry(3.75, .8, .35), 0x5aa789, 0, .8, -2.35)); bed.add(mesh(new THREE.BoxGeometry(3.25, .18, 3.6), 0xf4df9c, 0, .72, .55)); const pillow=mesh(new THREE.BoxGeometry(2.8,.22,1),0xfffbdf,0,.88,-1.25);bed.add(pillow);g.add(bed);
    const desk = new THREE.Group(); desk.position.set(-4.9, .15, 3.8); desk.add(mesh(new THREE.BoxGeometry(4.4, .23, 1.5), 0xad7654, 0, 1.45, 0)); for(const x of [-1.8,1.8])for(const z of [-.55,.55])desk.add(mesh(new THREE.BoxGeometry(.18,1.45,.18),0x805440,x,.7,z)); desk.add(mesh(new THREE.BoxGeometry(.8,.65,.1),0x6e9caa,.7,1.9,-.45)); desk.add(mesh(new THREE.CylinderGeometry(.14,.18,.75,8),0xe9c15b,-1.2,1.85,-.35));g.add(desk);
    const shelf = new THREE.Group(); shelf.position.set(5.7,.1,-6.9); shelf.add(mesh(new THREE.BoxGeometry(3.8,5,.35),0x77b69f,0,2.5,0)); for(const y of [1.1,2.45,3.8]){shelf.add(mesh(new THREE.BoxGeometry(3.6,.12,.8),0x4d927d,0,y,.25));for(let i=-1;i<2;i++)shelf.add(mesh(new THREE.BoxGeometry(.45,.65,.45),[0xf29c78,0xf0cf6e,0x8a9bc7][i+1],i*1.05,y+.42,.25));}g.add(shelf);
    const windowFrame = new THREE.Group(); windowFrame.position.set(2.6,4.6,-8.56); windowFrame.add(mesh(new THREE.BoxGeometry(3.6,2.5,.1),0x83cbd7,0,0,0)); windowFrame.add(mesh(new THREE.BoxGeometry(.14,2.6,.16),0xfff2cf,0,0,.02));windowFrame.add(mesh(new THREE.BoxGeometry(3.7,.14,.16),0xfff2cf,0,0,.02));g.add(windowFrame);
    const plant = new THREE.Group(); plant.position.set(7.3,.15,5.6); plant.add(mesh(new THREE.CylinderGeometry(.55,.7,1,8),0xe4a36f,0,.5,0));for(let i=0;i<7;i++){const leaf=mesh(new THREE.SphereGeometry(.55,8,6),0x5aaa76,Math.sin(i)*.55,1.3,Math.cos(i)*.55);leaf.scale.set(.6,1.5,.6);plant.add(leaf);}g.add(plant);
    const kitchen = new THREE.Group(); kitchen.position.set(5.8,.15,4.4); kitchen.add(mesh(new THREE.BoxGeometry(4.1,1.25,1.45),0xa87352,0,.62,0)); kitchen.add(mesh(new THREE.BoxGeometry(4.3,.14,1.65),0xe9d6ae,0,1.3,0)); kitchen.add(mesh(new THREE.BoxGeometry(1.35,.2,1.2),0x556776,-.9,1.48,0)); this.cookingPot=mesh(new THREE.CylinderGeometry(.46,.55,.42,12),0x3d5964,-.9,1.78,0); kitchen.add(this.cookingPot); kitchen.add(mesh(new THREE.BoxGeometry(1.1,.08,.72),0xd6a45e,1,1.42,0)); this.steam=[]; for(let i=0;i<4;i++){const puff=new THREE.Mesh(new THREE.SphereGeometry(.09,8,6),new THREE.MeshBasicMaterial({color:0xfff8df,transparent:true,opacity:0}));puff.position.set(-.9+(i-1.5)*.09,2.05,-.03);kitchen.add(puff);this.steam.push({mesh:puff,phase:i*.7});} this.kitchenRoot=kitchen;this.cookingTime=0; g.add(kitchen);
    this.exit = { position: new THREE.Vector3(200, 0, 7.5), active: true, priority: 5, label: () => 'Leave the cottage', interact: () => { this.game.exitInterior(); return true; } }; this.exit.active = false; this.game.interactions.add(this.exit);
    this.bedSeat = {
      position: new THREE.Vector3(194.3, 0, -4.7),
      active: false,
      priority: 4,
      label: () => this.game.player.action === 'sit' ? null : 'Rest on Bed  🛏️',
      interact: (player) => {
        player.group.position.set(194.3, 0, -4.2);
        player.group.rotation.y = Math.PI;
        player.playAction('sit');
        this.game.hud.feedback('✦ Resting on the cozy bed.');
        return true;
      }
    };
    this.rugSeat = {
      position: new THREE.Vector3(201, 0, 1),
      active: false,
      priority: 3,
      label: () => this.game.player.action === 'sit' ? null : 'Sit on Rug  🛋️',
      interact: (player) => {
        player.group.position.set(201, 0, 1);
        player.playAction('sit');
        this.game.hud.feedback('✦ Relaxing on the warm rug.');
        return true;
      }
    };
    this.game.interactions.add(this.bedSeat);
    this.game.interactions.add(this.rugSeat);
    this.kitchen = { position:new THREE.Vector3(205.8,0,4.4), active:false, priority:6, label:()=>this.game.interiorOpen===true?'Cook at Home Kitchen  🍲':null, interact:()=>{this.game.cooking.open();return true;} }; this.game.interactions.add(this.kitchen);
  }
  enter() { this.group.visible = true; this.exit.active = true; this.bedSeat.active = true; this.rugSeat.active = true; this.kitchen.active = true; }
  leave() { this.group.visible = false; this.exit.active = false; this.bedSeat.active = false; this.rugSeat.active = false; this.kitchen.active = false; }
  beginCooking(){this.cookingTime=1.25;}
  update(dt){if(this.cookingTime<=0)return;this.cookingTime-=dt;const t=performance.now()*.001;this.cookingPot.rotation.z=Math.sin(t*18)*.07;this.steam.forEach(({mesh,phase})=>{mesh.material.opacity=.48;mesh.position.y+=dt*.32;mesh.position.x=-.9+Math.sin(t*3+phase)*.11;if(mesh.position.y>2.72)mesh.position.y=2.05;});if(this.cookingTime<=0){this.cookingPot.rotation.z=0;this.steam.forEach(({mesh})=>mesh.material.opacity=0);}}
}
