import * as THREE from 'three';
import { dialogues } from '../data/dialogues.js';

const mat = (color, roughness = .8) => new THREE.MeshStandardMaterial({ color, roughness, flatShading: true });

export class Wolfgang {
  constructor(position = new THREE.Vector3(-18, 0, -28), preferredSpots = []) {
    this.name = 'Wolfgang';
    this.group = new THREE.Group();
    this.group.position.copy(position);
    this.position = this.group.position;
    this.home = position.clone();
    this.preferredSpots = preferredSpots;
    this.radius = 0.8;
    this.color = 0x4c5b70;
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
    const wolfGreyMat = mat(0x4c5b70);   // Dark slate blue-gray fur
    const creamMat = mat(0xf5ede4);      // Cream muzzle & belly
    const innerEarMat = mat(0xe87a48);   // Warm orange ear interior
    const jacketMat = mat(0x2a2f3a);     // Chic dark leather jacket
    const goldEyeMat = mat(0xe8b835);    // Sharp amber gold eyes
    const darkMat = mat(0x1d222a);       // Nose & eyelids

    this.visual = new THREE.Group();

    // Body (Jacket & Torso)
    const body = new THREE.Mesh(new THREE.CapsuleGeometry(.46, .58, 6, 12), jacketMat);
    body.position.y = .88;
    body.castShadow = true;

    // Jacket Zipper / Collar
    const collar = new THREE.Mesh(new THREE.CylinderGeometry(.48, .48, .12, 10), creamMat);
    collar.position.y = 1.15;
    const zipper = new THREE.Mesh(new THREE.BoxGeometry(.05, .6, .06), mat(0xcccccc));
    zipper.position.set(0, .85, .44);
    body.add(collar, zipper);

    // Head
    this.headGroup = new THREE.Group();
    this.headGroup.position.y = 1.68;

    // Wolf Snout & Head Base
    const head = new THREE.Mesh(new THREE.SphereGeometry(.58, 16, 14), wolfGreyMat);
    head.scale.set(.95, 1.05, 1.1);
    head.castShadow = true;

    // Pointed Muzzle (Cream colored wolf snout)
    const muzzle = new THREE.Mesh(new THREE.ConeGeometry(.28, .55, 10), creamMat);
    muzzle.rotation.x = Math.PI / 2;
    muzzle.position.set(0, -.1, .55);

    // Nose Tip
    const nose = new THREE.Mesh(new THREE.SphereGeometry(.08, 8, 8), darkMat);
    nose.position.set(0, -.06, .82);

    head.add(muzzle, nose);

    // Sharp Slanted Eyes (Golden Amber)
    for (const x of [-.26, .26]) {
      const eyeGroup = new THREE.Group();
      eyeGroup.position.set(x, .08, .48);

      const eye = new THREE.Mesh(new THREE.SphereGeometry(.095, 10, 8), goldEyeMat);
      eye.scale.set(.9, 1.2, .3);

      const pupil = new THREE.Mesh(new THREE.SphereGeometry(.04, 8, 6), darkMat);
      pupil.position.set(0, 0, .08);
      eye.add(pupil);

      // Sharp Brow (Chic angry/cool slash)
      const brow = new THREE.Mesh(new THREE.BoxGeometry(.18, .04, .04), darkMat);
      brow.position.set(0, .12, 0);
      brow.rotation.z = x > 0 ? -.35 : .35;

      eyeGroup.add(eye, brow);
      head.add(eyeGroup);
    }

    // Tall Pointed Wolf Ears
    this.ears = new THREE.Group();
    for (const x of [-.34, .34]) {
      const ear = new THREE.Group();
      ear.position.set(x, .52, -.05);
      ear.rotation.z = x * -.18;
      ear.rotation.x = -.1;

      const outerEar = new THREE.Mesh(new THREE.ConeGeometry(.19, .68, 8), wolfGreyMat);
      const innerEar = new THREE.Mesh(new THREE.ConeGeometry(.12, .48, 8), innerEarMat);
      innerEar.position.set(0, -.02, .04);

      ear.add(outerEar, innerEar);
      this.ears.add(ear);
    }
    head.add(this.ears);
    this.headGroup.add(head);

    // Arms & Legs
    this.arms = new THREE.Group();
    this.legs = new THREE.Group();
    for (const x of [-.48, .48]) {
      const arm = new THREE.Mesh(new THREE.CapsuleGeometry(.1, .4, 4, 8), wolfGreyMat);
      arm.position.set(x, .96, 0);
      arm.name = x < 0 ? 'left' : 'right';
      this.arms.add(arm);

      const leg = new THREE.Mesh(new THREE.CapsuleGeometry(.12, .32, 4, 8), wolfGreyMat);
      leg.position.set(x * .46, .26, 0);
      leg.name = x < 0 ? 'left' : 'right';
      this.legs.add(leg);
    }

    // Bushy Wolf Tail
    this.tailGroup = new THREE.Group();
    this.tailGroup.position.set(0, .42, -.38);
    const tailBase = new THREE.Mesh(new THREE.CylinderGeometry(.14, .28, .55, 10), wolfGreyMat);
    tailBase.rotation.x = -.9;

    const tailTip = new THREE.Mesh(new THREE.ConeGeometry(.22, .45, 10), creamMat);
    tailTip.position.set(0, -.35, -.15);
    tailTip.rotation.x = -Math.PI / 4;

    this.tailGroup.add(tailBase, tailTip);

    this.visual.add(body, this.headGroup, this.arms, this.legs, this.tailGroup);
    this.group.add(this.visual);
  }

