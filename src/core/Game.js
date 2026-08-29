import * as THREE from 'three';
import { Input } from './Input.js'; import { SaveManager } from './SaveManager.js'; import { AssetManager } from './AssetManager.js'; import { AudioManager } from './AudioManager.js';
import { Player } from '../entities/Player.js'; import { Villager } from '../entities/Villager.js'; import { Miro } from '../entities/Marshal.js'; import { Wolfgang } from '../entities/Wolfgang.js'; import { Panda } from '../entities/Panda.js'; import { Island } from '../world/Island.js'; import { Interior } from '../world/Interior.js'; import { PandaInterior } from '../world/PandaInterior.js'; import { VillagerInterior, INTERIOR_CONFIGS } from '../world/VillagerInteriors.js'; import { EnvironmentSystem } from '../systems/EnvironmentSystem.js';
import { PickupItem } from '../entities/PickupItem.js';
import { CollisionSystem } from '../systems/CollisionSystem.js'; import { InteractionSystem } from '../systems/InteractionSystem.js'; import { FishingSystem } from '../systems/FishingSystem.js'; import { PlacementSystem } from '../systems/PlacementSystem.js'; import { NpcConversationSystem } from '../systems/NpcConversationSystem.js'; import { HUD } from '../ui/HUD.js'; import { DialogueUI } from '../ui/DialogueUI.js'; import { InventoryUI } from '../ui/InventoryUI.js'; import { CraftingUI } from '../ui/CraftingUI.js'; import { CookingUI } from '../ui/CookingUI.js'; import { DEBUG } from '../data/gameConfig.js';
import { MiniMap } from '../ui/MiniMap.js';

