import * as THREE from 'three';
import { PLAYER } from '../data/gameConfig.js';

const mat = color => new THREE.MeshStandardMaterial({ color, roughness: .75, flatShading: true });

export class Player {
  constructor() {
    this.group = new THREE.Group();
    this.group.position.set(0, 0, 12);
    this.velocity = new THREE.Vector3();
    this.forward = new THREE.Vector3();
    this.moving = false;
    this.tool = 'hands';
    this.radius = PLAYER.radius;
    this.bounds = { minX: -74, maxX: 74, minZ: -74, maxZ: 74 };
    this.motionTime = 0;
    this.action = null;
    this.actionTime = 0;
    this.blockedTime = 0;
    this.jumpVelocity = 0;
    this.walkable = () => true;
    this.buildLumo();
  }

  buildLumo() {
    const mint = mat(0x56cbb3);         // Mint green fur
    const cream = mat(0xfff8ee);        // Cream white muzzle
    const navy = mat(0x233754);         // Varsity jacket navy blue
    const sleeveWhite = mat(0xf0f4f8);  // White sleeve fabric
    const yellowGold = mat(0xffd447);   // Ribbed collar/cuffs & badge
    const hairYellow = mat(0xffde59);   // Bright yellow fringe/hair tuft
    const darkCharcoal = mat(0x1a2332); // Eyes & nose dark color
    const pinkCheek = mat(0xff94a8);    // Pink blush
    const earPeach = mat(0xff9068);     // Inner ear peach/orange
    const shoeWhite = mat(0xffffff);    // White sneakers
    const tailWhite = mat(0xffffff);    // Fluffy bunny tail

    this.visual = new THREE.Group();

    // 1. Head Group (supports facial expressions, eye & ear rigging)
    this.headGroup = new THREE.Group();
    this.headGroup.position.set(0, 1.9, 0);

    // Head base sphere
    const head = new THREE.Mesh(new THREE.SphereGeometry(.84, 32, 24), mint);
    head.scale.set(1.05, 0.94, 0.94);
    this.headGroup.add(head);

    // Cream Muzzle
    const muzzle = new THREE.Mesh(new THREE.SphereGeometry(.46, 20, 16), cream);
    muzzle.scale.set(1.04, .64, .32);
    muzzle.position.set(0, -.12, .68);
    this.headGroup.add(muzzle);

    // Dark Nose
    const nose = new THREE.Mesh(new THREE.SphereGeometry(.085, 12, 10), darkCharcoal);
    nose.scale.set(1.1, .8, .8);
    nose.position.set(0, -.09, .88);
    this.headGroup.add(nose);

    // Mouth Arc / Circle (dynamic expression control)
    this.mouth = new THREE.Group();
    this.mouth.position.set(0, -.24, .82);
    const mouthLine = new THREE.Mesh(new THREE.TorusGeometry(.09, .018, 8, 16, Math.PI), darkCharcoal);
    mouthLine.rotation.x = Math.PI;
    this.mouth.add(mouthLine);
    this.headGroup.add(this.mouth);

    // Cheeks (Blush)
    for (const x of [-.51, .51]) {
      const cheek = new THREE.Mesh(new THREE.SphereGeometry(.14, 16, 10), pinkCheek);
      cheek.scale.set(1, .6, .2);
      cheek.position.set(x, -.12, .68);
      this.headGroup.add(cheek);
    }

    // Eyes (Left & Right) with Sparkle Highlights
    this.eyesGroup = new THREE.Group();
    for (const x of [-.32, .32]) {
      const eyeContainer = new THREE.Group();
      eyeContainer.position.set(x, .08, .72);
      eyeContainer.name = x < 0 ? 'leftEye' : 'rightEye';

      // Dark pupil
      const pupil = new THREE.Mesh(new THREE.SphereGeometry(.115, 16, 12), darkCharcoal);
      pupil.scale.set(.9, 1.1, .4);
      eyeContainer.add(pupil);

      // Sparkle 1 (top-right highlight)
      const sparkle1 = new THREE.Mesh(new THREE.SphereGeometry(.042, 10, 8), shoeWhite);
      sparkle1.position.set(.035, .04, .05);
      eyeContainer.add(sparkle1);

      // Sparkle 2 (bottom-left highlight)
      const sparkle2 = new THREE.Mesh(new THREE.SphereGeometry(.022, 8, 6), shoeWhite);
      sparkle2.position.set(-.03, -.035, .05);
      eyeContainer.add(sparkle2);

      // Eyelash / Brow arc
      const lash = new THREE.Mesh(new THREE.TorusGeometry(.11, .018, 6, 12, Math.PI * .6), darkCharcoal);
      lash.position.set(0, .11, .02);
      lash.rotation.z = x < 0 ? -.2 : .2;
      eyeContainer.add(lash);

      this.eyesGroup.add(eyeContainer);
    }
    this.headGroup.add(this.eyesGroup);

    // Hair Tuft / Fringe (Yellow)
    const hairGroup = new THREE.Group();
    hairGroup.position.set(0, .65, .56);
    const hairMain = new THREE.Mesh(new THREE.SphereGeometry(.34, 16, 12), hairYellow);
    hairMain.scale.set(1.15, .42, .38);
    hairMain.rotation.z = -.12;
    const hairLock = new THREE.Mesh(new THREE.SphereGeometry(.22, 12, 10), hairYellow);
    hairLock.position.set(-.16, -.05, .06);
    hairLock.scale.set(.9, .38, .35);
    hairGroup.add(hairMain, hairLock);
    this.headGroup.add(hairGroup);

    // Long Rabbit Ears (Mint with Peach Inner Ear Cushion)
    this.earsGroup = new THREE.Group();
    for (const x of [-.32, .32]) {
      const ear = new THREE.Group();
      ear.position.set(x, .78, 0);
      ear.rotation.z = x * -.12;
      ear.rotation.x = -.05;
      ear.name = x < 0 ? 'leftEar' : 'rightEar';

      // Outer Ear (Mint)
      const outer = new THREE.Mesh(new THREE.CapsuleGeometry(.14, .88, 8, 16), mint);
      outer.position.y = .45;

      // Inner Ear Cushion (Peach)
      const inner = new THREE.Mesh(new THREE.CapsuleGeometry(.095, .74, 6, 12), earPeach);
      inner.position.set(0, .44, .045);
      inner.scale.set(1, 1, .4);

      ear.add(outer, inner);
      this.earsGroup.add(ear);
    }
    this.headGroup.add(this.earsGroup);

    this.visual.add(this.headGroup);

    // 2. Torso & Varsity Jacket
    this.torsoGroup = new THREE.Group();
    this.torsoGroup.position.set(0, .95, 0);

    // Jacket Body (Navy)
    const body = new THREE.Mesh(new THREE.CapsuleGeometry(.44, .52, 8, 16), navy);
    this.torsoGroup.add(body);

    // Ribbed Collar (Yellow)
    const collar = new THREE.Mesh(new THREE.TorusGeometry(.36, .05, 8, 20), yellowGold);
    collar.rotation.x = Math.PI / 2;
    collar.position.y = .42;
    this.torsoGroup.add(collar);

    // Jacket Bottom Rib Trim (Yellow)
    const bottomRib = new THREE.Mesh(new THREE.TorusGeometry(.41, .045, 8, 20), yellowGold);
    bottomRib.rotation.x = Math.PI / 2;
    bottomRib.position.y = -.28;
    this.torsoGroup.add(bottomRib);

    // White Front Zipper Placket
    const placket = new THREE.Mesh(new THREE.BoxGeometry(.06, .62, .04), sleeveWhite);
    placket.position.set(0, .05, .43);
    this.torsoGroup.add(placket);

    // Chest Emblem ('H' Badge)
    const badge = new THREE.Mesh(new THREE.CircleGeometry(.11, 16), yellowGold);
    badge.position.set(.18, .18, .44);
    this.torsoGroup.add(badge);

    // Navy Shorts / Lower Body
    const shorts = new THREE.Mesh(new THREE.CylinderGeometry(.42, .44, .26, 16), navy);
    shorts.position.y = -.38;
    this.torsoGroup.add(shorts);

    // Fluffy White Bunny Tail
    const tail = new THREE.Mesh(new THREE.SphereGeometry(.19, 16, 12), tailWhite);
    tail.position.set(0, -.22, -.43);
    this.torsoGroup.add(tail);

    this.visual.add(this.torsoGroup);

    // 3. Arms & Sleeves
    this.arms = new THREE.Group();
    for (const x of [-.52, .52]) {
      const armGroup = new THREE.Group();
      armGroup.position.set(x, 1.24, 0);
      armGroup.name = x < 0 ? 'left' : 'right';

      // White Varsity Sleeve
      const sleeve = new THREE.Mesh(new THREE.CapsuleGeometry(.11, .34, 6, 12), sleeveWhite);
      sleeve.position.y = -.18;

      // Yellow Cuff Ring
      const cuff = new THREE.Mesh(new THREE.TorusGeometry(.11, .025, 6, 12), yellowGold);
      cuff.rotation.x = Math.PI / 2;
      cuff.position.y = -.34;

      // Mint Paw/Hand
      const paw = new THREE.Mesh(new THREE.SphereGeometry(.115, 12, 10), mint);
      paw.position.y = -.42;

      armGroup.add(sleeve, cuff, paw);
      this.arms.add(armGroup);
    }
    this.visual.add(this.arms);

    // 4. Legs & Sneakers
    this.legs = new THREE.Group();
    for (const x of [-.24, .24]) {
      const legGroup = new THREE.Group();
      legGroup.position.set(x, .52, 0);
      legGroup.name = x < 0 ? 'left' : 'right';

      // Mint Leg
      const legMesh = new THREE.Mesh(new THREE.CapsuleGeometry(.125, .28, 6, 12), mint);
      legMesh.position.y = -.14;

      // White Sneaker
      const shoe = new THREE.Mesh(new THREE.BoxGeometry(.21, .16, .34), shoeWhite);
      shoe.position.set(0, -.32, .05);

      // Mint Sneaker Sole
      const sole = new THREE.Mesh(new THREE.BoxGeometry(.22, .04, .35), mint);
      sole.position.set(0, -.41, .05);

      legGroup.add(legMesh, shoe, sole);
      this.legs.add(legGroup);
    }
    this.visual.add(this.legs);

    // Enable Shadows for all mesh parts
    this.visual.traverse(child => {
      if (child.isMesh) child.castShadow = true;
    });

    // Soft Drop Shadow
    const shadow = new THREE.Mesh(
      new THREE.CircleGeometry(.72, 18),
      new THREE.MeshBasicMaterial({ color: 0x25463c, transparent: true, opacity: .2, depthWrite: false })
    );
    shadow.rotation.x = -Math.PI / 2;
    shadow.position.y = .015;
    this.group.add(shadow);

    this.group.add(this.visual);
  }

