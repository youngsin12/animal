import * as THREE from 'three';

export class EnvironmentSystem {
  constructor(game) {
    this.game = game;
    this.scene = game.scene;

    // Time: 0.0 to 24.0 (starts at 09:00 AM)
    this.time = 9.0;
    this.timeScale = 24 / 240; // 1 full day = 240 seconds (4 mins)

    // Weather: 'CLEAR' or 'RAIN'
    this.weather = 'CLEAR';

    // Sky & Fog Setup
    this.skyColor = new THREE.Color(0x8dd5e3);
    this.scene.background = this.skyColor;
    this.scene.fog = new THREE.Fog(0x8dd5e3, 78, 190);

    // Sun & Moon Directional Lights
    this.sunLight = new THREE.DirectionalLight(0xffedbe, 3.3);
    this.sunLight.castShadow = true;
    this.sunLight.shadow.mapSize.set(1024, 1024);
    this.sunLight.shadow.camera.left = this.sunLight.shadow.camera.bottom = -65;
    this.sunLight.shadow.camera.right = this.sunLight.shadow.camera.top = 65;
    this.scene.add(this.sunLight);

    this.hemiLight = new THREE.HemisphereLight(0xc6ecf1, 0x5a8950, 2.1);
    this.scene.add(this.hemiLight);

    // Starfield for Night Sky
    this.buildStars();

    // Moving Clouds
    this.buildClouds();

    // Night Fireflies
    this.buildFireflies();

    // Rain Particles & Water Ripples
    this.buildRain();
  }

  buildStars() {
    this.starsGroup = new THREE.Group();
    const starGeo = new THREE.BufferGeometry();
    const positions = [];
    for (let i = 0; i < 80; i++) {
      const x = (Math.random() - 0.5) * 180;
      const y = 30 + Math.random() * 45;
      const z = (Math.random() - 0.5) * 180;
      positions.push(x, y, z);
    }
    starGeo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    const starMat = new THREE.PointsMaterial({ color: 0xffffff, size: 0.8, transparent: true, opacity: 0 });
    this.stars = new THREE.Points(starGeo, starMat);
    this.starsGroup.add(this.stars);
    this.scene.add(this.starsGroup);
  }

  buildClouds() {
    this.clouds = [];
    const cloudMat = new THREE.MeshLambertMaterial({ color: 0xfffcf0, transparent: true, opacity: 0.9 });
    for (let i = 0; i < 6; i++) {
      const group = new THREE.Group();
      for (let j = 0; j < 4; j++) {
        const cloud = new THREE.Mesh(new THREE.SphereGeometry(2 + j * 0.4, 10, 8), cloudMat);
        cloud.position.set(j * 1.6, Math.sin(j) * 0.35, (Math.random() - 0.5) * 0.5);
        group.add(cloud);
      }
      group.position.set(-55 + i * 22, 20 + (i % 2) * 4, -40 - (i % 3) * 8);
      this.scene.add(group);
      this.clouds.push(group);
    }
  }

  buildFireflies() {
    this.fireflies = [];
    const flyMat = new THREE.MeshBasicMaterial({ color: 0xa6ff00 });
    for (let i = 0; i < 18; i++) {
      const fly = new THREE.Mesh(new THREE.SphereGeometry(0.08, 8, 6), flyMat);
      // Scatter near river/pond/bamboo areas
      const spot = [
        [ -10 + (Math.random() - 0.5) * 8, 0.8 + Math.random() * 1.8, (Math.random() - 0.5) * 40 ],
        [ 22 + (Math.random() - 0.5) * 8, 0.8 + Math.random() * 1.8, 20 + (Math.random() - 0.5) * 8 ],
        [ 25 + (Math.random() - 0.5) * 10, 0.8 + Math.random() * 2.2, -18 + (Math.random() - 0.5) * 10 ]
      ][i % 3];

      fly.position.set(...spot);
      const light = new THREE.PointLight(0xa6ff00, 0, 3.2);
      fly.add(light);

      this.scene.add(fly);
      this.fireflies.push({
        mesh: fly,
        light,
        basePos: fly.position.clone(),
        phase: Math.random() * Math.PI * 2,
        speed: 0.8 + Math.random() * 0.6
      });
    }
  }

