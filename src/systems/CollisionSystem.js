import * as THREE from 'three';
export class CollisionSystem {
  constructor(){this.obstacles=[];}
  add(position,radius,options={}){const obstacle={position,radius,active:true,...options};this.obstacles.push(obstacle);return obstacle;}
  canMove(position,radius,ignore=[],jumpHeight=0){
    return !this.obstacles.some(o => {
      if (o.active===false||ignore.includes(o)) return false;
      if (o.passThrough) return false;
      if (o.jumpable && jumpHeight >= (o.jumpClearance ?? .6)) return false;
      const dx = position.x - o.position.x;
      const dz = position.z - o.position.z;
      const minRadius = radius + o.radius;
      return (dx * dx + dz * dz) < (minRadius * minRadius);
    });
  }
  // A moving NPC or freshly placed furnishing can overlap the player. Push the
  // position outside that overlap before normal movement so the player is never
  // permanently trapped in a collision volume.
  depenetrate(position,radius,walkable=()=>true,jumpHeight=0){
    const corrected=position.clone();
    for(let pass=0;pass<3;pass++){
      let moved=false;
      for(const obstacle of this.obstacles){
        if(obstacle.active===false||obstacle.passThrough)continue;
        if(obstacle.jumpable&&jumpHeight>=(obstacle.jumpClearance??.6))continue;
        const dx=corrected.x-obstacle.position.x, dz=corrected.z-obstacle.position.z;
        const min=radius+obstacle.radius, dist=Math.hypot(dx,dz);
        if(dist>=min)continue;
        const nx=dist>.0001?dx/dist:1, nz=dist>.0001?dz/dist:0;
        const push=min-dist+.025;
        corrected.x+=nx*push; corrected.z+=nz*push; moved=true;
      }
      if(!moved)break;
    }
    return walkable(corrected)?corrected:position;
  }
  findNearestFree(origin,radius,walkable=()=>true,jumpHeight=0){
    for(let distance=.55;distance<=4;distance+=.45){
      for(let step=0;step<16;step++){
        const angle=(step/16)*Math.PI*2;
        const candidate=origin.clone();
        candidate.x+=Math.cos(angle)*distance; candidate.z+=Math.sin(angle)*distance;
        if(walkable(candidate)&&this.canMove(candidate,radius,[],jumpHeight))return candidate;
      }
    }
    return null;
  }
}