  setBounds(minX, maxX, minZ, maxZ) {
    this.bounds = { minX, maxX, minZ, maxZ };
  }

  setWalkableValidator(validator) {
    this.walkable = validator ?? (() => true);
  }

  setToolVisual(tool) {
    this.toolVisual?.removeFromParent();
    if (tool === 'hands') return;
    const g = new THREE.Group(),
      wood = new THREE.MeshStandardMaterial({ color: 0x8e6045 }),
      metal = new THREE.MeshStandardMaterial({ color: tool === 'axe' ? 0xb6c5c2 : 0xf2d8a2 });
    if (tool === 'axe') {
      const handle = new THREE.Mesh(new THREE.CylinderGeometry(.055, .055, .9, 6), wood);
      handle.rotation.z = Math.PI / 2;
      const head = new THREE.Mesh(new THREE.BoxGeometry(.12, .34, .16), metal);
      head.position.x = .39;
      g.add(handle, head);
    } else {
      const rod = new THREE.Mesh(new THREE.CylinderGeometry(.025, .035, 1.6, 6), wood);
      rod.rotation.z = -.45;
      g.add(rod);
    }
    g.position.set(.62, 1.05, .08);
    g.rotation.z = -.45;
    this.visual.add(g);
    this.toolVisual = g;
  }

