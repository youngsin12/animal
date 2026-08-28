import * as THREE from 'three';

const mat = color => new THREE.MeshStandardMaterial({ color, roughness: .82, flatShading: true });
const mesh = (geometry, color, x, y, z) => { const m = new THREE.Mesh(geometry, mat(color)); m.position.set(x, y, z); m.castShadow = true; m.receiveShadow = true; return m; };

export class VillagerInterior {
  constructor(name, config, scene, game) {
    this.name = name;
    this.config = config;
    this.game = game;
    this.offsetX = config.offsetX;

    this.group = new THREE.Group();
    this.group.position.set(this.offsetX, 0, 0);
    this.group.visible = false;
    scene.add(this.group);
    this.create();
  }

  create() {
    const g = this.group;
    const cfg = this.config;

    // Room Light
    const warmLight = new THREE.PointLight(cfg.lightColor || 0xffd88d, 22, 28, 2);
    warmLight.position.set(0, 6, 1);
    g.add(warmLight);

    // Floor & Walls
    const floor = mesh(new THREE.BoxGeometry(20, .25, 18), cfg.floorColor, 0, 0, 0);
    const backWall = mesh(new THREE.BoxGeometry(20, 8, .3), cfg.wallColor, 0, 4, -8.8);
    const leftWall = mesh(new THREE.BoxGeometry(.3, 8, 18), cfg.wallColor, -9.8, 4, 0);
    const rightWall = mesh(new THREE.BoxGeometry(.3, 8, 18), cfg.wallColor, 9.8, 4, 0);
    g.add(floor, backWall, leftWall, rightWall);

    // Rug
    const rug = mesh(new THREE.CylinderGeometry(3.5, 3.5, .07, 24), cfg.rugColor, 0, .18, 0);
    g.add(rug);

    // Custom Theme Furniture
    this.buildThemeFurniture(g);

    // Exit Interaction Target
    this.exit = {
      position: new THREE.Vector3(this.offsetX, 0, 7.5),
      active: false,
      priority: 5,
      label: () => `Leave ${this.config.title} 🚪`,
      interact: () => {
        this.game.exitVillagerInterior(this.name);
        return true;
      }
    };
    this.game.interactions.add(this.exit);

    // Interactive Seat
    this.seat = {
      position: new THREE.Vector3(this.offsetX + cfg.seatOffset.x, 0, cfg.seatOffset.z),
      active: false,
      priority: 4,
      label: () => this.game.player.action === 'sit' ? null : `Rest in ${this.config.title} 🛋️`,
      interact: (player) => {
        player.group.position.set(this.offsetX + cfg.seatOffset.x, 0, cfg.seatOffset.z);
        player.group.rotation.y = cfg.seatRotation || 0;
        player.playAction('sit');
        this.game.hud.feedback(`✦ Relaxing inside ${this.config.title}.`);
        return true;
      }
    };
    this.game.interactions.add(this.seat);
  }

