import * as THREE from 'three';

export class PickupItem {
  constructor({ type, position, onPickup }) {
    this.type = type;
    this.onPickup = onPickup;
    this.active = true;
    this.age = 0;
    this.collecting = false;
    this.collectTime = 0.36;

    this.group = new THREE.Group();
    this.group.position.copy(position);

    const mat = (color, roughness = 0.8) => new THREE.MeshStandardMaterial({ color, roughness, flatShading: true });

    if (type === 'wood') {
      const log = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.55, 7), mat(0x865a3c));
      log.rotation.z = Math.PI / 2;
      log.castShadow = true;
      this.group.add(log);
    } else if (type === 'bamboo') {
      const seg = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.5, 8), mat(0x40916c));
      seg.rotation.z = Math.PI / 2;
      seg.castShadow = true;
      this.group.add(seg);
    } else {
      const fruit = new THREE.Mesh(new THREE.SphereGeometry(0.18, 10, 8), mat(0xf18d55));
      fruit.castShadow = true;
      this.group.add(fruit);
    }

    // Velocity for initial drop bounce
    this.velocity = new THREE.Vector3(
      (Math.random() - 0.5) * 1.5,
      1.8 + Math.random() * 0.8,
      (Math.random() - 0.5) * 1.5
    );
    this.bounced = false;
  }

  update(dt, player) {
    this.age += dt;

    if (!this.collecting && !this.bounced) {
      this.group.position.addScaledVector(this.velocity, dt);
      this.velocity.y -= 9.8 * dt; // gravity
      if (this.group.position.y <= 0.2) {
        this.group.position.y = 0.2;
        this.velocity.set(0, 0, 0);
        this.bounced = true;
      }
    } else if (!this.collecting) {
      this.group.position.y = 0.22 + Math.abs(Math.sin(this.age * 6)) * 0.08;
      this.group.rotation.y += dt * 2.2;

      const distSq = this.group.position.distanceToSquared(player.group.position);
      const thresholdSq = this.type === 'fruit' ? 1.69 : 1.96; // ~1.3m or ~1.4m
      if (distSq < thresholdSq) {
        this.collecting = true;
        this.collectTime = 0.36;
      }
    }

    if (this.collecting) {
      this.collectTime -= dt;
      const targetPos = player.group.position.clone().add(new THREE.Vector3(0, 1.1, 0)); // Chest level
      this.group.position.lerp(targetPos, Math.min(1, dt * 14));
      this.group.scale.setScalar(Math.max(0.02, this.collectTime / 0.36));

      if (this.collectTime <= 0) {
        this.active = false;
        this.group.visible = false;
        this.onPickup();
        if (player.playAction && typeof player.playAction === 'function') {
          if (!player.action) player.playAction('nod');
        }
      }
    }
  }
}

