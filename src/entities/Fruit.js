import * as THREE from 'three';

// Visual pickup kept separate from the tree: a future fruit.glb only replaces this mesh.
export class Fruit {
  constructor(position,onPickup,velocity=new THREE.Vector3()){
    this.group=new THREE.Group();this.group.position.copy(position);this.onPickup=onPickup;this.velocity=velocity.clone();this.active=true;this.age=0;this.collecting=false;this.bounces=0;
    const mesh=new THREE.Mesh(new THREE.SphereGeometry(.22,10,8),new THREE.MeshStandardMaterial({color:0xf08c59,roughness:.7}));mesh.castShadow=true;this.group.add(mesh);
  }
  update(dt,player){
    this.age+=dt;this.group.rotation.y+=dt*4;
    if(!this.collecting){
      this.velocity.y-=12*dt;this.group.position.addScaledVector(this.velocity,dt);
      if(this.group.position.y<.23){this.group.position.y=.23;if(this.velocity.y<0&&this.bounces<2){this.velocity.y*=-.38;this.velocity.x*=.6;this.velocity.z*=.6;this.bounces++;}else this.velocity.set(0,0,0);}
      if(this.group.position.distanceToSquared(player.group.position)<2.1){this.collecting=true;this.collectTime=.38;}
    }
    if(this.collecting){this.collectTime-=dt;this.group.position.lerp(player.group.position,Math.min(1,dt*13));this.group.position.y+=.95*dt;this.group.scale.setScalar(Math.max(.05,this.collectTime/.38));if(this.collectTime<=0){this.active=false;this.group.visible=false;this.onPickup();}}
  }
}
