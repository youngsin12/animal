import * as THREE from 'three';
import { pickFish } from '../data/fishData.js';

const ZONES = { river: { center: new THREE.Vector3(-12, .05, 0), radius: 24 }, pond: { center: new THREE.Vector3(22, .05, 20), radius: 7 }, ocean: { center: new THREE.Vector3(5, -.1, -51), radius: 42 } };
const shadowMaterial = new THREE.MeshBasicMaterial({ color: 0x173f58, transparent: true, opacity: .36, depthWrite: false });

class WaterFish {
  constructor(system, zone) { this.system = system; this.zone = zone; this.state = 'WANDER'; this.cooldown = 0; this.angle = Math.random() * Math.PI * 2; this.radius = 1 + Math.random() * Math.max(1, ZONES[zone].radius - 2); this.speed = .16 + Math.random() * .12; this.mesh = new THREE.Mesh(new THREE.CircleGeometry(.34 + Math.random() * .16, 12), shadowMaterial.clone()); this.mesh.rotation.x = -Math.PI / 2; this.mesh.position.copy(ZONES[zone].center); this.mesh.position.y = -.03; this.system.game.scene.add(this.mesh); }
  update(dt, bobber, activeZone) { const zone = ZONES[this.zone]; if (this.cooldown > 0) { this.cooldown -= dt; this.state = 'ESCAPE'; this.mesh.position.addScaledVector(this.mesh.position.clone().sub(zone.center).normalize(), dt * 2); if (this.cooldown <= 0) this.state = 'WANDER'; return; }
    if (bobber && this.zone === activeZone && ['NOTICE_BOBBER', 'APPROACH', 'NIBBLE', 'BITE'].includes(this.state)) { const toBobber = bobber.position.clone().sub(this.mesh.position); const distance = toBobber.length(); if (this.state === 'NOTICE_BOBBER') { this.state = 'APPROACH'; }
      if (this.state === 'APPROACH') { const tangent = new THREE.Vector3(-toBobber.z, 0, toBobber.x).normalize().multiplyScalar(.25); toBobber.normalize().multiplyScalar(Math.min(distance, .8)); this.mesh.position.addScaledVector(toBobber.add(tangent).normalize(), dt * .95); if (distance < .72) { this.state = 'NIBBLE'; this.system.beginNibble(this); } }
      return;
    }
    this.angle += dt * this.speed; this.mesh.position.set(zone.center.x + Math.cos(this.angle) * this.radius, -.03, zone.center.z + Math.sin(this.angle) * this.radius * .55); this.mesh.scale.setScalar(.9 + Math.sin(this.angle * 3) * .1);
  }
  noticeBobber() { if (this.state === 'WANDER' && Math.random() < .4) this.state = 'NOTICE_BOBBER'; }
  escape() { this.state = 'ESCAPE'; this.cooldown = 5; }
  remove() { this.mesh.removeFromParent(); this.mesh.material.dispose(); this.mesh.geometry.dispose(); }
}