export class Game {
  constructor(){
    this.scene=new THREE.Scene();this.scene.background=new THREE.Color(0x8dd5e3);this.scene.fog=new THREE.Fog(0x8dd5e3,78,190);this.renderer=new THREE.WebGLRenderer({antialias:true});this.renderer.setPixelRatio(Math.min(devicePixelRatio,2));this.renderer.setSize(innerWidth,innerHeight);this.renderer.shadowMap.enabled=true;this.renderer.shadowMap.type=THREE.PCFSoftShadowMap;this.renderer.toneMapping=THREE.ACESFilmicToneMapping;this.renderer.toneMappingExposure=1.05;document.querySelector('#game').append(this.renderer.domElement);
    this.camera=new THREE.PerspectiveCamera(48,innerWidth/innerHeight,.1,300);this.camera.position.set(0,8,10);this.cameraGoal=new THREE.Vector3();this.cameraShake=new THREE.Vector3();this.clock=new THREE.Clock();this.input=new Input();this.assets=new AssetManager();this.audio=new AudioManager();this.hud=new HUD(new SaveManager());this.player=new Player();this.player.onStuckRecovery=()=>this.hud.feedback('FOUND A CLEAR PATH');this.scene.add(this.player.group);this.collision=new CollisionSystem();this.interactions=new InteractionSystem(this.player);this.fishing=new FishingSystem(this);this.placement=new PlacementSystem(this);this.inventory=new InventoryUI(this.hud,this);this.crafting=new CraftingUI(this);this.cooking=new CookingUI(this);this.dialogue=new DialogueUI();this.items=[];this.particles=[];this.foodEffects=[];this.villagers=[];this.interiorOpen=false;this.transitioning=false;this.fade=document.querySelector('#scene-fade');this.miroHud=document.querySelector('#marshal-hud');this.clickTarget=null;this.clickMoveKeys=[];this.clickRaycaster=new THREE.Raycaster();this.clickPointer=new THREE.Vector2();
    this.island=new Island(this.scene,this);this.player.setWalkableValidator(position=>this.interiorOpen||this.island.isPlayerWalkable(position));if(this.hud.data.picnicComplete)this.island.completePicnic();this.interior=new Interior(this.scene,this);this.pandaInterior=new PandaInterior(this.scene,this);
    this.dialogue.setGame(this);
    this.villagerInteriors = {};
    for (const [name, config] of Object.entries(INTERIOR_CONFIGS)) {
      this.villagerInteriors[name] = new VillagerInterior(name, config, this.scene, this);
    }
    this.loadPlacedFurniture();
    this.environment=new EnvironmentSystem(this);
    this.hud.onTimeToggle = () => this.environment.cycleTime();
    this.hud.onWeatherToggle = () => this.environment.toggleWeather();
    this.spawnVillagers();this.miniMap=new MiniMap(this);this.npcConversations=new NpcConversationSystem(this);this.running=false;addEventListener('resize',()=>this.resize());document.querySelector('#start-button').onclick=()=>this.start();document.querySelectorAll('[data-tool]').forEach(b=>b.addEventListener('click',()=>this.setTool(b.dataset.tool)));this.bindMovePad();this.bindClickMove();this.bindMarshalHUD();this.bindPlayerHUD();
  }
  loadPlacedFurniture() {
    const placed = this.hud.data.placedFurniture ?? [];
    placed.forEach(item => {
      this.placement.spawnPermanentFurniture(item.itemKey, new THREE.Vector3(item.x, item.y, item.z), item.rotY ?? 0, item.interior ?? 'island');
    });
  }
  spawnVillagers(){
    this.miro = new Miro(new THREE.Vector3(9, 0, 12), [new THREE.Vector3(2,0,12),new THREE.Vector3(8,0,27)]);
    if (new URLSearchParams(window.location.search).has('testMiro')) {
      this.runMiroTest();
    }
    this.scene.add(this.miro.group);
    this.miroPreview={active:false,timer:null};
    this.villagers.push(this.miro);
    this.interactions.add(this.miro);
    this.collision.add(this.miro.position, .5);

    this.wolfgang = new Wolfgang(new THREE.Vector3(-18, 0, -24), [new THREE.Vector3(-12, 0, -18), new THREE.Vector3(-22, 0, -10)]);
    this.scene.add(this.wolfgang.group);
    this.villagers.push(this.wolfgang);
    this.interactions.add(this.wolfgang);
    this.collision.add(this.wolfgang.position, .52);

    this.panda = new Panda(new THREE.Vector3(25.5, 0, -15.5), [new THREE.Vector3(25, 0, -12), new THREE.Vector3(20, 0, -18), new THREE.Vector3(28, 0, -10)]);
    this.scene.add(this.panda.group);
    this.villagers.push(this.panda);
    this.interactions.add(this.panda);
    this.collision.add(this.panda.position, .52);

    for(const [name,x,z,color,spots] of [['Moru',-4,13,0xa87450,[new THREE.Vector3(-7,0,0),new THREE.Vector3(-12,0,8)]],['Rumi',7,8,0xdf8c9b,[new THREE.Vector3(2,0,12),new THREE.Vector3(8,0,27)]],['Nori',14,13,0x7394c7,[new THREE.Vector3(25,0,20),new THREE.Vector3(33,0,-5)]]]){const v=new Villager(name,new THREE.Vector3(x,0,z),color,spots);this.scene.add(v.group);this.villagers.push(v);this.interactions.add(v);this.collision.add(v.position,.48);}
  }
  setTool(tool){if(this.player.isActionLocked)return;this.player.tool=tool;this.player.setToolVisual(tool);this.hud.setTool(tool);const hint={hands:'HANDS: shake fruit trees',axe:'AXE: chop tree or bamboo',rod:'ROD: fish beside water'}[tool];this.hud.feedback(hint);document.activeElement?.blur();}
  bindMovePad(){document.querySelectorAll('[data-move]').forEach(button=>{const key=button.dataset.move,stop=()=>this.input.setVirtual(key,false);button.addEventListener('pointerdown',event=>{event.preventDefault();button.setPointerCapture?.(event.pointerId);this.input.setVirtual(key,true);});button.addEventListener('pointerup',stop);button.addEventListener('pointercancel',stop);button.addEventListener('lostpointercapture',stop);});}
  bindClickMove(){
    this.renderer.domElement.addEventListener('pointerdown',event=>{
      if(event.button!==0||!this.running||this.transitioning||this.placement.active)return;
      const rect=this.renderer.domElement.getBoundingClientRect();
      this.clickPointer.set(((event.clientX-rect.left)/rect.width)*2-1,-((event.clientY-rect.top)/rect.height)*2+1);
      this.clickRaycaster.setFromCamera(this.clickPointer,this.camera);
      const hit=new THREE.Vector3();
      if(!this.clickRaycaster.ray.intersectPlane(new THREE.Plane(new THREE.Vector3(0,1,0),0),hit))return;
      hit.x=THREE.MathUtils.clamp(hit.x,this.player.bounds.minX,this.player.bounds.maxX);
      hit.z=THREE.MathUtils.clamp(hit.z,this.player.bounds.minZ,this.player.bounds.maxZ);
      if(!this.interiorOpen&&!this.island.isPlayerWalkable(hit)){this.hud.feedback('그곳까지 걸어갈 수 없어요');return;}
      this.clickTarget=hit;
    });
  }
  stopClickMove(){this.clickMoveKeys.forEach(key=>this.input.setVirtual(key,false));this.clickMoveKeys=[];this.clickTarget=null;}
  updateClickMove(movementLocked){
    this.clickMoveKeys.forEach(key=>this.input.setVirtual(key,false));this.clickMoveKeys=[];
    if(!this.clickTarget)return;
    if(movementLocked||this.input.keys.has('w')||this.input.keys.has('a')||this.input.keys.has('s')||this.input.keys.has('d')){this.stopClickMove();return;}
    const dx=this.clickTarget.x-this.player.group.position.x,dz=this.clickTarget.z-this.player.group.position.z;
    if(Math.hypot(dx,dz)<.32){this.stopClickMove();return;}
    if(Math.abs(dx)>.12)this.clickMoveKeys.push(dx>0?'d':'a');
    if(Math.abs(dz)>.12)this.clickMoveKeys.push(dz>0?'s':'w');
    this.clickMoveKeys.forEach(key=>this.input.setVirtual(key,true));
  }
  setMiroHudVisible(visible){this.miroHud.classList.toggle('hidden',!visible);}
  bindPlayerHUD(){
    document.querySelectorAll('[data-player-action]').forEach(btn => {
      btn.addEventListener('click', () => {
        btn.blur();
        if(this.player.isActionLocked) return;
        const act = btn.dataset.playerAction;
        this.player.playAction(act);
        const labelMap = { wave: '👋 인사', sit: '🪑 앉기', think: '🤔 생각', surprise: '❗ 놀람', sing: '🎶 노래', coffee: '☕ 커피' };
        this.hud.feedback(`✦ Lumo: ${labelMap[act] || act}`);
      });
    });
  }
  bindMarshalHUD(){
    document.querySelectorAll('[data-marshal-action]').forEach(btn => {
      btn.addEventListener('click', () => {
        btn.blur();
        if(this.transitioning)return;
        const act = btn.dataset.marshalAction;
        this.previewMiroAction(act);
        const labelMap = { sing: '🎶 노래하기', smug_pose: '✨ 느끼한 포즈', coffee: '☕ 커피 마시기', think: '🤔 생각하기', wave: '👋 손 흔들기', sit: '🪑 앉기', surprise: '❗ 놀람' };
        this.hud.feedback(`✦ Miro: ${labelMap[act] || act}`);
      });
    });
  }
  previewMiroAction(action){
    const preview=this.miroPreview;
    preview.active=true;this.miro.previewActive=true;
    this.miro.playAction(action,3.2);
    clearTimeout(preview.timer);
    preview.timer=setTimeout(()=>this.endMiroPreview(),3300);
  }
  endMiroPreview(){const preview=this.miroPreview;if(!preview?.active)return;this.miro.previewActive=false;this.miro.playAction('idle',0);preview.active=false;preview.timer=null;}

