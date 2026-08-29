import * as THREE from 'three';
import { dialogues } from '../data/dialogues.js';

const mat = (color, roughness = .8) => new THREE.MeshStandardMaterial({ color, roughness, flatShading: true });

function createNoteTexture(noteSymbol) {
  const canvas = document.createElement('canvas');
  canvas.width = 64; canvas.height = 64;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 42px sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(noteSymbol, 32, 32);
  return new THREE.CanvasTexture(canvas);
}

// Antigravity visual contribution, adapted to Willowwake's original-character contract.
export class Miro {
  constructor(position = new THREE.Vector3(9, 0, 12), preferredSpots = []) {
    this.name = 'Miro';
    this.group = new THREE.Group();
    this.group.position.copy(position);
    this.position = this.group.position;
    this.home = position.clone();
    this.preferredSpots = preferredSpots;
    this.radius = 0.75;
    this.color = 0x32537b;
    this.active = true;

    // Animation state
    this.action = 'idle'; // 'idle' | 'sing' | 'smug_pose' | 'coffee' | 'think' | 'wave' | 'sit' | 'surprise'
    this.actionTimer = 0;
    this.previewActive = false;
    this.motionTime = 0;
    this.state = 'IDLE';
    this.wait = 2;
    this.target = position.clone();
    this.lineIndex = -1;

    this.buildModel();
    this.buildEffects();
  }

