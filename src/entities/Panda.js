import * as THREE from 'three';
import { dialogues } from '../data/dialogues.js';

const mat = (color, roughness = .8) => new THREE.MeshStandardMaterial({ color, roughness, flatShading: true });

export class Panda {
  constructor(position = new THREE.Vector3(26, 0, -18), preferredSpots = []) {
    this.name = 'Panda';
    this.group = new THREE.Group();
    this.group.position.copy(position);
    this.position = this.group.position;
    this.home = position.clone();
    this.preferredSpots = preferredSpots;
    this.radius = 0.75;
    this.color = 0x2d6a4f;
    this.active = true;

    this.action = 'idle';
    this.actionTimer = 0;
    this.motionTime = 0;
    this.state = 'IDLE';
    this.wait = 2;
    this.target = position.clone();
    this.lineIndex = -1;

    this.buildModel();
  }

  buildModel() {
    const ivoryMat = mat(0xfdfbf7);      // Ivory cream panda fur
    const navyMat = mat(0x233142);       // Dark navy ears, eye patches, limbs & tail
    const orangeShirtMat = mat(0xef9a42); // Orange/yellow striped shirt base
    const whiteStripeMat = mat(0xffffff); // White shirt stripe rings
    const pinkMat = mat(0xeb7b8b);       // Pink circle cheeks
    const darkMat = mat(0x11161d);       // Pupil & nose

    this.visual = new THREE.Group();

    // Body (Striped T-Shirt)
    const body = new THREE.Mesh(new THREE.CapsuleGeometry(.44, .54, 6, 12), orangeShirtMat);
    body.position.y = .82;
    body.castShadow = true;

    // White Horizontal Shirt Stripes
    for (const sy of [.65, .85, 1.05]) {
      const stripe = new THREE.Mesh(new THREE.CylinderGeometry(.455, .455, .07, 14), whiteStripeMat);
      stripe.position.y = sy;
      body.add(stripe);
    }

    // Head (Large Round Ivory Panda Head)
    this.headGroup = new THREE.Group();
    this.headGroup.position.y = 1.58;

    const head = new THREE.Mesh(new THREE.SphereGeometry(.56, 18, 14), ivoryMat);
    head.scale.set(1.05, .96, .98);
    head.castShadow = true;

    // Pink Circle Cheeks
    for (const x of [-.36, .36]) {
      const cheek = new THREE.Mesh(new THREE.SphereGeometry(.105, 10, 8), pinkMat);
      cheek.scale.set(1, .6, .3);
      cheek.position.set(x, -.08, .48);
      head.add(cheek);
    }

    // Dark Navy Eye Patches & Eyes
    for (const x of [-.24, .24]) {
      const patch = new THREE.Mesh(new THREE.SphereGeometry(.165, 12, 10), navyMat);
      patch.scale.set(1, 1.25, .3);
      patch.rotation.z = x > 0 ? -.22 : .22;
      patch.position.set(x, .04, .45);

      const eye = new THREE.Mesh(new THREE.SphereGeometry(.055, 8, 6), whiteStripeMat);
      eye.position.set(x * .9, .06, .52);
      const pupil = new THREE.Mesh(new THREE.SphereGeometry(.028, 6, 6), darkMat);
      pupil.position.set(x * .9, .06, .56);

      head.add(patch, eye, pupil);
    }

    // Snout & Downturned Sad/Chic Mouth
    const muzzle = new THREE.Mesh(new THREE.SphereGeometry(.22, 12, 8), ivoryMat);
    muzzle.scale.set(1.1, .65, .5);
    muzzle.position.set(0, -.12, .52);

    const nose = new THREE.Mesh(new THREE.SphereGeometry(.06, 8, 6), navyMat);
    nose.position.set(0, -.07, .62);

    const mouth = new THREE.Mesh(new THREE.TorusGeometry(.06, .015, 6, 10, Math.PI), navyMat);
    mouth.position.set(0, -.15, .54);
    mouth.rotation.z = -.08; // Cute signature mouth angle
    head.add(muzzle, nose, mouth);

    // Round Dark Navy Panda Ears
    this.ears = new THREE.Group();
    for (const x of [-.38, .38]) {
      const ear = new THREE.Mesh(new THREE.SphereGeometry(.2, 12, 10), navyMat);
      ear.scale.set(1, 1.1, .6);
      ear.position.set(x, .48, 0);
      this.ears.add(ear);
    }
    head.add(this.ears);
    this.headGroup.add(head);

    // Dark Navy Arms & Legs
    this.arms = new THREE.Group();
    this.legs = new THREE.Group();
    for (const x of [-.46, .46]) {
      const arm = new THREE.Mesh(new THREE.CapsuleGeometry(.1, .38, 4, 8), navyMat);
      arm.position.set(x, .92, 0);
      arm.name = x < 0 ? 'left' : 'right';
      this.arms.add(arm);

      const leg = new THREE.Mesh(new THREE.CapsuleGeometry(.12, .3, 4, 8), navyMat);
      leg.position.set(x * .45, .24, 0);
      leg.name = x < 0 ? 'left' : 'right';
      this.legs.add(leg);
    }

    // Dark Navy Round Panda Tail
    const tail = new THREE.Mesh(new THREE.SphereGeometry(.14, 10, 8), navyMat);
    tail.position.set(0, .36, -.38);

    this.visual.add(body, this.headGroup, this.arms, this.legs, tail);
    this.group.add(this.visual);
  }