  runMiroTest(){
    const actions = ['sing', 'smug_pose', 'coffee', 'think', 'wave', 'sit', 'surprise'];
    let index = 0;
    const playNext = () => {
      if(index >= actions.length) return;
      const act = actions[index];
      this.miro.playAction(act, 4.5);
      this.hud.feedback(`✦ Miro Test: ${act}`);
      index++;
      setTimeout(playNext, 5000);
    };
    playNext();
  }
  start(){document.querySelector('#start-screen').classList.add('leaving');setTimeout(()=>document.querySelector('#start-screen').remove(),700);document.querySelector('#hud').classList.remove('hidden');this.setMiroHudVisible(true);this.setTool('hands');this.running=true;this.loop();}
  transition(change,feedback){if(this.transitioning)return;this.transitioning=true;this.fade.classList.add('active');setTimeout(()=>{change();this.hud.feedback(feedback);this.fade.classList.remove('active');setTimeout(()=>this.transitioning=false,320);},310);}
  enterInterior(){if(this.interiorOpen)return;this.transition(()=>{this.interiorOpen=true;this.interior.enter();this.player.group.position.set(200,0,4.3);this.player.velocity.set(0,0,0);this.player.setBounds(191,209,-7,7);this.setMiroHudVisible(false);},'WELCOME HOME');}
  exitInterior(){if(!this.interiorOpen)return;this.transition(()=>{this.interiorOpen=false;this.interior.leave();this.player.group.position.set(0,0,-16.5);this.player.velocity.set(0,0,0);this.player.setBounds(-74,74,-74,74);this.setMiroHudVisible(true);},'BACK TO THE ISLAND');}
  enterPandaInterior(){if(this.interiorOpen)return;this.transition(()=>{this.interiorOpen='panda';this.pandaInterior.enter();this.player.group.position.set(300,0,4.3);this.player.velocity.set(0,0,0);this.player.setBounds(291,309,-7,7);this.setMiroHudVisible(false);},'WELCOME TO PANDA\'S BAMBOO HOUSE 🎋');}
  exitPandaInterior(){if(!this.interiorOpen)return;this.transition(()=>{this.interiorOpen=false;this.pandaInterior.leave();this.player.group.position.set(25.5,0,-16);this.player.velocity.set(0,0,0);this.player.setBounds(-74,74,-74,74);this.setMiroHudVisible(true);},'BACK TO THE ISLAND');}
  enterVillagerInterior(name){if(this.interiorOpen)return;const vInt=this.villagerInteriors[name];if(!vInt)return;this.transition(()=>{this.interiorOpen=name;vInt.enter();this.player.group.position.set(vInt.offsetX,0,4.3);this.player.velocity.set(0,0,0);this.player.setBounds(vInt.offsetX-9,vInt.offsetX+9,-7,7);this.setMiroHudVisible(false);},`WELCOME TO ${vInt.config.title.toUpperCase()}`);}
  exitVillagerInterior(name){if(!this.interiorOpen)return;const vInt=this.villagerInteriors[name];if(!vInt)return;const doorPos=vInt.config.doorPosOnIsland;this.transition(()=>{this.interiorOpen=false;vInt.leave();this.player.group.position.copy(doorPos);this.player.velocity.set(0,0,0);this.player.setBounds(-74,74,-74,74);this.setMiroHudVisible(true);},'BACK TO THE ISLAND');}