  buildModel() {
    const whiteMat = mat(0xfbf7f0);     // Marshmallow body white
    const creamMat = mat(0xf5eada);     // Inner tail/accent cream
    const blondeMat = mat(0xf6db6c);    // Signature blonde bangs
    const pinkMat = mat(0xf49fb0);      // Cute pink cheeks
    const lavenderMat = mat(0xd6b7d5);  // Ear inner lavender
    const navyMat = mat(0x32537b);      // Denim jacket / vest
    const goldMat = mat(0xf5cf53);      // Buttons & accents
    const eyeMat = mat(0x233632);       // Sharp dark teal-green eyes

    this.visual = new THREE.Group();

    // Body
    const body = new THREE.Mesh(new THREE.CapsuleGeometry(.42, .52, 6, 12), navyMat);
    body.position.y = .82;
    body.castShadow = true;

    // Jacket Collar & Gold Buttons
    const collar = new THREE.Mesh(new THREE.CylinderGeometry(.44, .45, .15, 10), creamMat);
    collar.position.y = 1.08;
    const button1 = new THREE.Mesh(new THREE.SphereGeometry(.045, 8, 6), goldMat);
    button1.position.set(0, .88, .43);
    const button2 = button1.clone();
    button2.position.set(0, .72, .43);
    body.add(collar, button1, button2);

    // Head
    const headGroup = new THREE.Group();
    headGroup.position.y = 1.58;
    const head = new THREE.Mesh(new THREE.SphereGeometry(.55, 18, 14), whiteMat);
    head.scale.set(1, .94, .95);
    head.castShadow = true;

    // Pink Cheeks
    for (const x of [-.36, .36]) {
      const cheek = new THREE.Mesh(new THREE.SphereGeometry(.12, 10, 8), pinkMat);
      cheek.scale.set(1, .6, .3);
      cheek.position.set(x, -.08, .48);
      head.add(cheek);
    }

    // Eyes (Signature sharp diagonal smug cut)
    for (const x of [-.24, .24]) {
      const eyeGroup = new THREE.Group();
      eyeGroup.position.set(x, .05, .48);
      const eye = new THREE.Mesh(new THREE.SphereGeometry(.09, 10, 8), eyeMat);
      eye.scale.set(.9, 1.1, .3);
      
      // Eyebrow (diagonal angry/smug slash)
      const brow = new THREE.Mesh(new THREE.BoxGeometry(.15, .035, .04), eyeMat);
      brow.position.set(0, .11, 0);
      brow.rotation.z = x > 0 ? -.28 : .28;

      eyeGroup.add(eye, brow);
      head.add(eyeGroup);
    }

    // Mouth (Cute angled line)
    const mouth = new THREE.Mesh(new THREE.TorusGeometry(.05, .015, 6, 10, Math.PI), eyeMat);
    mouth.position.set(0, -.14, .52);
    mouth.rotation.x = Math.PI;
    mouth.rotation.z = -.15;
    head.add(mouth);

    // Blonde Side-Swept Bangs (Fringe)
    const fringe = new THREE.Group();
    fringe.position.set(-.05, .32, .42);
    const bang1 = new THREE.Mesh(new THREE.ConeGeometry(.22, .48, 6), blondeMat);
    bang1.rotation.z = -1.0;
    bang1.rotation.x = .2;
    const bang2 = new THREE.Mesh(new THREE.ConeGeometry(.16, .38, 6), blondeMat);
    bang2.position.set(.18, -.05, -.05);
    bang2.rotation.z = -.8;
    fringe.add(bang1, bang2);
    head.add(fringe);

    // Ears
    this.ears = new THREE.Group();
    for (const x of [-.32, .32]) {
      const ear = new THREE.Group();
      ear.position.set(x, .46, 0);
      ear.rotation.z = x * -.15;
      const outerEar = new THREE.Mesh(new THREE.ConeGeometry(.17, .55, 8), whiteMat);
      const innerEar = new THREE.Mesh(new THREE.ConeGeometry(.11, .38, 8), lavenderMat);
      innerEar.position.set(0, 0, .03);
      ear.add(outerEar, innerEar);
      this.ears.add(ear);
    }
    head.add(this.ears);
    headGroup.add(head);

    // Arms & Legs
    this.arms = new THREE.Group();
    this.legs = new THREE.Group();
    for (const x of [-.46, .46]) {
      const arm = new THREE.Mesh(new THREE.CapsuleGeometry(.09, .36, 4, 8), whiteMat);
      arm.position.set(x, .92, 0);
      arm.name = x < 0 ? 'left' : 'right';
      this.arms.add(arm);

      const leg = new THREE.Mesh(new THREE.CapsuleGeometry(.11, .28, 4, 8), whiteMat);
      leg.position.set(x * .45, .24, 0);
      leg.name = x < 0 ? 'left' : 'right';
      this.legs.add(leg);
    }

    // Large Fluffy Squirrel Tail (Nested groups for natural tail curling & sway)
    this.tailGroup = new THREE.Group();
    this.tailGroup.position.set(0, .38, -.35);
    const tailBase = new THREE.Mesh(new THREE.CylinderGeometry(.12, .24, .45, 10), whiteMat);
    tailBase.rotation.x = -.8;

    this.tailMid = new THREE.Group();
    this.tailMid.position.set(0, .2, -.15);
    const tailBulb = new THREE.Mesh(new THREE.SphereGeometry(.48, 14, 12), whiteMat);
    tailBulb.scale.set(.9, 1.35, 1.1);
    tailBulb.position.set(0, .35, -.15);

    // Cream Spiral Swirl on Tail
    const spiral = new THREE.Mesh(new THREE.TorusGeometry(.26, .07, 8, 14), creamMat);
    spiral.position.set(.22, .38, -.15);
    spiral.rotation.y = Math.PI / 2;
    this.tailMid.add(tailBulb, spiral);

    this.tailGroup.add(tailBase, this.tailMid);

    // Props (Coffee Cup & Microphones)
    this.coffeeCup = new THREE.Group();
    this.coffeeCup.position.set(.28, .82, .38);
    const cupMesh = new THREE.Mesh(new THREE.CylinderGeometry(.09, .07, .22, 10), mat(0xffffff));
    const sleeve = new THREE.Mesh(new THREE.CylinderGeometry(.095, .085, .11, 10), mat(0xa8754b));
    sleeve.position.y = .02;
    const lid = new THREE.Mesh(new THREE.CylinderGeometry(.095, .095, .04, 10), mat(0x333333));
    lid.position.y = .12;
    this.coffeeCup.add(cupMesh, sleeve, lid);
    this.coffeeCup.visible = false;

    this.visual.add(body, headGroup, this.arms, this.legs, this.tailGroup, this.coffeeCup);
    this.group.add(this.visual);
    this.headGroup = headGroup;
  }

