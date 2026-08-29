import * as THREE from 'three';
import { CONFIG } from '../data/gameConfig.js';

/**
 * CameraSystem
 * Smooth elevated third-person camera with lerp tracking,
 * orbital adjustment, and title screen scenic rotation mode.
 */
export class CameraSystem {
  constructor(camera) {
    this.camera = camera;
    this.target = new THREE.Vector3();
    this.currentPosition = new THREE.Vector3(0, 15, 30);
    this.lookAtTarget = new THREE.Vector3();

    this.distance = CONFIG.CAMERA.DISTANCE;
    this.height = CONFIG.CAMERA.HEIGHT;
    this.yaw = 0; // Horizontal orbit angle

    this.isTitleMode = true;
    this.titleAngle = 0;
  }

  setTitleMode(val) {
    this.isTitleMode = val;
  }

  update(delta, playerPos) {
    if (this.isTitleMode) {
      // Scenic island orbital view for start screen
      this.titleAngle += delta * 0.2;
      const radius = 38;
      this.camera.position.set(
        Math.sin(this.titleAngle) * radius,
        18 + Math.sin(this.titleAngle * 0.5) * 4,
        Math.cos(this.titleAngle) * radius
      );
      this.camera.lookAt(0, 2, 0);
      return;
    }

    if (!playerPos) return;

    // Calculate desired camera position relative to player & camera yaw
    const offsetX = Math.sin(this.yaw) * this.distance;
    const offsetZ = Math.cos(this.yaw) * this.distance;

    const desiredX = playerPos.x + offsetX;
    const desiredY = playerPos.y + this.height;
    const desiredZ = playerPos.z + offsetZ;

    // Smooth Lerp Camera tracking
    const t = 1.0 - Math.exp(-CONFIG.CAMERA.LERP_SPEED * delta);
    this.currentPosition.x += (desiredX - this.currentPosition.x) * t;
    this.currentPosition.y += (desiredY - this.currentPosition.y) * t;
    this.currentPosition.z += (desiredZ - this.currentPosition.z) * t;

    this.camera.position.copy(this.currentPosition);

    // Look at player chest/head
    const targetLookX = playerPos.x;
    const targetLookY = playerPos.y + CONFIG.CAMERA.LOOK_AT_OFFSET_Y;
    const targetLookZ = playerPos.z;

    this.lookAtTarget.x += (targetLookX - this.lookAtTarget.x) * t;
    this.lookAtTarget.y += (targetLookY - this.lookAtTarget.y) * t;
    this.lookAtTarget.z += (targetLookZ - this.lookAtTarget.z) * t;

    this.camera.lookAt(this.lookAtTarget);
  }
}