  addFruit(f){this.scene.add(f.group);this.items.push(f);}
  addWood(position){const item=new PickupItem({type:'wood',position,onPickup:()=>this.hud.add('wood')});this.scene.add(item.group);this.items.push(item);}
  addBamboo(position){const item=new PickupItem({type:'bamboo',position,onPickup:()=>this.hud.add('bamboo')});this.scene.add(item.group);this.items.push(item);}
  recoverPlayer(){
    // This is deliberately a full movement recovery, not just a teleport. A
    // stale UI/action/transition must never leave the player input-locked.
    this.dialogue.close();
    this.inventory.close();
    this.crafting.close();
    this.cooking.close();
    if(this.placement.active)this.placement.cancelPlacement();
    if(this.fishing.state!=='IDLE')this.fishing.clear();
    this.transitioning=false;
    this.fade.classList.remove('active');
    this.player.action=null;
    this.player.actionTime=0;
    this.player.velocity.set(0,0,0);
    this.player.group.position.set(0,0,12);
    this.player.setBounds(-74,74,-74,74);
    this.hud.feedback('BACK TO THE ISLAND PATH');
  }
  playEatPresentation(foodId){const color=foodId.includes('soup')?0xf0b55c:foodId.includes('skewer')?0xdf8058:0xf4d58d;const food=new THREE.Mesh(new THREE.SphereGeometry(.18,10,8),new THREE.MeshStandardMaterial({color,emissive:color,emissiveIntensity:.15}));const p=this.player.group.position;food.position.set(p.x+.45,1.1,p.z+.35);food.castShadow=true;this.scene.add(food);this.foodEffects.push({mesh:food,age:0,maxAge:.46});}

  showTutorialHint(key, text) {
    this.hud.showTutorialHint(key, text);
  }