  turnToward(targetPos) {
    if (!targetPos) return;
    const dx = targetPos.x - this.group.position.x;
    const dz = targetPos.z - this.group.position.z;
    if (Math.abs(dx) > 0.001 || Math.abs(dz) > 0.001) {
      this.group.rotation.y = Math.atan2(dx, dz);
    }
  }

  get isActionLocked() {
    return this.action === 'chop' || this.action === 'shake' || this.action === 'cast' || this.action === 'cook' || this.action === 'craft';
  }

  get isJumping() { return this.group.position.y > .001; }
  startJump() { if (this.isJumping) return false; this.jumpVelocity = 5.8; return true; }
  updateJump(dt) { if (!this.isJumping && this.jumpVelocity <= 0) return; this.jumpVelocity -= 15 * dt; this.group.position.y += this.jumpVelocity * dt; if (this.group.position.y <= 0) { this.group.position.y = 0; this.jumpVelocity = 0; } }

  playAction(name) {
    if (name === 'sit') {
      if (this.action === 'sit') {
        this.action = null;
        this.visual.rotation.set(0, 0, 0);
        this.visual.position.set(0, 0, 0);
        if (this.headGroup) this.headGroup.rotation.set(0, 0, 0);
      } else {
        this.action = 'sit';
        this.actionTime = Infinity;
      }
      return;
    }
    this.action = name;
    this.actionDuration = name === 'chop' ? 0.55 : name === 'shake' ? 0.70 : name === 'cast' ? 0.65 : name === 'cook' ? 0.85 : name === 'wave' ? 1.2 : name === 'sing' ? 3.0 : name === 'coffee' ? 2.5 : name === 'nod' ? 0.4 : name === 'hop' ? 0.5 : name === 'bounce' ? 0.6 : 0.85;
    this.actionTime = this.actionDuration;
  }