  buildRain() {
    // Falling Rain Drop Particles
    const rainCount = 140;
    const rainGeo = new THREE.BufferGeometry();
    this.rainPositions = new Float32Array(rainCount * 3);
    for (let i = 0; i < rainCount; i++) {
      this.rainPositions[i * 3] = (Math.random() - 0.5) * 120;
      this.rainPositions[i * 3 + 1] = Math.random() * 35;
      this.rainPositions[i * 3 + 2] = (Math.random() - 0.5) * 120;
    }
    rainGeo.setAttribute('position', new THREE.BufferAttribute(this.rainPositions, 3));
    const rainMat = new THREE.PointsMaterial({
      color: 0x90e0ef,
      size: 0.35,
      transparent: true,
      opacity: 0.65
    });
    this.rainParticles = new THREE.Points(rainGeo, rainMat);
    this.rainParticles.visible = false;
    this.scene.add(this.rainParticles);

    // Water Surface Ripples (on River and Pond during rain)
    this.ripples = [];
    const rippleGeo = new THREE.RingGeometry(0.1, 0.16, 16);
    const rippleMat = new THREE.MeshBasicMaterial({ color: 0xdff6ff, side: THREE.DoubleSide, transparent: true, opacity: 0 });
    for (let i = 0; i < 12; i++) {
      const r = new THREE.Mesh(rippleGeo, rippleMat.clone());
      r.rotation.x = -Math.PI / 2;
      r.position.set(-12 + (Math.random() - 0.5) * 6, 0.08, (Math.random() - 0.5) * 60);
      r.visible = false;
      this.scene.add(r);
      this.ripples.push({ mesh: r, scale: 0.1, age: Math.random(), maxAge: 1.2 });
    }
  }

  get isNight() {
    return this.time >= 19.5 || this.time < 5.0;
  }

  get isSunset() {
    return this.time >= 17.0 && this.time < 19.5;
  }

  get isDawn() {
    return this.time >= 5.0 && this.time < 7.0;
  }

  get formattedTime() {
    const hours = Math.floor(this.time);
    const mins = Math.floor((this.time % 1) * 60);
    const period = hours >= 12 ? 'PM' : 'AM';
    const displayHour = hours % 12 === 0 ? 12 : hours % 12;
    const padHour = String(displayHour).padStart(2, '0');
    const padMin = String(mins).padStart(2, '0');
    const icon = this.isSunset ? '🌅' : this.isNight ? '🌙' : this.isDawn ? '🌄' : '☀️';
    return `${padHour}:${padMin} ${period} ${icon}`;
  }

  cycleTime() {
    if (this.time < 12) this.time = 18.0; // Sunset
    else if (this.time < 20) this.time = 22.0; // Night
    else if (this.time < 23.5) this.time = 5.5; // Dawn
    else this.time = 9.0; // Day
    this.game.hud.feedback(`✦ TIME: ${this.formattedTime}`);
  }

  toggleWeather() {
    this.weather = this.weather === 'CLEAR' ? 'RAIN' : 'CLEAR';
    if (this.weather === 'RAIN') {
      this.game.audio.startRainSound();
      this.game.hud.feedback('✦ WEATHER: GENTLE ISLAND RAIN 🌧️');
    } else {
      this.game.audio.stopRainSound();
      this.game.hud.feedback('✦ WEATHER: CLEAR ISLAND SKY ☀️');
    }
  }

