import * as THREE from 'three';

const mat = color => new THREE.MeshStandardMaterial({ color, roughness: .82, flatShading: true });
const mesh = (geometry, color, x, y, z) => { const m = new THREE.Mesh(geometry, mat(color)); m.position.set(x, y, z); m.castShadow = true; m.receiveShadow = true; return m; };

export class PandaInterior {
  constructor(scene, game) {
    this.game = game;
    this.group = new THREE.Group();
    this.group.position.set(300, 0, 0); // Placed at offset x=300 for clean separation
    this.group.visible = false;
    scene.add(this.group);
    this.create();
  }

  create() {
    const g = this.group;

    // Warm Ambient Light & Point Light
    const warmLight = new THREE.PointLight(0xffe5b4, 22, 28, 2);
    warmLight.position.set(0, 6, 1);
    g.add(warmLight);

    // Floor (Bamboo Slat / Tatami Floor)
    const floor = mesh(new THREE.BoxGeometry(20, .25, 18), 0x9c824a, 0, 0, 0);
    g.add(floor);

    // Walls (Bamboo Grove Theme)
    const backWall = mesh(new THREE.BoxGeometry(20, 8, .3), 0x2d6a4f, 0, 4, -8.8);
    const leftWall = mesh(new THREE.BoxGeometry(.3, 8, 18), 0x2d6a4f, -9.8, 4, 0);
    const rightWall = mesh(new THREE.BoxGeometry(.3, 8, 18), 0x2d6a4f, 9.8, 4, 0);
    g.add(backWall, leftWall, rightWall);

    // Vertical Bamboo Stalks on Walls
    const bambooGreen = mat(0x52b788);
    for (let x = -9.2; x <= 9.2; x += .9) {
      const stalk = new THREE.Mesh(new THREE.CylinderGeometry(.12, .14, 7.8, 8), bambooGreen);
      stalk.position.set(x, 4, -8.6);
      g.add(stalk);
    }
    for (let z = -8.2; z <= 8.2; z += 1.2) {
      const stalkL = new THREE.Mesh(new THREE.CylinderGeometry(.12, .14, 7.8, 8), bambooGreen);
      stalkL.position.set(-9.6, 4, z);
      const stalkR = stalkL.clone();
      stalkR.position.x = 9.6;
      g.add(stalkL, stalkR);
    }

    // Central Red Felt Carpet Mat
    const redCarpet = mesh(new THREE.BoxGeometry(8, .06, 4.5), 0xc1121f, 0, .16, 0);
    g.add(redCarpet);

    // Central Bamboo Shishi-odoshi Fountain & Water Bucket
    const fountainGroup = new THREE.Group();
    fountainGroup.position.set(0, .18, 0);
    const bambooSupport1 = mesh(new THREE.CylinderGeometry(.08, .08, 1.4, 8), 0x74c69d, -1.2, .7, 0);
    const bambooSupport2 = mesh(new THREE.CylinderGeometry(.08, .08, 1.4, 8), 0x74c69d, 1.2, .7, 0);
    const waterSpout = mesh(new THREE.CylinderGeometry(.09, .09, 2.8, 8), 0x74c69d, 0, .9, 0);
    waterSpout.rotation.z = Math.PI / 2;

    const bucket = mesh(new THREE.CylinderGeometry(.4, .32, .5, 10), 0xb79ceb, 1.5, .35, .2);
    const waterMat = new THREE.MeshStandardMaterial({ color: 0x48cae4, transparent: true, opacity: .7 });
    const waterSurface = new THREE.Mesh(new THREE.CylinderGeometry(.36, .36, .05, 10), waterMat);
    waterSurface.position.set(1.5, .56, .2);

    fountainGroup.add(bambooSupport1, bambooSupport2, waterSpout, bucket, waterSurface);
    g.add(fountainGroup);

    // Green Bamboo Benches along Back Wall
    const benchGroup1 = new THREE.Group(); benchGroup1.position.set(-3.5, .15, -6.5);
    const benchGroup2 = new THREE.Group(); benchGroup2.position.set(3.5, .15, -6.5);
    for (const bg of [benchGroup1, benchGroup2]) {
      bg.add(mesh(new THREE.BoxGeometry(4.2, .22, 1.6), 0x40916c, 0, .8, 0));
      for (const bx of [-1.8, 1.8]) for (const bz of [-.6, .6]) bg.add(mesh(new THREE.CylinderGeometry(.08, .08, .8, 8), 0x2d6a4f, bx, .4, bz));
      g.add(bg);
    }

    // Giant Panda Plushie Doll on Right Bench
    const pandaDoll = new THREE.Group();
    pandaDoll.position.set(3.8, 1.05, -6.5);
    const dollHead = mesh(new THREE.SphereGeometry(.5, 14, 12), 0xffffff, 0, .6, 0);
    const dollBody = mesh(new THREE.SphereGeometry(.55, 14, 12), 0x52b788, 0, 0, 0); // Green panda shirt
    for (const ex of [-.22, .22]) {
      pandaDoll.add(mesh(new THREE.SphereGeometry(.14, 8, 8), 0x1e2022, ex, .65, .42)); // Eye patch
      pandaDoll.add(mesh(new THREE.SphereGeometry(.16, 10, 8), 0x1e2022, ex, 1.05, 0));  // Ears
    }
    pandaDoll.add(dollHead, dollBody);
    g.add(pandaDoll);

    // Glowing Bamboo Shoot Lamps at Entrance
    for (const lx of [-4.5, 4.5]) {
      const shoot = new THREE.Group(); shoot.position.set(lx, .15, 5.5);
      shoot.add(mesh(new THREE.ConeGeometry(.45, 1.2, 8), 0xf4a261, 0, .6, 0));
      const shootLight = new THREE.PointLight(0xffb703, 1.8, 4);
      shootLight.position.y = .8;
      shoot.add(shootLight);
      g.add(shoot);
    }

    // Exit Interaction Target
    this.exit = {
      position: new THREE.Vector3(300, 0, 7.5),
      active: false,
      priority: 5,
      label: () => 'Leave Panda\'s House 🚪',
      interact: () => {
        this.game.exitPandaInterior();
        return true;
      }
    };
    this.game.interactions.add(this.exit);

    // Bamboo Bench Seating Targets
    this.benchSeat1 = {
      position: new THREE.Vector3(296.5, 0, -6.5),
      active: false,
      priority: 4,
      label: () => this.game.player.action === 'sit' ? null : 'Rest on Bamboo Bench 🎋',
      interact: (player) => {
        player.group.position.set(296.5, 0, -6.5);
        player.group.rotation.y = 0;
        player.playAction('sit');
        this.game.hud.feedback('✦ Relaxing on Panda\'s bamboo bench.');
        return true;
      }
    };
    this.benchSeat2 = {
      position: new THREE.Vector3(303.5, 0, -6.5),
      active: false,
      priority: 4,
      label: () => this.game.player.action === 'sit' ? null : 'Rest on Bamboo Bench 🎋',
      interact: (player) => {
        player.group.position.set(301.8, 0, -6.5);
        player.group.rotation.y = 0;
        player.playAction('sit');
        this.game.hud.feedback('✦ Sitting next to the panda plushie.');
        return true;
      }
    };
    this.game.interactions.add(this.benchSeat1);
    this.game.interactions.add(this.benchSeat2);
  }

  enter() {
    this.group.visible = true;
    this.exit.active = true;
    this.benchSeat1.active = true;
    this.benchSeat2.active = true;
  }

  leave() {
    this.group.visible = false;
    this.exit.active = false;
    this.benchSeat1.active = false;
    this.benchSeat2.active = false;
  }
}