export class FishingSystem {
  constructor(game) { this.game = game; this.state = 'IDLE'; this.timer = 0; this.zone = 'river'; this.fish = null; this.hookedFish = null; this.bobber = null; this.line = null; this.catchMesh = null; this.splash = []; this.target = new THREE.Vector3(); this.start = new THREE.Vector3(); this.lineStart = new THREE.Vector3(); this.waterFish = []; Object.entries(ZONES).forEach(([zone]) => { const count = zone === 'ocean' ? 4 : 3; for (let i = 0; i < count; i++) this.waterFish.push(new WaterFish(this, zone)); }); }
  get isLocked() { return this.state !== 'IDLE'; }
  canCast(zone) { if (this.game.player.tool !== 'rod' || this.state !== 'IDLE') return false; const forward = new THREE.Vector3(Math.sin(this.game.player.group.rotation.y), 0, Math.cos(this.game.player.group.rotation.y)); const towardWater = ZONES[zone].center.clone().sub(this.game.player.group.position).setY(0).normalize(); return forward.dot(towardWater) > -.15; }
  cast(zone) { if (!this.canCast(zone)) { this.game.hud.feedback('FACE THE WATER TO CAST'); return false; } this.game.player.playAction('cast'); this.state = 'CASTING'; this.zone = zone; this.fish = null; this.timer = .62; this.game.audio.play('fishing_cast'); const p = this.game.player.group.position; const forward = new THREE.Vector3(Math.sin(this.game.player.group.rotation.y), 0, Math.cos(this.game.player.group.rotation.y)); this.start.set(p.x + forward.x * .6, 1.25, p.z + forward.z * .6); this.target.copy(p).addScaledVector(forward, 4.2); this.target.y = .1;
    this.bobber = new THREE.Mesh(new THREE.SphereGeometry(.14, 10, 8), new THREE.MeshStandardMaterial({ color: 0xf7f0d2, emissive: 0xd6594a, emissiveIntensity: .25 })); this.bobber.position.copy(this.start); this.game.scene.add(this.bobber); this.line = new THREE.Line(new THREE.BufferGeometry(), new THREE.LineBasicMaterial({ color: 0xf9f0cf })); this.game.scene.add(this.line); this.game.hud.feedback('CAST...'); return true; }
  beginNibble(waterFish) { if (this.state !== 'WAITING') return; this.hookedFish = waterFish; this.state = 'NIBBLE'; this.timer = .85; this.game.audio.play('fish_nibble'); this.game.hud.feedback('A LITTLE TUG...'); }
  beginBite() {
    this.fish = pickFish(this.zone);
    this.state = 'BITE';
    const buff = this.game.hud.data.activeFoodBuff;
    this.timer = 0.8 * (buff?.reaction ?? 1); // Strict 0.8s reaction window
    this.game.audio.play('fish_bite');
    this.addSplash();
    this.game.hud.feedback('! BITE — PRESS E NOW!');
  }
  update(dt, input) {
    this.waterFish.forEach(fish => fish.update(dt, this.bobber, this.zone));
    if (this.state === 'IDLE') return;

    const p = this.game.player.group.position;
    this.lineStart.set(p.x, p.y + 1.35, p.z);
    if (this.line && this.bobber) this.line.geometry.setFromPoints([this.lineStart, this.bobber.position]);

    if (input.pressed('escape') && ['CASTING', 'WAITING', 'NIBBLE'].includes(this.state)) {
      this.game.hud.feedback('LINE REELED IN');
      this.clear();
      return;
    }

    if (this.state === 'CASTING') {
      this.timer -= dt;
      const t = 1 - this.timer / 0.62;
      this.bobber.position.lerpVectors(this.start, this.target, t);
      this.bobber.position.y = 0.1 + Math.sin(t * Math.PI) * 1.5;
      if (this.timer <= 0) {
        this.bobber.position.copy(this.target);
        this.addSplash();
        this.game.audio.play('bobber_splash');
        this.state = 'WAITING';
        const buff = this.game.hud.data.activeFoodBuff;
        this.timer = (1.0 + Math.random() * 2.0) * (buff?.biteWait ?? 1);
        this.game.showTutorialHint('fishing', 'Watch the bobber. Press E when the fish bites.');
      }
    } else if (this.state === 'WAITING') {
      this.timer -= dt;
      this.bobber.position.y = 0.12 + Math.sin(performance.now() * 0.006) * 0.025;
      if (Math.random() < dt * 0.55) this.waterFish.filter(fish => fish.zone === this.zone).forEach(fish => fish.noticeBobber());
      if (this.timer <= 0 && !this.hookedFish) {
        const candidate = this.waterFish.find(fish => fish.zone === this.zone && fish.state === 'WANDER');
        if (candidate) {
          candidate.state = 'NOTICE_BOBBER';
        } else {
          this.beginBite();
        }
      }
    } else if (this.state === 'NIBBLE') {
      this.timer -= dt;
      this.bobber.position.y = 0.1 + Math.sin(performance.now() * 0.022) * 0.05;
      if (input.pressed('e')) {
        this.game.hud.feedback('Too early! Fish escapes.');
        this.hookedFish?.escape();
        this.game.audio.play('fish_escape');
        this.clear();
      } else if (this.timer <= 0) {
        this.beginBite();
      }
    } else if (this.state === 'BITE') {
      this.timer -= dt;
      this.bobber.position.y = -0.18 + Math.sin(performance.now() * 0.03) * 0.05;
      if (input.pressed('e')) {
        this.state = 'REEL';
        this.timer = 0.8;
        this.game.player.playAction('cast');
        this.makeCatch();
        this.game.audio.play('fish_catch');
      } else if (this.timer <= 0) {
        this.hookedFish?.escape();
        this.game.audio.play('fish_escape');
        this.game.hud.feedback('THE FISH GOT AWAY.');
        this.clear();
      }
    } else if (this.state === 'REEL') {
      this.timer -= dt;
      const t = 1 - Math.max(this.timer, 0) / 0.8;
      this.bobber.position.lerp(p, dt * 7);
      if (this.catchMesh) {
        this.catchMesh.position.lerpVectors(this.target, p, t);
        this.catchMesh.position.y = 0.15 + Math.sin(t * Math.PI) * 1.35;
        this.catchMesh.rotation.z += dt * 9;
      }
      if (this.timer <= 0) {
        this.game.hud.addFish(this.fish);
        this.game.player.playAction('hop'); // Celebratory hop on catch!
        this.state = 'CATCH_DISPLAY';
        this.timer = 1.5;
        this.game.hud.feedback(`YOU CAUGHT ${this.fish.name.toUpperCase()}!`);
      }
    } else if (this.state === 'CATCH_DISPLAY') {
      this.timer -= dt;
      if (input.pressed('e') || this.timer <= 0) this.clear();
    }

    this.splash.forEach(s => {
      s.age += dt;
      s.scale.setScalar(1 + s.age * 4);
      s.material.opacity = Math.max(0, 0.65 - s.age * 1.6);
    });
    this.splash = this.splash.filter(s => {
      if (s.age > 0.45) {
        s.removeFromParent();
        s.material.dispose();
        s.geometry.dispose();
        return false;
      }
      return true;
    });
  }

  makeCatch() { this.catchMesh = new THREE.Mesh(new THREE.SphereGeometry(.23, 10, 7), new THREE.MeshStandardMaterial({ color: this.fish.color, flatShading: true, emissive: this.fish.rarity === 'rare' ? this.fish.color : 0x000000, emissiveIntensity: .15 })); this.catchMesh.scale.set(1.55, .65, .72); this.catchMesh.position.copy(this.target); this.catchMesh.castShadow = true; this.game.scene.add(this.catchMesh); }
  addSplash() { for (let i = 0; i < 5; i++) { const s = new THREE.Mesh(new THREE.RingGeometry(.05, .1, 8), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: .65, side: THREE.DoubleSide })); s.rotation.x = -Math.PI / 2; s.position.copy(this.bobber?.position ?? this.target); s.position.x += (i - 2) * .12; s.position.z += (i % 2) * .1; s.age = 0; this.game.scene.add(s); this.splash.push(s); } }
  clear() { this.bobber?.removeFromParent(); this.line?.removeFromParent(); this.catchMesh?.removeFromParent(); this.bobber = this.line = this.catchMesh = null; this.hookedFish = null; this.state = 'IDLE'; }
}