  triggerCameraImpulse(intensity = 0.2) {
    this.cameraShake.set((Math.random() - 0.5) * intensity, Math.random() * intensity, (Math.random() - 0.5) * intensity);
  }

  spawnWoodChips(pos) {
    const chipMat = new THREE.MeshBasicMaterial({ color: 0xc8965d });
    for (let i = 0; i < 5; i++) {
      const p = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.08, 0.08), chipMat);
      p.position.copy(pos).add(new THREE.Vector3((Math.random() - 0.5) * 0.4, 1.2 + Math.random() * 0.4, (Math.random() - 0.5) * 0.4));
      this.scene.add(p);
      this.particles.push({ mesh: p, vel: new THREE.Vector3((Math.random() - 0.5) * 2, 2.5 + Math.random() * 1.5, (Math.random() - 0.5) * 2), age: 0, maxAge: 0.45 });
    }
  }

  spawnFallParticles(pos) {
    const leafMat = new THREE.MeshBasicMaterial({ color: 0x4c9866 });
    for (let i = 0; i < 8; i++) {
      const p = new THREE.Mesh(new THREE.DodecahedronGeometry(0.12, 0), leafMat);
      p.position.copy(pos).add(new THREE.Vector3((Math.random() - 0.5) * 1.5, 0.2, (Math.random() - 0.5) * 1.5));
      this.scene.add(p);
      this.particles.push({ mesh: p, vel: new THREE.Vector3((Math.random() - 0.5) * 3, 1.5 + Math.random(), (Math.random() - 0.5) * 3), age: 0, maxAge: 0.6 });
    }
  }

  update(dt){
    if(this.input.pressed('r'))this.recoverPlayer();
    // Dialogue is intentionally movement-locked, but E must still advance/close it.
    // Handle it before the general movement-lock gate so it cannot trap the player.
    if (this.input.pressed('e') && this.dialogue.active) {
      this.dialogue.close();
    }
    if (this.input.pressed('tab') && !this.fishing.isLocked && !this.cooking.opened && !this.placement.active && !this.player.isActionLocked) {
      this.inventory.toggle();
    }
    if (this.input.pressed('escape')) {
      if (this.placement.active) {
        this.placement.cancelPlacement();
      } else {
        this.dialogue.close();
        this.inventory.close();
        this.cooking.close();
        this.crafting.close();
      }
    }

    // UI visibility must never freeze walking. Only physical actions that need
    // a fixed player pose (fishing, cooking, placement, transitions) do so.
    // UI panels and short cosmetic actions must never consume WASD.  Fishing,
    // active cooking, furniture placement and scene transitions are the only
    // states that intentionally hold the player in place.
    const movementLocked = this.fishing.isLocked || this.placement.active || Boolean(this.cooking.cooking) || this.transitioning;
    const interactionLocked = movementLocked || this.dialogue.active || this.inventory.opened || this.cooking.opened || this.crafting.opened;

    this.updateClickMove(movementLocked);
    this.player.foodBuffMultiplier = this.hud.data.activeFoodBuff?.runSpeed ?? 1;
    this.player.update(dt, this.input, this.collision, movementLocked);

    if (!interactionLocked) {
      if (this.input.pressed('1')) this.setTool('hands');
      if (this.input.pressed('2')) this.setTool('axe');
      if (this.input.pressed('3')) this.setTool('rod');
    }

    const target = this.interactions.update();
    target ? this.hud.promptFor(target.label(this.player.tool, this.player.group.position)) : this.hud.clearPrompt();

    // Auto-interact with NPCs if close enough (distance < 2.5 squared = ~1.58m)
    if (target && this.villagers.includes(target) && !interactionLocked && this.fishing.state === 'IDLE') {
      const distSq = this.player.group.position.distanceToSquared(target.position);
      if (distSq < 2.5) {
        this.interactions.interact(this);
      }
    }

    if (this.input.pressed('e') && !interactionLocked) {
      if (this.fishing.state === 'IDLE' && !this.cooking.opened && !this.crafting.opened) {
        this.interactions.interact(this);
      }
    }

    if (this.input.pressed('t')) this.environment.cycleTime();
    if (this.input.pressed('y')) this.environment.toggleWeather();

    this.fishing.update(dt, this.input);
    this.placement.update(dt, this.input);
    this.cooking.update(dt);
    this.interior.update(dt);
    this.hud.updateBuff(dt);
    this.island.update(dt);
    this.environment.update(dt);this.miniMap.update(dt);

    // Outdoor lamps switch on automatically at night and fade out at dawn.
    this.scene.traverse(obj => {
      if ((obj.name === 'lampLight' || obj.name === 'streetLampLight') && obj.isPointLight) {
        const nightIntensity = obj.name === 'streetLampLight' ? 3.2 : 2.4;
        obj.intensity = THREE.MathUtils.lerp(obj.intensity, this.environment.isNight ? nightIntensity : 0, dt * 3);
      }
      if (obj.name === 'streetLampBulb' && obj.isMesh) {
        obj.material.emissiveIntensity = THREE.MathUtils.lerp(obj.material.emissiveIntensity, this.environment.isNight ? 1.8 : 0, dt * 3);
      }
    });

    if (!this.interiorOpen) this.villagers.forEach(v => v.update(dt, this));
    else if (this.miroPreview.active) this.miro.updatePreview(dt);

    this.npcConversations.update(dt);
    this.items.forEach(i => i.active && i.update(dt, this.player));
    this.foodEffects.forEach(effect=>{effect.age+=dt;const target=this.player.group.position;effect.mesh.position.lerp(new THREE.Vector3(target.x,target.y+1.9,target.z+.15),Math.min(1,dt*12));effect.mesh.scale.setScalar(Math.max(.02,1-effect.age/effect.maxAge));});this.foodEffects=this.foodEffects.filter(effect=>{if(effect.age<effect.maxAge)return true;effect.mesh.removeFromParent();effect.mesh.material.dispose();effect.mesh.geometry.dispose();return false;});

    // Particles update
    this.particles.forEach(p => {
      p.age += dt;
      p.mesh.position.addScaledVector(p.vel, dt);
      p.vel.y -= 9.8 * dt;
      if (p.mesh.position.y < 0.05) p.mesh.position.y = 0.05;
      p.mesh.scale.setScalar(Math.max(0.01, 1 - p.age / p.maxAge));
    });
    this.particles = this.particles.filter(p => {
      if (p.age >= p.maxAge) {
        p.mesh.removeFromParent();
        p.mesh.material.dispose();
        p.mesh.geometry.dispose();
        return false;
      }
      return true;
    });

    // Camera goal & shake
    this.cameraShake.lerp(new THREE.Vector3(0, 0, 0), dt * 10);
    this.cameraGoal.copy(this.player.group.position).add(new THREE.Vector3(0, this.interiorOpen ? 8.3 : 7.1, this.interiorOpen ? 10.7 : 9.4)).add(this.cameraShake);
    this.camera.position.lerp(this.cameraGoal, Math.min(1, dt * 3.4));
    this.camera.lookAt(this.player.group.position.x, 1, this.player.group.position.z - 1);

    if (DEBUG) document.querySelector('#debug').textContent = `pos ${this.player.group.position.x.toFixed(1)} ${this.player.group.position.z.toFixed(1)}\narea ${this.interiorOpen ? 'interior' : 'island'}\ntool ${this.player.tool}\nnearest ${target?.label(this.player.tool, this.player.group.position) ?? '-'}`;
  }

  loop(){
    if(!this.running)return;
    const dt=Math.min(this.clock.getDelta(),.05);
    // Always queue the next frame, even if a decorative/NPC system fails.
    // This prevents one runtime exception from turning the entire game into a
    // frozen screenshot and leaves a visible recovery message instead.
    try {
      this.update(dt);
      this.renderer.render(this.scene,this.camera);
    } catch(error) {
      console.error('[Willowwake] recovered game-loop error:', error);
      this.player.action=null;
      this.player.actionTime=0;
      this.player.velocity.set(0,0,0);
      this.hud.feedback('WORLD HICCUP RECOVERED — YOU CAN KEEP WALKING');
    } finally {
      this.input.endFrame();
      requestAnimationFrame(()=>this.loop());
    }
  }
  resize(){this.camera.aspect=innerWidth/innerHeight;this.camera.updateProjectionMatrix();this.renderer.setSize(innerWidth,innerHeight);}
}
