import * as THREE from 'three';

const BAMBOO_REGROW_MS = 180000;

export class Bamboo {
  constructor(position, { id = 'bamboo', state = {}, onStateChange = () => {} } = {}) {
    this.group = new THREE.Group();
    this.group.position.copy(position);
    this.position = this.group.position;
    this.radius = 0.42;
    this.id = id;
    this.onStateChange = onStateChange;

    this.hp = state.hp ?? 2;
    this.active = !state.chopped;
    this.regrowAt = state.regrowAt ?? 0;
    this.shakeTime = 0;
    this.shakeAmount = 0;
    this.fallen = Boolean(state.chopped);

    this.fallAngle = state.fallAngle ?? 0;
    this.fallProgress = 0;
    this.isFalling = false;
    this.fallImpactTriggered = false;

    const bambooMat = new THREE.MeshStandardMaterial({ color: 0x52b788, roughness: 0.7, flatShading: true });
    const stumpMat = new THREE.MeshStandardMaterial({ color: 0x2d6a4f, roughness: 0.9, flatShading: true });

    // Bamboo stalk
    this.stalk = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.15, 3.2, 8), bambooMat);
    this.stalk.position.y = 1.6;
    this.stalk.castShadow = true;
    this.group.add(this.stalk);

    // Bamboo stump
    this.stump = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.18, 0.35, 8), stumpMat);
    this.stump.position.y = 0.18;
    this.stump.visible = this.fallen;
    this.stump.castShadow = true;
    this.group.add(this.stump);

    if (this.fallen) {
      this.stalk.visible = false;
    }
  }

  save(state) {
    this.onStateChange(this.id, state);
  }

  label(tool, playerPos) {
    if (!this.active) return null;
    if (playerPos && this.position.distanceTo(playerPos) > 3.2) return null;

    if (tool === 'axe') return `[E] Cut Bamboo (${this.hp}/2)`;
    return '[2] Equip Axe to Cut Bamboo';
  }

  interact(player, game) {
    if (!this.active) return false;
    const dist = player.group.position.distanceTo(this.position);
    if (dist > 2.8) return false;

    if (player.tool === 'axe') {
      player.turnToward(this.position);
      player.playAction('chop');
      game.audio.play('axe_swing');

      game.showTutorialHint('bamboo', 'Bamboo can be cut with an Axe.');

      // 0.28s Impact Frame
      setTimeout(() => {
        if (!this.active) return;
        this.hp--;
        this.shakeTime = 0.4;
        this.shakeAmount = 0.3;

        if (this.hp > 0) {
          game.audio.play('bamboo_hit');
          game.triggerCameraImpulse(0.1);
          game.hud.feedback(`CUT BAMBOO! ${this.hp}/2 HP`);
        } else {
          // Bamboo Cut & Fall Sequence
          game.audio.play('bamboo_cut');
          this.active = false;
          this.fallen = true;
          this.isFalling = true;
          this.fallProgress = 0;
          this.stump.visible = true;

          const dir = this.position.clone().sub(player.group.position).setY(0).normalize();
          this.fallAngle = Math.atan2(dir.x, dir.z);
          this.regrowAt = Date.now() + BAMBOO_REGROW_MS;
          this.save({ chopped: true, regrowAt: this.regrowAt, fallAngle: this.fallAngle });

          game.hud.feedback('BAMBOO CUT!');
        }
      }, 280);

      return true;
    }

    return false;
  }

  regrow() {
    this.fallen = false;
    this.active = true;
    this.hp = 2;
    this.isFalling = false;
    this.fallProgress = 0;
    this.fallImpactTriggered = false;

    this.stalk.visible = true;
    this.stump.visible = false;
    this.stalk.rotation.set(0, 0, 0);
    this.regrowAt = 0;
    this.save({ chopped: false, hp: 2 });
  }

  update(dt, game) {
    const now = Date.now();

    if (this.isFalling) {
      this.fallProgress += dt / 0.65; // ~0.65s lighter fall
      const p = Math.min(1, this.fallProgress);

      const fallRot = Math.sin(p * (Math.PI / 2)) * (Math.PI / 2);
      this.stalk.rotation.x = Math.cos(this.fallAngle) * fallRot;
      this.stalk.rotation.z = -Math.sin(this.fallAngle) * fallRot;

      if (p >= 1.0 && !this.fallImpactTriggered) {
        this.fallImpactTriggered = true;
        this.isFalling = false;
        this.stalk.visible = false;

        if (game) {
          game.triggerCameraImpulse(0.2);

          // Drop 2~3 Bamboo Segments
          const segCount = 2 + Math.floor(Math.random() * 2);
          for (let i = 0; i < segCount; i++) {
            const angle = (i / segCount) * Math.PI * 2 + (Math.random() - 0.5) * 0.4;
            const dist = 0.8 + Math.random() * 0.6;
            const spawnPos = this.position.clone().add(new THREE.Vector3(
              Math.cos(angle) * dist,
              0.4,
              Math.sin(angle) * dist
            ));
            game.addBamboo(spawnPos);
          }
        }
      }
      return;
    }

    if (this.fallen) {
      if (now >= this.regrowAt) {
        this.regrow();
      }
      return;
    }

    if (this.shakeTime > 0) {
      this.shakeTime -= dt;
      this.stalk.rotation.z = Math.sin(performance.now() * 0.05) * this.shakeAmount;
    } else {
      this.stalk.rotation.z = Math.sin(performance.now() * 0.002 + this.position.x) * 0.015;
    }
  }
}