  animate(dt) {
    this.motionTime += dt;
    const phase = this.motionTime * (this.moving ? 12 : 2.3);
    const amp = this.moving ? .65 : .06;
    const leftArm = this.arms?.getObjectByName('left');
    const rightArm = this.arms?.getObjectByName('right');
    const leftLeg = this.legs?.getObjectByName('left');
    const rightLeg = this.legs?.getObjectByName('right');
    const leftEar = this.earsGroup?.getObjectByName('leftEar');
    const rightEar = this.earsGroup?.getObjectByName('rightEar');

    // Reset arm/leg base rotations safely
    if (leftArm) leftArm.rotation.set(Math.sin(phase) * amp, 0, 0);
    if (rightArm) rightArm.rotation.set(-Math.sin(phase) * amp, 0, 0);
    if (leftLeg) leftLeg.rotation.set(-Math.sin(phase) * amp, 0, 0);
    if (rightLeg) rightLeg.rotation.set(Math.sin(phase) * amp, 0, 0);

    // Natural Ear Bounce & Sway
    const earSway = Math.sin(phase * 0.8) * 0.05;
    const earBounce = this.moving ? Math.abs(Math.sin(phase * 1.5)) * 0.12 : Math.sin(phase) * 0.03;
    if (leftEar) {
      leftEar.rotation.z = 0.12 + earSway;
      leftEar.rotation.x = -0.05 + earBounce;
    }
    if (rightEar) {
      rightEar.rotation.z = -0.12 - earSway;
      rightEar.rotation.x = -0.05 + earBounce;
    }

    // Head breath
    if (this.headGroup) {
      this.headGroup.rotation.z = Math.sin(phase * 0.5) * 0.02;
      this.headGroup.rotation.x = 0;
    }
    if (this.mouth) this.mouth.scale.set(1, 1, 1);
    if (this.eyesGroup) this.eyesGroup.position.set(0, 0, 0);

    this.visual.position.y = this.moving ? Math.abs(Math.sin(phase)) * .05 : Math.sin(phase) * .018;

    if (!this.action) return;

    if (this.actionTime !== Infinity) {
      this.actionTime -= dt;
    }

    const total = this.actionDuration || .85;
    const p = this.actionTime === Infinity ? 1 : Math.min(1, Math.max(0, 1 - this.actionTime / total));

    if (this.action === 'chop') {
      if (p < 0.20) {
        this.visual.rotation.x = THREE.MathUtils.lerp(0, 0.15, p / 0.20);
        if (rightArm) rightArm.rotation.x = THREE.MathUtils.lerp(0, -1.8, p / 0.20);
      } else if (p < 0.50) {
        const swingP = (p - 0.20) / 0.30;
        this.visual.rotation.x = THREE.MathUtils.lerp(0.15, -0.35, swingP);
        if (rightArm) rightArm.rotation.x = THREE.MathUtils.lerp(-1.8, 0.6, swingP);
      } else {
        const returnP = (p - 0.50) / 0.50;
        this.visual.rotation.x = THREE.MathUtils.lerp(-0.35, 0, returnP);
        if (rightArm) rightArm.rotation.x = THREE.MathUtils.lerp(0.6, 0, returnP);
      }
    }
    if (this.action === 'shake') {
      this.visual.rotation.x = -0.2;
      if (leftArm) leftArm.rotation.x = -1.2;
      if (rightArm) rightArm.rotation.x = -1.2;
      this.visual.rotation.z = Math.sin(p * Math.PI * 4) * 0.12;
      if (leftEar) leftEar.rotation.z = 0.25;
      if (rightEar) rightEar.rotation.z = -0.25;
    }
    if (this.action === 'cast') {
      if (rightArm) rightArm.rotation.x = -1.4 * Math.sin(p * Math.PI);
      this.visual.rotation.x = -.16 * Math.sin(p * Math.PI);
    }
    if (this.action === 'cook') {
      this.visual.rotation.x = -.12;
      if (leftArm) leftArm.rotation.x = -.85 + Math.sin(p * Math.PI * 4) * .22;
      if (rightArm) rightArm.rotation.x = -.85 - Math.sin(p * Math.PI * 4) * .22;
    }
    if (this.action === 'nod') {
      if (this.headGroup) this.headGroup.rotation.x = Math.sin(p * Math.PI * 2) * 0.22;
    }
    if (this.action === 'hop') {
      this.visual.position.y = Math.abs(Math.sin(p * Math.PI * 2)) * 0.35;
      if (leftArm) leftArm.rotation.z = 0.6;
      if (rightArm) rightArm.rotation.z = -0.6;
      if (leftEar) leftEar.rotation.x = -0.3;
      if (rightEar) rightEar.rotation.x = -0.3;
    }
    if (this.action === 'bounce') {
      this.visual.position.y = Math.abs(Math.sin(p * Math.PI * 3)) * 0.22;
      if (leftArm) leftArm.rotation.z = 0.4;
      if (rightArm) rightArm.rotation.z = -0.4;
    }
    if (this.action === 'wave') {
      if (rightArm) {
        rightArm.rotation.z = -1.9;
        rightArm.rotation.x = Math.sin(p * Math.PI * 4) * .42;
      }
      if (this.headGroup) this.headGroup.rotation.z = -0.15;
      if (leftEar) leftEar.rotation.z = 0.3;
    }
    if (this.action === 'think') {
      if (this.headGroup) this.headGroup.rotation.z = 0.2;
      if (leftArm) {
        leftArm.rotation.x = -1.4;
        leftArm.rotation.z = 0.3;
      }
      if (this.eyesGroup) this.eyesGroup.position.y = 0.08;
    }
    if (this.action === 'sit') {
      this.visual.position.y = -.34;
      if (leftLeg) leftLeg.rotation.x = -1.4;
      if (rightLeg) rightLeg.rotation.x = -1.4;
      if (leftArm) leftArm.rotation.x = -.3;
      if (rightArm) rightArm.rotation.x = -.3;
      if (leftEar) leftEar.rotation.x = 0.15;
      if (rightEar) rightEar.rotation.x = 0.15;
    }
    if (this.action === 'surprise') {
      this.visual.position.y = Math.abs(Math.sin(p * Math.PI * 3)) * .14;
      if (leftArm) leftArm.rotation.z = .95;
      if (rightArm) rightArm.rotation.z = -.95;
      if (leftEar) leftEar.rotation.z = 0.45;
      if (rightEar) rightEar.rotation.z = -0.45;
      if (this.mouth) this.mouth.scale.set(1.5, 1.5, 1.5);
    }
    if (this.action === 'sing') {
      this.visual.rotation.z = Math.sin(this.motionTime * 5) * .08;
      if (leftArm) {
        leftArm.rotation.z = .6;
        leftArm.rotation.x = -.5;
      }
      if (rightArm) {
        rightArm.rotation.z = -.6;
        rightArm.rotation.x = -.5;
      }
      if (this.mouth) this.mouth.scale.set(1.2, 1.4, 1.2);
    }
    if (this.action === 'coffee') {
      if (rightArm) {
        rightArm.rotation.x = -1.4;
        rightArm.rotation.z = -.4;
      }
    }

    if (this.actionTime <= 0 && this.actionTime !== Infinity) {
      this.action = null;
      this.visual.rotation.set(0, 0, 0);
      if (this.headGroup) this.headGroup.rotation.set(0, 0, 0);
    }
  }