  buildThemeFurniture(g) {
    const name = this.name;
    if (name === 'Moru') {
      // Moru: Warm Log Cabin & Fireplace
      const fireplace = new THREE.Group(); fireplace.position.set(-6, .15, -7);
      fireplace.add(mesh(new THREE.BoxGeometry(3.2, 4, 1.8), 0x5a4d41, 0, 2, 0));
      fireplace.add(mesh(new THREE.BoxGeometry(1.8, 1.8, 1), 0x1f1915, 0, 1.1, .5));
      const fireLight = new THREE.PointLight(0xff6b35, 2.5, 5); fireLight.position.set(0, 1.2, .8);
      fireplace.add(fireLight); g.add(fireplace);

      const sofa = mesh(new THREE.BoxGeometry(3.8, .8, 1.6), 0x9e623b, 4, .5, 0); g.add(sofa);
    } else if (name === 'Rumi') {
      // Rumi: Pink Floral Cottage
      const bed = new THREE.Group(); bed.position.set(-5.5, .15, -5);
      bed.add(mesh(new THREE.BoxGeometry(3.6, .6, 5), 0xf4acb7, 0, .35, 0));
      bed.add(mesh(new THREE.BoxGeometry(3.2, .2, 1.2), 0xffcad4, 0, .75, -1.5)); // Pillow
      g.add(bed);

      for (let i = -1; i <= 1; i++) {
        const pot = mesh(new THREE.CylinderGeometry(.3, .22, .5, 10), 0xd8e2dc, i * 2, .4, 6);
        const flower = mesh(new THREE.SphereGeometry(.35, 8, 6), i ? 0xffb5a7 : 0xfcd5ce, i * 2, .9, 6);
        g.add(pot, flower);
      }
    } else if (name === 'Nori') {
      // Nori: Sea House & Aquarium
      const tank = new THREE.Group(); tank.position.set(-5.5, .15, -6);
      tank.add(mesh(new THREE.BoxGeometry(4, 2.8, 1.8), 0x48cae4, 0, 2.4, 0));
      tank.add(mesh(new THREE.BoxGeometry(4.2, 1, 2), 0x1d3557, 0, .5, 0));
      g.add(tank);

      const hammock = mesh(new THREE.BoxGeometry(4.2, .5, 1.8), 0x0077b6, 4.5, .5, -1); g.add(hammock);
    } else if (name === 'Wolfgang') {
      // Wolfgang: Modern Slate Studio
      const studioDesk = new THREE.Group(); studioDesk.position.set(-4.5, .15, -6);
      studioDesk.add(mesh(new THREE.BoxGeometry(4.8, .25, 2.2), 0x212529, 0, 1.4, 0));
      for (const x of [-2, 2]) for (const z of [-.8, .8]) studioDesk.add(mesh(new THREE.BoxGeometry(.2, 1.4, .2), 0x343a40, x, .7, z));
      studioDesk.add(mesh(new THREE.BoxGeometry(1.2, .8, .1), 0x495057, 0, 1.95, -.6)); // Speaker monitor
      g.add(studioDesk);

      const leatherChair = mesh(new THREE.BoxGeometry(2.4, 1.2, 2.2), 0x495057, 3.5, .6, 0); g.add(leatherChair);
    } else if (name === 'Miro') {
      // Miro: Marshmallow Velvet Music Lounge
      const piano = new THREE.Group(); piano.position.set(-5, .15, -5);
      piano.add(mesh(new THREE.BoxGeometry(4.5, 2.6, 2.2), 0x1d2d44, 0, 1.4, 0));
      piano.add(mesh(new THREE.BoxGeometry(4.2, .2, .8), 0xffffff, 0, 1.4, .7)); // Keyboard keys
      g.add(piano);

      const velvetSofa = mesh(new THREE.BoxGeometry(4.2, 1.1, 2), 0x3d5a80, 3.8, .6, 0); g.add(velvetSofa);
    }
  }

  enter() {
    this.group.visible = true;
    this.exit.active = true;
    this.seat.active = true;
  }

  leave() {
    this.group.visible = false;
    this.exit.active = false;
    this.seat.active = false;
  }
}

export const INTERIOR_CONFIGS = {
  Moru: {
    title: 'Moru\'s Cozy Cabin',
    floorColor: 0x8c5e38,
    wallColor: 0xf4d3ad,
    rugColor: 0xd97724,
    offsetX: 400,
    doorPosOnIsland: new THREE.Vector3(-30, 0, 38.1),
    seatOffset: { x: 4, z: 0 },
    seatRotation: 0
  },
  Rumi: {
    title: 'Rumi\'s Floral Cottage',
    floorColor: 0xe8c5ce,
    wallColor: 0xfae3e8,
    rugColor: 0xf4acb7,
    offsetX: 500,
    doorPosOnIsland: new THREE.Vector3(27, 0, 42.1),
    seatOffset: { x: -5.5, z: -5 },
    seatRotation: 0
  },
  Nori: {
    title: 'Nori\'s Sea House',
    floorColor: 0x90e0ef,
    wallColor: 0xcaf0f8,
    rugColor: 0x0077b6,
    offsetX: 600,
    doorPosOnIsland: new THREE.Vector3(39, 0, 28.1),
    seatOffset: { x: 4.5, z: -1 },
    seatRotation: 0
  },
  Wolfgang: {
    title: 'Wolfgang\'s Slate Studio',
    floorColor: 0x4a4e58,
    wallColor: 0x2b303a,
    rugColor: 0x6c757d,
    offsetX: 700,
    doorPosOnIsland: new THREE.Vector3(-18, 0, -25),
    seatOffset: { x: 3.5, z: 0 },
    seatRotation: 0
  },
  Miro: {
    title: 'Miro\'s Music Lounge',
    floorColor: 0x3d5a80,
    wallColor: 0x293241,
    rugColor: 0x98c1d9,
    offsetX: 800,
    doorPosOnIsland: new THREE.Vector3(9, 0, 15.1),
    seatOffset: { x: 3.8, z: 0 },
    seatRotation: 0
  }
};