  buildEffects() {
    // Musical Notes for Sing Action
    this.notesGroup = new THREE.Group();
    this.notesGroup.position.y = 2.4;
    this.notes = [];
    const symbols = ['♪', '♫', '♬'];
    for (let i = 0; i < 3; i++) {
      const tex = createNoteTexture(symbols[i]);
      const spriteMat = new THREE.SpriteMaterial({ map: tex, transparent: true, opacity: 0 });
      const sprite = new THREE.Sprite(spriteMat);
      sprite.scale.set(.45, .45, 1);
      this.notesGroup.add(sprite);
      this.notes.push({ sprite, age: i * 0.6 });
    }
    this.group.add(this.notesGroup);

    // Question / Exclamation Mark Bubble
    const bubbleCanvas = document.createElement('canvas');
    bubbleCanvas.width = 64; bubbleCanvas.height = 64;
    const ctx = bubbleCanvas.getContext('2d');
    ctx.fillStyle = '#fff4bd';
    ctx.beginPath(); ctx.arc(32, 32, 28, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#e64a19';
    ctx.font = 'bold 36px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText('!', 32, 32);
    const bubbleTex = new THREE.CanvasTexture(bubbleCanvas);
    this.exclamation = new THREE.Sprite(new THREE.SpriteMaterial({ map: bubbleTex, transparent: true }));
    this.exclamation.position.y = 2.65;
    this.exclamation.scale.set(.6, .6, 1);
    this.exclamation.visible = false;
    this.group.add(this.exclamation);
  }

  label() {
    return this.cooldown > 0 ? null : `Talk to ${this.name}`;
  }

  interact(player, game) {
    this.state = 'TALK';
    this.playAction('smug_pose', 3.5);
    this.group.lookAt(player.group.position.x, this.group.position.y, player.group.position.z);
    player.group.lookAt(this.group.position.x, player.group.position.y, this.group.position.z);
    
    const lines = game.hud.data.picnicComplete ? (dialogues.picnic?.[this.name] || dialogues[this.name]) : (dialogues[this.name] || [
      '광장에 오면 좋은 멜로디가 떠올라.',
      '따뜻한 음료와 산책은 늘 잘 어울리지.',
      '오늘은 조금 느긋하게 걸어보자.'
    ]);
    this.lineIndex = (this.lineIndex + 1) % lines.length;
    game.dialogue.open(this.name, lines[this.lineIndex], '#32537b');
    return true;
  }

  playAction(actionName, duration = 4.0) {
    this.action = actionName;
    this.actionTimer = duration;
    this.state = actionName === 'idle' ? 'IDLE' : 'ACTION';
    this.wait = duration;
    if (this.position) this.target.copy(this.position);
    this.coffeeCup.visible = actionName === 'coffee';
    this.exclamation.visible = actionName === 'surprise';
  }

  // Preview is visual-only: it never runs wander AI, so a HUD click cannot be overwritten.
  updatePreview(dt) { this.animate(dt); }

  animate(dt) {
    this.motionTime += dt;
    const leftArm = this.arms.getObjectByName('left');
    const rightArm = this.arms.getObjectByName('right');
    const leftLeg = this.legs.getObjectByName('left');
    const rightLeg = this.legs.getObjectByName('right');

    const isMoving = this.state === 'WANDER' || this.state === 'VISIT_SPOT';
    const phase = this.motionTime * (isMoving ? 11 : 2.5);

    // Natural Tail Sway
    this.tailGroup.rotation.z = Math.sin(this.motionTime * 3) * .12;
    this.tailMid.rotation.x = Math.sin(this.motionTime * 4) * .08;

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
      // Breathing & ear idle
      this.visual.position.y = Math.sin(phase) * .015;
      this.ears.rotation.z = Math.sin(this.motionTime * 2) * .04;
    }

    // Custom Action Animations
    if (this.action === 'sing') {
      // Singing out loud: Head sways, arms up, notes float up
      this.headGroup.rotation.z = Math.sin(this.motionTime * 5) * .12;
      this.headGroup.rotation.x = Math.sin(this.motionTime * 4) * .08 - .1;
      leftArm.rotation.z = .6; rightArm.rotation.z = -.6;
      leftArm.rotation.x = -.5; rightArm.rotation.x = -.5;
      
      this.notes.forEach((note, i) => {
        note.age += dt * 1.5;
        const cycle = note.age % 2;
        note.sprite.material.opacity = Math.sin((cycle / 2) * Math.PI);
        note.sprite.position.set(Math.sin(cycle * 4 + i) * .35, (cycle / 2) * 1.2, Math.cos(cycle * 3) * .1);
      });
    } else {
      this.notes.forEach(n => n.sprite.material.opacity = 0);
    }

    if (this.action === 'smug_pose') {
      // Smug wink & hair touch
      this.headGroup.rotation.z = .15;
      this.headGroup.rotation.y = -.2;
      rightArm.rotation.z = -1.6; rightArm.rotation.x = -.8; // Hand near hair
      leftArm.rotation.z = .4;
      this.visual.rotation.y = Math.sin(this.motionTime * 3) * .1;
    }

    if (this.action === 'coffee') {
      // Sip coffee cup
      rightArm.rotation.x = -1.4;
      rightArm.rotation.z = -.5;
      this.headGroup.rotation.x = .15;
      this.coffeeCup.position.set(.18, .92 + Math.sin(this.motionTime * 3) * .02, .32);
    }

    if (this.action === 'think') {
      // Hand to chin thinking
      leftArm.rotation.x = -1.5;
      leftArm.rotation.z = .4;
      this.headGroup.rotation.z = -.18;
      this.headGroup.rotation.x = .1;
    }

    if (this.action === 'wave') {
      // Waving hand
      rightArm.rotation.z = -1.9;
      rightArm.rotation.x = Math.sin(this.motionTime * 12) * .35;
    }

    if (this.action === 'sit') {
      // Sitting down
      this.visual.position.y = -.32;
      leftLeg.rotation.x = -1.35;
      rightLeg.rotation.x = -1.35;
      leftArm.rotation.x = -.4;
      rightArm.rotation.x = -.4;
    }

    if (this.action === 'surprise') {
      // Surprise jump
      const pop = Math.abs(Math.sin(this.motionTime * 14)) * .22;
      this.visual.position.y = pop;
      leftArm.rotation.z = .9; rightArm.rotation.z = -.9;
      this.exclamation.position.y = 2.65 + pop;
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
        // Randomly choose to wander or perform a cool action!
        if (Math.random() < .62) {
          const randActions = ['sing', 'smug_pose', 'coffee', 'think', 'wave'];
          this.playAction(randActions[Math.floor(Math.random() * randActions.length)], 4.0);
          this.state = 'ACTION';
          this.wait = 4.5;
        } else {
          if (this.preferredSpots.length && Math.random() < .55) {
            this.target.copy(this.preferredSpots[Math.floor(Math.random() * this.preferredSpots.length)]);
            this.state = 'VISIT_SPOT';
          } else {
            this.target.set(this.home.x + (Math.random() - .5) * 12, 0, this.home.z + (Math.random() - .5) * 12);
            this.state = 'WANDER';
          }
          if (!game.island.isNpcSafe(this.target)) { this.state = 'IDLE'; this.wait = 2; }
          this.playAction('idle');
        }
      } else {
        this.state = 'IDLE';
        this.wait = 1 + Math.random() * 2.5;
      }
    }

    if (this.state === 'WANDER' || this.state === 'VISIT_SPOT') {
      const d = this.target.clone().sub(this.position);
      if (d.length() < .25) {
        this.state = 'IDLE';
        this.wait = 2 + Math.random() * 4;
      } else {
        d.normalize();
        const next=this.position.clone().addScaledVector(d,dt*.95);
        if(!game.island.isNpcSafe(next)){this.state='IDLE';this.wait=2;this.animate(dt);return;}
        this.position.copy(next);
        this.group.rotation.y = THREE.MathUtils.lerp(this.group.rotation.y, Math.atan2(d.x, d.z), dt * 6);
      }
    }

    this.animate(dt);
  }
}