  update(dt, input, collision, locked) {
    if (input.pressed('4')) this.playAction('wave');
    if (input.pressed('5')) this.playAction('sit');
    if (input.pressed('6')) this.playAction('think');
    if (input.pressed('7')) this.playAction('surprise');
    if (input.pressed('8')) this.playAction('sing');
    if (input.pressed('9')) this.playAction('coffee');

    if (locked) {
      this.velocity.multiplyScalar(.8);
      this.moving = false;
      this.updateJump(dt);
      this.animate(dt);
      return;
    }

    if (input.pressed(' ')) this.startJump();
    this.updateJump(dt);

    const unstuck = collision.depenetrate(this.group.position, this.radius, this.walkable, this.group.position.y);
    if (unstuck !== this.group.position) this.group.position.copy(unstuck);

    const moveRight = input.down('d') || input.down('right');
    const moveLeft = input.down('a') || input.down('left');
    const moveDown = input.down('s') || input.down('down');
    const moveUp = input.down('w') || input.down('up');

    const x = (moveRight ? 1 : 0) - (moveLeft ? 1 : 0);
    const z = (moveDown ? 1 : 0) - (moveUp ? 1 : 0);

    this.forward.set(x, 0, z);
    this.moving = this.forward.lengthSq() > 0;

    if (this.moving && this.action) {
      this.action = null;
      this.visual.rotation.set(0, 0, 0);
      if (this.headGroup) this.headGroup.rotation.set(0, 0, 0);
    }

    const currentSpeed = (input.down('shift') ? PLAYER.runSpeed : PLAYER.walkSpeed) * (this.foodBuffMultiplier ?? 1);

    if (this.moving) {
      this.forward.normalize();
      const target = this.forward.clone().multiplyScalar(currentSpeed);
      this.velocity.lerp(target, Math.min(1, PLAYER.acceleration * dt));
      this.group.rotation.y = THREE.MathUtils.lerp(
        this.group.rotation.y,
        Math.atan2(this.velocity.x, this.velocity.z),
        Math.min(1, 10 * dt)
      );
    } else {
      this.velocity.multiplyScalar(Math.max(0, 1 - PLAYER.acceleration * dt));
    }

    if (this.velocity.lengthSq() > 0.0001) {
      const step = this.velocity.clone().multiplyScalar(dt);
      const currentPos = this.group.position.clone();

      const fullNext = currentPos.clone().add(step);
      fullNext.x = THREE.MathUtils.clamp(fullNext.x, this.bounds.minX, this.bounds.maxX);
      fullNext.z = THREE.MathUtils.clamp(fullNext.z, this.bounds.minZ, this.bounds.maxZ);

      if (collision.canMove(fullNext, this.radius, [], this.group.position.y) && this.walkable(fullNext)) {
        this.group.position.copy(fullNext);
      } else {
        const xNext = currentPos.clone().setX(fullNext.x);
        const zNext = currentPos.clone().setZ(fullNext.z);

        const canMoveX = collision.canMove(xNext, this.radius, [], this.group.position.y) && this.walkable(xNext);
        const canMoveZ = collision.canMove(zNext, this.radius, [], this.group.position.y) && this.walkable(zNext);

        if (canMoveX && !canMoveZ) {
          this.group.position.copy(xNext);
          this.velocity.z = 0;
        } else if (canMoveZ && !canMoveX) {
          this.group.position.copy(zNext);
          this.velocity.x = 0;
        } else {
          // At an obstacle corner both independent axes can be blocked even
          // though a diagonal/tangent path is clear. Sample nearby headings so
          // pressing into a corner slides around it instead of freezing.
          const desired = this.velocity.clone().normalize();
          let slide = null;
          for (const angle of [Math.PI / 4, -Math.PI / 4, Math.PI / 2, -Math.PI / 2, 3 * Math.PI / 4, -3 * Math.PI / 4]) {
            const c = Math.cos(angle), s = Math.sin(angle);
            const direction = new THREE.Vector3(desired.x * c - desired.z * s, 0, desired.x * s + desired.z * c);
            const candidate = currentPos.clone().addScaledVector(direction, step.length());
            candidate.x = THREE.MathUtils.clamp(candidate.x, this.bounds.minX, this.bounds.maxX);
            candidate.z = THREE.MathUtils.clamp(candidate.z, this.bounds.minZ, this.bounds.maxZ);
            if (collision.canMove(candidate, this.radius, [], this.group.position.y) && this.walkable(candidate)) { slide = candidate; break; }
          }
          if (slide) {
            this.group.position.copy(slide);
            this.blockedTime = 0;
          } else {
            this.blockedTime += dt;
            if (this.blockedTime > .25) {
              const safeSpot = collision.findNearestFree(currentPos, this.radius, this.walkable, this.group.position.y);
              if (safeSpot) {
                this.group.position.copy(safeSpot);
                this.onStuckRecovery?.();
              }
              this.blockedTime = 0;
            }
            this.velocity.set(0, 0, 0);
          }
        }
      }
    } else {
        this.blockedTime = 0;
      }
    this.animate(dt);
  }
}