  label() {
    return this.cooldown > 0 ? null : `Talk to ${this.name}`;
  }

  interact(player, game) {
    this.state = 'TALK';
    this.playAction('smug_pose', 3.5);
    this.group.lookAt(player.group.position.x, this.group.position.y, player.group.position.z);
    player.group.lookAt(this.group.position.x, player.group.position.y, this.group.position.z);

    // Gift 2 Bamboo stems on talk
    game.hud.add('bamboo', 2);

    const lines = dialogues[this.name] || ['대나무 향이 그윽한 우리 집에 온 걸 환영해!'];
    this.lineIndex = (this.lineIndex + 1) % lines.length;
    game.dialogue.open(this.name, lines[this.lineIndex], '#2d6a4f');
    return true;
  }

  playAction(actionName, duration = 4.0) {
    this.action = actionName;
    this.actionTimer = duration;
    this.state = actionName === 'idle' ? 'IDLE' : 'ACTION';
    this.wait = duration;
    if (this.position) this.target.copy(this.position);
  }

  animate(dt) {
    this.motionTime += dt;
    const leftArm = this.arms.getObjectByName('left');
    const rightArm = this.arms.getObjectByName('right');
    const leftLeg = this.legs.getObjectByName('left');
    const rightLeg = this.legs.getObjectByName('right');

    const isMoving = this.state === 'WANDER' || this.state === 'VISIT_SPOT';
    const phase = this.motionTime * (isMoving ? 11 : 2.5);

    // Reset base limb transforms
    leftArm.rotation.set(0, 0, 0); rightArm.rotation.set(0, 0, 0);
    leftLeg.rotation.set(0, 0, 0); rightLeg.rotation.set(0, 0, 0);
    this.visual.position.set(0, 0, 0);
    this.visual.rotation.set(0, 0, 0);
    this.headGroup.rotation.set(0, 0, 0);

    if (isMoving) {
      leftArm.rotation.x = Math.sin(phase) * .5;
      rightArm.rotation.x = -Math.sin(phase) * .5;
      leftLeg.rotation.x = -Math.sin(phase) * .55;
      rightLeg.rotation.x = Math.sin(phase) * .55;
      this.visual.position.y = Math.abs(Math.sin(phase)) * .04;
    } else {
      this.visual.position.y = Math.sin(phase) * .015;
      this.ears.rotation.z = Math.sin(this.motionTime * 2) * .04;
    }

    if (this.action === 'smug_pose') {
      this.headGroup.rotation.z = .15;
      rightArm.rotation.z = -1.5; rightArm.rotation.x = -.6;
      leftArm.rotation.z = .3;
    }

    if (this.action === 'wave') {
      rightArm.rotation.z = -1.9;
      rightArm.rotation.x = Math.sin(this.motionTime * 12) * .35;
    }

    if (this.action === 'sit') {
      this.visual.position.y = -.32;
      leftLeg.rotation.x = -1.35;
      rightLeg.rotation.x = -1.35;
    }

    if (this.actionTimer > 0) {
      this.actionTimer -= dt;
      if (this.actionTimer <= 0) {
        this.playAction('idle');
      }
    }
  }

  update(dt, game) {
    if (this.cooldown > 0) this.cooldown -= dt;
    if (game.dialogue.active) {
      this.state = 'TALK';
      this.animate(dt);
      return;
    }

    if (this.state === 'TALK') {
      this.state = 'IDLE';
      this.wait = 1.5;
      this.cooldown = 3.0;
    }

    this.wait -= dt;
    if (this.wait <= 0) {
      if (this.state === 'IDLE') {
        if (Math.random() < .55) {
          const randActions = ['sit', 'sit', 'wave', 'smug_pose'];
          this.playAction(randActions[Math.floor(Math.random() * randActions.length)], 4.0);
        } else {
          if (this.preferredSpots.length && Math.random() < .6) {
            this.target.copy(this.preferredSpots[Math.floor(Math.random() * this.preferredSpots.length)]);
            this.state = 'VISIT_SPOT';
          } else {
            this.target.set(this.home.x + (Math.random() - .5) * 14, 0, this.home.z + (Math.random() - .5) * 14);
            this.state = 'WANDER';
          }
          if (game.island && !game.island.isNpcSafe(this.target)) { this.state = 'IDLE'; this.wait = 2; }
          this.playAction('idle');
        }
      } else {
        this.state = 'IDLE';
        this.wait = 5 + Math.random() * 6;
      }
    }

    if (this.state === 'WANDER' || this.state === 'VISIT_SPOT') {
      const d = this.target.clone().sub(this.position);
      if (d.length() < .25) {
        this.state = 'IDLE';
        this.wait = 2 + Math.random() * 4;
      } else {
        d.normalize();
        const next = this.position.clone().addScaledVector(d, dt * .48);
        if (game.island && !game.island.isNpcSafe(next)) { this.state = 'IDLE'; this.wait = 2; this.animate(dt); return; }
        this.position.copy(next);
        this.group.rotation.y = THREE.MathUtils.lerp(this.group.rotation.y, Math.atan2(d.x, d.z), dt * 6);
      }
    }

    this.animate(dt);
  }
}