  update(dt) {
    // 1. Advance Time
    this.time = (this.time + dt * this.timeScale) % 24;

    // 2. Calculate Lighting & Sky Colors based on Time
    let targetSky = new THREE.Color(0x8dd5e3);
    let targetFog = new THREE.Color(0x8dd5e3);
    let sunColor = new THREE.Color(0xffedbe);
    let hemiSky = new THREE.Color(0xc6ecf1);
    let hemiGround = new THREE.Color(0x5a8950);
    let sunIntensity = 3.3;
    let hemiIntensity = 2.1;
    let starOpacity = 0;

    // Orbital Angle for Sun/Moon
    const sunAngle = ((this.time - 6) / 24) * Math.PI * 2;
    const sunDistance = 60;
    this.sunLight.position.set(
      Math.cos(sunAngle) * sunDistance,
      Math.sin(sunAngle) * sunDistance,
      24
    );

    if (this.isNight) {
      // Soft navy night: keep the nighttime mood without crushing shadow detail.
      targetSky.setHex(0x14263b);
      targetFog.setHex(0x14263b);
      sunColor.setHex(0x607fa6);
      hemiSky.setHex(0x263a58);
      hemiGround.setHex(0x1a2735);
      sunIntensity = 1.65;
      hemiIntensity = 1.05;
      starOpacity = 0.95;
    } else if (this.isSunset) {
      // Golden Hour Sunset
      const t = (this.time - 17.0) / 2.5;
      targetSky.lerpColors(new THREE.Color(0xf39c6b), new THREE.Color(0x0d1b2a), t);
      targetFog.copy(targetSky);
      sunColor.setHex(0xff9f43);
      hemiSky.setHex(0xf4a261);
      hemiGround.setHex(0x4a3b32);
      sunIntensity = 2.6;
      hemiIntensity = 1.6;
      starOpacity = t * 0.8;
    } else if (this.isDawn) {
      // Soft Violet Dawn
      const t = (this.time - 5.0) / 2.0;
      targetSky.lerpColors(new THREE.Color(0x0d1b2a), new THREE.Color(0xd8a7b1), t);
      targetFog.copy(targetSky);
      sunColor.setHex(0xffd166);
      hemiSky.setHex(0xe0a96d);
      hemiGround.setHex(0x354f52);
      sunIntensity = 2.2;
      hemiIntensity = 1.4;
      starOpacity = (1 - t) * 0.8;
    }

    // Apply Lerped Colors
    this.scene.background.lerp(targetSky, dt * 2);
    if (this.scene.fog) {
      this.scene.fog.color.lerp(targetFog, dt * 2);
      this.scene.fog.near = THREE.MathUtils.lerp(this.scene.fog.near, this.isNight ? 45 : 62, dt * 2);
      this.scene.fog.far = THREE.MathUtils.lerp(this.scene.fog.far, this.isNight ? 120 : 145, dt * 2);
    }
    this.sunLight.color.lerp(sunColor, dt * 2);
    this.sunLight.intensity = THREE.MathUtils.lerp(this.sunLight.intensity, sunIntensity, dt * 2);
    this.hemiLight.color.lerp(hemiSky, dt * 2);
    this.hemiLight.groundColor.lerp(hemiGround, dt * 2);
    this.hemiLight.intensity = THREE.MathUtils.lerp(this.hemiLight.intensity, hemiIntensity, dt * 2);

    // Stars Opacity
    if (this.stars) {
      this.stars.material.opacity = THREE.MathUtils.lerp(this.stars.material.opacity, starOpacity, dt * 2);
      this.starsGroup.rotation.y += dt * 0.005;
    }

    // 3. Clouds Update
    this.clouds.forEach((c, i) => {
      c.position.x += dt * (0.25 + i * 0.04);
      if (c.position.x > 60) c.position.x = -60;
    });

    // 4. Night Fireflies Update
    this.fireflies.forEach(f => {
      if (this.isNight) {
        f.phase += dt * f.speed;
        f.mesh.position.x = f.basePos.x + Math.sin(f.phase) * 0.8;
        f.mesh.position.y = f.basePos.y + Math.cos(f.phase * 1.3) * 0.35;
        f.mesh.position.z = f.basePos.z + Math.sin(f.phase * 0.7) * 0.8;
        f.light.intensity = THREE.MathUtils.lerp(f.light.intensity, 0.8 + Math.sin(f.phase * 3) * 0.3, dt * 3);
        f.mesh.visible = true;
      } else {
        f.light.intensity = THREE.MathUtils.lerp(f.light.intensity, 0, dt * 4);
        if (f.light.intensity < 0.05) f.mesh.visible = false;
      }
    });

    // 5. Rain Update
    if (this.weather === 'RAIN') {
      this.rainParticles.visible = true;
      const positions = this.rainParticles.geometry.attributes.position.array;
      for (let i = 0; i < positions.length / 3; i++) {
        positions[i * 3 + 1] -= dt * 24; // Fall downward
        positions[i * 3] += dt * 2;     // Slight wind slant
        if (positions[i * 3 + 1] < 0) {
          positions[i * 3 + 1] = 32;
          positions[i * 3] = (Math.random() - 0.5) * 120;
        }
      }
      this.rainParticles.geometry.attributes.position.needsUpdate = true;

      // Ripples update
      this.ripples.forEach(r => {
        r.mesh.visible = true;
        r.age += dt * 1.2;
        if (r.age >= r.maxAge) {
          r.age = 0;
          r.mesh.position.set(-12 + (Math.random() - 0.5) * 6, 0.08, (Math.random() - 0.5) * 60);
        }
        const p = r.age / r.maxAge;
        r.mesh.scale.setScalar(0.2 + p * 1.4);
        r.mesh.material.opacity = (1 - p) * 0.5;
      });
    } else {
      this.rainParticles.visible = false;
      this.ripples.forEach(r => { r.mesh.visible = false; });
    }

    // 6. Update HUD Clock Widget
    this.game.hud.updateClock(this.formattedTime, this.weather);
  }
}