  label() {
    return this.cooldown > 0 ? null : `Talk to Wolfgang (로보)`;
  }

  interact(player, game) {
    this.state = 'TALK';
    this.playAction('smug_pose', 3.5);
    this.group.lookAt(player.group.position.x, this.group.position.y, player.group.position.z);
    player.group.lookAt(this.group.position.x, player.group.position.y, this.group.position.z);

    const lines = dialogues[this.name] || ['오, 왔냐? 좋은 하루 보내라.'];
    this.lineIndex = (this.lineIndex + 1) % lines.length;
    game.dialogue.open(this.name, lines[this.lineIndex], '#4c5b70');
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

    // Wolf Tail Sway
    this.tailGroup.rotation.z = Math.sin(this.motionTime * 3.5) * .15;

    // Reset base limb transforms
    leftArm.rotation.set(0, 0, 0); rightArm.rotation.set(0, 0, 0);
    leftLeg.rotation.set(0, 0, 0); rightLeg.rotation.set(0, 0, 0);
    this.visual.position.set(0, 0, 0);
    this.visual.rotation.set(0, 0, 0);
    this.headGroup.rotation.set(0, 0, 0);

    if (isMoving) {
      leftArm.rotation.x = Math.sin(phase) * .55;
      rightArm.rotation.x = -Math.sin(phase) * .55;
      leftLeg.rotation.x = -Math.sin(phase) * .6;
      rightLeg.rotation.x = Math.sin(phase) * .6;
      this.visual.position.y = Math.abs(Math.sin(phase)) * .045;
    } else {
      this.visual.position.y = Math.sin(phase) * .015;
      this.ears.rotation.z = Math.sin(this.motionTime * 2) * .04;
    }

    if (this.action === 'smug_pose') {
      this.headGroup.rotation.z = .15;
      this.headGroup.rotation.y = -.2;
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
        if (Math.random() < .28) {
          const randActions = ['smug_pose', 'wave', 'sit'];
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
        this.wait = 4 + Math.random() * 5;
      }
    }

    if (this.state === 'WANDER' || this.state === 'VISIT_SPOT') {
      const d = this.target.clone().sub(this.position);
      if (d.length() < .25) {
        this.state = 'IDLE';
        this.wait = 2 + Math.random() * 4;
      } else {
        d.normalize();
        const next = this.position.clone().addScaledVector(d, dt * .62);
        if (game.island && !game.island.isNpcSafe(next)) { this.state = 'IDLE'; this.wait = 2; this.animate(dt); return; }
        this.position.copy(next);
        this.group.rotation.y = THREE.MathUtils.lerp(this.group.rotation.y, Math.atan2(d.x, d.z), dt * 6);
      }
    }

    this.animate(dt);
  }
}
