(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const s of i)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(i){const s={};return i.integrity&&(s.integrity=i.integrity),i.referrerPolicy&&(s.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?s.credentials="include":i.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(i){if(i.ep)return;i.ep=!0;const s=e(i);fetch(i.href,s)}})();const Aa="180",Fh=0,nc=1,Oh=2,Bl=1,kl=2,Nn=3,kn=0,Xe=1,$e=2,Zn=0,Hi=1,ic=2,sc=3,Ar=4,Bh=5,fi=100,kh=101,zh=102,Vh=103,Hh=104,Gh=200,Wh=201,Xh=202,qh=203,Lo=204,Do=205,Kh=206,Yh=207,jh=208,$h=209,Zh=210,Jh=211,Qh=212,tu=213,eu=214,No=0,Uo=1,Fo=2,Xi=3,Oo=4,Bo=5,ko=6,zo=7,Ra=0,nu=1,iu=2,Jn=0,su=1,ru=2,ou=3,zl=4,au=5,cu=6,lu=7,rc="attached",hu="detached",Vl=300,qi=301,Ki=302,Vo=303,Ho=304,Fr=306,Yi=1e3,$n=1001,Rr=1002,He=1003,Hl=1004,ys=1005,Ze=1006,Mr=1007,Un=1008,wn=1009,Gl=1010,Wl=1011,As=1012,Ca=1013,mi=1014,pn=1015,Bs=1016,Pa=1017,Ia=1018,Rs=1020,Xl=35902,ql=35899,Kl=1021,Yl=1022,rn=1023,Cs=1026,Ps=1027,La=1028,Da=1029,jl=1030,Na=1031,Ua=1033,br=33776,Sr=33777,wr=33778,Tr=33779,Go=35840,Wo=35841,Xo=35842,qo=35843,Ko=36196,Yo=37492,jo=37496,$o=37808,Zo=37809,Jo=37810,Qo=37811,ta=37812,ea=37813,na=37814,ia=37815,sa=37816,ra=37817,oa=37818,aa=37819,ca=37820,la=37821,ha=36492,ua=36494,da=36495,fa=36283,pa=36284,ma=36285,ga=36286,Is=2300,Ls=2301,Wr=2302,oc=2400,ac=2401,cc=2402,uu=2500,du=0,$l=1,_a=2,fu=3200,pu=3201,Fa=0,mu=1,jn="",we="srgb",Ge="srgb-linear",Cr="linear",oe="srgb",yi=7680,lc=519,gu=512,_u=513,xu=514,Zl=515,vu=516,yu=517,Mu=518,bu=519,xa=35044,hc="300 es",Sn=2e3,Pr=2001;class es{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const i=n[t];if(i!==void 0){const s=i.indexOf(e);s!==-1&&i.splice(s,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let s=0,o=i.length;s<o;s++)i[s].call(this,t);t.target=null}}}const De=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let uc=1234567;const bs=Math.PI/180,ji=180/Math.PI;function mn(){const r=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(De[r&255]+De[r>>8&255]+De[r>>16&255]+De[r>>24&255]+"-"+De[t&255]+De[t>>8&255]+"-"+De[t>>16&15|64]+De[t>>24&255]+"-"+De[e&63|128]+De[e>>8&255]+"-"+De[e>>16&255]+De[e>>24&255]+De[n&255]+De[n>>8&255]+De[n>>16&255]+De[n>>24&255]).toLowerCase()}function Xt(r,t,e){return Math.max(t,Math.min(e,r))}function Oa(r,t){return(r%t+t)%t}function Su(r,t,e,n,i){return n+(r-t)*(i-n)/(e-t)}function wu(r,t,e){return r!==t?(e-r)/(t-r):0}function Ss(r,t,e){return(1-e)*r+e*t}function Tu(r,t,e,n){return Ss(r,t,1-Math.exp(-e*n))}function Eu(r,t=1){return t-Math.abs(Oa(r,t*2)-t)}function Au(r,t,e){return r<=t?0:r>=e?1:(r=(r-t)/(e-t),r*r*(3-2*r))}function Ru(r,t,e){return r<=t?0:r>=e?1:(r=(r-t)/(e-t),r*r*r*(r*(r*6-15)+10))}function Cu(r,t){return r+Math.floor(Math.random()*(t-r+1))}function Pu(r,t){return r+Math.random()*(t-r)}function Iu(r){return r*(.5-Math.random())}function Lu(r){r!==void 0&&(uc=r);let t=uc+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Du(r){return r*bs}function Nu(r){return r*ji}function Uu(r){return(r&r-1)===0&&r!==0}function Fu(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))}function Ou(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function Bu(r,t,e,n,i){const s=Math.cos,o=Math.sin,a=s(e/2),c=o(e/2),l=s((t+n)/2),h=o((t+n)/2),u=s((t-n)/2),d=o((t-n)/2),f=s((n-t)/2),g=o((n-t)/2);switch(i){case"XYX":r.set(a*h,c*u,c*d,a*l);break;case"YZY":r.set(c*d,a*h,c*u,a*l);break;case"ZXZ":r.set(c*u,c*d,a*h,a*l);break;case"XZX":r.set(a*h,c*g,c*f,a*l);break;case"YXY":r.set(c*f,a*h,c*g,a*l);break;case"ZYZ":r.set(c*g,c*f,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function fn(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function ie(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}const le={DEG2RAD:bs,RAD2DEG:ji,generateUUID:mn,clamp:Xt,euclideanModulo:Oa,mapLinear:Su,inverseLerp:wu,lerp:Ss,damp:Tu,pingpong:Eu,smoothstep:Au,smootherstep:Ru,randInt:Cu,randFloat:Pu,randFloatSpread:Iu,seededRandom:Lu,degToRad:Du,radToDeg:Nu,isPowerOfTwo:Uu,ceilPowerOfTwo:Fu,floorPowerOfTwo:Ou,setQuaternionFromProperEuler:Bu,normalize:ie,denormalize:fn};class It{constructor(t=0,e=0){It.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Xt(this.x,t.x,e.x),this.y=Xt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Xt(this.x,t,e),this.y=Xt(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Xt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Xt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*n-o*i+t.x,this.y=s*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ei{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,o,a){let c=n[i+0],l=n[i+1],h=n[i+2],u=n[i+3];const d=s[o+0],f=s[o+1],g=s[o+2],_=s[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=g,t[e+3]=_;return}if(u!==_||c!==d||l!==f||h!==g){let m=1-a;const p=c*d+l*f+h*g+u*_,b=p>=0?1:-1,T=1-p*p;if(T>Number.EPSILON){const A=Math.sqrt(T),w=Math.atan2(A,p*b);m=Math.sin(m*w)/A,a=Math.sin(a*w)/A}const y=a*b;if(c=c*m+d*y,l=l*m+f*y,h=h*m+g*y,u=u*m+_*y,m===1-a){const A=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=A,l*=A,h*=A,u*=A}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,s,o){const a=n[i],c=n[i+1],l=n[i+2],h=n[i+3],u=s[o],d=s[o+1],f=s[o+2],g=s[o+3];return t[e]=a*g+h*u+c*f-l*d,t[e+1]=c*g+h*d+l*u-a*f,t[e+2]=l*g+h*f+a*d-c*u,t[e+3]=h*g-a*u-c*d-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,s=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(i/2),u=a(s/2),d=c(n/2),f=c(i/2),g=c(s/2);switch(o){case"XYZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"YZX":this._x=d*h*u+l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u-d*f*g;break;case"XZY":this._x=d*h*u-l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],s=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],d=n+a+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(s-l)*f,this._z=(o-i)*f}else if(n>a&&n>u){const f=2*Math.sqrt(1+n-a-u);this._w=(h-c)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(s+l)/f}else if(a>u){const f=2*Math.sqrt(1+a-n-u);this._w=(s-l)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(c+h)/f}else{const f=2*Math.sqrt(1+u-n-a);this._w=(o-i)/f,this._x=(s+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Xt(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,s=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+i*l-s*c,this._y=i*h+o*c+s*a-n*l,this._z=s*h+o*l+n*c-i*a,this._w=o*h-n*a-i*c-s*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,i=this._y,s=this._z,o=this._w;let a=o*t._w+n*t._x+i*t._y+s*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=i,this._z=s,this;const c=1-a*a;if(c<=Number.EPSILON){const f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*i+e*this._y,this._z=f*s+e*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-e)*h)/l,d=Math.sin(e*h)/l;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=s*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class E{constructor(t=0,e=0,n=0){E.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(dc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(dc.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,s=t.elements,o=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*o,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*o,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,s=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*i-a*n),h=2*(a*e-s*i),u=2*(s*n-o*e);return this.x=e+c*l+o*u-a*h,this.y=n+c*h+a*l-s*u,this.z=i+c*u+s*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Xt(this.x,t.x,e.x),this.y=Xt(this.y,t.y,e.y),this.z=Xt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Xt(this.x,t,e),this.y=Xt(this.y,t,e),this.z=Xt(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Xt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,s=t.z,o=e.x,a=e.y,c=e.z;return this.x=i*c-s*a,this.y=s*o-n*c,this.z=n*a-i*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Xr.copy(this).projectOnVector(t),this.sub(Xr)}reflect(t){return this.sub(Xr.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Xt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Xr=new E,dc=new ei;class Vt{constructor(t,e,n,i,s,o,a,c,l){Vt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,o,a,c,l)}set(t,e,n,i,s,o,a,c,l){const h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=s,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,s=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],_=i[0],m=i[3],p=i[6],b=i[1],T=i[4],y=i[7],A=i[2],w=i[5],R=i[8];return s[0]=o*_+a*b+c*A,s[3]=o*m+a*T+c*w,s[6]=o*p+a*y+c*R,s[1]=l*_+h*b+u*A,s[4]=l*m+h*T+u*w,s[7]=l*p+h*y+u*R,s[2]=d*_+f*b+g*A,s[5]=d*m+f*T+g*w,s[8]=d*p+f*y+g*R,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*s*h+n*a*c+i*s*l-i*o*c}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,d=a*c-h*s,f=l*s-o*c,g=e*u+n*d+i*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return t[0]=u*_,t[1]=(i*l-h*n)*_,t[2]=(a*n-i*o)*_,t[3]=d*_,t[4]=(h*e-i*c)*_,t[5]=(i*s-a*e)*_,t[6]=f*_,t[7]=(n*c-l*e)*_,t[8]=(o*e-n*s)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,o,a){const c=Math.cos(s),l=Math.sin(s);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-i*l,i*c,-i*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(qr.makeScale(t,e)),this}rotate(t){return this.premultiply(qr.makeRotation(-t)),this}translate(t,e){return this.premultiply(qr.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const qr=new Vt;function Jl(r){for(let t=r.length-1;t>=0;--t)if(r[t]>=65535)return!0;return!1}function Ds(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function ku(){const r=Ds("canvas");return r.style.display="block",r}const fc={};function Ns(r){r in fc||(fc[r]=!0,console.warn(r))}function zu(r,t,e){return new Promise(function(n,i){function s(){switch(r.clientWaitSync(t,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}const pc=new Vt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),mc=new Vt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Vu(){const r={enabled:!0,workingColorSpace:Ge,spaces:{},convert:function(i,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===oe&&(i.r=Bn(i.r),i.g=Bn(i.g),i.b=Bn(i.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===oe&&(i.r=Gi(i.r),i.g=Gi(i.g),i.b=Gi(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===jn?Cr:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,o){return i.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,s){return Ns("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),r.workingToColorSpace(i,s)},toWorkingColorSpace:function(i,s){return Ns("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),r.colorSpaceToWorking(i,s)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return r.define({[Ge]:{primaries:t,whitePoint:n,transfer:Cr,toXYZ:pc,fromXYZ:mc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:we},outputColorSpaceConfig:{drawingBufferColorSpace:we}},[we]:{primaries:t,whitePoint:n,transfer:oe,toXYZ:pc,fromXYZ:mc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:we}}}),r}const jt=Vu();function Bn(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function Gi(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}let Mi;class Hu{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Mi===void 0&&(Mi=Ds("canvas")),Mi.width=t.width,Mi.height=t.height;const i=Mi.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=Mi}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Ds("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let o=0;o<s.length;o++)s[o]=Bn(s[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Bn(e[n]/255)*255):e[n]=Bn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Gu=0;class Ba{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Gu++}),this.uuid=mn(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?s.push(Kr(i[o].image)):s.push(Kr(i[o]))}else s=Kr(i);n.url=s}return e||(t.images[this.uuid]=n),n}}function Kr(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?Hu.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Wu=0;const Yr=new E;class Te extends es{constructor(t=Te.DEFAULT_IMAGE,e=Te.DEFAULT_MAPPING,n=$n,i=$n,s=Ze,o=Un,a=rn,c=wn,l=Te.DEFAULT_ANISOTROPY,h=jn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Wu++}),this.uuid=mn(),this.name="",this.source=new Ba(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new It(0,0),this.repeat=new It(1,1),this.center=new It(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Vt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Yr).x}get height(){return this.source.getSize(Yr).y}get depth(){return this.source.getSize(Yr).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Vl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Yi:t.x=t.x-Math.floor(t.x);break;case $n:t.x=t.x<0?0:1;break;case Rr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Yi:t.y=t.y-Math.floor(t.y);break;case $n:t.y=t.y<0?0:1;break;case Rr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Te.DEFAULT_IMAGE=null;Te.DEFAULT_MAPPING=Vl;Te.DEFAULT_ANISOTROPY=1;class Jt{constructor(t=0,e=0,n=0,i=1){Jt.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*s,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*s,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*s,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,s;const c=t.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],g=c[9],_=c[2],m=c[6],p=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(g+m)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const T=(l+1)/2,y=(f+1)/2,A=(p+1)/2,w=(h+d)/4,R=(u+_)/4,I=(g+m)/4;return T>y&&T>A?T<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(T),i=w/n,s=R/n):y>A?y<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(y),n=w/i,s=I/i):A<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(A),n=R/s,i=I/s),this.set(n,i,s,e),this}let b=Math.sqrt((m-g)*(m-g)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(b)<.001&&(b=1),this.x=(m-g)/b,this.y=(u-_)/b,this.z=(d-h)/b,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Xt(this.x,t.x,e.x),this.y=Xt(this.y,t.y,e.y),this.z=Xt(this.z,t.z,e.z),this.w=Xt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Xt(this.x,t,e),this.y=Xt(this.y,t,e),this.z=Xt(this.z,t,e),this.w=Xt(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Xt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Xu extends es{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ze,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Jt(0,0,t,e),this.scissorTest=!1,this.viewport=new Jt(0,0,t,e);const i={width:t,height:e,depth:n.depth},s=new Te(i);this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){const e={minFilter:Ze,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const i=Object.assign({},t.textures[e].image);this.textures[e].source=new Ba(i)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class gi extends Xu{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Ql extends Te{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=He,this.minFilter=He,this.wrapR=$n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class qu extends Te{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=He,this.minFilter=He,this.wrapR=$n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class zn{constructor(t=new E(1/0,1/0,1/0),e=new E(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(an.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(an.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=an.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,an):an.fromBufferAttribute(s,o),an.applyMatrix4(t.matrixWorld),this.expandByPoint(an);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Gs.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Gs.copy(n.boundingBox)),Gs.applyMatrix4(t.matrixWorld),this.union(Gs)}const i=t.children;for(let s=0,o=i.length;s<o;s++)this.expandByObject(i[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,an),an.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(as),Ws.subVectors(this.max,as),bi.subVectors(t.a,as),Si.subVectors(t.b,as),wi.subVectors(t.c,as),Vn.subVectors(Si,bi),Hn.subVectors(wi,Si),si.subVectors(bi,wi);let e=[0,-Vn.z,Vn.y,0,-Hn.z,Hn.y,0,-si.z,si.y,Vn.z,0,-Vn.x,Hn.z,0,-Hn.x,si.z,0,-si.x,-Vn.y,Vn.x,0,-Hn.y,Hn.x,0,-si.y,si.x,0];return!jr(e,bi,Si,wi,Ws)||(e=[1,0,0,0,1,0,0,0,1],!jr(e,bi,Si,wi,Ws))?!1:(Xs.crossVectors(Vn,Hn),e=[Xs.x,Xs.y,Xs.z],jr(e,bi,Si,wi,Ws))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,an).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(an).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Rn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Rn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Rn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Rn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Rn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Rn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Rn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Rn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Rn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Rn=[new E,new E,new E,new E,new E,new E,new E,new E],an=new E,Gs=new zn,bi=new E,Si=new E,wi=new E,Vn=new E,Hn=new E,si=new E,as=new E,Ws=new E,Xs=new E,ri=new E;function jr(r,t,e,n,i){for(let s=0,o=r.length-3;s<=o;s+=3){ri.fromArray(r,s);const a=i.x*Math.abs(ri.x)+i.y*Math.abs(ri.y)+i.z*Math.abs(ri.z),c=t.dot(ri),l=e.dot(ri),h=n.dot(ri);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}const Ku=new zn,cs=new E,$r=new E;class Tn{constructor(t=new E,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Ku.setFromPoints(t).getCenter(n);let i=0;for(let s=0,o=t.length;s<o;s++)i=Math.max(i,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;cs.subVectors(t,this.center);const e=cs.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(cs,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):($r.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(cs.copy(t.center).add($r)),this.expandByPoint(cs.copy(t.center).sub($r))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const Cn=new E,Zr=new E,qs=new E,Gn=new E,Jr=new E,Ks=new E,Qr=new E;class ks{constructor(t=new E,e=new E(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Cn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Cn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Cn.copy(this.origin).addScaledVector(this.direction,e),Cn.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Zr.copy(t).add(e).multiplyScalar(.5),qs.copy(e).sub(t).normalize(),Gn.copy(this.origin).sub(Zr);const s=t.distanceTo(e)*.5,o=-this.direction.dot(qs),a=Gn.dot(this.direction),c=-Gn.dot(qs),l=Gn.lengthSq(),h=Math.abs(1-o*o);let u,d,f,g;if(h>0)if(u=o*c-a,d=o*a-c,g=s*h,u>=0)if(d>=-g)if(d<=g){const _=1/h;u*=_,d*=_,f=u*(u+o*d+2*a)+d*(o*u+d+2*c)+l}else d=s,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d=-s,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d<=-g?(u=Math.max(0,-(-o*s+a)),d=u>0?-s:Math.min(Math.max(-s,-c),s),f=-u*u+d*(d+2*c)+l):d<=g?(u=0,d=Math.min(Math.max(-s,-c),s),f=d*(d+2*c)+l):(u=Math.max(0,-(o*s+a)),d=u>0?s:Math.min(Math.max(-s,-c),s),f=-u*u+d*(d+2*c)+l);else d=o>0?-s:s,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Zr).addScaledVector(qs,d),f}intersectSphere(t,e){Cn.subVectors(t.center,this.origin);const n=Cn.dot(this.direction),i=Cn.dot(Cn)-n*n,s=t.radius*t.radius;if(i>s)return null;const o=Math.sqrt(s-i),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,s,o,a,c;const l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(t.min.x-d.x)*l,i=(t.max.x-d.x)*l):(n=(t.max.x-d.x)*l,i=(t.min.x-d.x)*l),h>=0?(s=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(s=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||s>i||((s>n||isNaN(n))&&(n=s),(o<i||isNaN(i))&&(i=o),u>=0?(a=(t.min.z-d.z)*u,c=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,c=(t.min.z-d.z)*u),n>c||a>i)||((a>n||n!==n)&&(n=a),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Cn)!==null}intersectTriangle(t,e,n,i,s){Jr.subVectors(e,t),Ks.subVectors(n,t),Qr.crossVectors(Jr,Ks);let o=this.direction.dot(Qr),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Gn.subVectors(this.origin,t);const c=a*this.direction.dot(Ks.crossVectors(Gn,Ks));if(c<0)return null;const l=a*this.direction.dot(Jr.cross(Gn));if(l<0||c+l>o)return null;const h=-a*Gn.dot(Qr);return h<0?null:this.at(h/o,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class kt{constructor(t,e,n,i,s,o,a,c,l,h,u,d,f,g,_,m){kt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,o,a,c,l,h,u,d,f,g,_,m)}set(t,e,n,i,s,o,a,c,l,h,u,d,f,g,_,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=i,p[1]=s,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new kt().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/Ti.setFromMatrixColumn(t,0).length(),s=1/Ti.setFromMatrixColumn(t,1).length(),o=1/Ti.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,s=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(s),u=Math.sin(s);if(t.order==="XYZ"){const d=o*h,f=o*u,g=a*h,_=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=f+g*l,e[5]=d-_*l,e[9]=-a*c,e[2]=_-d*l,e[6]=g+f*l,e[10]=o*c}else if(t.order==="YXZ"){const d=c*h,f=c*u,g=l*h,_=l*u;e[0]=d+_*a,e[4]=g*a-f,e[8]=o*l,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-g,e[6]=_+d*a,e[10]=o*c}else if(t.order==="ZXY"){const d=c*h,f=c*u,g=l*h,_=l*u;e[0]=d-_*a,e[4]=-o*u,e[8]=g+f*a,e[1]=f+g*a,e[5]=o*h,e[9]=_-d*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){const d=o*h,f=o*u,g=a*h,_=a*u;e[0]=c*h,e[4]=g*l-f,e[8]=d*l+_,e[1]=c*u,e[5]=_*l+d,e[9]=f*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){const d=o*c,f=o*l,g=a*c,_=a*l;e[0]=c*h,e[4]=_-d*u,e[8]=g*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=f*u+g,e[10]=d-_*u}else if(t.order==="XZY"){const d=o*c,f=o*l,g=a*c,_=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=d*u+_,e[5]=o*h,e[9]=f*u-g,e[2]=g*u-f,e[6]=a*h,e[10]=_*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Yu,t,ju)}lookAt(t,e,n){const i=this.elements;return Ye.subVectors(t,e),Ye.lengthSq()===0&&(Ye.z=1),Ye.normalize(),Wn.crossVectors(n,Ye),Wn.lengthSq()===0&&(Math.abs(n.z)===1?Ye.x+=1e-4:Ye.z+=1e-4,Ye.normalize(),Wn.crossVectors(n,Ye)),Wn.normalize(),Ys.crossVectors(Ye,Wn),i[0]=Wn.x,i[4]=Ys.x,i[8]=Ye.x,i[1]=Wn.y,i[5]=Ys.y,i[9]=Ye.y,i[2]=Wn.z,i[6]=Ys.z,i[10]=Ye.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,s=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],_=n[6],m=n[10],p=n[14],b=n[3],T=n[7],y=n[11],A=n[15],w=i[0],R=i[4],I=i[8],v=i[12],x=i[1],P=i[5],D=i[9],k=i[13],H=i[2],G=i[6],q=i[10],Z=i[14],W=i[3],ct=i[7],dt=i[11],Et=i[15];return s[0]=o*w+a*x+c*H+l*W,s[4]=o*R+a*P+c*G+l*ct,s[8]=o*I+a*D+c*q+l*dt,s[12]=o*v+a*k+c*Z+l*Et,s[1]=h*w+u*x+d*H+f*W,s[5]=h*R+u*P+d*G+f*ct,s[9]=h*I+u*D+d*q+f*dt,s[13]=h*v+u*k+d*Z+f*Et,s[2]=g*w+_*x+m*H+p*W,s[6]=g*R+_*P+m*G+p*ct,s[10]=g*I+_*D+m*q+p*dt,s[14]=g*v+_*k+m*Z+p*Et,s[3]=b*w+T*x+y*H+A*W,s[7]=b*R+T*P+y*G+A*ct,s[11]=b*I+T*D+y*q+A*dt,s[15]=b*v+T*k+y*Z+A*Et,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],d=t[10],f=t[14],g=t[3],_=t[7],m=t[11],p=t[15];return g*(+s*c*u-i*l*u-s*a*d+n*l*d+i*a*f-n*c*f)+_*(+e*c*f-e*l*d+s*o*d-i*o*f+i*l*h-s*c*h)+m*(+e*l*u-e*a*f-s*o*u+n*o*f+s*a*h-n*l*h)+p*(-i*a*h-e*c*u+e*a*d+i*o*u-n*o*d+n*c*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],d=t[10],f=t[11],g=t[12],_=t[13],m=t[14],p=t[15],b=u*m*l-_*d*l+_*c*f-a*m*f-u*c*p+a*d*p,T=g*d*l-h*m*l-g*c*f+o*m*f+h*c*p-o*d*p,y=h*_*l-g*u*l+g*a*f-o*_*f-h*a*p+o*u*p,A=g*u*c-h*_*c-g*a*d+o*_*d+h*a*m-o*u*m,w=e*b+n*T+i*y+s*A;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const R=1/w;return t[0]=b*R,t[1]=(_*d*s-u*m*s-_*i*f+n*m*f+u*i*p-n*d*p)*R,t[2]=(a*m*s-_*c*s+_*i*l-n*m*l-a*i*p+n*c*p)*R,t[3]=(u*c*s-a*d*s-u*i*l+n*d*l+a*i*f-n*c*f)*R,t[4]=T*R,t[5]=(h*m*s-g*d*s+g*i*f-e*m*f-h*i*p+e*d*p)*R,t[6]=(g*c*s-o*m*s-g*i*l+e*m*l+o*i*p-e*c*p)*R,t[7]=(o*d*s-h*c*s+h*i*l-e*d*l-o*i*f+e*c*f)*R,t[8]=y*R,t[9]=(g*u*s-h*_*s-g*n*f+e*_*f+h*n*p-e*u*p)*R,t[10]=(o*_*s-g*a*s+g*n*l-e*_*l-o*n*p+e*a*p)*R,t[11]=(h*a*s-o*u*s-h*n*l+e*u*l+o*n*f-e*a*f)*R,t[12]=A*R,t[13]=(h*_*i-g*u*i+g*n*d-e*_*d-h*n*m+e*u*m)*R,t[14]=(g*a*i-o*_*i-g*n*c+e*_*c+o*n*m-e*a*m)*R,t[15]=(o*u*i-h*a*i+h*n*c-e*u*c-o*n*d+e*a*d)*R,this}scale(t){const e=this.elements,n=t.x,i=t.y,s=t.z;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),s=1-n,o=t.x,a=t.y,c=t.z,l=s*o,h=s*a;return this.set(l*o+n,l*a-i*c,l*c+i*a,0,l*a+i*c,h*a+n,h*c-i*o,0,l*c-i*a,h*c+i*o,s*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,o){return this.set(1,n,s,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,s=e._x,o=e._y,a=e._z,c=e._w,l=s+s,h=o+o,u=a+a,d=s*l,f=s*h,g=s*u,_=o*h,m=o*u,p=a*u,b=c*l,T=c*h,y=c*u,A=n.x,w=n.y,R=n.z;return i[0]=(1-(_+p))*A,i[1]=(f+y)*A,i[2]=(g-T)*A,i[3]=0,i[4]=(f-y)*w,i[5]=(1-(d+p))*w,i[6]=(m+b)*w,i[7]=0,i[8]=(g+T)*R,i[9]=(m-b)*R,i[10]=(1-(d+_))*R,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let s=Ti.set(i[0],i[1],i[2]).length();const o=Ti.set(i[4],i[5],i[6]).length(),a=Ti.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),t.x=i[12],t.y=i[13],t.z=i[14],cn.copy(this);const l=1/s,h=1/o,u=1/a;return cn.elements[0]*=l,cn.elements[1]*=l,cn.elements[2]*=l,cn.elements[4]*=h,cn.elements[5]*=h,cn.elements[6]*=h,cn.elements[8]*=u,cn.elements[9]*=u,cn.elements[10]*=u,e.setFromRotationMatrix(cn),n.x=s,n.y=o,n.z=a,this}makePerspective(t,e,n,i,s,o,a=Sn,c=!1){const l=this.elements,h=2*s/(e-t),u=2*s/(n-i),d=(e+t)/(e-t),f=(n+i)/(n-i);let g,_;if(c)g=s/(o-s),_=o*s/(o-s);else if(a===Sn)g=-(o+s)/(o-s),_=-2*o*s/(o-s);else if(a===Pr)g=-o/(o-s),_=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,s,o,a=Sn,c=!1){const l=this.elements,h=2/(e-t),u=2/(n-i),d=-(e+t)/(e-t),f=-(n+i)/(n-i);let g,_;if(c)g=1/(o-s),_=o/(o-s);else if(a===Sn)g=-2/(o-s),_=-(o+s)/(o-s);else if(a===Pr)g=-1/(o-s),_=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Ti=new E,cn=new kt,Yu=new E(0,0,0),ju=new E(1,1,1),Wn=new E,Ys=new E,Ye=new E,gc=new kt,_c=new ei;class gn{constructor(t=0,e=0,n=0,i=gn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,s=i[0],o=i[4],a=i[8],c=i[1],l=i[5],h=i[9],u=i[2],d=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(Xt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Xt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(Xt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-Xt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Xt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Xt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return gc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(gc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return _c.setFromEuler(this),this.setFromQuaternion(_c,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}gn.DEFAULT_ORDER="XYZ";class ka{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let $u=0;const xc=new E,Ei=new ei,Pn=new kt,js=new E,ls=new E,Zu=new E,Ju=new ei,vc=new E(1,0,0),yc=new E(0,1,0),Mc=new E(0,0,1),bc={type:"added"},Qu={type:"removed"},Ai={type:"childadded",child:null},to={type:"childremoved",child:null};class fe extends es{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:$u++}),this.uuid=mn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=fe.DEFAULT_UP.clone();const t=new E,e=new gn,n=new ei,i=new E(1,1,1);function s(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new kt},normalMatrix:{value:new Vt}}),this.matrix=new kt,this.matrixWorld=new kt,this.matrixAutoUpdate=fe.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=fe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ka,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ei.setFromAxisAngle(t,e),this.quaternion.multiply(Ei),this}rotateOnWorldAxis(t,e){return Ei.setFromAxisAngle(t,e),this.quaternion.premultiply(Ei),this}rotateX(t){return this.rotateOnAxis(vc,t)}rotateY(t){return this.rotateOnAxis(yc,t)}rotateZ(t){return this.rotateOnAxis(Mc,t)}translateOnAxis(t,e){return xc.copy(t).applyQuaternion(this.quaternion),this.position.add(xc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(vc,t)}translateY(t){return this.translateOnAxis(yc,t)}translateZ(t){return this.translateOnAxis(Mc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Pn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?js.copy(t):js.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),ls.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Pn.lookAt(ls,js,this.up):Pn.lookAt(js,ls,this.up),this.quaternion.setFromRotationMatrix(Pn),i&&(Pn.extractRotation(i.matrixWorld),Ei.setFromRotationMatrix(Pn),this.quaternion.premultiply(Ei.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(bc),Ai.child=t,this.dispatchEvent(Ai),Ai.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Qu),to.child=t,this.dispatchEvent(to),to.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Pn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Pn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Pn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(bc),Ai.child=t,this.dispatchEvent(Ai),Ai.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ls,t,Zu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ls,Ju,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const u=c[l];s(t.shapes,u)}else s(t.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(s(t.materials,this.material[c]));i.material=a}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];i.animations.push(s(t.animations,c))}}if(e){const a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=i,n;function o(a){const c=[];for(const l in a){const h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}fe.DEFAULT_UP=new E(0,1,0);fe.DEFAULT_MATRIX_AUTO_UPDATE=!0;fe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const ln=new E,In=new E,eo=new E,Ln=new E,Ri=new E,Ci=new E,Sc=new E,no=new E,io=new E,so=new E,ro=new Jt,oo=new Jt,ao=new Jt;class sn{constructor(t=new E,e=new E,n=new E){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),ln.subVectors(t,e),i.cross(ln);const s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(t,e,n,i,s){ln.subVectors(i,e),In.subVectors(n,e),eo.subVectors(t,e);const o=ln.dot(ln),a=ln.dot(In),c=ln.dot(eo),l=In.dot(In),h=In.dot(eo),u=o*l-a*a;if(u===0)return s.set(0,0,0),null;const d=1/u,f=(l*c-a*h)*d,g=(o*h-a*c)*d;return s.set(1-f-g,g,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Ln)===null?!1:Ln.x>=0&&Ln.y>=0&&Ln.x+Ln.y<=1}static getInterpolation(t,e,n,i,s,o,a,c){return this.getBarycoord(t,e,n,i,Ln)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,Ln.x),c.addScaledVector(o,Ln.y),c.addScaledVector(a,Ln.z),c)}static getInterpolatedAttribute(t,e,n,i,s,o){return ro.setScalar(0),oo.setScalar(0),ao.setScalar(0),ro.fromBufferAttribute(t,e),oo.fromBufferAttribute(t,n),ao.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(ro,s.x),o.addScaledVector(oo,s.y),o.addScaledVector(ao,s.z),o}static isFrontFacing(t,e,n,i){return ln.subVectors(n,e),In.subVectors(t,e),ln.cross(In).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ln.subVectors(this.c,this.b),In.subVectors(this.a,this.b),ln.cross(In).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return sn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return sn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,s){return sn.getInterpolation(t,this.a,this.b,this.c,e,n,i,s)}containsPoint(t){return sn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return sn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,s=this.c;let o,a;Ri.subVectors(i,n),Ci.subVectors(s,n),no.subVectors(t,n);const c=Ri.dot(no),l=Ci.dot(no);if(c<=0&&l<=0)return e.copy(n);io.subVectors(t,i);const h=Ri.dot(io),u=Ci.dot(io);if(h>=0&&u<=h)return e.copy(i);const d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector(Ri,o);so.subVectors(t,s);const f=Ri.dot(so),g=Ci.dot(so);if(g>=0&&f<=g)return e.copy(s);const _=f*l-c*g;if(_<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(n).addScaledVector(Ci,a);const m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return Sc.subVectors(s,i),a=(u-h)/(u-h+(f-g)),e.copy(i).addScaledVector(Sc,a);const p=1/(m+_+d);return o=_*p,a=d*p,e.copy(n).addScaledVector(Ri,o).addScaledVector(Ci,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const th={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Xn={h:0,s:0,l:0},$s={h:0,s:0,l:0};function co(r,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?r+(t-r)*6*e:e<1/2?t:e<2/3?r+(t-r)*6*(2/3-e):r}class yt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=we){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,jt.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=jt.workingColorSpace){return this.r=t,this.g=e,this.b=n,jt.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=jt.workingColorSpace){if(t=Oa(t,1),e=Xt(e,0,1),n=Xt(n,0,1),e===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+e):n+e-n*e,o=2*n-s;this.r=co(o,s,t+1/3),this.g=co(o,s,t),this.b=co(o,s,t-1/3)}return jt.colorSpaceToWorking(this,i),this}setStyle(t,e=we){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=i[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=we){const n=th[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Bn(t.r),this.g=Bn(t.g),this.b=Bn(t.b),this}copyLinearToSRGB(t){return this.r=Gi(t.r),this.g=Gi(t.g),this.b=Gi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=we){return jt.workingToColorSpace(Ne.copy(this),t),Math.round(Xt(Ne.r*255,0,255))*65536+Math.round(Xt(Ne.g*255,0,255))*256+Math.round(Xt(Ne.b*255,0,255))}getHexString(t=we){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=jt.workingColorSpace){jt.workingToColorSpace(Ne.copy(this),e);const n=Ne.r,i=Ne.g,s=Ne.b,o=Math.max(n,i,s),a=Math.min(n,i,s);let c,l;const h=(a+o)/2;if(a===o)c=0,l=0;else{const u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(i-s)/u+(i<s?6:0);break;case i:c=(s-n)/u+2;break;case s:c=(n-i)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=jt.workingColorSpace){return jt.workingToColorSpace(Ne.copy(this),e),t.r=Ne.r,t.g=Ne.g,t.b=Ne.b,t}getStyle(t=we){jt.workingToColorSpace(Ne.copy(this),t);const e=Ne.r,n=Ne.g,i=Ne.b;return t!==we?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Xn),this.setHSL(Xn.h+t,Xn.s+e,Xn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Xn),t.getHSL($s);const n=Ss(Xn.h,$s.h,e),i=Ss(Xn.s,$s.s,e),s=Ss(Xn.l,$s.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ne=new yt;yt.NAMES=th;let td=0;class on extends es{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:td++}),this.uuid=mn(),this.name="",this.type="Material",this.blending=Hi,this.side=kn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Lo,this.blendDst=Do,this.blendEquation=fi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new yt(0,0,0),this.blendAlpha=0,this.depthFunc=Xi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=lc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=yi,this.stencilZFail=yi,this.stencilZPass=yi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Hi&&(n.blending=this.blending),this.side!==kn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Lo&&(n.blendSrc=this.blendSrc),this.blendDst!==Do&&(n.blendDst=this.blendDst),this.blendEquation!==fi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Xi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==lc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==yi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==yi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==yi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){const o=[];for(const a in s){const c=s[a];delete c.metadata,o.push(c)}return o}if(e){const s=i(t.textures),o=i(t.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class Ie extends on{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new yt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gn,this.combine=Ra,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Se=new E,Zs=new It;let ed=0;class Oe{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ed++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=xa,this.updateRanges=[],this.gpuType=pn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Zs.fromBufferAttribute(this,e),Zs.applyMatrix3(t),this.setXY(e,Zs.x,Zs.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.applyMatrix3(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.applyMatrix4(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.applyNormalMatrix(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.transformDirection(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=fn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ie(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=fn(e,this.array)),e}setX(t,e){return this.normalized&&(e=ie(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=fn(e,this.array)),e}setY(t,e){return this.normalized&&(e=ie(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=fn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ie(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=fn(e,this.array)),e}setW(t,e){return this.normalized&&(e=ie(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ie(e,this.array),n=ie(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=ie(e,this.array),n=ie(n,this.array),i=ie(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t*=this.itemSize,this.normalized&&(e=ie(e,this.array),n=ie(n,this.array),i=ie(i,this.array),s=ie(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==xa&&(t.usage=this.usage),t}}class eh extends Oe{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class nh extends Oe{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class te extends Oe{constructor(t,e,n){super(new Float32Array(t),e,n)}}let nd=0;const tn=new kt,lo=new fe,Pi=new E,je=new zn,hs=new zn,Ce=new E;class be extends es{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:nd++}),this.uuid=mn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Jl(t)?nh:eh)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new Vt().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return tn.makeRotationFromQuaternion(t),this.applyMatrix4(tn),this}rotateX(t){return tn.makeRotationX(t),this.applyMatrix4(tn),this}rotateY(t){return tn.makeRotationY(t),this.applyMatrix4(tn),this}rotateZ(t){return tn.makeRotationZ(t),this.applyMatrix4(tn),this}translate(t,e,n){return tn.makeTranslation(t,e,n),this.applyMatrix4(tn),this}scale(t,e,n){return tn.makeScale(t,e,n),this.applyMatrix4(tn),this}lookAt(t){return lo.lookAt(t),lo.updateMatrix(),this.applyMatrix4(lo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Pi).negate(),this.translate(Pi.x,Pi.y,Pi.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let i=0,s=t.length;i<s;i++){const o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new te(n,3))}else{const n=Math.min(t.length,e.count);for(let i=0;i<n;i++){const s=t[i];e.setXYZ(i,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new zn);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new E(-1/0,-1/0,-1/0),new E(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const s=e[n];je.setFromBufferAttribute(s),this.morphTargetsRelative?(Ce.addVectors(this.boundingBox.min,je.min),this.boundingBox.expandByPoint(Ce),Ce.addVectors(this.boundingBox.max,je.max),this.boundingBox.expandByPoint(Ce)):(this.boundingBox.expandByPoint(je.min),this.boundingBox.expandByPoint(je.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Tn);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new E,1/0);return}if(t){const n=this.boundingSphere.center;if(je.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){const a=e[s];hs.setFromBufferAttribute(a),this.morphTargetsRelative?(Ce.addVectors(je.min,hs.min),je.expandByPoint(Ce),Ce.addVectors(je.max,hs.max),je.expandByPoint(Ce)):(je.expandByPoint(hs.min),je.expandByPoint(hs.max))}je.getCenter(n);let i=0;for(let s=0,o=t.count;s<o;s++)Ce.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared(Ce));if(e)for(let s=0,o=e.length;s<o;s++){const a=e[s],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Ce.fromBufferAttribute(a,l),c&&(Pi.fromBufferAttribute(t,l),Ce.add(Pi)),i=Math.max(i,n.distanceToSquared(Ce))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Oe(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let I=0;I<n.count;I++)a[I]=new E,c[I]=new E;const l=new E,h=new E,u=new E,d=new It,f=new It,g=new It,_=new E,m=new E;function p(I,v,x){l.fromBufferAttribute(n,I),h.fromBufferAttribute(n,v),u.fromBufferAttribute(n,x),d.fromBufferAttribute(s,I),f.fromBufferAttribute(s,v),g.fromBufferAttribute(s,x),h.sub(l),u.sub(l),f.sub(d),g.sub(d);const P=1/(f.x*g.y-g.x*f.y);isFinite(P)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(P),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(P),a[I].add(_),a[v].add(_),a[x].add(_),c[I].add(m),c[v].add(m),c[x].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let I=0,v=b.length;I<v;++I){const x=b[I],P=x.start,D=x.count;for(let k=P,H=P+D;k<H;k+=3)p(t.getX(k+0),t.getX(k+1),t.getX(k+2))}const T=new E,y=new E,A=new E,w=new E;function R(I){A.fromBufferAttribute(i,I),w.copy(A);const v=a[I];T.copy(v),T.sub(A.multiplyScalar(A.dot(v))).normalize(),y.crossVectors(w,v);const P=y.dot(c[I])<0?-1:1;o.setXYZW(I,T.x,T.y,T.z,P)}for(let I=0,v=b.length;I<v;++I){const x=b[I],P=x.start,D=x.count;for(let k=P,H=P+D;k<H;k+=3)R(t.getX(k+0)),R(t.getX(k+1)),R(t.getX(k+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Oe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const i=new E,s=new E,o=new E,a=new E,c=new E,l=new E,h=new E,u=new E;if(t)for(let d=0,f=t.count;d<f;d+=3){const g=t.getX(d+0),_=t.getX(d+1),m=t.getX(d+2);i.fromBufferAttribute(e,g),s.fromBufferAttribute(e,_),o.fromBufferAttribute(e,m),h.subVectors(o,s),u.subVectors(i,s),h.cross(u),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,m),a.add(h),c.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,f=e.count;d<f;d+=3)i.fromBufferAttribute(e,d+0),s.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,s),u.subVectors(i,s),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ce.fromBufferAttribute(t,e),Ce.normalize(),t.setXYZ(e,Ce.x,Ce.y,Ce.z)}toNonIndexed(){function t(a,c){const l=a.array,h=a.itemSize,u=a.normalized,d=new l.constructor(c.length*h);let f=0,g=0;for(let _=0,m=c.length;_<m;_++){a.isInterleavedBufferAttribute?f=c[_]*a.data.stride+a.offset:f=c[_]*h;for(let p=0;p<h;p++)d[g++]=l[f++]}return new Oe(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new be,n=this.index.array,i=this.attributes;for(const a in i){const c=i[a],l=t(c,n);e.setAttribute(a,l)}const s=this.morphAttributes;for(const a in s){const c=[],l=s[a];for(let h=0,u=l.length;h<u;h++){const d=l[h],f=t(d,n);c.push(f)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const i={};let s=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){const f=l[u];h.push(f.toJSON(t.data))}h.length>0&&(i[c]=h,s=!0)}s&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const i=t.attributes;for(const l in i){const h=i[l];this.setAttribute(l,h.clone(e))}const s=t.morphAttributes;for(const l in s){const h=[],u=s[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let l=0,h=o.length;l<h;l++){const u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const wc=new kt,oi=new ks,Js=new Tn,Tc=new E,Qs=new E,tr=new E,er=new E,ho=new E,nr=new E,Ec=new E,ir=new E;class U extends fe{constructor(t=new be,e=new Ie){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){const a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const a=this.morphTargetInfluences;if(s&&a){nr.set(0,0,0);for(let c=0,l=s.length;c<l;c++){const h=a[c],u=s[c];h!==0&&(ho.fromBufferAttribute(u,t),o?nr.addScaledVector(ho,h):nr.addScaledVector(ho.sub(e),h))}e.add(nr)}return e}raycast(t,e){const n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Js.copy(n.boundingSphere),Js.applyMatrix4(s),oi.copy(t.ray).recast(t.near),!(Js.containsPoint(oi.origin)===!1&&(oi.intersectSphere(Js,Tc)===null||oi.origin.distanceToSquared(Tc)>(t.far-t.near)**2))&&(wc.copy(s).invert(),oi.copy(t.ray).applyMatrix4(wc),!(n.boundingBox!==null&&oi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,oi)))}_computeIntersections(t,e,n){let i;const s=this.geometry,o=this.material,a=s.index,c=s.attributes.position,l=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,d=s.groups,f=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){const m=d[g],p=o[m.materialIndex],b=Math.max(m.start,f.start),T=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let y=b,A=T;y<A;y+=3){const w=a.getX(y),R=a.getX(y+1),I=a.getX(y+2);i=sr(this,p,t,n,l,h,u,w,R,I),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const g=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){const b=a.getX(m),T=a.getX(m+1),y=a.getX(m+2);i=sr(this,o,t,n,l,h,u,b,T,y),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){const m=d[g],p=o[m.materialIndex],b=Math.max(m.start,f.start),T=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let y=b,A=T;y<A;y+=3){const w=y,R=y+1,I=y+2;i=sr(this,p,t,n,l,h,u,w,R,I),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const g=Math.max(0,f.start),_=Math.min(c.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){const b=m,T=m+1,y=m+2;i=sr(this,o,t,n,l,h,u,b,T,y),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}}function id(r,t,e,n,i,s,o,a){let c;if(t.side===Xe?c=n.intersectTriangle(o,s,i,!0,a):c=n.intersectTriangle(i,s,o,t.side===kn,a),c===null)return null;ir.copy(a),ir.applyMatrix4(r.matrixWorld);const l=e.ray.origin.distanceTo(ir);return l<e.near||l>e.far?null:{distance:l,point:ir.clone(),object:r}}function sr(r,t,e,n,i,s,o,a,c,l){r.getVertexPosition(a,Qs),r.getVertexPosition(c,tr),r.getVertexPosition(l,er);const h=id(r,t,e,n,Qs,tr,er,Ec);if(h){const u=new E;sn.getBarycoord(Ec,Qs,tr,er,u),i&&(h.uv=sn.getInterpolatedAttribute(i,a,c,l,u,new It)),s&&(h.uv1=sn.getInterpolatedAttribute(s,a,c,l,u,new It)),o&&(h.normal=sn.getInterpolatedAttribute(o,a,c,l,u,new E),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a,b:c,c:l,normal:new E,materialIndex:0};sn.getNormal(Qs,tr,er,d.normal),h.face=d,h.barycoord=u}return h}class Q extends be{constructor(t=1,e=1,n=1,i=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:s,depthSegments:o};const a=this;i=Math.floor(i),s=Math.floor(s),o=Math.floor(o);const c=[],l=[],h=[],u=[];let d=0,f=0;g("z","y","x",-1,-1,n,e,t,o,s,0),g("z","y","x",1,-1,n,e,-t,o,s,1),g("x","z","y",1,1,t,n,e,i,o,2),g("x","z","y",1,-1,t,n,-e,i,o,3),g("x","y","z",1,-1,t,e,n,i,s,4),g("x","y","z",-1,-1,t,e,-n,i,s,5),this.setIndex(c),this.setAttribute("position",new te(l,3)),this.setAttribute("normal",new te(h,3)),this.setAttribute("uv",new te(u,2));function g(_,m,p,b,T,y,A,w,R,I,v){const x=y/R,P=A/I,D=y/2,k=A/2,H=w/2,G=R+1,q=I+1;let Z=0,W=0;const ct=new E;for(let dt=0;dt<q;dt++){const Et=dt*P-k;for(let Wt=0;Wt<G;Wt++){const he=Wt*x-D;ct[_]=he*b,ct[m]=Et*T,ct[p]=H,l.push(ct.x,ct.y,ct.z),ct[_]=0,ct[m]=0,ct[p]=w>0?1:-1,h.push(ct.x,ct.y,ct.z),u.push(Wt/R),u.push(1-dt/I),Z+=1}}for(let dt=0;dt<I;dt++)for(let Et=0;Et<R;Et++){const Wt=d+Et+G*dt,he=d+Et+G*(dt+1),pe=d+(Et+1)+G*(dt+1),ee=d+(Et+1)+G*dt;c.push(Wt,he,ee),c.push(he,pe,ee),W+=6}a.addGroup(f,W,v),f+=W,d+=Z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Q(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function $i(r){const t={};for(const e in r){t[e]={};for(const n in r[e]){const i=r[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function ze(r){const t={};for(let e=0;e<r.length;e++){const n=$i(r[e]);for(const i in n)t[i]=n[i]}return t}function sd(r){const t=[];for(let e=0;e<r.length;e++)t.push(r[e].clone());return t}function ih(r){const t=r.getRenderTarget();return t===null?r.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:jt.workingColorSpace}const rd={clone:$i,merge:ze};var od=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ad=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ti extends on{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=od,this.fragmentShader=ad,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=$i(t.uniforms),this.uniformsGroups=sd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class sh extends fe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new kt,this.projectionMatrix=new kt,this.projectionMatrixInverse=new kt,this.coordinateSystem=Sn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const qn=new E,Ac=new It,Rc=new It;class Ve extends sh{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=ji*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(bs*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ji*2*Math.atan(Math.tan(bs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){qn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(qn.x,qn.y).multiplyScalar(-t/qn.z),qn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(qn.x,qn.y).multiplyScalar(-t/qn.z)}getViewSize(t,e){return this.getViewBounds(t,Ac,Rc),e.subVectors(Rc,Ac)}setViewOffset(t,e,n,i,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(bs*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,s=-.5*i;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;s+=o.offsetX*i/c,e-=o.offsetY*n/l,i*=o.width/c,n*=o.height/l}const a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Ii=-90,Li=1;class cd extends fe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new Ve(Ii,Li,t,e);i.layers=this.layers,this.add(i);const s=new Ve(Ii,Li,t,e);s.layers=this.layers,this.add(s);const o=new Ve(Ii,Li,t,e);o.layers=this.layers,this.add(o);const a=new Ve(Ii,Li,t,e);a.layers=this.layers,this.add(a);const c=new Ve(Ii,Li,t,e);c.layers=this.layers,this.add(c);const l=new Ve(Ii,Li,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,s,o,a,c]=e;for(const l of e)this.remove(l);if(t===Sn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Pr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,c,l,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,s),t.setRenderTarget(n,1,i),t.render(e,o),t.setRenderTarget(n,2,i),t.render(e,a),t.setRenderTarget(n,3,i),t.render(e,c),t.setRenderTarget(n,4,i),t.render(e,l),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class rh extends Te{constructor(t=[],e=qi,n,i,s,o,a,c,l,h){super(t,e,n,i,s,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class ld extends gi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new rh(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},i=new Q(5,5,5),s=new ti({name:"CubemapFromEquirect",uniforms:$i(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Xe,blending:Zn});s.uniforms.tEquirect.value=e;const o=new U(i,s),a=e.minFilter;return e.minFilter===Un&&(e.minFilter=Ze),new cd(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){const s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(s)}}class tt extends fe{constructor(){super(),this.isGroup=!0,this.type="Group"}}const hd={type:"move"};class uo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new tt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new tt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new E,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new E),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new tt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new E,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new E),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,s=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(const _ of t.hand.values()){const m=e.getJointPose(_,n),p=this._getHandJoint(l,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;l.inputState.pinching&&d>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(hd)))}return a!==null&&(a.visible=i!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new tt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class Or{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new yt(t),this.near=e,this.far=n}clone(){return new Or(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class oh extends fe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new gn,this.environmentIntensity=1,this.environmentRotation=new gn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class ah{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=xa,this.updateRanges=[],this.version=0,this.uuid=mn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,s=this.stride;i<s;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=mn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=mn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const ke=new E;class Us{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.applyMatrix4(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.applyNormalMatrix(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.transformDirection(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=fn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ie(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=ie(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ie(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ie(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ie(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=fn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=fn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=fn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=fn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=ie(e,this.array),n=ie(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=ie(e,this.array),n=ie(n,this.array),i=ie(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=ie(e,this.array),n=ie(n,this.array),i=ie(i,this.array),s=ie(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=s,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[i+s])}return new Oe(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Us(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Fs extends on{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new yt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Di;const us=new E,Ni=new E,Ui=new E,Fi=new It,ds=new It,ch=new kt,rr=new E,fs=new E,or=new E,Cc=new It,fo=new It,Pc=new It;class Ir extends fe{constructor(t=new Fs){if(super(),this.isSprite=!0,this.type="Sprite",Di===void 0){Di=new be;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new ah(e,5);Di.setIndex([0,1,2,0,2,3]),Di.setAttribute("position",new Us(n,3,0,!1)),Di.setAttribute("uv",new Us(n,2,3,!1))}this.geometry=Di,this.material=t,this.center=new It(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ni.setFromMatrixScale(this.matrixWorld),ch.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Ui.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ni.multiplyScalar(-Ui.z);const n=this.material.rotation;let i,s;n!==0&&(s=Math.cos(n),i=Math.sin(n));const o=this.center;ar(rr.set(-.5,-.5,0),Ui,o,Ni,i,s),ar(fs.set(.5,-.5,0),Ui,o,Ni,i,s),ar(or.set(.5,.5,0),Ui,o,Ni,i,s),Cc.set(0,0),fo.set(1,0),Pc.set(1,1);let a=t.ray.intersectTriangle(rr,fs,or,!1,us);if(a===null&&(ar(fs.set(-.5,.5,0),Ui,o,Ni,i,s),fo.set(0,1),a=t.ray.intersectTriangle(rr,or,fs,!1,us),a===null))return;const c=t.ray.origin.distanceTo(us);c<t.near||c>t.far||e.push({distance:c,point:us.clone(),uv:sn.getInterpolation(us,rr,fs,or,Cc,fo,Pc,new It),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function ar(r,t,e,n,i,s){Fi.subVectors(r,e).addScalar(.5).multiply(n),i!==void 0?(ds.x=s*Fi.x-i*Fi.y,ds.y=i*Fi.x+s*Fi.y):ds.copy(Fi),r.copy(t),r.x+=ds.x,r.y+=ds.y,r.applyMatrix4(ch)}const Ic=new E,Lc=new Jt,Dc=new Jt,ud=new E,Nc=new kt,cr=new E,po=new Tn,Uc=new kt,mo=new ks;class dd extends U{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=rc,this.bindMatrix=new kt,this.bindMatrixInverse=new kt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const t=this.geometry;this.boundingBox===null&&(this.boundingBox=new zn),this.boundingBox.makeEmpty();const e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,cr),this.boundingBox.expandByPoint(cr)}computeBoundingSphere(){const t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Tn),this.boundingSphere.makeEmpty();const e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,cr),this.boundingSphere.expandByPoint(cr)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){const n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),po.copy(this.boundingSphere),po.applyMatrix4(i),t.ray.intersectsSphere(po)!==!1&&(Uc.copy(i).invert(),mo.copy(t.ray).applyMatrix4(Uc),!(this.boundingBox!==null&&mo.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,mo)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const t=new Jt,e=this.geometry.attributes.skinWeight;for(let n=0,i=e.count;n<i;n++){t.fromBufferAttribute(e,n);const s=1/t.manhattanLength();s!==1/0?t.multiplyScalar(s):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===rc?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===hu?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){const n=this.skeleton,i=this.geometry;Lc.fromBufferAttribute(i.attributes.skinIndex,t),Dc.fromBufferAttribute(i.attributes.skinWeight,t),Ic.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let s=0;s<4;s++){const o=Dc.getComponent(s);if(o!==0){const a=Lc.getComponent(s);Nc.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),e.addScaledVector(ud.copy(Ic).applyMatrix4(Nc),o)}}return e.applyMatrix4(this.bindMatrixInverse)}}class lh extends fe{constructor(){super(),this.isBone=!0,this.type="Bone"}}class hh extends Te{constructor(t=null,e=1,n=1,i,s,o,a,c,l=He,h=He,u,d){super(null,o,a,c,l,h,i,s,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Fc=new kt,fd=new kt;class za{constructor(t=[],e=[]){this.uuid=mn(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new kt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){const n=new kt;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){const n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){const n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const t=this.bones,e=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let s=0,o=t.length;s<o;s++){const a=t[s]?t[s].matrixWorld:fd;Fc.multiplyMatrices(a,e[s]),Fc.toArray(n,s*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new za(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);const e=new Float32Array(t*t*4);e.set(this.boneMatrices);const n=new hh(e,t,t,rn,pn);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){const i=this.bones[e];if(i.name===t)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,i=t.bones.length;n<i;n++){const s=t.bones[n];let o=e[s];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),o=new lh),this.bones.push(o),this.boneInverses.push(new kt().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){const t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;const e=this.bones,n=this.boneInverses;for(let i=0,s=e.length;i<s;i++){const o=e[i];t.bones.push(o.uuid);const a=n[i];t.boneInverses.push(a.toArray())}return t}}class va extends Oe{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Oi=new kt,Oc=new kt,lr=[],Bc=new zn,pd=new kt,ps=new U,ms=new Tn;class md extends U{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new va(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,pd)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new zn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Oi),Bc.copy(t.boundingBox).applyMatrix4(Oi),this.boundingBox.union(Bc)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Tn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Oi),ms.copy(t.boundingSphere).applyMatrix4(Oi),this.boundingSphere.union(ms)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,o=t*s+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(t,e){const n=this.matrixWorld,i=this.count;if(ps.geometry=this.geometry,ps.material=this.material,ps.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ms.copy(this.boundingSphere),ms.applyMatrix4(n),t.ray.intersectsSphere(ms)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,Oi),Oc.multiplyMatrices(n,Oi),ps.matrixWorld=Oc,ps.raycast(t,lr);for(let o=0,a=lr.length;o<a;o++){const c=lr[o];c.instanceId=s,c.object=this,e.push(c)}lr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new va(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new hh(new Float32Array(i*this.count),i,this.count,La,pn));const s=this.morphTexture.source.data.data;let o=0;for(let l=0;l<n.length;l++)o+=n[l];const a=this.geometry.morphTargetsRelative?1:1-o,c=i*t;s[c]=a,s.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const go=new E,gd=new E,_d=new Vt;class Yn{constructor(t=new E(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=go.subVectors(n,e).cross(gd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(go),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const s=-(t.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||_d.getNormalMatrix(t),i=this.coplanarPoint(go).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ai=new Tn,xd=new It(.5,.5),hr=new E;class Va{constructor(t=new Yn,e=new Yn,n=new Yn,i=new Yn,s=new Yn,o=new Yn){this.planes=[t,e,n,i,s,o]}set(t,e,n,i,s,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Sn,n=!1){const i=this.planes,s=t.elements,o=s[0],a=s[1],c=s[2],l=s[3],h=s[4],u=s[5],d=s[6],f=s[7],g=s[8],_=s[9],m=s[10],p=s[11],b=s[12],T=s[13],y=s[14],A=s[15];if(i[0].setComponents(l-o,f-h,p-g,A-b).normalize(),i[1].setComponents(l+o,f+h,p+g,A+b).normalize(),i[2].setComponents(l+a,f+u,p+_,A+T).normalize(),i[3].setComponents(l-a,f-u,p-_,A-T).normalize(),n)i[4].setComponents(c,d,m,y).normalize(),i[5].setComponents(l-c,f-d,p-m,A-y).normalize();else if(i[4].setComponents(l-c,f-d,p-m,A-y).normalize(),e===Sn)i[5].setComponents(l+c,f+d,p+m,A+y).normalize();else if(e===Pr)i[5].setComponents(c,d,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ai.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ai.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ai)}intersectsSprite(t){ai.center.set(0,0,0);const e=xd.distanceTo(t.center);return ai.radius=.7071067811865476+e,ai.applyMatrix4(t.matrixWorld),this.intersectsSphere(ai)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(hr.x=i.normal.x>0?t.max.x:t.min.x,hr.y=i.normal.y>0?t.max.y:t.min.y,hr.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(hr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Ha extends on{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new yt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Lr=new E,Dr=new E,kc=new kt,gs=new ks,ur=new Tn,_o=new E,zc=new E;class Br extends fe{constructor(t=new be,e=new Ha){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let i=1,s=e.count;i<s;i++)Lr.fromBufferAttribute(e,i-1),Dr.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=Lr.distanceTo(Dr);t.setAttribute("lineDistance",new te(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,s=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ur.copy(n.boundingSphere),ur.applyMatrix4(i),ur.radius+=s,t.ray.intersectsSphere(ur)===!1)return;kc.copy(i).invert(),gs.copy(t.ray).applyMatrix4(kc);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){const f=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let _=f,m=g-1;_<m;_+=l){const p=h.getX(_),b=h.getX(_+1),T=dr(this,t,gs,c,p,b,_);T&&e.push(T)}if(this.isLineLoop){const _=h.getX(g-1),m=h.getX(f),p=dr(this,t,gs,c,_,m,g-1);p&&e.push(p)}}else{const f=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let _=f,m=g-1;_<m;_+=l){const p=dr(this,t,gs,c,_,_+1,_);p&&e.push(p)}if(this.isLineLoop){const _=dr(this,t,gs,c,g-1,f,g-1);_&&e.push(_)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){const a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function dr(r,t,e,n,i,s,o){const a=r.geometry.attributes.position;if(Lr.fromBufferAttribute(a,i),Dr.fromBufferAttribute(a,s),e.distanceSqToSegment(Lr,Dr,_o,zc)>n)return;_o.applyMatrix4(r.matrixWorld);const l=t.ray.origin.distanceTo(_o);if(!(l<t.near||l>t.far))return{distance:l,point:zc.clone().applyMatrix4(r.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:r}}const Vc=new E,Hc=new E;class vd extends Br{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let i=0,s=e.count;i<s;i+=2)Vc.fromBufferAttribute(e,i),Hc.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Vc.distanceTo(Hc);t.setAttribute("lineDistance",new te(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class yd extends Br{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}}class Nr extends on{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new yt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Gc=new kt,ya=new ks,fr=new Tn,pr=new E;class Ma extends fe{constructor(t=new be,e=new Nr){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,s=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),fr.copy(n.boundingSphere),fr.applyMatrix4(i),fr.radius+=s,t.ray.intersectsSphere(fr)===!1)return;Gc.copy(i).invert(),ya.copy(t.ray).applyMatrix4(Gc);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){const d=Math.max(0,o.start),f=Math.min(l.count,o.start+o.count);for(let g=d,_=f;g<_;g++){const m=l.getX(g);pr.fromBufferAttribute(u,m),Wc(pr,m,c,i,t,e,this)}}else{const d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let g=d,_=f;g<_;g++)pr.fromBufferAttribute(u,g),Wc(pr,g,c,i,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){const a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function Wc(r,t,e,n,i,s,o){const a=ya.distanceSqToPoint(r);if(a<e){const c=new E;ya.closestPointToPoint(r,c),c.applyMatrix4(n);const l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;s.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class kr extends Te{constructor(t,e,n,i,s,o,a,c,l){super(t,e,n,i,s,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class uh extends Te{constructor(t,e,n=mi,i,s,o,a=He,c=He,l,h=Cs,u=1){if(h!==Cs&&h!==Ps)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:t,height:e,depth:u};super(d,i,s,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ba(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class dh extends Te{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Pe extends be{constructor(t=1,e=1,n=4,i=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:i,heightSegments:s},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),s=Math.max(1,Math.floor(s));const o=[],a=[],c=[],l=[],h=e/2,u=Math.PI/2*t,d=e,f=2*u+d,g=n*2+s,_=i+1,m=new E,p=new E;for(let b=0;b<=g;b++){let T=0,y=0,A=0,w=0;if(b<=n){const v=b/n,x=v*Math.PI/2;y=-h-t*Math.cos(x),A=t*Math.sin(x),w=-t*Math.cos(x),T=v*u}else if(b<=n+s){const v=(b-n)/s;y=-h+v*e,A=t,w=0,T=u+v*d}else{const v=(b-n-s)/n,x=v*Math.PI/2;y=h+t*Math.sin(x),A=t*Math.cos(x),w=t*Math.sin(x),T=u+d+v*u}const R=Math.max(0,Math.min(1,T/f));let I=0;b===0?I=.5/i:b===g&&(I=-.5/i);for(let v=0;v<=i;v++){const x=v/i,P=x*Math.PI*2,D=Math.sin(P),k=Math.cos(P);p.x=-A*k,p.y=y,p.z=A*D,a.push(p.x,p.y,p.z),m.set(-A*k,w,A*D),m.normalize(),c.push(m.x,m.y,m.z),l.push(x+I,R)}if(b>0){const v=(b-1)*_;for(let x=0;x<i;x++){const P=v+x,D=v+x+1,k=b*_+x,H=b*_+x+1;o.push(P,D,k),o.push(D,H,k)}}}this.setIndex(o),this.setAttribute("position",new te(a,3)),this.setAttribute("normal",new te(c,3)),this.setAttribute("uv",new te(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Pe(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}}class Os extends be{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);const s=[],o=[],a=[],c=[],l=new E,h=new It;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){const f=n+u/e*i;l.x=t*Math.cos(f),l.y=t*Math.sin(f),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new te(o,3)),this.setAttribute("normal",new te(a,3)),this.setAttribute("uv",new te(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Os(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Ct extends be{constructor(t=1,e=1,n=1,i=32,s=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:c};const l=this;i=Math.floor(i),s=Math.floor(s);const h=[],u=[],d=[],f=[];let g=0;const _=[],m=n/2;let p=0;b(),o===!1&&(t>0&&T(!0),e>0&&T(!1)),this.setIndex(h),this.setAttribute("position",new te(u,3)),this.setAttribute("normal",new te(d,3)),this.setAttribute("uv",new te(f,2));function b(){const y=new E,A=new E;let w=0;const R=(e-t)/n;for(let I=0;I<=s;I++){const v=[],x=I/s,P=x*(e-t)+t;for(let D=0;D<=i;D++){const k=D/i,H=k*c+a,G=Math.sin(H),q=Math.cos(H);A.x=P*G,A.y=-x*n+m,A.z=P*q,u.push(A.x,A.y,A.z),y.set(G,R,q).normalize(),d.push(y.x,y.y,y.z),f.push(k,1-x),v.push(g++)}_.push(v)}for(let I=0;I<i;I++)for(let v=0;v<s;v++){const x=_[v][I],P=_[v+1][I],D=_[v+1][I+1],k=_[v][I+1];(t>0||v!==0)&&(h.push(x,P,k),w+=3),(e>0||v!==s-1)&&(h.push(P,D,k),w+=3)}l.addGroup(p,w,0),p+=w}function T(y){const A=g,w=new It,R=new E;let I=0;const v=y===!0?t:e,x=y===!0?1:-1;for(let D=1;D<=i;D++)u.push(0,m*x,0),d.push(0,x,0),f.push(.5,.5),g++;const P=g;for(let D=0;D<=i;D++){const H=D/i*c+a,G=Math.cos(H),q=Math.sin(H);R.x=v*q,R.y=m*x,R.z=v*G,u.push(R.x,R.y,R.z),d.push(0,x,0),w.x=G*.5+.5,w.y=q*.5*x+.5,f.push(w.x,w.y),g++}for(let D=0;D<i;D++){const k=A+D,H=P+D;y===!0?h.push(H,H+1,k):h.push(H+1,H,k),I+=3}l.addGroup(p,I,y===!0?1:2),p+=I}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ct(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Fe extends Ct{constructor(t=1,e=1,n=32,i=1,s=!1,o=0,a=Math.PI*2){super(0,t,e,n,i,s,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(t){return new Fe(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Ga extends be{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};const s=[],o=[];a(i),l(n),h(),this.setAttribute("position",new te(s,3)),this.setAttribute("normal",new te(s.slice(),3)),this.setAttribute("uv",new te(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(b){const T=new E,y=new E,A=new E;for(let w=0;w<e.length;w+=3)f(e[w+0],T),f(e[w+1],y),f(e[w+2],A),c(T,y,A,b)}function c(b,T,y,A){const w=A+1,R=[];for(let I=0;I<=w;I++){R[I]=[];const v=b.clone().lerp(y,I/w),x=T.clone().lerp(y,I/w),P=w-I;for(let D=0;D<=P;D++)D===0&&I===w?R[I][D]=v:R[I][D]=v.clone().lerp(x,D/P)}for(let I=0;I<w;I++)for(let v=0;v<2*(w-I)-1;v++){const x=Math.floor(v/2);v%2===0?(d(R[I][x+1]),d(R[I+1][x]),d(R[I][x])):(d(R[I][x+1]),d(R[I+1][x+1]),d(R[I+1][x]))}}function l(b){const T=new E;for(let y=0;y<s.length;y+=3)T.x=s[y+0],T.y=s[y+1],T.z=s[y+2],T.normalize().multiplyScalar(b),s[y+0]=T.x,s[y+1]=T.y,s[y+2]=T.z}function h(){const b=new E;for(let T=0;T<s.length;T+=3){b.x=s[T+0],b.y=s[T+1],b.z=s[T+2];const y=m(b)/2/Math.PI+.5,A=p(b)/Math.PI+.5;o.push(y,1-A)}g(),u()}function u(){for(let b=0;b<o.length;b+=6){const T=o[b+0],y=o[b+2],A=o[b+4],w=Math.max(T,y,A),R=Math.min(T,y,A);w>.9&&R<.1&&(T<.2&&(o[b+0]+=1),y<.2&&(o[b+2]+=1),A<.2&&(o[b+4]+=1))}}function d(b){s.push(b.x,b.y,b.z)}function f(b,T){const y=b*3;T.x=t[y+0],T.y=t[y+1],T.z=t[y+2]}function g(){const b=new E,T=new E,y=new E,A=new E,w=new It,R=new It,I=new It;for(let v=0,x=0;v<s.length;v+=9,x+=6){b.set(s[v+0],s[v+1],s[v+2]),T.set(s[v+3],s[v+4],s[v+5]),y.set(s[v+6],s[v+7],s[v+8]),w.set(o[x+0],o[x+1]),R.set(o[x+2],o[x+3]),I.set(o[x+4],o[x+5]),A.copy(b).add(T).add(y).divideScalar(3);const P=m(A);_(w,x+0,b,P),_(R,x+2,T,P),_(I,x+4,y,P)}}function _(b,T,y,A){A<0&&b.x===1&&(o[T]=b.x-1),y.x===0&&y.z===0&&(o[T]=A/2/Math.PI+.5)}function m(b){return Math.atan2(b.z,-b.x)}function p(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ga(t.vertices,t.indices,t.radius,t.details)}}class _i extends Ga{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=1/n,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new _i(t.radius,t.detail)}}class xi extends be{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const s=t/2,o=e/2,a=Math.floor(n),c=Math.floor(i),l=a+1,h=c+1,u=t/a,d=e/c,f=[],g=[],_=[],m=[];for(let p=0;p<h;p++){const b=p*d-o;for(let T=0;T<l;T++){const y=T*u-s;g.push(y,-b,0),_.push(0,0,1),m.push(T/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let b=0;b<a;b++){const T=b+l*p,y=b+l*(p+1),A=b+1+l*(p+1),w=b+1+l*p;f.push(T,y,w),f.push(y,A,w)}this.setIndex(f),this.setAttribute("position",new te(g,3)),this.setAttribute("normal",new te(_,3)),this.setAttribute("uv",new te(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new xi(t.width,t.height,t.widthSegments,t.heightSegments)}}class Zi extends be{constructor(t=.5,e=1,n=32,i=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:s,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);const a=[],c=[],l=[],h=[];let u=t;const d=(e-t)/i,f=new E,g=new It;for(let _=0;_<=i;_++){for(let m=0;m<=n;m++){const p=s+m/n*o;f.x=u*Math.cos(p),f.y=u*Math.sin(p),c.push(f.x,f.y,f.z),l.push(0,0,1),g.x=(f.x/e+1)/2,g.y=(f.y/e+1)/2,h.push(g.x,g.y)}u+=d}for(let _=0;_<i;_++){const m=_*(n+1);for(let p=0;p<n;p++){const b=p+m,T=b,y=b+n+1,A=b+n+2,w=b+1;a.push(T,y,w),a.push(y,A,w)}}this.setIndex(a),this.setAttribute("position",new te(c,3)),this.setAttribute("normal",new te(l,3)),this.setAttribute("uv",new te(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Zi(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Rt extends be{constructor(t=1,e=32,n=16,i=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:s,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(o+a,Math.PI);let l=0;const h=[],u=new E,d=new E,f=[],g=[],_=[],m=[];for(let p=0;p<=n;p++){const b=[],T=p/n;let y=0;p===0&&o===0?y=.5/e:p===n&&c===Math.PI&&(y=-.5/e);for(let A=0;A<=e;A++){const w=A/e;u.x=-t*Math.cos(i+w*s)*Math.sin(o+T*a),u.y=t*Math.cos(o+T*a),u.z=t*Math.sin(i+w*s)*Math.sin(o+T*a),g.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),m.push(w+y,1-T),b.push(l++)}h.push(b)}for(let p=0;p<n;p++)for(let b=0;b<e;b++){const T=h[p][b+1],y=h[p][b],A=h[p+1][b],w=h[p+1][b+1];(p!==0||o>0)&&f.push(T,y,w),(p!==n-1||c<Math.PI)&&f.push(y,A,w)}this.setIndex(f),this.setAttribute("position",new te(g,3)),this.setAttribute("normal",new te(_,3)),this.setAttribute("uv",new te(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Rt(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class bn extends be{constructor(t=1,e=.4,n=12,i=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:s},n=Math.floor(n),i=Math.floor(i);const o=[],a=[],c=[],l=[],h=new E,u=new E,d=new E;for(let f=0;f<=n;f++)for(let g=0;g<=i;g++){const _=g/i*s,m=f/n*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(_),u.y=(t+e*Math.cos(m))*Math.sin(_),u.z=e*Math.sin(m),a.push(u.x,u.y,u.z),h.x=t*Math.cos(_),h.y=t*Math.sin(_),d.subVectors(u,h).normalize(),c.push(d.x,d.y,d.z),l.push(g/i),l.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=i;g++){const _=(i+1)*f+g-1,m=(i+1)*(f-1)+g-1,p=(i+1)*(f-1)+g,b=(i+1)*f+g;o.push(_,m,b),o.push(m,p,b)}this.setIndex(o),this.setAttribute("position",new te(a,3)),this.setAttribute("normal",new te(c,3)),this.setAttribute("uv",new te(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new bn(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Qt extends on{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new yt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new yt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Fa,this.normalScale=new It(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class En extends Qt{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new It(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Xt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new yt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new yt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new yt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class Md extends on{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new yt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new yt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Fa,this.normalScale=new It(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gn,this.combine=Ra,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class bd extends on{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=fu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Sd extends on{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}function mr(r,t){return!r||r.constructor===t?r:typeof t.BYTES_PER_ELEMENT=="number"?new t(r):Array.prototype.slice.call(r)}function wd(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function Td(r){function t(i,s){return r[i]-r[s]}const e=r.length,n=new Array(e);for(let i=0;i!==e;++i)n[i]=i;return n.sort(t),n}function Xc(r,t,e){const n=r.length,i=new r.constructor(n);for(let s=0,o=0;o!==n;++s){const a=e[s]*t;for(let c=0;c!==t;++c)i[o++]=r[a+c]}return i}function fh(r,t,e,n){let i=1,s=r[0];for(;s!==void 0&&s[n]===void 0;)s=r[i++];if(s===void 0)return;let o=s[n];if(o!==void 0)if(Array.isArray(o))do o=s[n],o!==void 0&&(t.push(s.time),e.push(...o)),s=r[i++];while(s!==void 0);else if(o.toArray!==void 0)do o=s[n],o!==void 0&&(t.push(s.time),o.toArray(e,e.length)),s=r[i++];while(s!==void 0);else do o=s[n],o!==void 0&&(t.push(s.time),e.push(o)),s=r[i++];while(s!==void 0)}class zs{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){const e=this.parameterPositions;let n=this._cachedIndex,i=e[n],s=e[n-1];n:{t:{let o;e:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=e[++n],t<i)break t}o=e.length;break e}if(!(t>=s)){const a=e[1];t<a&&(n=2,s=a);for(let c=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=s,s=e[--n-1],t>=s)break t}o=n,n=0;break e}break n}for(;n<o;){const a=n+o>>>1;t<e[a]?o=a:n=a+1}if(i=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){const e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=t*i;for(let o=0;o!==i;++o)e[o]=n[s+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class Ed extends zs{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:oc,endingEnd:oc}}intervalChanged_(t,e,n){const i=this.parameterPositions;let s=t-2,o=t+1,a=i[s],c=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case ac:s=t,a=2*e-n;break;case cc:s=i.length-2,a=e+i[s]-i[s+1];break;default:s=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case ac:o=t,c=2*n-e;break;case cc:o=1,c=n+i[1]-i[0];break;default:o=t-1,c=e}const l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=s*h,this._offsetNext=o*h}interpolate_(t,e,n,i){const s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-e)/(i-e),_=g*g,m=_*g,p=-d*m+2*d*_-d*g,b=(1+d)*m+(-1.5-2*d)*_+(-.5+d)*g+1,T=(-1-f)*m+(1.5+f)*_+.5*g,y=f*m-f*_;for(let A=0;A!==a;++A)s[A]=p*o[h+A]+b*o[l+A]+T*o[c+A]+y*o[u+A];return s}}class Ad extends zs{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){const s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(n-e)/(i-e),u=1-h;for(let d=0;d!==a;++d)s[d]=o[l+d]*u+o[c+d]*h;return s}}class Rd extends zs{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}}class xn{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=mr(e,this.TimeBufferType),this.values=mr(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){const e=t.constructor;let n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:mr(t.times,Array),values:mr(t.values,Array)};const i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Rd(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ad(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ed(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Is:e=this.InterpolantFactoryMethodDiscrete;break;case Ls:e=this.InterpolantFactoryMethodLinear;break;case Wr:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Is;case this.InterpolantFactoryMethodLinear:return Ls;case this.InterpolantFactoryMethodSmooth:return Wr}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){const e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){const e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){const n=this.times,i=n.length;let s=0,o=i-1;for(;s!==i&&n[s]<t;)++s;for(;o!==-1&&n[o]>e;)--o;if(++o,s!==0||o!==i){s>=o&&(o=Math.max(o,1),s=o-1);const a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let t=!0;const e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);const n=this.times,i=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==s;a++){const c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(i!==void 0&&wd(i))for(let a=0,c=i.length;a!==c;++a){const l=i[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){const t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Wr,s=t.length-1;let o=1;for(let a=1;a<s;++a){let c=!1;const l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(i)c=!0;else{const u=a*n,d=u-n,f=u+n;for(let g=0;g!==n;++g){const _=e[u+g];if(_!==e[d+g]||_!==e[f+g]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];const u=a*n,d=o*n;for(let f=0;f!==n;++f)e[d+f]=e[u+f]}++o}}if(s>0){t[o]=t[s];for(let a=s*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){const t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}}xn.prototype.ValueTypeName="";xn.prototype.TimeBufferType=Float32Array;xn.prototype.ValueBufferType=Float32Array;xn.prototype.DefaultInterpolation=Ls;class ns extends xn{constructor(t,e,n){super(t,e,n)}}ns.prototype.ValueTypeName="bool";ns.prototype.ValueBufferType=Array;ns.prototype.DefaultInterpolation=Is;ns.prototype.InterpolantFactoryMethodLinear=void 0;ns.prototype.InterpolantFactoryMethodSmooth=void 0;class ph extends xn{constructor(t,e,n,i){super(t,e,n,i)}}ph.prototype.ValueTypeName="color";class Ji extends xn{constructor(t,e,n,i){super(t,e,n,i)}}Ji.prototype.ValueTypeName="number";class Cd extends zs{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){const s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(i-e);let l=t*a;for(let h=l+a;l!==h;l+=4)ei.slerpFlat(s,0,o,l-a,o,l,c);return s}}class Qi extends xn{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new Cd(this.times,this.values,this.getValueSize(),t)}}Qi.prototype.ValueTypeName="quaternion";Qi.prototype.InterpolantFactoryMethodSmooth=void 0;class is extends xn{constructor(t,e,n){super(t,e,n)}}is.prototype.ValueTypeName="string";is.prototype.ValueBufferType=Array;is.prototype.DefaultInterpolation=Is;is.prototype.InterpolantFactoryMethodLinear=void 0;is.prototype.InterpolantFactoryMethodSmooth=void 0;class ts extends xn{constructor(t,e,n,i){super(t,e,n,i)}}ts.prototype.ValueTypeName="vector";class Pd{constructor(t="",e=-1,n=[],i=uu){this.name=t,this.tracks=n,this.duration=e,this.blendMode=i,this.uuid=mn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(t){const e=[],n=t.tracks,i=1/(t.fps||1);for(let o=0,a=n.length;o!==a;++o)e.push(Ld(n[o]).scale(i));const s=new this(t.name,t.duration,e,t.blendMode);return s.uuid=t.uuid,s.userData=JSON.parse(t.userData||"{}"),s}static toJSON(t){const e=[],n=t.tracks,i={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode,userData:JSON.stringify(t.userData)};for(let s=0,o=n.length;s!==o;++s)e.push(xn.toJSON(n[s]));return i}static CreateFromMorphTargetSequence(t,e,n,i){const s=e.length,o=[];for(let a=0;a<s;a++){let c=[],l=[];c.push((a+s-1)%s,a,(a+1)%s),l.push(0,1,0);const h=Td(c);c=Xc(c,1,h),l=Xc(l,1,h),!i&&c[0]===0&&(c.push(s),l.push(l[0])),o.push(new Ji(".morphTargetInfluences["+e[a].name+"]",c,l).scale(1/n))}return new this(t,-1,o)}static findByName(t,e){let n=t;if(!Array.isArray(t)){const i=t;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===e)return n[i];return null}static CreateClipsFromMorphTargetSequences(t,e,n){const i={},s=/^([\w-]*?)([\d]+)$/;for(let a=0,c=t.length;a<c;a++){const l=t[a],h=l.name.match(s);if(h&&h.length>1){const u=h[1];let d=i[u];d||(i[u]=d=[]),d.push(l)}}const o=[];for(const a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],e,n));return o}static parseAnimation(t,e){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!t)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(u,d,f,g,_){if(f.length!==0){const m=[],p=[];fh(f,m,p,g),m.length!==0&&_.push(new u(d,m,p))}},i=[],s=t.name||"default",o=t.fps||30,a=t.blendMode;let c=t.length||-1;const l=t.hierarchy||[];for(let u=0;u<l.length;u++){const d=l[u].keys;if(!(!d||d.length===0))if(d[0].morphTargets){const f={};let g;for(g=0;g<d.length;g++)if(d[g].morphTargets)for(let _=0;_<d[g].morphTargets.length;_++)f[d[g].morphTargets[_]]=-1;for(const _ in f){const m=[],p=[];for(let b=0;b!==d[g].morphTargets.length;++b){const T=d[g];m.push(T.time),p.push(T.morphTarget===_?1:0)}i.push(new Ji(".morphTargetInfluence["+_+"]",m,p))}c=f.length*o}else{const f=".bones["+e[u].name+"]";n(ts,f+".position",d,"pos",i),n(Qi,f+".quaternion",d,"rot",i),n(ts,f+".scale",d,"scl",i)}}return i.length===0?null:new this(s,c,i,a)}resetDuration(){const t=this.tracks;let e=0;for(let n=0,i=t.length;n!==i;++n){const s=this.tracks[n];e=Math.max(e,s.times[s.times.length-1])}return this.duration=e,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){const t=[];for(let n=0;n<this.tracks.length;n++)t.push(this.tracks[n].clone());const e=new this.constructor(this.name,this.duration,t,this.blendMode);return e.userData=JSON.parse(JSON.stringify(this.userData)),e}toJSON(){return this.constructor.toJSON(this)}}function Id(r){switch(r.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Ji;case"vector":case"vector2":case"vector3":case"vector4":return ts;case"color":return ph;case"quaternion":return Qi;case"bool":case"boolean":return ns;case"string":return is}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+r)}function Ld(r){if(r.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const t=Id(r.type);if(r.times===void 0){const e=[],n=[];fh(r.keys,e,n,"value"),r.times=e,r.values=n}return t.parse!==void 0?t.parse(r):new t(r.name,r.times,r.values,r.interpolation)}const Fn={enabled:!1,files:{},add:function(r,t){this.enabled!==!1&&(this.files[r]=t)},get:function(r){if(this.enabled!==!1)return this.files[r]},remove:function(r){delete this.files[r]},clear:function(){this.files={}}};class Dd{constructor(t,e,n){const i=this;let s=!1,o=0,a=0,c;const l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,s===!1&&i.onStart!==void 0&&i.onStart(h,o,a),s=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){const u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){const f=l[u],g=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const Nd=new Dd;class ss{constructor(t){this.manager=t!==void 0?t:Nd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(i,s){n.load(t,i,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}}ss.DEFAULT_MATERIAL_NAME="__DEFAULT";const Dn={};class Ud extends Error{constructor(t,e){super(t),this.response=e}}class mh extends ss{constructor(t){super(t),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const s=Fn.get(`file:${t}`);if(s!==void 0)return this.manager.itemStart(t),setTimeout(()=>{e&&e(s),this.manager.itemEnd(t)},0),s;if(Dn[t]!==void 0){Dn[t].push({onLoad:e,onProgress:n,onError:i});return}Dn[t]=[],Dn[t].push({onLoad:e,onProgress:n,onError:i});const o=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;const h=Dn[t],u=l.body.getReader(),d=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),f=d?parseInt(d):0,g=f!==0;let _=0;const m=new ReadableStream({start(p){b();function b(){u.read().then(({done:T,value:y})=>{if(T)p.close();else{_+=y.byteLength;const A=new ProgressEvent("progress",{lengthComputable:g,loaded:_,total:f});for(let w=0,R=h.length;w<R;w++){const I=h[w];I.onProgress&&I.onProgress(A)}p.enqueue(y),b()}},T=>{p.error(T)})}}});return new Response(m)}else throw new Ud(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return l.json();default:if(a==="")return l.text();{const u=/charset="?([^;"\s]*)"?/i.exec(a),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return l.arrayBuffer().then(g=>f.decode(g))}}}).then(l=>{Fn.add(`file:${t}`,l);const h=Dn[t];delete Dn[t];for(let u=0,d=h.length;u<d;u++){const f=h[u];f.onLoad&&f.onLoad(l)}}).catch(l=>{const h=Dn[t];if(h===void 0)throw this.manager.itemError(t),l;delete Dn[t];for(let u=0,d=h.length;u<d;u++){const f=h[u];f.onError&&f.onError(l)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const Bi=new WeakMap;class Fd extends ss{constructor(t){super(t)}load(t,e,n,i){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const s=this,o=Fn.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)s.manager.itemStart(t),setTimeout(function(){e&&e(o),s.manager.itemEnd(t)},0);else{let u=Bi.get(o);u===void 0&&(u=[],Bi.set(o,u)),u.push({onLoad:e,onError:i})}return o}const a=Ds("img");function c(){h(),e&&e(this);const u=Bi.get(this)||[];for(let d=0;d<u.length;d++){const f=u[d];f.onLoad&&f.onLoad(this)}Bi.delete(this),s.manager.itemEnd(t)}function l(u){h(),i&&i(u),Fn.remove(`image:${t}`);const d=Bi.get(this)||[];for(let f=0;f<d.length;f++){const g=d[f];g.onError&&g.onError(u)}Bi.delete(this),s.manager.itemError(t),s.manager.itemEnd(t)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Fn.add(`image:${t}`,a),s.manager.itemStart(t),a.src=t,a}}class Wa extends ss{constructor(t){super(t)}load(t,e,n,i){const s=new Te,o=new Fd(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){s.image=a,s.needsUpdate=!0,e!==void 0&&e(s)},n,i),s}}class zr extends fe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new yt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Od extends zr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(fe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new yt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const xo=new kt,qc=new E,Kc=new E;class Xa{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new It(512,512),this.mapType=wn,this.map=null,this.mapPass=null,this.matrix=new kt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Va,this._frameExtents=new It(1,1),this._viewportCount=1,this._viewports=[new Jt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;qc.setFromMatrixPosition(t.matrixWorld),e.position.copy(qc),Kc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Kc),e.updateMatrixWorld(),xo.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(xo,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(xo)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class Bd extends Xa{constructor(){super(new Ve(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){const e=this.camera,n=ji*2*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,s=t.distance||e.far;(n!==e.fov||i!==e.aspect||s!==e.far)&&(e.fov=n,e.aspect=i,e.far=s,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class kd extends zr{constructor(t,e,n=0,i=Math.PI/3,s=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(fe.DEFAULT_UP),this.updateMatrix(),this.target=new fe,this.distance=n,this.angle=i,this.penumbra=s,this.decay=o,this.map=null,this.shadow=new Bd}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const Yc=new kt,_s=new E,vo=new E;class zd extends Xa{constructor(){super(new Ve(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new It(4,2),this._viewportCount=6,this._viewports=[new Jt(2,1,1,1),new Jt(0,1,1,1),new Jt(3,1,1,1),new Jt(1,1,1,1),new Jt(3,0,1,1),new Jt(1,0,1,1)],this._cubeDirections=[new E(1,0,0),new E(-1,0,0),new E(0,0,1),new E(0,0,-1),new E(0,1,0),new E(0,-1,0)],this._cubeUps=[new E(0,1,0),new E(0,1,0),new E(0,1,0),new E(0,1,0),new E(0,0,1),new E(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,i=this.matrix,s=t.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),_s.setFromMatrixPosition(t.matrixWorld),n.position.copy(_s),vo.copy(n.position),vo.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(vo),n.updateMatrixWorld(),i.makeTranslation(-_s.x,-_s.y,-_s.z),Yc.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Yc,n.coordinateSystem,n.reversedDepth)}}class _n extends zr{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new zd}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class qa extends sh{constructor(t=-1,e=1,n=1,i=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let s=n-t,o=n+t,a=i+e,c=i-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,o=s+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Vd extends Xa{constructor(){super(new qa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class gh extends zr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(fe.DEFAULT_UP),this.updateMatrix(),this.target=new fe,this.shadow=new Vd}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class ws{static extractUrlBase(t){const e=t.lastIndexOf("/");return e===-1?"./":t.slice(0,e+1)}static resolveURL(t,e){return typeof t!="string"||t===""?"":(/^https?:\/\//i.test(e)&&/^\//.test(t)&&(e=e.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(t)||/^data:.*,.*$/i.test(t)||/^blob:.*$/i.test(t)?t:e+t)}}const yo=new WeakMap;class Hd extends ss{constructor(t){super(t),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(t){return this.options=t,this}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const s=this,o=Fn.get(`image-bitmap:${t}`);if(o!==void 0){if(s.manager.itemStart(t),o.then){o.then(l=>{if(yo.has(o)===!0)i&&i(yo.get(o)),s.manager.itemError(t),s.manager.itemEnd(t);else return e&&e(l),s.manager.itemEnd(t),l});return}return setTimeout(function(){e&&e(o),s.manager.itemEnd(t)},0),o}const a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;const c=fetch(t,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(s.options,{colorSpaceConversion:"none"}))}).then(function(l){return Fn.add(`image-bitmap:${t}`,l),e&&e(l),s.manager.itemEnd(t),l}).catch(function(l){i&&i(l),yo.set(c,l),Fn.remove(`image-bitmap:${t}`),s.manager.itemError(t),s.manager.itemEnd(t)});Fn.add(`image-bitmap:${t}`,c),s.manager.itemStart(t)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}class Gd extends Ve{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}class Wd{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=performance.now();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}const Ka="\\[\\]\\.:\\/",Xd=new RegExp("["+Ka+"]","g"),Ya="[^"+Ka+"]",qd="[^"+Ka.replace("\\.","")+"]",Kd=/((?:WC+[\/:])*)/.source.replace("WC",Ya),Yd=/(WCOD+)?/.source.replace("WCOD",qd),jd=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ya),$d=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ya),Zd=new RegExp("^"+Kd+Yd+jd+$d+"$"),Jd=["material","materials","bones","map"];class Qd{constructor(t,e,n){const i=n||se.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();const n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){const n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(t,e)}bind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}}class se{constructor(t,e,n){this.path=e,this.parsedPath=n||se.parseTrackName(e),this.node=se.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new se.Composite(t,e,n):new se(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Xd,"")}static parseTrackName(t){const e=Zd.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);const n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){const s=n.nodeName.substring(i+1);Jd.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){const n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){const n=function(s){for(let o=0;o<s.length;o++){const a=s[o];if(a.name===e||a.uuid===e)return a;const c=n(a.children);if(c)return c}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node;const e=this.parsedPath,n=e.objectName,i=e.propertyName;let s=e.propertyIndex;if(t||(t=se.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}const o=t[i];if(o===void 0){const l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}se.Composite=Qd;se.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};se.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};se.prototype.GetterByBindingType=[se.prototype._getValue_direct,se.prototype._getValue_array,se.prototype._getValue_arrayElement,se.prototype._getValue_toArray];se.prototype.SetterByBindingTypeAndVersioning=[[se.prototype._setValue_direct,se.prototype._setValue_direct_setNeedsUpdate,se.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[se.prototype._setValue_array,se.prototype._setValue_array_setNeedsUpdate,se.prototype._setValue_array_setMatrixWorldNeedsUpdate],[se.prototype._setValue_arrayElement,se.prototype._setValue_arrayElement_setNeedsUpdate,se.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[se.prototype._setValue_fromArray,se.prototype._setValue_fromArray_setNeedsUpdate,se.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];const jc=new kt;class tf{constructor(t,e,n=0,i=1/0){this.ray=new ks(t,e),this.near=n,this.far=i,this.camera=null,this.layers=new ka,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return jc.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(jc),this}intersectObject(t,e=!0,n=[]){return ba(t,this,n,e),n.sort($c),n}intersectObjects(t,e=!0,n=[]){for(let i=0,s=t.length;i<s;i++)ba(t[i],this,n,e);return n.sort($c),n}}function $c(r,t){return r.distance-t.distance}function ba(r,t,e,n){let i=!0;if(r.layers.test(t.layers)&&r.raycast(t,e)===!1&&(i=!1),i===!0&&n===!0){const s=r.children;for(let o=0,a=s.length;o<a;o++)ba(s[o],t,e,!0)}}function Zc(r,t,e,n){const i=ef(n);switch(e){case Kl:return r*t;case La:return r*t/i.components*i.byteLength;case Da:return r*t/i.components*i.byteLength;case jl:return r*t*2/i.components*i.byteLength;case Na:return r*t*2/i.components*i.byteLength;case Yl:return r*t*3/i.components*i.byteLength;case rn:return r*t*4/i.components*i.byteLength;case Ua:return r*t*4/i.components*i.byteLength;case br:case Sr:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case wr:case Tr:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Wo:case qo:return Math.max(r,16)*Math.max(t,8)/4;case Go:case Xo:return Math.max(r,8)*Math.max(t,8)/2;case Ko:case Yo:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case jo:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case $o:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Zo:return Math.floor((r+4)/5)*Math.floor((t+3)/4)*16;case Jo:return Math.floor((r+4)/5)*Math.floor((t+4)/5)*16;case Qo:return Math.floor((r+5)/6)*Math.floor((t+4)/5)*16;case ta:return Math.floor((r+5)/6)*Math.floor((t+5)/6)*16;case ea:return Math.floor((r+7)/8)*Math.floor((t+4)/5)*16;case na:return Math.floor((r+7)/8)*Math.floor((t+5)/6)*16;case ia:return Math.floor((r+7)/8)*Math.floor((t+7)/8)*16;case sa:return Math.floor((r+9)/10)*Math.floor((t+4)/5)*16;case ra:return Math.floor((r+9)/10)*Math.floor((t+5)/6)*16;case oa:return Math.floor((r+9)/10)*Math.floor((t+7)/8)*16;case aa:return Math.floor((r+9)/10)*Math.floor((t+9)/10)*16;case ca:return Math.floor((r+11)/12)*Math.floor((t+9)/10)*16;case la:return Math.floor((r+11)/12)*Math.floor((t+11)/12)*16;case ha:case ua:case da:return Math.ceil(r/4)*Math.ceil(t/4)*16;case fa:case pa:return Math.ceil(r/4)*Math.ceil(t/4)*8;case ma:case ga:return Math.ceil(r/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function ef(r){switch(r){case wn:case Gl:return{byteLength:1,components:1};case As:case Wl:case Bs:return{byteLength:2,components:1};case Pa:case Ia:return{byteLength:2,components:4};case mi:case Ca:case pn:return{byteLength:4,components:1};case Xl:case ql:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Aa}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Aa);function _h(){let r=null,t=!1,e=null,n=null;function i(s,o){e(s,o),n=r.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=r.requestAnimationFrame(i),t=!0)},stop:function(){r.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){r=s}}}function nf(r){const t=new WeakMap;function e(a,c){const l=a.array,h=a.usage,u=l.byteLength,d=r.createBuffer();r.bindBuffer(c,d),r.bufferData(c,l,h),a.onUploadCallback();let f;if(l instanceof Float32Array)f=r.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=r.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=r.HALF_FLOAT:f=r.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=r.SHORT;else if(l instanceof Uint32Array)f=r.UNSIGNED_INT;else if(l instanceof Int32Array)f=r.INT;else if(l instanceof Int8Array)f=r.BYTE;else if(l instanceof Uint8Array)f=r.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){const h=c.array,u=c.updateRanges;if(r.bindBuffer(l,a),u.length===0)r.bufferSubData(l,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){const g=u[d],_=u[f];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++d,u[d]=_)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){const _=u[f];r.bufferSubData(l,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(r.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:i,remove:s,update:o}}var sf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,rf=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,of=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,af=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,cf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,lf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,hf=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,uf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,df=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,ff=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,pf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,mf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,gf=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,_f=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,xf=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,vf=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,yf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Mf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,bf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Sf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,wf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Tf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Ef=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Af=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Rf=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Cf=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Pf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,If=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Lf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Df=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Nf="gl_FragColor = linearToOutputTexel( gl_FragColor );",Uf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ff=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Of=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Bf=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,kf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,zf=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Vf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Hf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Gf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Wf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Xf=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,qf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Kf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Yf=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,jf=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,$f=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Zf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Jf=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Qf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,tp=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ep=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,np=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,ip=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,sp=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,rp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,op=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ap=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,cp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,lp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,hp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,up=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,dp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,fp=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,pp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,mp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,gp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,_p=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,xp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,vp=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,yp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Mp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,bp=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Sp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Tp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Ep=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Ap=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Rp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Cp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Pp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ip=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Lp=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Dp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Np=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Up=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Fp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Op=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Bp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,kp=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,zp=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Vp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Hp=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Gp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Wp=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Xp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,qp=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Kp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Yp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,jp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,$p=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Zp=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Jp=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Qp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,tm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,em=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,nm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const im=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,sm=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,om=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,am=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lm=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,hm=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,um=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,dm=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,fm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,pm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mm=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,gm=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,_m=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,xm=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,vm=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,ym=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Mm=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,bm=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Sm=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,wm=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Tm=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Em=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Am=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Rm=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Cm=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Pm=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Im=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Lm=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Dm=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Nm=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Um=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Fm=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Gt={alphahash_fragment:sf,alphahash_pars_fragment:rf,alphamap_fragment:of,alphamap_pars_fragment:af,alphatest_fragment:cf,alphatest_pars_fragment:lf,aomap_fragment:hf,aomap_pars_fragment:uf,batching_pars_vertex:df,batching_vertex:ff,begin_vertex:pf,beginnormal_vertex:mf,bsdfs:gf,iridescence_fragment:_f,bumpmap_pars_fragment:xf,clipping_planes_fragment:vf,clipping_planes_pars_fragment:yf,clipping_planes_pars_vertex:Mf,clipping_planes_vertex:bf,color_fragment:Sf,color_pars_fragment:wf,color_pars_vertex:Tf,color_vertex:Ef,common:Af,cube_uv_reflection_fragment:Rf,defaultnormal_vertex:Cf,displacementmap_pars_vertex:Pf,displacementmap_vertex:If,emissivemap_fragment:Lf,emissivemap_pars_fragment:Df,colorspace_fragment:Nf,colorspace_pars_fragment:Uf,envmap_fragment:Ff,envmap_common_pars_fragment:Of,envmap_pars_fragment:Bf,envmap_pars_vertex:kf,envmap_physical_pars_fragment:$f,envmap_vertex:zf,fog_vertex:Vf,fog_pars_vertex:Hf,fog_fragment:Gf,fog_pars_fragment:Wf,gradientmap_pars_fragment:Xf,lightmap_pars_fragment:qf,lights_lambert_fragment:Kf,lights_lambert_pars_fragment:Yf,lights_pars_begin:jf,lights_toon_fragment:Zf,lights_toon_pars_fragment:Jf,lights_phong_fragment:Qf,lights_phong_pars_fragment:tp,lights_physical_fragment:ep,lights_physical_pars_fragment:np,lights_fragment_begin:ip,lights_fragment_maps:sp,lights_fragment_end:rp,logdepthbuf_fragment:op,logdepthbuf_pars_fragment:ap,logdepthbuf_pars_vertex:cp,logdepthbuf_vertex:lp,map_fragment:hp,map_pars_fragment:up,map_particle_fragment:dp,map_particle_pars_fragment:fp,metalnessmap_fragment:pp,metalnessmap_pars_fragment:mp,morphinstance_vertex:gp,morphcolor_vertex:_p,morphnormal_vertex:xp,morphtarget_pars_vertex:vp,morphtarget_vertex:yp,normal_fragment_begin:Mp,normal_fragment_maps:bp,normal_pars_fragment:Sp,normal_pars_vertex:wp,normal_vertex:Tp,normalmap_pars_fragment:Ep,clearcoat_normal_fragment_begin:Ap,clearcoat_normal_fragment_maps:Rp,clearcoat_pars_fragment:Cp,iridescence_pars_fragment:Pp,opaque_fragment:Ip,packing:Lp,premultiplied_alpha_fragment:Dp,project_vertex:Np,dithering_fragment:Up,dithering_pars_fragment:Fp,roughnessmap_fragment:Op,roughnessmap_pars_fragment:Bp,shadowmap_pars_fragment:kp,shadowmap_pars_vertex:zp,shadowmap_vertex:Vp,shadowmask_pars_fragment:Hp,skinbase_vertex:Gp,skinning_pars_vertex:Wp,skinning_vertex:Xp,skinnormal_vertex:qp,specularmap_fragment:Kp,specularmap_pars_fragment:Yp,tonemapping_fragment:jp,tonemapping_pars_fragment:$p,transmission_fragment:Zp,transmission_pars_fragment:Jp,uv_pars_fragment:Qp,uv_pars_vertex:tm,uv_vertex:em,worldpos_vertex:nm,background_vert:im,background_frag:sm,backgroundCube_vert:rm,backgroundCube_frag:om,cube_vert:am,cube_frag:cm,depth_vert:lm,depth_frag:hm,distanceRGBA_vert:um,distanceRGBA_frag:dm,equirect_vert:fm,equirect_frag:pm,linedashed_vert:mm,linedashed_frag:gm,meshbasic_vert:_m,meshbasic_frag:xm,meshlambert_vert:vm,meshlambert_frag:ym,meshmatcap_vert:Mm,meshmatcap_frag:bm,meshnormal_vert:Sm,meshnormal_frag:wm,meshphong_vert:Tm,meshphong_frag:Em,meshphysical_vert:Am,meshphysical_frag:Rm,meshtoon_vert:Cm,meshtoon_frag:Pm,points_vert:Im,points_frag:Lm,shadow_vert:Dm,shadow_frag:Nm,sprite_vert:Um,sprite_frag:Fm},at={common:{diffuse:{value:new yt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Vt},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Vt}},envmap:{envMap:{value:null},envMapRotation:{value:new Vt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Vt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Vt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Vt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Vt},normalScale:{value:new It(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Vt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Vt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Vt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Vt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new yt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new yt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0},uvTransform:{value:new Vt}},sprite:{diffuse:{value:new yt(16777215)},opacity:{value:1},center:{value:new It(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Vt},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0}}},Mn={basic:{uniforms:ze([at.common,at.specularmap,at.envmap,at.aomap,at.lightmap,at.fog]),vertexShader:Gt.meshbasic_vert,fragmentShader:Gt.meshbasic_frag},lambert:{uniforms:ze([at.common,at.specularmap,at.envmap,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.fog,at.lights,{emissive:{value:new yt(0)}}]),vertexShader:Gt.meshlambert_vert,fragmentShader:Gt.meshlambert_frag},phong:{uniforms:ze([at.common,at.specularmap,at.envmap,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.fog,at.lights,{emissive:{value:new yt(0)},specular:{value:new yt(1118481)},shininess:{value:30}}]),vertexShader:Gt.meshphong_vert,fragmentShader:Gt.meshphong_frag},standard:{uniforms:ze([at.common,at.envmap,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.roughnessmap,at.metalnessmap,at.fog,at.lights,{emissive:{value:new yt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Gt.meshphysical_vert,fragmentShader:Gt.meshphysical_frag},toon:{uniforms:ze([at.common,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.gradientmap,at.fog,at.lights,{emissive:{value:new yt(0)}}]),vertexShader:Gt.meshtoon_vert,fragmentShader:Gt.meshtoon_frag},matcap:{uniforms:ze([at.common,at.bumpmap,at.normalmap,at.displacementmap,at.fog,{matcap:{value:null}}]),vertexShader:Gt.meshmatcap_vert,fragmentShader:Gt.meshmatcap_frag},points:{uniforms:ze([at.points,at.fog]),vertexShader:Gt.points_vert,fragmentShader:Gt.points_frag},dashed:{uniforms:ze([at.common,at.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Gt.linedashed_vert,fragmentShader:Gt.linedashed_frag},depth:{uniforms:ze([at.common,at.displacementmap]),vertexShader:Gt.depth_vert,fragmentShader:Gt.depth_frag},normal:{uniforms:ze([at.common,at.bumpmap,at.normalmap,at.displacementmap,{opacity:{value:1}}]),vertexShader:Gt.meshnormal_vert,fragmentShader:Gt.meshnormal_frag},sprite:{uniforms:ze([at.sprite,at.fog]),vertexShader:Gt.sprite_vert,fragmentShader:Gt.sprite_frag},background:{uniforms:{uvTransform:{value:new Vt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Gt.background_vert,fragmentShader:Gt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Vt}},vertexShader:Gt.backgroundCube_vert,fragmentShader:Gt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Gt.cube_vert,fragmentShader:Gt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Gt.equirect_vert,fragmentShader:Gt.equirect_frag},distanceRGBA:{uniforms:ze([at.common,at.displacementmap,{referencePosition:{value:new E},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Gt.distanceRGBA_vert,fragmentShader:Gt.distanceRGBA_frag},shadow:{uniforms:ze([at.lights,at.fog,{color:{value:new yt(0)},opacity:{value:1}}]),vertexShader:Gt.shadow_vert,fragmentShader:Gt.shadow_frag}};Mn.physical={uniforms:ze([Mn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Vt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Vt},clearcoatNormalScale:{value:new It(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Vt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Vt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Vt},sheen:{value:0},sheenColor:{value:new yt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Vt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Vt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Vt},transmissionSamplerSize:{value:new It},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Vt},attenuationDistance:{value:0},attenuationColor:{value:new yt(0)},specularColor:{value:new yt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Vt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Vt},anisotropyVector:{value:new It},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Vt}}]),vertexShader:Gt.meshphysical_vert,fragmentShader:Gt.meshphysical_frag};const gr={r:0,b:0,g:0},ci=new gn,Om=new kt;function Bm(r,t,e,n,i,s,o){const a=new yt(0);let c=s===!0?0:1,l,h,u=null,d=0,f=null;function g(T){let y=T.isScene===!0?T.background:null;return y&&y.isTexture&&(y=(T.backgroundBlurriness>0?e:t).get(y)),y}function _(T){let y=!1;const A=g(T);A===null?p(a,c):A&&A.isColor&&(p(A,1),y=!0);const w=r.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,o):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(r.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function m(T,y){const A=g(y);A&&(A.isCubeTexture||A.mapping===Fr)?(h===void 0&&(h=new U(new Q(1,1,1),new ti({name:"BackgroundCubeMaterial",uniforms:$i(Mn.backgroundCube.uniforms),vertexShader:Mn.backgroundCube.vertexShader,fragmentShader:Mn.backgroundCube.fragmentShader,side:Xe,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,R,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),ci.copy(y.backgroundRotation),ci.x*=-1,ci.y*=-1,ci.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(ci.y*=-1,ci.z*=-1),h.material.uniforms.envMap.value=A,h.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Om.makeRotationFromEuler(ci)),h.material.toneMapped=jt.getTransfer(A.colorSpace)!==oe,(u!==A||d!==A.version||f!==r.toneMapping)&&(h.material.needsUpdate=!0,u=A,d=A.version,f=r.toneMapping),h.layers.enableAll(),T.unshift(h,h.geometry,h.material,0,0,null)):A&&A.isTexture&&(l===void 0&&(l=new U(new xi(2,2),new ti({name:"BackgroundMaterial",uniforms:$i(Mn.background.uniforms),vertexShader:Mn.background.vertexShader,fragmentShader:Mn.background.fragmentShader,side:kn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=A,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=jt.getTransfer(A.colorSpace)!==oe,A.matrixAutoUpdate===!0&&A.updateMatrix(),l.material.uniforms.uvTransform.value.copy(A.matrix),(u!==A||d!==A.version||f!==r.toneMapping)&&(l.material.needsUpdate=!0,u=A,d=A.version,f=r.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null))}function p(T,y){T.getRGB(gr,ih(r)),n.buffers.color.setClear(gr.r,gr.g,gr.b,y,o)}function b(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(T,y=1){a.set(T),c=y,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(T){c=T,p(a,c)},render:_,addToRenderList:m,dispose:b}}function km(r,t){const e=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=d(null);let s=i,o=!1;function a(x,P,D,k,H){let G=!1;const q=u(k,D,P);s!==q&&(s=q,l(s.object)),G=f(x,k,D,H),G&&g(x,k,D,H),H!==null&&t.update(H,r.ELEMENT_ARRAY_BUFFER),(G||o)&&(o=!1,y(x,P,D,k),H!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function c(){return r.createVertexArray()}function l(x){return r.bindVertexArray(x)}function h(x){return r.deleteVertexArray(x)}function u(x,P,D){const k=D.wireframe===!0;let H=n[x.id];H===void 0&&(H={},n[x.id]=H);let G=H[P.id];G===void 0&&(G={},H[P.id]=G);let q=G[k];return q===void 0&&(q=d(c()),G[k]=q),q}function d(x){const P=[],D=[],k=[];for(let H=0;H<e;H++)P[H]=0,D[H]=0,k[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:D,attributeDivisors:k,object:x,attributes:{},index:null}}function f(x,P,D,k){const H=s.attributes,G=P.attributes;let q=0;const Z=D.getAttributes();for(const W in Z)if(Z[W].location>=0){const dt=H[W];let Et=G[W];if(Et===void 0&&(W==="instanceMatrix"&&x.instanceMatrix&&(Et=x.instanceMatrix),W==="instanceColor"&&x.instanceColor&&(Et=x.instanceColor)),dt===void 0||dt.attribute!==Et||Et&&dt.data!==Et.data)return!0;q++}return s.attributesNum!==q||s.index!==k}function g(x,P,D,k){const H={},G=P.attributes;let q=0;const Z=D.getAttributes();for(const W in Z)if(Z[W].location>=0){let dt=G[W];dt===void 0&&(W==="instanceMatrix"&&x.instanceMatrix&&(dt=x.instanceMatrix),W==="instanceColor"&&x.instanceColor&&(dt=x.instanceColor));const Et={};Et.attribute=dt,dt&&dt.data&&(Et.data=dt.data),H[W]=Et,q++}s.attributes=H,s.attributesNum=q,s.index=k}function _(){const x=s.newAttributes;for(let P=0,D=x.length;P<D;P++)x[P]=0}function m(x){p(x,0)}function p(x,P){const D=s.newAttributes,k=s.enabledAttributes,H=s.attributeDivisors;D[x]=1,k[x]===0&&(r.enableVertexAttribArray(x),k[x]=1),H[x]!==P&&(r.vertexAttribDivisor(x,P),H[x]=P)}function b(){const x=s.newAttributes,P=s.enabledAttributes;for(let D=0,k=P.length;D<k;D++)P[D]!==x[D]&&(r.disableVertexAttribArray(D),P[D]=0)}function T(x,P,D,k,H,G,q){q===!0?r.vertexAttribIPointer(x,P,D,H,G):r.vertexAttribPointer(x,P,D,k,H,G)}function y(x,P,D,k){_();const H=k.attributes,G=D.getAttributes(),q=P.defaultAttributeValues;for(const Z in G){const W=G[Z];if(W.location>=0){let ct=H[Z];if(ct===void 0&&(Z==="instanceMatrix"&&x.instanceMatrix&&(ct=x.instanceMatrix),Z==="instanceColor"&&x.instanceColor&&(ct=x.instanceColor)),ct!==void 0){const dt=ct.normalized,Et=ct.itemSize,Wt=t.get(ct);if(Wt===void 0)continue;const he=Wt.buffer,pe=Wt.type,ee=Wt.bytesPerElement,Y=pe===r.INT||pe===r.UNSIGNED_INT||ct.gpuType===Ca;if(ct.isInterleavedBufferAttribute){const J=ct.data,mt=J.stride,Ft=ct.offset;if(J.isInstancedInterleavedBuffer){for(let Tt=0;Tt<W.locationSize;Tt++)p(W.location+Tt,J.meshPerAttribute);x.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let Tt=0;Tt<W.locationSize;Tt++)m(W.location+Tt);r.bindBuffer(r.ARRAY_BUFFER,he);for(let Tt=0;Tt<W.locationSize;Tt++)T(W.location+Tt,Et/W.locationSize,pe,dt,mt*ee,(Ft+Et/W.locationSize*Tt)*ee,Y)}else{if(ct.isInstancedBufferAttribute){for(let J=0;J<W.locationSize;J++)p(W.location+J,ct.meshPerAttribute);x.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=ct.meshPerAttribute*ct.count)}else for(let J=0;J<W.locationSize;J++)m(W.location+J);r.bindBuffer(r.ARRAY_BUFFER,he);for(let J=0;J<W.locationSize;J++)T(W.location+J,Et/W.locationSize,pe,dt,Et*ee,Et/W.locationSize*J*ee,Y)}}else if(q!==void 0){const dt=q[Z];if(dt!==void 0)switch(dt.length){case 2:r.vertexAttrib2fv(W.location,dt);break;case 3:r.vertexAttrib3fv(W.location,dt);break;case 4:r.vertexAttrib4fv(W.location,dt);break;default:r.vertexAttrib1fv(W.location,dt)}}}}b()}function A(){I();for(const x in n){const P=n[x];for(const D in P){const k=P[D];for(const H in k)h(k[H].object),delete k[H];delete P[D]}delete n[x]}}function w(x){if(n[x.id]===void 0)return;const P=n[x.id];for(const D in P){const k=P[D];for(const H in k)h(k[H].object),delete k[H];delete P[D]}delete n[x.id]}function R(x){for(const P in n){const D=n[P];if(D[x.id]===void 0)continue;const k=D[x.id];for(const H in k)h(k[H].object),delete k[H];delete D[x.id]}}function I(){v(),o=!0,s!==i&&(s=i,l(s.object))}function v(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:I,resetDefaultState:v,dispose:A,releaseStatesOfGeometry:w,releaseStatesOfProgram:R,initAttributes:_,enableAttribute:m,disableUnusedAttributes:b}}function zm(r,t,e){let n;function i(l){n=l}function s(l,h){r.drawArrays(n,l,h),e.update(h,n,1)}function o(l,h,u){u!==0&&(r.drawArraysInstanced(n,l,h,u),e.update(h,n,u))}function a(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];e.update(f,n,1)}function c(l,h,u,d){if(u===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<l.length;g++)o(l[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,h,0,d,0,u);let g=0;for(let _=0;_<u;_++)g+=h[_]*d[_];e.update(g,n,1)}}this.setMode=i,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Vm(r,t,e,n){let i;function s(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const R=t.get("EXT_texture_filter_anisotropic");i=r.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(R){return!(R!==rn&&n.convert(R)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){const I=R===Bs&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(R!==wn&&n.convert(R)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==pn&&!I)}function c(R){if(R==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const u=e.logarithmicDepthBuffer===!0,d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),g=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=r.getParameter(r.MAX_TEXTURE_SIZE),m=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),p=r.getParameter(r.MAX_VERTEX_ATTRIBS),b=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),T=r.getParameter(r.MAX_VARYING_VECTORS),y=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),A=g>0,w=r.getParameter(r.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:b,maxVaryings:T,maxFragmentUniforms:y,vertexTextures:A,maxSamples:w}}function Hm(r){const t=this;let e=null,n=0,i=!1,s=!1;const o=new Yn,a=new Vt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||n!==0||i;return i=d,n=u.length,f},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){const g=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,p=r.get(u);if(!i||g===null||g.length===0||s&&!m)s?h(null):l();else{const b=s?0:n,T=b*4;let y=p.clippingState||null;c.value=y,y=h(g,d,T,f);for(let A=0;A!==T;++A)y[A]=e[A];p.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=b}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,g){const _=u!==null?u.length:0;let m=null;if(_!==0){if(m=c.value,g!==!0||m===null){const p=f+_*4,b=d.matrixWorldInverse;a.getNormalMatrix(b),(m===null||m.length<p)&&(m=new Float32Array(p));for(let T=0,y=f;T!==_;++T,y+=4)o.copy(u[T]).applyMatrix4(b,a),o.normal.toArray(m,y),m[y+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function Gm(r){let t=new WeakMap;function e(o,a){return a===Vo?o.mapping=qi:a===Ho&&(o.mapping=Ki),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===Vo||a===Ho)if(t.has(o)){const c=t.get(o).texture;return e(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new ld(c.height);return l.fromEquirectangularTexture(r,o),t.set(o,l),o.addEventListener("dispose",i),e(l.texture,o.mapping)}else return null}}return o}function i(o){const a=o.target;a.removeEventListener("dispose",i);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function s(){t=new WeakMap}return{get:n,dispose:s}}const Vi=4,Jc=[.125,.215,.35,.446,.526,.582],pi=20,Mo=new qa,Qc=new yt;let bo=null,So=0,wo=0,To=!1;const di=(1+Math.sqrt(5))/2,ki=1/di,tl=[new E(-di,ki,0),new E(di,ki,0),new E(-ki,0,di),new E(ki,0,di),new E(0,di,-ki),new E(0,di,ki),new E(-1,1,-1),new E(1,1,-1),new E(-1,1,1),new E(1,1,1)],Wm=new E;class el{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100,s={}){const{size:o=256,position:a=Wm}=s;bo=this._renderer.getRenderTarget(),So=this._renderer.getActiveCubeFace(),wo=this._renderer.getActiveMipmapLevel(),To=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,i,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=sl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=il(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(bo,So,wo),this._renderer.xr.enabled=To,t.scissorTest=!1,_r(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===qi||t.mapping===Ki?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),bo=this._renderer.getRenderTarget(),So=this._renderer.getActiveCubeFace(),wo=this._renderer.getActiveMipmapLevel(),To=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Ze,minFilter:Ze,generateMipmaps:!1,type:Bs,format:rn,colorSpace:Ge,depthBuffer:!1},i=nl(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=nl(t,e,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Xm(s)),this._blurMaterial=qm(s,t,e)}return i}_compileMaterial(t){const e=new U(this._lodPlanes[0],t);this._renderer.compile(e,Mo)}_sceneToCubeUV(t,e,n,i,s){const c=new Ve(90,1,e,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(Qc),u.toneMapping=Jn,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(i),u.clearDepth(),u.setRenderTarget(null));const _=new Ie({name:"PMREM.Background",side:Xe,depthWrite:!1,depthTest:!1}),m=new U(new Q,_);let p=!1;const b=t.background;b?b.isColor&&(_.color.copy(b),t.background=null,p=!0):(_.color.copy(Qc),p=!0);for(let T=0;T<6;T++){const y=T%3;y===0?(c.up.set(0,l[T],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x+h[T],s.y,s.z)):y===1?(c.up.set(0,0,l[T]),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y+h[T],s.z)):(c.up.set(0,l[T],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y,s.z+h[T]));const A=this._cubeSize;_r(i,y*A,T>2?A:0,A,A),u.setRenderTarget(i),p&&u.render(m,c),u.render(t,c)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=f,u.autoClear=d,t.background=b}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===qi||t.mapping===Ki;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=sl()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=il());const s=i?this._cubemapMaterial:this._equirectMaterial,o=new U(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=t;const c=this._cubeSize;_r(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,Mo)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const i=this._lodPlanes.length;for(let s=1;s<i;s++){const o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=tl[(i-s-1)%tl.length];this._blur(t,s-1,s,o,a)}e.autoClear=n}_blur(t,e,n,i,s){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,i,"latitudinal",s),this._halfBlur(o,t,n,n,i,"longitudinal",s)}_halfBlur(t,e,n,i,s,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new U(this._lodPlanes[i],l),d=l.uniforms,f=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*pi-1),_=s/g,m=isFinite(s)?1+Math.floor(h*_):pi;m>pi&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${pi}`);const p=[];let b=0;for(let R=0;R<pi;++R){const I=R/_,v=Math.exp(-I*I/2);p.push(v),R===0?b+=v:R<m&&(b+=2*v)}for(let R=0;R<p.length;R++)p[R]=p[R]/b;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:T}=this;d.dTheta.value=g,d.mipInt.value=T-n;const y=this._sizeLods[i],A=3*y*(i>T-Vi?i-T+Vi:0),w=4*(this._cubeSize-y);_r(e,A,w,3*y,2*y),c.setRenderTarget(e),c.render(u,Mo)}}function Xm(r){const t=[],e=[],n=[];let i=r;const s=r-Vi+1+Jc.length;for(let o=0;o<s;o++){const a=Math.pow(2,i);e.push(a);let c=1/a;o>r-Vi?c=Jc[o-r+Vi-1]:o===0&&(c=0),n.push(c);const l=1/(a-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,_=3,m=2,p=1,b=new Float32Array(_*g*f),T=new Float32Array(m*g*f),y=new Float32Array(p*g*f);for(let w=0;w<f;w++){const R=w%3*2/3-1,I=w>2?0:-1,v=[R,I,0,R+2/3,I,0,R+2/3,I+1,0,R,I,0,R+2/3,I+1,0,R,I+1,0];b.set(v,_*g*w),T.set(d,m*g*w);const x=[w,w,w,w,w,w];y.set(x,p*g*w)}const A=new be;A.setAttribute("position",new Oe(b,_)),A.setAttribute("uv",new Oe(T,m)),A.setAttribute("faceIndex",new Oe(y,p)),t.push(A),i>Vi&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function nl(r,t,e){const n=new gi(r,t,e);return n.texture.mapping=Fr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function _r(r,t,e,n,i){r.viewport.set(t,e,n,i),r.scissor.set(t,e,n,i)}function qm(r,t,e){const n=new Float32Array(pi),i=new E(0,1,0);return new ti({name:"SphericalGaussianBlur",defines:{n:pi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:ja(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Zn,depthTest:!1,depthWrite:!1})}function il(){return new ti({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ja(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Zn,depthTest:!1,depthWrite:!1})}function sl(){return new ti({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ja(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Zn,depthTest:!1,depthWrite:!1})}function ja(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Km(r){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===Vo||c===Ho,h=c===qi||c===Ki;if(l||h){let u=t.get(a);const d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new el(r)),u=l?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{const f=a.image;return l&&f&&f.height>0||h&&f&&i(f)?(e===null&&(e=new el(r)),u=l?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",s),u.texture):null}}}return a}function i(a){let c=0;const l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function s(a){const c=a.target;c.removeEventListener("dispose",s);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Ym(r){const t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=r.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&Ns("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function jm(r,t,e,n){const i={},s=new WeakMap;function o(u){const d=u.target;d.index!==null&&t.remove(d.index);for(const g in d.attributes)t.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete i[d.id];const f=s.get(d);f&&(t.remove(f),s.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return i[d.id]===!0||(d.addEventListener("dispose",o),i[d.id]=!0,e.memory.geometries++),d}function c(u){const d=u.attributes;for(const f in d)t.update(d[f],r.ARRAY_BUFFER)}function l(u){const d=[],f=u.index,g=u.attributes.position;let _=0;if(f!==null){const b=f.array;_=f.version;for(let T=0,y=b.length;T<y;T+=3){const A=b[T+0],w=b[T+1],R=b[T+2];d.push(A,w,w,R,R,A)}}else if(g!==void 0){const b=g.array;_=g.version;for(let T=0,y=b.length/3-1;T<y;T+=3){const A=T+0,w=T+1,R=T+2;d.push(A,w,w,R,R,A)}}else return;const m=new(Jl(d)?nh:eh)(d,1);m.version=_;const p=s.get(u);p&&t.remove(p),s.set(u,m)}function h(u){const d=s.get(u);if(d){const f=u.index;f!==null&&d.version<f.version&&l(u)}else l(u);return s.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function $m(r,t,e){let n;function i(d){n=d}let s,o;function a(d){s=d.type,o=d.bytesPerElement}function c(d,f){r.drawElements(n,f,s,d*o),e.update(f,n,1)}function l(d,f,g){g!==0&&(r.drawElementsInstanced(n,f,s,d*o,g),e.update(f,n,g))}function h(d,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,s,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];e.update(m,n,1)}function u(d,f,g,_){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)l(d[p]/o,f[p],_[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,s,d,0,_,0,g);let p=0;for(let b=0;b<g;b++)p+=f[b]*_[b];e.update(p,n,1)}}this.setMode=i,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Zm(r){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(e.calls++,o){case r.TRIANGLES:e.triangles+=a*(s/3);break;case r.LINES:e.lines+=a*(s/2);break;case r.LINE_STRIP:e.lines+=a*(s-1);break;case r.LINE_LOOP:e.lines+=a*s;break;case r.POINTS:e.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function Jm(r,t,e){const n=new WeakMap,i=new Jt;function s(o,a,c){const l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let d=n.get(a);if(d===void 0||d.count!==u){let x=function(){I.dispose(),n.delete(a),a.removeEventListener("dispose",x)};var f=x;d!==void 0&&d.texture.dispose();const g=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],b=a.morphAttributes.normal||[],T=a.morphAttributes.color||[];let y=0;g===!0&&(y=1),_===!0&&(y=2),m===!0&&(y=3);let A=a.attributes.position.count*y,w=1;A>t.maxTextureSize&&(w=Math.ceil(A/t.maxTextureSize),A=t.maxTextureSize);const R=new Float32Array(A*w*4*u),I=new Ql(R,A,w,u);I.type=pn,I.needsUpdate=!0;const v=y*4;for(let P=0;P<u;P++){const D=p[P],k=b[P],H=T[P],G=A*w*4*P;for(let q=0;q<D.count;q++){const Z=q*v;g===!0&&(i.fromBufferAttribute(D,q),R[G+Z+0]=i.x,R[G+Z+1]=i.y,R[G+Z+2]=i.z,R[G+Z+3]=0),_===!0&&(i.fromBufferAttribute(k,q),R[G+Z+4]=i.x,R[G+Z+5]=i.y,R[G+Z+6]=i.z,R[G+Z+7]=0),m===!0&&(i.fromBufferAttribute(H,q),R[G+Z+8]=i.x,R[G+Z+9]=i.y,R[G+Z+10]=i.z,R[G+Z+11]=H.itemSize===4?i.w:1)}}d={count:u,texture:I,size:new It(A,w)},n.set(a,d),a.addEventListener("dispose",x)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(r,"morphTexture",o.morphTexture,e);else{let g=0;for(let m=0;m<l.length;m++)g+=l[m];const _=a.morphTargetsRelative?1:1-g;c.getUniforms().setValue(r,"morphTargetBaseInfluence",_),c.getUniforms().setValue(r,"morphTargetInfluences",l)}c.getUniforms().setValue(r,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(r,"morphTargetsTextureSize",d.size)}return{update:s}}function Qm(r,t,e,n){let i=new WeakMap;function s(c){const l=n.render.frame,h=c.geometry,u=t.get(c,h);if(i.get(u)!==l&&(t.update(u),i.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),i.get(c)!==l&&(e.update(c.instanceMatrix,r.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,r.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){const d=c.skeleton;i.get(d)!==l&&(d.update(),i.set(d,l))}return u}function o(){i=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:s,dispose:o}}const xh=new Te,rl=new uh(1,1),vh=new Ql,yh=new qu,Mh=new rh,ol=[],al=[],cl=new Float32Array(16),ll=new Float32Array(9),hl=new Float32Array(4);function rs(r,t,e){const n=r[0];if(n<=0||n>0)return r;const i=t*e;let s=ol[i];if(s===void 0&&(s=new Float32Array(i),ol[i]=s),t!==0){n.toArray(s,0);for(let o=1,a=0;o!==t;++o)a+=e,r[o].toArray(s,a)}return s}function Ee(r,t){if(r.length!==t.length)return!1;for(let e=0,n=r.length;e<n;e++)if(r[e]!==t[e])return!1;return!0}function Ae(r,t){for(let e=0,n=t.length;e<n;e++)r[e]=t[e]}function Vr(r,t){let e=al[t];e===void 0&&(e=new Int32Array(t),al[t]=e);for(let n=0;n!==t;++n)e[n]=r.allocateTextureUnit();return e}function tg(r,t){const e=this.cache;e[0]!==t&&(r.uniform1f(this.addr,t),e[0]=t)}function eg(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ee(e,t))return;r.uniform2fv(this.addr,t),Ae(e,t)}}function ng(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(r.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ee(e,t))return;r.uniform3fv(this.addr,t),Ae(e,t)}}function ig(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ee(e,t))return;r.uniform4fv(this.addr,t),Ae(e,t)}}function sg(r,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ee(e,t))return;r.uniformMatrix2fv(this.addr,!1,t),Ae(e,t)}else{if(Ee(e,n))return;hl.set(n),r.uniformMatrix2fv(this.addr,!1,hl),Ae(e,n)}}function rg(r,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ee(e,t))return;r.uniformMatrix3fv(this.addr,!1,t),Ae(e,t)}else{if(Ee(e,n))return;ll.set(n),r.uniformMatrix3fv(this.addr,!1,ll),Ae(e,n)}}function og(r,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ee(e,t))return;r.uniformMatrix4fv(this.addr,!1,t),Ae(e,t)}else{if(Ee(e,n))return;cl.set(n),r.uniformMatrix4fv(this.addr,!1,cl),Ae(e,n)}}function ag(r,t){const e=this.cache;e[0]!==t&&(r.uniform1i(this.addr,t),e[0]=t)}function cg(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ee(e,t))return;r.uniform2iv(this.addr,t),Ae(e,t)}}function lg(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ee(e,t))return;r.uniform3iv(this.addr,t),Ae(e,t)}}function hg(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ee(e,t))return;r.uniform4iv(this.addr,t),Ae(e,t)}}function ug(r,t){const e=this.cache;e[0]!==t&&(r.uniform1ui(this.addr,t),e[0]=t)}function dg(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ee(e,t))return;r.uniform2uiv(this.addr,t),Ae(e,t)}}function fg(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ee(e,t))return;r.uniform3uiv(this.addr,t),Ae(e,t)}}function pg(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ee(e,t))return;r.uniform4uiv(this.addr,t),Ae(e,t)}}function mg(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_2D_SHADOW?(rl.compareFunction=Zl,s=rl):s=xh,e.setTexture2D(t||s,i)}function gg(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||yh,i)}function _g(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||Mh,i)}function xg(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||vh,i)}function vg(r){switch(r){case 5126:return tg;case 35664:return eg;case 35665:return ng;case 35666:return ig;case 35674:return sg;case 35675:return rg;case 35676:return og;case 5124:case 35670:return ag;case 35667:case 35671:return cg;case 35668:case 35672:return lg;case 35669:case 35673:return hg;case 5125:return ug;case 36294:return dg;case 36295:return fg;case 36296:return pg;case 35678:case 36198:case 36298:case 36306:case 35682:return mg;case 35679:case 36299:case 36307:return gg;case 35680:case 36300:case 36308:case 36293:return _g;case 36289:case 36303:case 36311:case 36292:return xg}}function yg(r,t){r.uniform1fv(this.addr,t)}function Mg(r,t){const e=rs(t,this.size,2);r.uniform2fv(this.addr,e)}function bg(r,t){const e=rs(t,this.size,3);r.uniform3fv(this.addr,e)}function Sg(r,t){const e=rs(t,this.size,4);r.uniform4fv(this.addr,e)}function wg(r,t){const e=rs(t,this.size,4);r.uniformMatrix2fv(this.addr,!1,e)}function Tg(r,t){const e=rs(t,this.size,9);r.uniformMatrix3fv(this.addr,!1,e)}function Eg(r,t){const e=rs(t,this.size,16);r.uniformMatrix4fv(this.addr,!1,e)}function Ag(r,t){r.uniform1iv(this.addr,t)}function Rg(r,t){r.uniform2iv(this.addr,t)}function Cg(r,t){r.uniform3iv(this.addr,t)}function Pg(r,t){r.uniform4iv(this.addr,t)}function Ig(r,t){r.uniform1uiv(this.addr,t)}function Lg(r,t){r.uniform2uiv(this.addr,t)}function Dg(r,t){r.uniform3uiv(this.addr,t)}function Ng(r,t){r.uniform4uiv(this.addr,t)}function Ug(r,t,e){const n=this.cache,i=t.length,s=Vr(e,i);Ee(n,s)||(r.uniform1iv(this.addr,s),Ae(n,s));for(let o=0;o!==i;++o)e.setTexture2D(t[o]||xh,s[o])}function Fg(r,t,e){const n=this.cache,i=t.length,s=Vr(e,i);Ee(n,s)||(r.uniform1iv(this.addr,s),Ae(n,s));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||yh,s[o])}function Og(r,t,e){const n=this.cache,i=t.length,s=Vr(e,i);Ee(n,s)||(r.uniform1iv(this.addr,s),Ae(n,s));for(let o=0;o!==i;++o)e.setTextureCube(t[o]||Mh,s[o])}function Bg(r,t,e){const n=this.cache,i=t.length,s=Vr(e,i);Ee(n,s)||(r.uniform1iv(this.addr,s),Ae(n,s));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||vh,s[o])}function kg(r){switch(r){case 5126:return yg;case 35664:return Mg;case 35665:return bg;case 35666:return Sg;case 35674:return wg;case 35675:return Tg;case 35676:return Eg;case 5124:case 35670:return Ag;case 35667:case 35671:return Rg;case 35668:case 35672:return Cg;case 35669:case 35673:return Pg;case 5125:return Ig;case 36294:return Lg;case 36295:return Dg;case 36296:return Ng;case 35678:case 36198:case 36298:case 36306:case 35682:return Ug;case 35679:case 36299:case 36307:return Fg;case 35680:case 36300:case 36308:case 36293:return Og;case 36289:case 36303:case 36311:case 36292:return Bg}}class zg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=vg(e.type)}}class Vg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=kg(e.type)}}class Hg{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let s=0,o=i.length;s!==o;++s){const a=i[s];a.setValue(t,e[a.id],n)}}}const Eo=/(\w+)(\])?(\[|\.)?/g;function ul(r,t){r.seq.push(t),r.map[t.id]=t}function Gg(r,t,e){const n=r.name,i=n.length;for(Eo.lastIndex=0;;){const s=Eo.exec(n),o=Eo.lastIndex;let a=s[1];const c=s[2]==="]",l=s[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===i){ul(e,l===void 0?new zg(a,r,t):new Vg(a,r,t));break}else{let u=e.map[a];u===void 0&&(u=new Hg(a),ul(e,u)),e=u}}}class Er{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const s=t.getActiveUniform(e,i),o=t.getUniformLocation(e,s.name);Gg(s,o,this)}}setValue(t,e,n,i){const s=this.map[e];s!==void 0&&s.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let s=0,o=e.length;s!==o;++s){const a=e[s],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,s=t.length;i!==s;++i){const o=t[i];o.id in e&&n.push(o)}return n}}function dl(r,t,e){const n=r.createShader(t);return r.shaderSource(n,e),r.compileShader(n),n}const Wg=37297;let Xg=0;function qg(r,t){const e=r.split(`
`),n=[],i=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=i;o<s;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const fl=new Vt;function Kg(r){jt._getMatrix(fl,jt.workingColorSpace,r);const t=`mat3( ${fl.elements.map(e=>e.toFixed(4))} )`;switch(jt.getTransfer(r)){case Cr:return[t,"LinearTransferOETF"];case oe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",r),[t,"LinearTransferOETF"]}}function pl(r,t,e){const n=r.getShaderParameter(t,r.COMPILE_STATUS),s=(r.getShaderInfoLog(t)||"").trim();if(n&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const a=parseInt(o[1]);return e.toUpperCase()+`

`+s+`

`+qg(r.getShaderSource(t),a)}else return s}function Yg(r,t){const e=Kg(t);return[`vec4 ${r}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function jg(r,t){let e;switch(t){case su:e="Linear";break;case ru:e="Reinhard";break;case ou:e="Cineon";break;case zl:e="ACESFilmic";break;case cu:e="AgX";break;case lu:e="Neutral";break;case au:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+r+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const xr=new E;function $g(){jt.getLuminanceCoefficients(xr);const r=xr.x.toFixed(4),t=xr.y.toFixed(4),e=xr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Zg(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ms).join(`
`)}function Jg(r){const t=[];for(const e in r){const n=r[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Qg(r,t){const e={},n=r.getProgramParameter(t,r.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const s=r.getActiveAttrib(t,i),o=s.name;let a=1;s.type===r.FLOAT_MAT2&&(a=2),s.type===r.FLOAT_MAT3&&(a=3),s.type===r.FLOAT_MAT4&&(a=4),e[o]={type:s.type,location:r.getAttribLocation(t,o),locationSize:a}}return e}function Ms(r){return r!==""}function ml(r,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function gl(r,t){return r.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const t0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Sa(r){return r.replace(t0,n0)}const e0=new Map;function n0(r,t){let e=Gt[t];if(e===void 0){const n=e0.get(t);if(n!==void 0)e=Gt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Sa(e)}const i0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function _l(r){return r.replace(i0,s0)}function s0(r,t,e,n){let i="";for(let s=parseInt(t);s<parseInt(e);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function xl(r){let t=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?t+=`
#define HIGH_PRECISION`:r.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function r0(r){let t="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===Bl?t="SHADOWMAP_TYPE_PCF":r.shadowMapType===kl?t="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===Nn&&(t="SHADOWMAP_TYPE_VSM"),t}function o0(r){let t="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case qi:case Ki:t="ENVMAP_TYPE_CUBE";break;case Fr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function a0(r){let t="ENVMAP_MODE_REFLECTION";return r.envMap&&r.envMapMode===Ki&&(t="ENVMAP_MODE_REFRACTION"),t}function c0(r){let t="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case Ra:t="ENVMAP_BLENDING_MULTIPLY";break;case nu:t="ENVMAP_BLENDING_MIX";break;case iu:t="ENVMAP_BLENDING_ADD";break}return t}function l0(r){const t=r.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function h0(r,t,e,n){const i=r.getContext(),s=e.defines;let o=e.vertexShader,a=e.fragmentShader;const c=r0(e),l=o0(e),h=a0(e),u=c0(e),d=l0(e),f=Zg(e),g=Jg(s),_=i.createProgram();let m,p,b=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ms).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ms).join(`
`),p.length>0&&(p+=`
`)):(m=[xl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ms).join(`
`),p=[xl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Jn?"#define TONE_MAPPING":"",e.toneMapping!==Jn?Gt.tonemapping_pars_fragment:"",e.toneMapping!==Jn?jg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Gt.colorspace_pars_fragment,Yg("linearToOutputTexel",e.outputColorSpace),$g(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ms).join(`
`)),o=Sa(o),o=ml(o,e),o=gl(o,e),a=Sa(a),a=ml(a,e),a=gl(a,e),o=_l(o),a=_l(a),e.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===hc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===hc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const T=b+m+o,y=b+p+a,A=dl(i,i.VERTEX_SHADER,T),w=dl(i,i.FRAGMENT_SHADER,y);i.attachShader(_,A),i.attachShader(_,w),e.index0AttributeName!==void 0?i.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(_,0,"position"),i.linkProgram(_);function R(P){if(r.debug.checkShaderErrors){const D=i.getProgramInfoLog(_)||"",k=i.getShaderInfoLog(A)||"",H=i.getShaderInfoLog(w)||"",G=D.trim(),q=k.trim(),Z=H.trim();let W=!0,ct=!0;if(i.getProgramParameter(_,i.LINK_STATUS)===!1)if(W=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,_,A,w);else{const dt=pl(i,A,"vertex"),Et=pl(i,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(_,i.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+G+`
`+dt+`
`+Et)}else G!==""?console.warn("THREE.WebGLProgram: Program Info Log:",G):(q===""||Z==="")&&(ct=!1);ct&&(P.diagnostics={runnable:W,programLog:G,vertexShader:{log:q,prefix:m},fragmentShader:{log:Z,prefix:p}})}i.deleteShader(A),i.deleteShader(w),I=new Er(i,_),v=Qg(i,_)}let I;this.getUniforms=function(){return I===void 0&&R(this),I};let v;this.getAttributes=function(){return v===void 0&&R(this),v};let x=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return x===!1&&(x=i.getProgramParameter(_,Wg)),x},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Xg++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=A,this.fragmentShader=w,this}let u0=0;class d0{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new f0(t),e.set(t,n)),n}}class f0{constructor(t){this.id=u0++,this.code=t,this.usedTimes=0}}function p0(r,t,e,n,i,s,o){const a=new ka,c=new d0,l=new Set,h=[],u=i.logarithmicDepthBuffer,d=i.vertexTextures;let f=i.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(v){return l.add(v),v===0?"uv":`uv${v}`}function m(v,x,P,D,k){const H=D.fog,G=k.geometry,q=v.isMeshStandardMaterial?D.environment:null,Z=(v.isMeshStandardMaterial?e:t).get(v.envMap||q),W=Z&&Z.mapping===Fr?Z.image.height:null,ct=g[v.type];v.precision!==null&&(f=i.getMaxPrecision(v.precision),f!==v.precision&&console.warn("THREE.WebGLProgram.getParameters:",v.precision,"not supported, using",f,"instead."));const dt=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,Et=dt!==void 0?dt.length:0;let Wt=0;G.morphAttributes.position!==void 0&&(Wt=1),G.morphAttributes.normal!==void 0&&(Wt=2),G.morphAttributes.color!==void 0&&(Wt=3);let he,pe,ee,Y;if(ct){const ne=Mn[ct];he=ne.vertexShader,pe=ne.fragmentShader}else he=v.vertexShader,pe=v.fragmentShader,c.update(v),ee=c.getVertexShaderID(v),Y=c.getFragmentShaderID(v);const J=r.getRenderTarget(),mt=r.state.buffers.depth.getReversed(),Ft=k.isInstancedMesh===!0,Tt=k.isBatchedMesh===!0,Yt=!!v.map,Le=!!v.matcap,L=!!Z,me=!!v.aoMap,Bt=!!v.lightMap,Nt=!!v.bumpMap,xt=!!v.normalMap,ge=!!v.displacementMap,vt=!!v.emissiveMap,Ht=!!v.metalnessMap,Re=!!v.roughnessMap,Me=v.anisotropy>0,C=v.clearcoat>0,M=v.dispersion>0,B=v.iridescence>0,K=v.sheen>0,$=v.transmission>0,X=Me&&!!v.anisotropyMap,wt=C&&!!v.clearcoatMap,rt=C&&!!v.clearcoatNormalMap,Mt=C&&!!v.clearcoatRoughnessMap,bt=B&&!!v.iridescenceMap,it=B&&!!v.iridescenceThicknessMap,ut=K&&!!v.sheenColorMap,Dt=K&&!!v.sheenRoughnessMap,St=!!v.specularMap,lt=!!v.specularColorMap,zt=!!v.specularIntensityMap,N=$&&!!v.transmissionMap,st=$&&!!v.thicknessMap,ot=!!v.gradientMap,pt=!!v.alphaMap,et=v.alphaTest>0,j=!!v.alphaHash,_t=!!v.extensions;let Ot=Jn;v.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(Ot=r.toneMapping);const ue={shaderID:ct,shaderType:v.type,shaderName:v.name,vertexShader:he,fragmentShader:pe,defines:v.defines,customVertexShaderID:ee,customFragmentShaderID:Y,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:f,batching:Tt,batchingColor:Tt&&k._colorsTexture!==null,instancing:Ft,instancingColor:Ft&&k.instanceColor!==null,instancingMorph:Ft&&k.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:J===null?r.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:Ge,alphaToCoverage:!!v.alphaToCoverage,map:Yt,matcap:Le,envMap:L,envMapMode:L&&Z.mapping,envMapCubeUVHeight:W,aoMap:me,lightMap:Bt,bumpMap:Nt,normalMap:xt,displacementMap:d&&ge,emissiveMap:vt,normalMapObjectSpace:xt&&v.normalMapType===mu,normalMapTangentSpace:xt&&v.normalMapType===Fa,metalnessMap:Ht,roughnessMap:Re,anisotropy:Me,anisotropyMap:X,clearcoat:C,clearcoatMap:wt,clearcoatNormalMap:rt,clearcoatRoughnessMap:Mt,dispersion:M,iridescence:B,iridescenceMap:bt,iridescenceThicknessMap:it,sheen:K,sheenColorMap:ut,sheenRoughnessMap:Dt,specularMap:St,specularColorMap:lt,specularIntensityMap:zt,transmission:$,transmissionMap:N,thicknessMap:st,gradientMap:ot,opaque:v.transparent===!1&&v.blending===Hi&&v.alphaToCoverage===!1,alphaMap:pt,alphaTest:et,alphaHash:j,combine:v.combine,mapUv:Yt&&_(v.map.channel),aoMapUv:me&&_(v.aoMap.channel),lightMapUv:Bt&&_(v.lightMap.channel),bumpMapUv:Nt&&_(v.bumpMap.channel),normalMapUv:xt&&_(v.normalMap.channel),displacementMapUv:ge&&_(v.displacementMap.channel),emissiveMapUv:vt&&_(v.emissiveMap.channel),metalnessMapUv:Ht&&_(v.metalnessMap.channel),roughnessMapUv:Re&&_(v.roughnessMap.channel),anisotropyMapUv:X&&_(v.anisotropyMap.channel),clearcoatMapUv:wt&&_(v.clearcoatMap.channel),clearcoatNormalMapUv:rt&&_(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Mt&&_(v.clearcoatRoughnessMap.channel),iridescenceMapUv:bt&&_(v.iridescenceMap.channel),iridescenceThicknessMapUv:it&&_(v.iridescenceThicknessMap.channel),sheenColorMapUv:ut&&_(v.sheenColorMap.channel),sheenRoughnessMapUv:Dt&&_(v.sheenRoughnessMap.channel),specularMapUv:St&&_(v.specularMap.channel),specularColorMapUv:lt&&_(v.specularColorMap.channel),specularIntensityMapUv:zt&&_(v.specularIntensityMap.channel),transmissionMapUv:N&&_(v.transmissionMap.channel),thicknessMapUv:st&&_(v.thicknessMap.channel),alphaMapUv:pt&&_(v.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(xt||Me),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!G.attributes.uv&&(Yt||pt),fog:!!H,useFog:v.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:v.flatShading===!0&&v.wireframe===!1,sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:mt,skinning:k.isSkinnedMesh===!0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:Et,morphTextureStride:Wt,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:v.dithering,shadowMapEnabled:r.shadowMap.enabled&&P.length>0,shadowMapType:r.shadowMap.type,toneMapping:Ot,decodeVideoTexture:Yt&&v.map.isVideoTexture===!0&&jt.getTransfer(v.map.colorSpace)===oe,decodeVideoTextureEmissive:vt&&v.emissiveMap.isVideoTexture===!0&&jt.getTransfer(v.emissiveMap.colorSpace)===oe,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===$e,flipSided:v.side===Xe,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:_t&&v.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(_t&&v.extensions.multiDraw===!0||Tt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return ue.vertexUv1s=l.has(1),ue.vertexUv2s=l.has(2),ue.vertexUv3s=l.has(3),l.clear(),ue}function p(v){const x=[];if(v.shaderID?x.push(v.shaderID):(x.push(v.customVertexShaderID),x.push(v.customFragmentShaderID)),v.defines!==void 0)for(const P in v.defines)x.push(P),x.push(v.defines[P]);return v.isRawShaderMaterial===!1&&(b(x,v),T(x,v),x.push(r.outputColorSpace)),x.push(v.customProgramCacheKey),x.join()}function b(v,x){v.push(x.precision),v.push(x.outputColorSpace),v.push(x.envMapMode),v.push(x.envMapCubeUVHeight),v.push(x.mapUv),v.push(x.alphaMapUv),v.push(x.lightMapUv),v.push(x.aoMapUv),v.push(x.bumpMapUv),v.push(x.normalMapUv),v.push(x.displacementMapUv),v.push(x.emissiveMapUv),v.push(x.metalnessMapUv),v.push(x.roughnessMapUv),v.push(x.anisotropyMapUv),v.push(x.clearcoatMapUv),v.push(x.clearcoatNormalMapUv),v.push(x.clearcoatRoughnessMapUv),v.push(x.iridescenceMapUv),v.push(x.iridescenceThicknessMapUv),v.push(x.sheenColorMapUv),v.push(x.sheenRoughnessMapUv),v.push(x.specularMapUv),v.push(x.specularColorMapUv),v.push(x.specularIntensityMapUv),v.push(x.transmissionMapUv),v.push(x.thicknessMapUv),v.push(x.combine),v.push(x.fogExp2),v.push(x.sizeAttenuation),v.push(x.morphTargetsCount),v.push(x.morphAttributeCount),v.push(x.numDirLights),v.push(x.numPointLights),v.push(x.numSpotLights),v.push(x.numSpotLightMaps),v.push(x.numHemiLights),v.push(x.numRectAreaLights),v.push(x.numDirLightShadows),v.push(x.numPointLightShadows),v.push(x.numSpotLightShadows),v.push(x.numSpotLightShadowsWithMaps),v.push(x.numLightProbes),v.push(x.shadowMapType),v.push(x.toneMapping),v.push(x.numClippingPlanes),v.push(x.numClipIntersection),v.push(x.depthPacking)}function T(v,x){a.disableAll(),x.supportsVertexTextures&&a.enable(0),x.instancing&&a.enable(1),x.instancingColor&&a.enable(2),x.instancingMorph&&a.enable(3),x.matcap&&a.enable(4),x.envMap&&a.enable(5),x.normalMapObjectSpace&&a.enable(6),x.normalMapTangentSpace&&a.enable(7),x.clearcoat&&a.enable(8),x.iridescence&&a.enable(9),x.alphaTest&&a.enable(10),x.vertexColors&&a.enable(11),x.vertexAlphas&&a.enable(12),x.vertexUv1s&&a.enable(13),x.vertexUv2s&&a.enable(14),x.vertexUv3s&&a.enable(15),x.vertexTangents&&a.enable(16),x.anisotropy&&a.enable(17),x.alphaHash&&a.enable(18),x.batching&&a.enable(19),x.dispersion&&a.enable(20),x.batchingColor&&a.enable(21),x.gradientMap&&a.enable(22),v.push(a.mask),a.disableAll(),x.fog&&a.enable(0),x.useFog&&a.enable(1),x.flatShading&&a.enable(2),x.logarithmicDepthBuffer&&a.enable(3),x.reversedDepthBuffer&&a.enable(4),x.skinning&&a.enable(5),x.morphTargets&&a.enable(6),x.morphNormals&&a.enable(7),x.morphColors&&a.enable(8),x.premultipliedAlpha&&a.enable(9),x.shadowMapEnabled&&a.enable(10),x.doubleSided&&a.enable(11),x.flipSided&&a.enable(12),x.useDepthPacking&&a.enable(13),x.dithering&&a.enable(14),x.transmission&&a.enable(15),x.sheen&&a.enable(16),x.opaque&&a.enable(17),x.pointsUvs&&a.enable(18),x.decodeVideoTexture&&a.enable(19),x.decodeVideoTextureEmissive&&a.enable(20),x.alphaToCoverage&&a.enable(21),v.push(a.mask)}function y(v){const x=g[v.type];let P;if(x){const D=Mn[x];P=rd.clone(D.uniforms)}else P=v.uniforms;return P}function A(v,x){let P;for(let D=0,k=h.length;D<k;D++){const H=h[D];if(H.cacheKey===x){P=H,++P.usedTimes;break}}return P===void 0&&(P=new h0(r,x,v,s),h.push(P)),P}function w(v){if(--v.usedTimes===0){const x=h.indexOf(v);h[x]=h[h.length-1],h.pop(),v.destroy()}}function R(v){c.remove(v)}function I(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:y,acquireProgram:A,releaseProgram:w,releaseShaderCache:R,programs:h,dispose:I}}function m0(){let r=new WeakMap;function t(o){return r.has(o)}function e(o){let a=r.get(o);return a===void 0&&(a={},r.set(o,a)),a}function n(o){r.delete(o)}function i(o,a,c){r.get(o)[a]=c}function s(){r=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:s}}function g0(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.material.id!==t.material.id?r.material.id-t.material.id:r.z!==t.z?r.z-t.z:r.id-t.id}function vl(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.z!==t.z?t.z-r.z:r.id-t.id}function yl(){const r=[];let t=0;const e=[],n=[],i=[];function s(){t=0,e.length=0,n.length=0,i.length=0}function o(u,d,f,g,_,m){let p=r[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:_,group:m},r[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=_,p.group=m),t++,p}function a(u,d,f,g,_,m){const p=o(u,d,f,g,_,m);f.transmission>0?n.push(p):f.transparent===!0?i.push(p):e.push(p)}function c(u,d,f,g,_,m){const p=o(u,d,f,g,_,m);f.transmission>0?n.unshift(p):f.transparent===!0?i.unshift(p):e.unshift(p)}function l(u,d){e.length>1&&e.sort(u||g0),n.length>1&&n.sort(d||vl),i.length>1&&i.sort(d||vl)}function h(){for(let u=t,d=r.length;u<d;u++){const f=r[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:i,init:s,push:a,unshift:c,finish:h,sort:l}}function _0(){let r=new WeakMap;function t(n,i){const s=r.get(n);let o;return s===void 0?(o=new yl,r.set(n,[o])):i>=s.length?(o=new yl,s.push(o)):o=s[i],o}function e(){r=new WeakMap}return{get:t,dispose:e}}function x0(){const r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new E,color:new yt};break;case"SpotLight":e={position:new E,direction:new E,color:new yt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new E,color:new yt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new E,skyColor:new yt,groundColor:new yt};break;case"RectAreaLight":e={color:new yt,position:new E,halfWidth:new E,halfHeight:new E};break}return r[t.id]=e,e}}}function v0(){const r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new It};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new It};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new It,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[t.id]=e,e}}}let y0=0;function M0(r,t){return(t.castShadow?2:0)-(r.castShadow?2:0)+(t.map?1:0)-(r.map?1:0)}function b0(r){const t=new x0,e=v0(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new E);const i=new E,s=new kt,o=new kt;function a(l){let h=0,u=0,d=0;for(let v=0;v<9;v++)n.probe[v].set(0,0,0);let f=0,g=0,_=0,m=0,p=0,b=0,T=0,y=0,A=0,w=0,R=0;l.sort(M0);for(let v=0,x=l.length;v<x;v++){const P=l[v],D=P.color,k=P.intensity,H=P.distance,G=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=D.r*k,u+=D.g*k,d+=D.b*k;else if(P.isLightProbe){for(let q=0;q<9;q++)n.probe[q].addScaledVector(P.sh.coefficients[q],k);R++}else if(P.isDirectionalLight){const q=t.get(P);if(q.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const Z=P.shadow,W=e.get(P);W.shadowIntensity=Z.intensity,W.shadowBias=Z.bias,W.shadowNormalBias=Z.normalBias,W.shadowRadius=Z.radius,W.shadowMapSize=Z.mapSize,n.directionalShadow[f]=W,n.directionalShadowMap[f]=G,n.directionalShadowMatrix[f]=P.shadow.matrix,b++}n.directional[f]=q,f++}else if(P.isSpotLight){const q=t.get(P);q.position.setFromMatrixPosition(P.matrixWorld),q.color.copy(D).multiplyScalar(k),q.distance=H,q.coneCos=Math.cos(P.angle),q.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),q.decay=P.decay,n.spot[_]=q;const Z=P.shadow;if(P.map&&(n.spotLightMap[A]=P.map,A++,Z.updateMatrices(P),P.castShadow&&w++),n.spotLightMatrix[_]=Z.matrix,P.castShadow){const W=e.get(P);W.shadowIntensity=Z.intensity,W.shadowBias=Z.bias,W.shadowNormalBias=Z.normalBias,W.shadowRadius=Z.radius,W.shadowMapSize=Z.mapSize,n.spotShadow[_]=W,n.spotShadowMap[_]=G,y++}_++}else if(P.isRectAreaLight){const q=t.get(P);q.color.copy(D).multiplyScalar(k),q.halfWidth.set(P.width*.5,0,0),q.halfHeight.set(0,P.height*.5,0),n.rectArea[m]=q,m++}else if(P.isPointLight){const q=t.get(P);if(q.color.copy(P.color).multiplyScalar(P.intensity),q.distance=P.distance,q.decay=P.decay,P.castShadow){const Z=P.shadow,W=e.get(P);W.shadowIntensity=Z.intensity,W.shadowBias=Z.bias,W.shadowNormalBias=Z.normalBias,W.shadowRadius=Z.radius,W.shadowMapSize=Z.mapSize,W.shadowCameraNear=Z.camera.near,W.shadowCameraFar=Z.camera.far,n.pointShadow[g]=W,n.pointShadowMap[g]=G,n.pointShadowMatrix[g]=P.shadow.matrix,T++}n.point[g]=q,g++}else if(P.isHemisphereLight){const q=t.get(P);q.skyColor.copy(P.color).multiplyScalar(k),q.groundColor.copy(P.groundColor).multiplyScalar(k),n.hemi[p]=q,p++}}m>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=at.LTC_FLOAT_1,n.rectAreaLTC2=at.LTC_FLOAT_2):(n.rectAreaLTC1=at.LTC_HALF_1,n.rectAreaLTC2=at.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;const I=n.hash;(I.directionalLength!==f||I.pointLength!==g||I.spotLength!==_||I.rectAreaLength!==m||I.hemiLength!==p||I.numDirectionalShadows!==b||I.numPointShadows!==T||I.numSpotShadows!==y||I.numSpotMaps!==A||I.numLightProbes!==R)&&(n.directional.length=f,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.pointShadow.length=T,n.pointShadowMap.length=T,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=b,n.pointShadowMatrix.length=T,n.spotLightMatrix.length=y+A-w,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=R,I.directionalLength=f,I.pointLength=g,I.spotLength=_,I.rectAreaLength=m,I.hemiLength=p,I.numDirectionalShadows=b,I.numPointShadows=T,I.numSpotShadows=y,I.numSpotMaps=A,I.numLightProbes=R,n.version=y0++)}function c(l,h){let u=0,d=0,f=0,g=0,_=0;const m=h.matrixWorldInverse;for(let p=0,b=l.length;p<b;p++){const T=l[p];if(T.isDirectionalLight){const y=n.directional[u];y.direction.setFromMatrixPosition(T.matrixWorld),i.setFromMatrixPosition(T.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(m),u++}else if(T.isSpotLight){const y=n.spot[f];y.position.setFromMatrixPosition(T.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(T.matrixWorld),i.setFromMatrixPosition(T.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(m),f++}else if(T.isRectAreaLight){const y=n.rectArea[g];y.position.setFromMatrixPosition(T.matrixWorld),y.position.applyMatrix4(m),o.identity(),s.copy(T.matrixWorld),s.premultiply(m),o.extractRotation(s),y.halfWidth.set(T.width*.5,0,0),y.halfHeight.set(0,T.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),g++}else if(T.isPointLight){const y=n.point[d];y.position.setFromMatrixPosition(T.matrixWorld),y.position.applyMatrix4(m),d++}else if(T.isHemisphereLight){const y=n.hemi[_];y.direction.setFromMatrixPosition(T.matrixWorld),y.direction.transformDirection(m),_++}}}return{setup:a,setupView:c,state:n}}function Ml(r){const t=new b0(r),e=[],n=[];function i(h){l.camera=h,e.length=0,n.length=0}function s(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:a,setupLightsView:c,pushLight:s,pushShadow:o}}function S0(r){let t=new WeakMap;function e(i,s=0){const o=t.get(i);let a;return o===void 0?(a=new Ml(r),t.set(i,[a])):s>=o.length?(a=new Ml(r),o.push(a)):a=o[s],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const w0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,T0=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function E0(r,t,e){let n=new Va;const i=new It,s=new It,o=new Jt,a=new bd({depthPacking:pu}),c=new Sd,l={},h=e.maxTextureSize,u={[kn]:Xe,[Xe]:kn,[$e]:$e},d=new ti({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new It},radius:{value:4}},vertexShader:w0,fragmentShader:T0}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const g=new be;g.setAttribute("position",new Oe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new U(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Bl;let p=this.type;this.render=function(w,R,I){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;const v=r.getRenderTarget(),x=r.getActiveCubeFace(),P=r.getActiveMipmapLevel(),D=r.state;D.setBlending(Zn),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);const k=p!==Nn&&this.type===Nn,H=p===Nn&&this.type!==Nn;for(let G=0,q=w.length;G<q;G++){const Z=w[G],W=Z.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",Z,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;i.copy(W.mapSize);const ct=W.getFrameExtents();if(i.multiply(ct),s.copy(W.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(s.x=Math.floor(h/ct.x),i.x=s.x*ct.x,W.mapSize.x=s.x),i.y>h&&(s.y=Math.floor(h/ct.y),i.y=s.y*ct.y,W.mapSize.y=s.y)),W.map===null||k===!0||H===!0){const Et=this.type!==Nn?{minFilter:He,magFilter:He}:{};W.map!==null&&W.map.dispose(),W.map=new gi(i.x,i.y,Et),W.map.texture.name=Z.name+".shadowMap",W.camera.updateProjectionMatrix()}r.setRenderTarget(W.map),r.clear();const dt=W.getViewportCount();for(let Et=0;Et<dt;Et++){const Wt=W.getViewport(Et);o.set(s.x*Wt.x,s.y*Wt.y,s.x*Wt.z,s.y*Wt.w),D.viewport(o),W.updateMatrices(Z,Et),n=W.getFrustum(),y(R,I,W.camera,Z,this.type)}W.isPointLightShadow!==!0&&this.type===Nn&&b(W,I),W.needsUpdate=!1}p=this.type,m.needsUpdate=!1,r.setRenderTarget(v,x,P)};function b(w,R){const I=t.update(_);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new gi(i.x,i.y)),d.uniforms.shadow_pass.value=w.map.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,r.setRenderTarget(w.mapPass),r.clear(),r.renderBufferDirect(R,null,I,d,_,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,r.setRenderTarget(w.map),r.clear(),r.renderBufferDirect(R,null,I,f,_,null)}function T(w,R,I,v){let x=null;const P=I.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(P!==void 0)x=P;else if(x=I.isPointLight===!0?c:a,r.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){const D=x.uuid,k=R.uuid;let H=l[D];H===void 0&&(H={},l[D]=H);let G=H[k];G===void 0&&(G=x.clone(),H[k]=G,R.addEventListener("dispose",A)),x=G}if(x.visible=R.visible,x.wireframe=R.wireframe,v===Nn?x.side=R.shadowSide!==null?R.shadowSide:R.side:x.side=R.shadowSide!==null?R.shadowSide:u[R.side],x.alphaMap=R.alphaMap,x.alphaTest=R.alphaToCoverage===!0?.5:R.alphaTest,x.map=R.map,x.clipShadows=R.clipShadows,x.clippingPlanes=R.clippingPlanes,x.clipIntersection=R.clipIntersection,x.displacementMap=R.displacementMap,x.displacementScale=R.displacementScale,x.displacementBias=R.displacementBias,x.wireframeLinewidth=R.wireframeLinewidth,x.linewidth=R.linewidth,I.isPointLight===!0&&x.isMeshDistanceMaterial===!0){const D=r.properties.get(x);D.light=I}return x}function y(w,R,I,v,x){if(w.visible===!1)return;if(w.layers.test(R.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&x===Nn)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,w.matrixWorld);const k=t.update(w),H=w.material;if(Array.isArray(H)){const G=k.groups;for(let q=0,Z=G.length;q<Z;q++){const W=G[q],ct=H[W.materialIndex];if(ct&&ct.visible){const dt=T(w,ct,v,x);w.onBeforeShadow(r,w,R,I,k,dt,W),r.renderBufferDirect(I,null,k,dt,w,W),w.onAfterShadow(r,w,R,I,k,dt,W)}}}else if(H.visible){const G=T(w,H,v,x);w.onBeforeShadow(r,w,R,I,k,G,null),r.renderBufferDirect(I,null,k,G,w,null),w.onAfterShadow(r,w,R,I,k,G,null)}}const D=w.children;for(let k=0,H=D.length;k<H;k++)y(D[k],R,I,v,x)}function A(w){w.target.removeEventListener("dispose",A);for(const I in l){const v=l[I],x=w.target.uuid;x in v&&(v[x].dispose(),delete v[x])}}}const A0={[No]:Uo,[Fo]:ko,[Oo]:zo,[Xi]:Bo,[Uo]:No,[ko]:Fo,[zo]:Oo,[Bo]:Xi};function R0(r,t){function e(){let N=!1;const st=new Jt;let ot=null;const pt=new Jt(0,0,0,0);return{setMask:function(et){ot!==et&&!N&&(r.colorMask(et,et,et,et),ot=et)},setLocked:function(et){N=et},setClear:function(et,j,_t,Ot,ue){ue===!0&&(et*=Ot,j*=Ot,_t*=Ot),st.set(et,j,_t,Ot),pt.equals(st)===!1&&(r.clearColor(et,j,_t,Ot),pt.copy(st))},reset:function(){N=!1,ot=null,pt.set(-1,0,0,0)}}}function n(){let N=!1,st=!1,ot=null,pt=null,et=null;return{setReversed:function(j){if(st!==j){const _t=t.get("EXT_clip_control");j?_t.clipControlEXT(_t.LOWER_LEFT_EXT,_t.ZERO_TO_ONE_EXT):_t.clipControlEXT(_t.LOWER_LEFT_EXT,_t.NEGATIVE_ONE_TO_ONE_EXT),st=j;const Ot=et;et=null,this.setClear(Ot)}},getReversed:function(){return st},setTest:function(j){j?J(r.DEPTH_TEST):mt(r.DEPTH_TEST)},setMask:function(j){ot!==j&&!N&&(r.depthMask(j),ot=j)},setFunc:function(j){if(st&&(j=A0[j]),pt!==j){switch(j){case No:r.depthFunc(r.NEVER);break;case Uo:r.depthFunc(r.ALWAYS);break;case Fo:r.depthFunc(r.LESS);break;case Xi:r.depthFunc(r.LEQUAL);break;case Oo:r.depthFunc(r.EQUAL);break;case Bo:r.depthFunc(r.GEQUAL);break;case ko:r.depthFunc(r.GREATER);break;case zo:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}pt=j}},setLocked:function(j){N=j},setClear:function(j){et!==j&&(st&&(j=1-j),r.clearDepth(j),et=j)},reset:function(){N=!1,ot=null,pt=null,et=null,st=!1}}}function i(){let N=!1,st=null,ot=null,pt=null,et=null,j=null,_t=null,Ot=null,ue=null;return{setTest:function(ne){N||(ne?J(r.STENCIL_TEST):mt(r.STENCIL_TEST))},setMask:function(ne){st!==ne&&!N&&(r.stencilMask(ne),st=ne)},setFunc:function(ne,An,vn){(ot!==ne||pt!==An||et!==vn)&&(r.stencilFunc(ne,An,vn),ot=ne,pt=An,et=vn)},setOp:function(ne,An,vn){(j!==ne||_t!==An||Ot!==vn)&&(r.stencilOp(ne,An,vn),j=ne,_t=An,Ot=vn)},setLocked:function(ne){N=ne},setClear:function(ne){ue!==ne&&(r.clearStencil(ne),ue=ne)},reset:function(){N=!1,st=null,ot=null,pt=null,et=null,j=null,_t=null,Ot=null,ue=null}}}const s=new e,o=new n,a=new i,c=new WeakMap,l=new WeakMap;let h={},u={},d=new WeakMap,f=[],g=null,_=!1,m=null,p=null,b=null,T=null,y=null,A=null,w=null,R=new yt(0,0,0),I=0,v=!1,x=null,P=null,D=null,k=null,H=null;const G=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let q=!1,Z=0;const W=r.getParameter(r.VERSION);W.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(W)[1]),q=Z>=1):W.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),q=Z>=2);let ct=null,dt={};const Et=r.getParameter(r.SCISSOR_BOX),Wt=r.getParameter(r.VIEWPORT),he=new Jt().fromArray(Et),pe=new Jt().fromArray(Wt);function ee(N,st,ot,pt){const et=new Uint8Array(4),j=r.createTexture();r.bindTexture(N,j),r.texParameteri(N,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(N,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let _t=0;_t<ot;_t++)N===r.TEXTURE_3D||N===r.TEXTURE_2D_ARRAY?r.texImage3D(st,0,r.RGBA,1,1,pt,0,r.RGBA,r.UNSIGNED_BYTE,et):r.texImage2D(st+_t,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,et);return j}const Y={};Y[r.TEXTURE_2D]=ee(r.TEXTURE_2D,r.TEXTURE_2D,1),Y[r.TEXTURE_CUBE_MAP]=ee(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),Y[r.TEXTURE_2D_ARRAY]=ee(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),Y[r.TEXTURE_3D]=ee(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),J(r.DEPTH_TEST),o.setFunc(Xi),Nt(!1),xt(nc),J(r.CULL_FACE),me(Zn);function J(N){h[N]!==!0&&(r.enable(N),h[N]=!0)}function mt(N){h[N]!==!1&&(r.disable(N),h[N]=!1)}function Ft(N,st){return u[N]!==st?(r.bindFramebuffer(N,st),u[N]=st,N===r.DRAW_FRAMEBUFFER&&(u[r.FRAMEBUFFER]=st),N===r.FRAMEBUFFER&&(u[r.DRAW_FRAMEBUFFER]=st),!0):!1}function Tt(N,st){let ot=f,pt=!1;if(N){ot=d.get(st),ot===void 0&&(ot=[],d.set(st,ot));const et=N.textures;if(ot.length!==et.length||ot[0]!==r.COLOR_ATTACHMENT0){for(let j=0,_t=et.length;j<_t;j++)ot[j]=r.COLOR_ATTACHMENT0+j;ot.length=et.length,pt=!0}}else ot[0]!==r.BACK&&(ot[0]=r.BACK,pt=!0);pt&&r.drawBuffers(ot)}function Yt(N){return g!==N?(r.useProgram(N),g=N,!0):!1}const Le={[fi]:r.FUNC_ADD,[kh]:r.FUNC_SUBTRACT,[zh]:r.FUNC_REVERSE_SUBTRACT};Le[Vh]=r.MIN,Le[Hh]=r.MAX;const L={[Gh]:r.ZERO,[Wh]:r.ONE,[Xh]:r.SRC_COLOR,[Lo]:r.SRC_ALPHA,[Zh]:r.SRC_ALPHA_SATURATE,[jh]:r.DST_COLOR,[Kh]:r.DST_ALPHA,[qh]:r.ONE_MINUS_SRC_COLOR,[Do]:r.ONE_MINUS_SRC_ALPHA,[$h]:r.ONE_MINUS_DST_COLOR,[Yh]:r.ONE_MINUS_DST_ALPHA,[Jh]:r.CONSTANT_COLOR,[Qh]:r.ONE_MINUS_CONSTANT_COLOR,[tu]:r.CONSTANT_ALPHA,[eu]:r.ONE_MINUS_CONSTANT_ALPHA};function me(N,st,ot,pt,et,j,_t,Ot,ue,ne){if(N===Zn){_===!0&&(mt(r.BLEND),_=!1);return}if(_===!1&&(J(r.BLEND),_=!0),N!==Bh){if(N!==m||ne!==v){if((p!==fi||y!==fi)&&(r.blendEquation(r.FUNC_ADD),p=fi,y=fi),ne)switch(N){case Hi:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case ic:r.blendFunc(r.ONE,r.ONE);break;case sc:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Ar:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case Hi:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case ic:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case sc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ar:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}b=null,T=null,A=null,w=null,R.set(0,0,0),I=0,m=N,v=ne}return}et=et||st,j=j||ot,_t=_t||pt,(st!==p||et!==y)&&(r.blendEquationSeparate(Le[st],Le[et]),p=st,y=et),(ot!==b||pt!==T||j!==A||_t!==w)&&(r.blendFuncSeparate(L[ot],L[pt],L[j],L[_t]),b=ot,T=pt,A=j,w=_t),(Ot.equals(R)===!1||ue!==I)&&(r.blendColor(Ot.r,Ot.g,Ot.b,ue),R.copy(Ot),I=ue),m=N,v=!1}function Bt(N,st){N.side===$e?mt(r.CULL_FACE):J(r.CULL_FACE);let ot=N.side===Xe;st&&(ot=!ot),Nt(ot),N.blending===Hi&&N.transparent===!1?me(Zn):me(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),s.setMask(N.colorWrite);const pt=N.stencilWrite;a.setTest(pt),pt&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),vt(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?J(r.SAMPLE_ALPHA_TO_COVERAGE):mt(r.SAMPLE_ALPHA_TO_COVERAGE)}function Nt(N){x!==N&&(N?r.frontFace(r.CW):r.frontFace(r.CCW),x=N)}function xt(N){N!==Fh?(J(r.CULL_FACE),N!==P&&(N===nc?r.cullFace(r.BACK):N===Oh?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):mt(r.CULL_FACE),P=N}function ge(N){N!==D&&(q&&r.lineWidth(N),D=N)}function vt(N,st,ot){N?(J(r.POLYGON_OFFSET_FILL),(k!==st||H!==ot)&&(r.polygonOffset(st,ot),k=st,H=ot)):mt(r.POLYGON_OFFSET_FILL)}function Ht(N){N?J(r.SCISSOR_TEST):mt(r.SCISSOR_TEST)}function Re(N){N===void 0&&(N=r.TEXTURE0+G-1),ct!==N&&(r.activeTexture(N),ct=N)}function Me(N,st,ot){ot===void 0&&(ct===null?ot=r.TEXTURE0+G-1:ot=ct);let pt=dt[ot];pt===void 0&&(pt={type:void 0,texture:void 0},dt[ot]=pt),(pt.type!==N||pt.texture!==st)&&(ct!==ot&&(r.activeTexture(ot),ct=ot),r.bindTexture(N,st||Y[N]),pt.type=N,pt.texture=st)}function C(){const N=dt[ct];N!==void 0&&N.type!==void 0&&(r.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function M(){try{r.compressedTexImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function B(){try{r.compressedTexImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function K(){try{r.texSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function $(){try{r.texSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function X(){try{r.compressedTexSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function wt(){try{r.compressedTexSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function rt(){try{r.texStorage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Mt(){try{r.texStorage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function bt(){try{r.texImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function it(){try{r.texImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ut(N){he.equals(N)===!1&&(r.scissor(N.x,N.y,N.z,N.w),he.copy(N))}function Dt(N){pe.equals(N)===!1&&(r.viewport(N.x,N.y,N.z,N.w),pe.copy(N))}function St(N,st){let ot=l.get(st);ot===void 0&&(ot=new WeakMap,l.set(st,ot));let pt=ot.get(N);pt===void 0&&(pt=r.getUniformBlockIndex(st,N.name),ot.set(N,pt))}function lt(N,st){const pt=l.get(st).get(N);c.get(st)!==pt&&(r.uniformBlockBinding(st,pt,N.__bindingPointIndex),c.set(st,pt))}function zt(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),o.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),h={},ct=null,dt={},u={},d=new WeakMap,f=[],g=null,_=!1,m=null,p=null,b=null,T=null,y=null,A=null,w=null,R=new yt(0,0,0),I=0,v=!1,x=null,P=null,D=null,k=null,H=null,he.set(0,0,r.canvas.width,r.canvas.height),pe.set(0,0,r.canvas.width,r.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:J,disable:mt,bindFramebuffer:Ft,drawBuffers:Tt,useProgram:Yt,setBlending:me,setMaterial:Bt,setFlipSided:Nt,setCullFace:xt,setLineWidth:ge,setPolygonOffset:vt,setScissorTest:Ht,activeTexture:Re,bindTexture:Me,unbindTexture:C,compressedTexImage2D:M,compressedTexImage3D:B,texImage2D:bt,texImage3D:it,updateUBOMapping:St,uniformBlockBinding:lt,texStorage2D:rt,texStorage3D:Mt,texSubImage2D:K,texSubImage3D:$,compressedTexSubImage2D:X,compressedTexSubImage3D:wt,scissor:ut,viewport:Dt,reset:zt}}function C0(r,t,e,n,i,s,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new It,h=new WeakMap;let u;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,M){return f?new OffscreenCanvas(C,M):Ds("canvas")}function _(C,M,B){let K=1;const $=Me(C);if(($.width>B||$.height>B)&&(K=B/Math.max($.width,$.height)),K<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const X=Math.floor(K*$.width),wt=Math.floor(K*$.height);u===void 0&&(u=g(X,wt));const rt=M?g(X,wt):u;return rt.width=X,rt.height=wt,rt.getContext("2d").drawImage(C,0,0,X,wt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+$.width+"x"+$.height+") to ("+X+"x"+wt+")."),rt}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+$.width+"x"+$.height+")."),C;return C}function m(C){return C.generateMipmaps}function p(C){r.generateMipmap(C)}function b(C){return C.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?r.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function T(C,M,B,K,$=!1){if(C!==null){if(r[C]!==void 0)return r[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let X=M;if(M===r.RED&&(B===r.FLOAT&&(X=r.R32F),B===r.HALF_FLOAT&&(X=r.R16F),B===r.UNSIGNED_BYTE&&(X=r.R8)),M===r.RED_INTEGER&&(B===r.UNSIGNED_BYTE&&(X=r.R8UI),B===r.UNSIGNED_SHORT&&(X=r.R16UI),B===r.UNSIGNED_INT&&(X=r.R32UI),B===r.BYTE&&(X=r.R8I),B===r.SHORT&&(X=r.R16I),B===r.INT&&(X=r.R32I)),M===r.RG&&(B===r.FLOAT&&(X=r.RG32F),B===r.HALF_FLOAT&&(X=r.RG16F),B===r.UNSIGNED_BYTE&&(X=r.RG8)),M===r.RG_INTEGER&&(B===r.UNSIGNED_BYTE&&(X=r.RG8UI),B===r.UNSIGNED_SHORT&&(X=r.RG16UI),B===r.UNSIGNED_INT&&(X=r.RG32UI),B===r.BYTE&&(X=r.RG8I),B===r.SHORT&&(X=r.RG16I),B===r.INT&&(X=r.RG32I)),M===r.RGB_INTEGER&&(B===r.UNSIGNED_BYTE&&(X=r.RGB8UI),B===r.UNSIGNED_SHORT&&(X=r.RGB16UI),B===r.UNSIGNED_INT&&(X=r.RGB32UI),B===r.BYTE&&(X=r.RGB8I),B===r.SHORT&&(X=r.RGB16I),B===r.INT&&(X=r.RGB32I)),M===r.RGBA_INTEGER&&(B===r.UNSIGNED_BYTE&&(X=r.RGBA8UI),B===r.UNSIGNED_SHORT&&(X=r.RGBA16UI),B===r.UNSIGNED_INT&&(X=r.RGBA32UI),B===r.BYTE&&(X=r.RGBA8I),B===r.SHORT&&(X=r.RGBA16I),B===r.INT&&(X=r.RGBA32I)),M===r.RGB&&(B===r.UNSIGNED_INT_5_9_9_9_REV&&(X=r.RGB9_E5),B===r.UNSIGNED_INT_10F_11F_11F_REV&&(X=r.R11F_G11F_B10F)),M===r.RGBA){const wt=$?Cr:jt.getTransfer(K);B===r.FLOAT&&(X=r.RGBA32F),B===r.HALF_FLOAT&&(X=r.RGBA16F),B===r.UNSIGNED_BYTE&&(X=wt===oe?r.SRGB8_ALPHA8:r.RGBA8),B===r.UNSIGNED_SHORT_4_4_4_4&&(X=r.RGBA4),B===r.UNSIGNED_SHORT_5_5_5_1&&(X=r.RGB5_A1)}return(X===r.R16F||X===r.R32F||X===r.RG16F||X===r.RG32F||X===r.RGBA16F||X===r.RGBA32F)&&t.get("EXT_color_buffer_float"),X}function y(C,M){let B;return C?M===null||M===mi||M===Rs?B=r.DEPTH24_STENCIL8:M===pn?B=r.DEPTH32F_STENCIL8:M===As&&(B=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===mi||M===Rs?B=r.DEPTH_COMPONENT24:M===pn?B=r.DEPTH_COMPONENT32F:M===As&&(B=r.DEPTH_COMPONENT16),B}function A(C,M){return m(C)===!0||C.isFramebufferTexture&&C.minFilter!==He&&C.minFilter!==Ze?Math.log2(Math.max(M.width,M.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?M.mipmaps.length:1}function w(C){const M=C.target;M.removeEventListener("dispose",w),I(M),M.isVideoTexture&&h.delete(M)}function R(C){const M=C.target;M.removeEventListener("dispose",R),x(M)}function I(C){const M=n.get(C);if(M.__webglInit===void 0)return;const B=C.source,K=d.get(B);if(K){const $=K[M.__cacheKey];$.usedTimes--,$.usedTimes===0&&v(C),Object.keys(K).length===0&&d.delete(B)}n.remove(C)}function v(C){const M=n.get(C);r.deleteTexture(M.__webglTexture);const B=C.source,K=d.get(B);delete K[M.__cacheKey],o.memory.textures--}function x(C){const M=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(M.__webglFramebuffer[K]))for(let $=0;$<M.__webglFramebuffer[K].length;$++)r.deleteFramebuffer(M.__webglFramebuffer[K][$]);else r.deleteFramebuffer(M.__webglFramebuffer[K]);M.__webglDepthbuffer&&r.deleteRenderbuffer(M.__webglDepthbuffer[K])}else{if(Array.isArray(M.__webglFramebuffer))for(let K=0;K<M.__webglFramebuffer.length;K++)r.deleteFramebuffer(M.__webglFramebuffer[K]);else r.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&r.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&r.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let K=0;K<M.__webglColorRenderbuffer.length;K++)M.__webglColorRenderbuffer[K]&&r.deleteRenderbuffer(M.__webglColorRenderbuffer[K]);M.__webglDepthRenderbuffer&&r.deleteRenderbuffer(M.__webglDepthRenderbuffer)}const B=C.textures;for(let K=0,$=B.length;K<$;K++){const X=n.get(B[K]);X.__webglTexture&&(r.deleteTexture(X.__webglTexture),o.memory.textures--),n.remove(B[K])}n.remove(C)}let P=0;function D(){P=0}function k(){const C=P;return C>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+i.maxTextures),P+=1,C}function H(C){const M=[];return M.push(C.wrapS),M.push(C.wrapT),M.push(C.wrapR||0),M.push(C.magFilter),M.push(C.minFilter),M.push(C.anisotropy),M.push(C.internalFormat),M.push(C.format),M.push(C.type),M.push(C.generateMipmaps),M.push(C.premultiplyAlpha),M.push(C.flipY),M.push(C.unpackAlignment),M.push(C.colorSpace),M.join()}function G(C,M){const B=n.get(C);if(C.isVideoTexture&&Ht(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&B.__version!==C.version){const K=C.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(B,C,M);return}}else C.isExternalTexture&&(B.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(r.TEXTURE_2D,B.__webglTexture,r.TEXTURE0+M)}function q(C,M){const B=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&B.__version!==C.version){Y(B,C,M);return}e.bindTexture(r.TEXTURE_2D_ARRAY,B.__webglTexture,r.TEXTURE0+M)}function Z(C,M){const B=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&B.__version!==C.version){Y(B,C,M);return}e.bindTexture(r.TEXTURE_3D,B.__webglTexture,r.TEXTURE0+M)}function W(C,M){const B=n.get(C);if(C.version>0&&B.__version!==C.version){J(B,C,M);return}e.bindTexture(r.TEXTURE_CUBE_MAP,B.__webglTexture,r.TEXTURE0+M)}const ct={[Yi]:r.REPEAT,[$n]:r.CLAMP_TO_EDGE,[Rr]:r.MIRRORED_REPEAT},dt={[He]:r.NEAREST,[Hl]:r.NEAREST_MIPMAP_NEAREST,[ys]:r.NEAREST_MIPMAP_LINEAR,[Ze]:r.LINEAR,[Mr]:r.LINEAR_MIPMAP_NEAREST,[Un]:r.LINEAR_MIPMAP_LINEAR},Et={[gu]:r.NEVER,[bu]:r.ALWAYS,[_u]:r.LESS,[Zl]:r.LEQUAL,[xu]:r.EQUAL,[Mu]:r.GEQUAL,[vu]:r.GREATER,[yu]:r.NOTEQUAL};function Wt(C,M){if(M.type===pn&&t.has("OES_texture_float_linear")===!1&&(M.magFilter===Ze||M.magFilter===Mr||M.magFilter===ys||M.magFilter===Un||M.minFilter===Ze||M.minFilter===Mr||M.minFilter===ys||M.minFilter===Un)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(C,r.TEXTURE_WRAP_S,ct[M.wrapS]),r.texParameteri(C,r.TEXTURE_WRAP_T,ct[M.wrapT]),(C===r.TEXTURE_3D||C===r.TEXTURE_2D_ARRAY)&&r.texParameteri(C,r.TEXTURE_WRAP_R,ct[M.wrapR]),r.texParameteri(C,r.TEXTURE_MAG_FILTER,dt[M.magFilter]),r.texParameteri(C,r.TEXTURE_MIN_FILTER,dt[M.minFilter]),M.compareFunction&&(r.texParameteri(C,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(C,r.TEXTURE_COMPARE_FUNC,Et[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===He||M.minFilter!==ys&&M.minFilter!==Un||M.type===pn&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){const B=t.get("EXT_texture_filter_anisotropic");r.texParameterf(C,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,i.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function he(C,M){let B=!1;C.__webglInit===void 0&&(C.__webglInit=!0,M.addEventListener("dispose",w));const K=M.source;let $=d.get(K);$===void 0&&($={},d.set(K,$));const X=H(M);if(X!==C.__cacheKey){$[X]===void 0&&($[X]={texture:r.createTexture(),usedTimes:0},o.memory.textures++,B=!0),$[X].usedTimes++;const wt=$[C.__cacheKey];wt!==void 0&&($[C.__cacheKey].usedTimes--,wt.usedTimes===0&&v(M)),C.__cacheKey=X,C.__webglTexture=$[X].texture}return B}function pe(C,M,B){return Math.floor(Math.floor(C/B)/M)}function ee(C,M,B,K){const X=C.updateRanges;if(X.length===0)e.texSubImage2D(r.TEXTURE_2D,0,0,0,M.width,M.height,B,K,M.data);else{X.sort((it,ut)=>it.start-ut.start);let wt=0;for(let it=1;it<X.length;it++){const ut=X[wt],Dt=X[it],St=ut.start+ut.count,lt=pe(Dt.start,M.width,4),zt=pe(ut.start,M.width,4);Dt.start<=St+1&&lt===zt&&pe(Dt.start+Dt.count-1,M.width,4)===lt?ut.count=Math.max(ut.count,Dt.start+Dt.count-ut.start):(++wt,X[wt]=Dt)}X.length=wt+1;const rt=r.getParameter(r.UNPACK_ROW_LENGTH),Mt=r.getParameter(r.UNPACK_SKIP_PIXELS),bt=r.getParameter(r.UNPACK_SKIP_ROWS);r.pixelStorei(r.UNPACK_ROW_LENGTH,M.width);for(let it=0,ut=X.length;it<ut;it++){const Dt=X[it],St=Math.floor(Dt.start/4),lt=Math.ceil(Dt.count/4),zt=St%M.width,N=Math.floor(St/M.width),st=lt,ot=1;r.pixelStorei(r.UNPACK_SKIP_PIXELS,zt),r.pixelStorei(r.UNPACK_SKIP_ROWS,N),e.texSubImage2D(r.TEXTURE_2D,0,zt,N,st,ot,B,K,M.data)}C.clearUpdateRanges(),r.pixelStorei(r.UNPACK_ROW_LENGTH,rt),r.pixelStorei(r.UNPACK_SKIP_PIXELS,Mt),r.pixelStorei(r.UNPACK_SKIP_ROWS,bt)}}function Y(C,M,B){let K=r.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(K=r.TEXTURE_2D_ARRAY),M.isData3DTexture&&(K=r.TEXTURE_3D);const $=he(C,M),X=M.source;e.bindTexture(K,C.__webglTexture,r.TEXTURE0+B);const wt=n.get(X);if(X.version!==wt.__version||$===!0){e.activeTexture(r.TEXTURE0+B);const rt=jt.getPrimaries(jt.workingColorSpace),Mt=M.colorSpace===jn?null:jt.getPrimaries(M.colorSpace),bt=M.colorSpace===jn||rt===Mt?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,M.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,M.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,bt);let it=_(M.image,!1,i.maxTextureSize);it=Re(M,it);const ut=s.convert(M.format,M.colorSpace),Dt=s.convert(M.type);let St=T(M.internalFormat,ut,Dt,M.colorSpace,M.isVideoTexture);Wt(K,M);let lt;const zt=M.mipmaps,N=M.isVideoTexture!==!0,st=wt.__version===void 0||$===!0,ot=X.dataReady,pt=A(M,it);if(M.isDepthTexture)St=y(M.format===Ps,M.type),st&&(N?e.texStorage2D(r.TEXTURE_2D,1,St,it.width,it.height):e.texImage2D(r.TEXTURE_2D,0,St,it.width,it.height,0,ut,Dt,null));else if(M.isDataTexture)if(zt.length>0){N&&st&&e.texStorage2D(r.TEXTURE_2D,pt,St,zt[0].width,zt[0].height);for(let et=0,j=zt.length;et<j;et++)lt=zt[et],N?ot&&e.texSubImage2D(r.TEXTURE_2D,et,0,0,lt.width,lt.height,ut,Dt,lt.data):e.texImage2D(r.TEXTURE_2D,et,St,lt.width,lt.height,0,ut,Dt,lt.data);M.generateMipmaps=!1}else N?(st&&e.texStorage2D(r.TEXTURE_2D,pt,St,it.width,it.height),ot&&ee(M,it,ut,Dt)):e.texImage2D(r.TEXTURE_2D,0,St,it.width,it.height,0,ut,Dt,it.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){N&&st&&e.texStorage3D(r.TEXTURE_2D_ARRAY,pt,St,zt[0].width,zt[0].height,it.depth);for(let et=0,j=zt.length;et<j;et++)if(lt=zt[et],M.format!==rn)if(ut!==null)if(N){if(ot)if(M.layerUpdates.size>0){const _t=Zc(lt.width,lt.height,M.format,M.type);for(const Ot of M.layerUpdates){const ue=lt.data.subarray(Ot*_t/lt.data.BYTES_PER_ELEMENT,(Ot+1)*_t/lt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,et,0,0,Ot,lt.width,lt.height,1,ut,ue)}M.clearLayerUpdates()}else e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,et,0,0,0,lt.width,lt.height,it.depth,ut,lt.data)}else e.compressedTexImage3D(r.TEXTURE_2D_ARRAY,et,St,lt.width,lt.height,it.depth,0,lt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else N?ot&&e.texSubImage3D(r.TEXTURE_2D_ARRAY,et,0,0,0,lt.width,lt.height,it.depth,ut,Dt,lt.data):e.texImage3D(r.TEXTURE_2D_ARRAY,et,St,lt.width,lt.height,it.depth,0,ut,Dt,lt.data)}else{N&&st&&e.texStorage2D(r.TEXTURE_2D,pt,St,zt[0].width,zt[0].height);for(let et=0,j=zt.length;et<j;et++)lt=zt[et],M.format!==rn?ut!==null?N?ot&&e.compressedTexSubImage2D(r.TEXTURE_2D,et,0,0,lt.width,lt.height,ut,lt.data):e.compressedTexImage2D(r.TEXTURE_2D,et,St,lt.width,lt.height,0,lt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):N?ot&&e.texSubImage2D(r.TEXTURE_2D,et,0,0,lt.width,lt.height,ut,Dt,lt.data):e.texImage2D(r.TEXTURE_2D,et,St,lt.width,lt.height,0,ut,Dt,lt.data)}else if(M.isDataArrayTexture)if(N){if(st&&e.texStorage3D(r.TEXTURE_2D_ARRAY,pt,St,it.width,it.height,it.depth),ot)if(M.layerUpdates.size>0){const et=Zc(it.width,it.height,M.format,M.type);for(const j of M.layerUpdates){const _t=it.data.subarray(j*et/it.data.BYTES_PER_ELEMENT,(j+1)*et/it.data.BYTES_PER_ELEMENT);e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,j,it.width,it.height,1,ut,Dt,_t)}M.clearLayerUpdates()}else e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,it.width,it.height,it.depth,ut,Dt,it.data)}else e.texImage3D(r.TEXTURE_2D_ARRAY,0,St,it.width,it.height,it.depth,0,ut,Dt,it.data);else if(M.isData3DTexture)N?(st&&e.texStorage3D(r.TEXTURE_3D,pt,St,it.width,it.height,it.depth),ot&&e.texSubImage3D(r.TEXTURE_3D,0,0,0,0,it.width,it.height,it.depth,ut,Dt,it.data)):e.texImage3D(r.TEXTURE_3D,0,St,it.width,it.height,it.depth,0,ut,Dt,it.data);else if(M.isFramebufferTexture){if(st)if(N)e.texStorage2D(r.TEXTURE_2D,pt,St,it.width,it.height);else{let et=it.width,j=it.height;for(let _t=0;_t<pt;_t++)e.texImage2D(r.TEXTURE_2D,_t,St,et,j,0,ut,Dt,null),et>>=1,j>>=1}}else if(zt.length>0){if(N&&st){const et=Me(zt[0]);e.texStorage2D(r.TEXTURE_2D,pt,St,et.width,et.height)}for(let et=0,j=zt.length;et<j;et++)lt=zt[et],N?ot&&e.texSubImage2D(r.TEXTURE_2D,et,0,0,ut,Dt,lt):e.texImage2D(r.TEXTURE_2D,et,St,ut,Dt,lt);M.generateMipmaps=!1}else if(N){if(st){const et=Me(it);e.texStorage2D(r.TEXTURE_2D,pt,St,et.width,et.height)}ot&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,ut,Dt,it)}else e.texImage2D(r.TEXTURE_2D,0,St,ut,Dt,it);m(M)&&p(K),wt.__version=X.version,M.onUpdate&&M.onUpdate(M)}C.__version=M.version}function J(C,M,B){if(M.image.length!==6)return;const K=he(C,M),$=M.source;e.bindTexture(r.TEXTURE_CUBE_MAP,C.__webglTexture,r.TEXTURE0+B);const X=n.get($);if($.version!==X.__version||K===!0){e.activeTexture(r.TEXTURE0+B);const wt=jt.getPrimaries(jt.workingColorSpace),rt=M.colorSpace===jn?null:jt.getPrimaries(M.colorSpace),Mt=M.colorSpace===jn||wt===rt?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,M.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,M.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Mt);const bt=M.isCompressedTexture||M.image[0].isCompressedTexture,it=M.image[0]&&M.image[0].isDataTexture,ut=[];for(let j=0;j<6;j++)!bt&&!it?ut[j]=_(M.image[j],!0,i.maxCubemapSize):ut[j]=it?M.image[j].image:M.image[j],ut[j]=Re(M,ut[j]);const Dt=ut[0],St=s.convert(M.format,M.colorSpace),lt=s.convert(M.type),zt=T(M.internalFormat,St,lt,M.colorSpace),N=M.isVideoTexture!==!0,st=X.__version===void 0||K===!0,ot=$.dataReady;let pt=A(M,Dt);Wt(r.TEXTURE_CUBE_MAP,M);let et;if(bt){N&&st&&e.texStorage2D(r.TEXTURE_CUBE_MAP,pt,zt,Dt.width,Dt.height);for(let j=0;j<6;j++){et=ut[j].mipmaps;for(let _t=0;_t<et.length;_t++){const Ot=et[_t];M.format!==rn?St!==null?N?ot&&e.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+j,_t,0,0,Ot.width,Ot.height,St,Ot.data):e.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+j,_t,zt,Ot.width,Ot.height,0,Ot.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):N?ot&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+j,_t,0,0,Ot.width,Ot.height,St,lt,Ot.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+j,_t,zt,Ot.width,Ot.height,0,St,lt,Ot.data)}}}else{if(et=M.mipmaps,N&&st){et.length>0&&pt++;const j=Me(ut[0]);e.texStorage2D(r.TEXTURE_CUBE_MAP,pt,zt,j.width,j.height)}for(let j=0;j<6;j++)if(it){N?ot&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,ut[j].width,ut[j].height,St,lt,ut[j].data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,zt,ut[j].width,ut[j].height,0,St,lt,ut[j].data);for(let _t=0;_t<et.length;_t++){const ue=et[_t].image[j].image;N?ot&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+j,_t+1,0,0,ue.width,ue.height,St,lt,ue.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+j,_t+1,zt,ue.width,ue.height,0,St,lt,ue.data)}}else{N?ot&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,St,lt,ut[j]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,zt,St,lt,ut[j]);for(let _t=0;_t<et.length;_t++){const Ot=et[_t];N?ot&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+j,_t+1,0,0,St,lt,Ot.image[j]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+j,_t+1,zt,St,lt,Ot.image[j])}}}m(M)&&p(r.TEXTURE_CUBE_MAP),X.__version=$.version,M.onUpdate&&M.onUpdate(M)}C.__version=M.version}function mt(C,M,B,K,$,X){const wt=s.convert(B.format,B.colorSpace),rt=s.convert(B.type),Mt=T(B.internalFormat,wt,rt,B.colorSpace),bt=n.get(M),it=n.get(B);if(it.__renderTarget=M,!bt.__hasExternalTextures){const ut=Math.max(1,M.width>>X),Dt=Math.max(1,M.height>>X);$===r.TEXTURE_3D||$===r.TEXTURE_2D_ARRAY?e.texImage3D($,X,Mt,ut,Dt,M.depth,0,wt,rt,null):e.texImage2D($,X,Mt,ut,Dt,0,wt,rt,null)}e.bindFramebuffer(r.FRAMEBUFFER,C),vt(M)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,K,$,it.__webglTexture,0,ge(M)):($===r.TEXTURE_2D||$>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&$<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,K,$,it.__webglTexture,X),e.bindFramebuffer(r.FRAMEBUFFER,null)}function Ft(C,M,B){if(r.bindRenderbuffer(r.RENDERBUFFER,C),M.depthBuffer){const K=M.depthTexture,$=K&&K.isDepthTexture?K.type:null,X=y(M.stencilBuffer,$),wt=M.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,rt=ge(M);vt(M)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,rt,X,M.width,M.height):B?r.renderbufferStorageMultisample(r.RENDERBUFFER,rt,X,M.width,M.height):r.renderbufferStorage(r.RENDERBUFFER,X,M.width,M.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,wt,r.RENDERBUFFER,C)}else{const K=M.textures;for(let $=0;$<K.length;$++){const X=K[$],wt=s.convert(X.format,X.colorSpace),rt=s.convert(X.type),Mt=T(X.internalFormat,wt,rt,X.colorSpace),bt=ge(M);B&&vt(M)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,bt,Mt,M.width,M.height):vt(M)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,bt,Mt,M.width,M.height):r.renderbufferStorage(r.RENDERBUFFER,Mt,M.width,M.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function Tt(C,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(r.FRAMEBUFFER,C),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const K=n.get(M.depthTexture);K.__renderTarget=M,(!K.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),G(M.depthTexture,0);const $=K.__webglTexture,X=ge(M);if(M.depthTexture.format===Cs)vt(M)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,$,0,X):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,$,0);else if(M.depthTexture.format===Ps)vt(M)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,$,0,X):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,$,0);else throw new Error("Unknown depthTexture format")}function Yt(C){const M=n.get(C),B=C.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==C.depthTexture){const K=C.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),K){const $=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,K.removeEventListener("dispose",$)};K.addEventListener("dispose",$),M.__depthDisposeCallback=$}M.__boundDepthTexture=K}if(C.depthTexture&&!M.__autoAllocateDepthBuffer){if(B)throw new Error("target.depthTexture not supported in Cube render targets");const K=C.texture.mipmaps;K&&K.length>0?Tt(M.__webglFramebuffer[0],C):Tt(M.__webglFramebuffer,C)}else if(B){M.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(e.bindFramebuffer(r.FRAMEBUFFER,M.__webglFramebuffer[K]),M.__webglDepthbuffer[K]===void 0)M.__webglDepthbuffer[K]=r.createRenderbuffer(),Ft(M.__webglDepthbuffer[K],C,!1);else{const $=C.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,X=M.__webglDepthbuffer[K];r.bindRenderbuffer(r.RENDERBUFFER,X),r.framebufferRenderbuffer(r.FRAMEBUFFER,$,r.RENDERBUFFER,X)}}else{const K=C.texture.mipmaps;if(K&&K.length>0?e.bindFramebuffer(r.FRAMEBUFFER,M.__webglFramebuffer[0]):e.bindFramebuffer(r.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=r.createRenderbuffer(),Ft(M.__webglDepthbuffer,C,!1);else{const $=C.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,X=M.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,X),r.framebufferRenderbuffer(r.FRAMEBUFFER,$,r.RENDERBUFFER,X)}}e.bindFramebuffer(r.FRAMEBUFFER,null)}function Le(C,M,B){const K=n.get(C);M!==void 0&&mt(K.__webglFramebuffer,C,C.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),B!==void 0&&Yt(C)}function L(C){const M=C.texture,B=n.get(C),K=n.get(M);C.addEventListener("dispose",R);const $=C.textures,X=C.isWebGLCubeRenderTarget===!0,wt=$.length>1;if(wt||(K.__webglTexture===void 0&&(K.__webglTexture=r.createTexture()),K.__version=M.version,o.memory.textures++),X){B.__webglFramebuffer=[];for(let rt=0;rt<6;rt++)if(M.mipmaps&&M.mipmaps.length>0){B.__webglFramebuffer[rt]=[];for(let Mt=0;Mt<M.mipmaps.length;Mt++)B.__webglFramebuffer[rt][Mt]=r.createFramebuffer()}else B.__webglFramebuffer[rt]=r.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){B.__webglFramebuffer=[];for(let rt=0;rt<M.mipmaps.length;rt++)B.__webglFramebuffer[rt]=r.createFramebuffer()}else B.__webglFramebuffer=r.createFramebuffer();if(wt)for(let rt=0,Mt=$.length;rt<Mt;rt++){const bt=n.get($[rt]);bt.__webglTexture===void 0&&(bt.__webglTexture=r.createTexture(),o.memory.textures++)}if(C.samples>0&&vt(C)===!1){B.__webglMultisampledFramebuffer=r.createFramebuffer(),B.__webglColorRenderbuffer=[],e.bindFramebuffer(r.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let rt=0;rt<$.length;rt++){const Mt=$[rt];B.__webglColorRenderbuffer[rt]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,B.__webglColorRenderbuffer[rt]);const bt=s.convert(Mt.format,Mt.colorSpace),it=s.convert(Mt.type),ut=T(Mt.internalFormat,bt,it,Mt.colorSpace,C.isXRRenderTarget===!0),Dt=ge(C);r.renderbufferStorageMultisample(r.RENDERBUFFER,Dt,ut,C.width,C.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+rt,r.RENDERBUFFER,B.__webglColorRenderbuffer[rt])}r.bindRenderbuffer(r.RENDERBUFFER,null),C.depthBuffer&&(B.__webglDepthRenderbuffer=r.createRenderbuffer(),Ft(B.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(r.FRAMEBUFFER,null)}}if(X){e.bindTexture(r.TEXTURE_CUBE_MAP,K.__webglTexture),Wt(r.TEXTURE_CUBE_MAP,M);for(let rt=0;rt<6;rt++)if(M.mipmaps&&M.mipmaps.length>0)for(let Mt=0;Mt<M.mipmaps.length;Mt++)mt(B.__webglFramebuffer[rt][Mt],C,M,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Mt);else mt(B.__webglFramebuffer[rt],C,M,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0);m(M)&&p(r.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(wt){for(let rt=0,Mt=$.length;rt<Mt;rt++){const bt=$[rt],it=n.get(bt);let ut=r.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(ut=C.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(ut,it.__webglTexture),Wt(ut,bt),mt(B.__webglFramebuffer,C,bt,r.COLOR_ATTACHMENT0+rt,ut,0),m(bt)&&p(ut)}e.unbindTexture()}else{let rt=r.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(rt=C.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(rt,K.__webglTexture),Wt(rt,M),M.mipmaps&&M.mipmaps.length>0)for(let Mt=0;Mt<M.mipmaps.length;Mt++)mt(B.__webglFramebuffer[Mt],C,M,r.COLOR_ATTACHMENT0,rt,Mt);else mt(B.__webglFramebuffer,C,M,r.COLOR_ATTACHMENT0,rt,0);m(M)&&p(rt),e.unbindTexture()}C.depthBuffer&&Yt(C)}function me(C){const M=C.textures;for(let B=0,K=M.length;B<K;B++){const $=M[B];if(m($)){const X=b(C),wt=n.get($).__webglTexture;e.bindTexture(X,wt),p(X),e.unbindTexture()}}}const Bt=[],Nt=[];function xt(C){if(C.samples>0){if(vt(C)===!1){const M=C.textures,B=C.width,K=C.height;let $=r.COLOR_BUFFER_BIT;const X=C.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,wt=n.get(C),rt=M.length>1;if(rt)for(let bt=0;bt<M.length;bt++)e.bindFramebuffer(r.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+bt,r.RENDERBUFFER,null),e.bindFramebuffer(r.FRAMEBUFFER,wt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+bt,r.TEXTURE_2D,null,0);e.bindFramebuffer(r.READ_FRAMEBUFFER,wt.__webglMultisampledFramebuffer);const Mt=C.texture.mipmaps;Mt&&Mt.length>0?e.bindFramebuffer(r.DRAW_FRAMEBUFFER,wt.__webglFramebuffer[0]):e.bindFramebuffer(r.DRAW_FRAMEBUFFER,wt.__webglFramebuffer);for(let bt=0;bt<M.length;bt++){if(C.resolveDepthBuffer&&(C.depthBuffer&&($|=r.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&($|=r.STENCIL_BUFFER_BIT)),rt){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,wt.__webglColorRenderbuffer[bt]);const it=n.get(M[bt]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,it,0)}r.blitFramebuffer(0,0,B,K,0,0,B,K,$,r.NEAREST),c===!0&&(Bt.length=0,Nt.length=0,Bt.push(r.COLOR_ATTACHMENT0+bt),C.depthBuffer&&C.resolveDepthBuffer===!1&&(Bt.push(X),Nt.push(X),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,Nt)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,Bt))}if(e.bindFramebuffer(r.READ_FRAMEBUFFER,null),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),rt)for(let bt=0;bt<M.length;bt++){e.bindFramebuffer(r.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+bt,r.RENDERBUFFER,wt.__webglColorRenderbuffer[bt]);const it=n.get(M[bt]).__webglTexture;e.bindFramebuffer(r.FRAMEBUFFER,wt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+bt,r.TEXTURE_2D,it,0)}e.bindFramebuffer(r.DRAW_FRAMEBUFFER,wt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&c){const M=C.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[M])}}}function ge(C){return Math.min(i.maxSamples,C.samples)}function vt(C){const M=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Ht(C){const M=o.render.frame;h.get(C)!==M&&(h.set(C,M),C.update())}function Re(C,M){const B=C.colorSpace,K=C.format,$=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||B!==Ge&&B!==jn&&(jt.getTransfer(B)===oe?(K!==rn||$!==wn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",B)),M}function Me(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(l.width=C.naturalWidth||C.width,l.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(l.width=C.displayWidth,l.height=C.displayHeight):(l.width=C.width,l.height=C.height),l}this.allocateTextureUnit=k,this.resetTextureUnits=D,this.setTexture2D=G,this.setTexture2DArray=q,this.setTexture3D=Z,this.setTextureCube=W,this.rebindTextures=Le,this.setupRenderTarget=L,this.updateRenderTargetMipmap=me,this.updateMultisampleRenderTarget=xt,this.setupDepthRenderbuffer=Yt,this.setupFrameBufferTexture=mt,this.useMultisampledRTT=vt}function P0(r,t){function e(n,i=jn){let s;const o=jt.getTransfer(i);if(n===wn)return r.UNSIGNED_BYTE;if(n===Pa)return r.UNSIGNED_SHORT_4_4_4_4;if(n===Ia)return r.UNSIGNED_SHORT_5_5_5_1;if(n===Xl)return r.UNSIGNED_INT_5_9_9_9_REV;if(n===ql)return r.UNSIGNED_INT_10F_11F_11F_REV;if(n===Gl)return r.BYTE;if(n===Wl)return r.SHORT;if(n===As)return r.UNSIGNED_SHORT;if(n===Ca)return r.INT;if(n===mi)return r.UNSIGNED_INT;if(n===pn)return r.FLOAT;if(n===Bs)return r.HALF_FLOAT;if(n===Kl)return r.ALPHA;if(n===Yl)return r.RGB;if(n===rn)return r.RGBA;if(n===Cs)return r.DEPTH_COMPONENT;if(n===Ps)return r.DEPTH_STENCIL;if(n===La)return r.RED;if(n===Da)return r.RED_INTEGER;if(n===jl)return r.RG;if(n===Na)return r.RG_INTEGER;if(n===Ua)return r.RGBA_INTEGER;if(n===br||n===Sr||n===wr||n===Tr)if(o===oe)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===br)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Sr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===wr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Tr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===br)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Sr)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===wr)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Tr)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Go||n===Wo||n===Xo||n===qo)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Go)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Wo)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Xo)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===qo)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ko||n===Yo||n===jo)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Ko||n===Yo)return o===oe?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===jo)return o===oe?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===$o||n===Zo||n===Jo||n===Qo||n===ta||n===ea||n===na||n===ia||n===sa||n===ra||n===oa||n===aa||n===ca||n===la)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===$o)return o===oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Zo)return o===oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Jo)return o===oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Qo)return o===oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ta)return o===oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ea)return o===oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===na)return o===oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ia)return o===oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===sa)return o===oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ra)return o===oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===oa)return o===oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===aa)return o===oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ca)return o===oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===la)return o===oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ha||n===ua||n===da)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===ha)return o===oe?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ua)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===da)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===fa||n===pa||n===ma||n===ga)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===fa)return s.COMPRESSED_RED_RGTC1_EXT;if(n===pa)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ma)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ga)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Rs?r.UNSIGNED_INT_24_8:r[n]!==void 0?r[n]:null}return{convert:e}}const I0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,L0=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class D0{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new dh(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new ti({vertexShader:I0,fragmentShader:L0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new U(new xi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class N0 extends es{constructor(t,e){super();const n=this;let i=null,s=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,g=null;const _=typeof XRWebGLBinding<"u",m=new D0,p={},b=e.getContextAttributes();let T=null,y=null;const A=[],w=[],R=new It;let I=null;const v=new Ve;v.viewport=new Jt;const x=new Ve;x.viewport=new Jt;const P=[v,x],D=new Gd;let k=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let J=A[Y];return J===void 0&&(J=new uo,A[Y]=J),J.getTargetRaySpace()},this.getControllerGrip=function(Y){let J=A[Y];return J===void 0&&(J=new uo,A[Y]=J),J.getGripSpace()},this.getHand=function(Y){let J=A[Y];return J===void 0&&(J=new uo,A[Y]=J),J.getHandSpace()};function G(Y){const J=w.indexOf(Y.inputSource);if(J===-1)return;const mt=A[J];mt!==void 0&&(mt.update(Y.inputSource,Y.frame,l||o),mt.dispatchEvent({type:Y.type,data:Y.inputSource}))}function q(){i.removeEventListener("select",G),i.removeEventListener("selectstart",G),i.removeEventListener("selectend",G),i.removeEventListener("squeeze",G),i.removeEventListener("squeezestart",G),i.removeEventListener("squeezeend",G),i.removeEventListener("end",q),i.removeEventListener("inputsourceschange",Z);for(let Y=0;Y<A.length;Y++){const J=w[Y];J!==null&&(w[Y]=null,A[Y].disconnect(J))}k=null,H=null,m.reset();for(const Y in p)delete p[Y];t.setRenderTarget(T),f=null,d=null,u=null,i=null,y=null,ee.stop(),n.isPresenting=!1,t.setPixelRatio(I),t.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){s=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(Y){l=Y},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(i,e)),u},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(Y){if(i=Y,i!==null){if(T=t.getRenderTarget(),i.addEventListener("select",G),i.addEventListener("selectstart",G),i.addEventListener("selectend",G),i.addEventListener("squeeze",G),i.addEventListener("squeezestart",G),i.addEventListener("squeezeend",G),i.addEventListener("end",q),i.addEventListener("inputsourceschange",Z),b.xrCompatible!==!0&&await e.makeXRCompatible(),I=t.getPixelRatio(),t.getSize(R),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let mt=null,Ft=null,Tt=null;b.depth&&(Tt=b.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,mt=b.stencil?Ps:Cs,Ft=b.stencil?Rs:mi);const Yt={colorFormat:e.RGBA8,depthFormat:Tt,scaleFactor:s};u=this.getBinding(),d=u.createProjectionLayer(Yt),i.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),y=new gi(d.textureWidth,d.textureHeight,{format:rn,type:wn,depthTexture:new uh(d.textureWidth,d.textureHeight,Ft,void 0,void 0,void 0,void 0,void 0,void 0,mt),stencilBuffer:b.stencil,colorSpace:t.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{const mt={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(i,e,mt),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new gi(f.framebufferWidth,f.framebufferHeight,{format:rn,type:wn,colorSpace:t.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await i.requestReferenceSpace(a),ee.setContext(i),ee.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Z(Y){for(let J=0;J<Y.removed.length;J++){const mt=Y.removed[J],Ft=w.indexOf(mt);Ft>=0&&(w[Ft]=null,A[Ft].disconnect(mt))}for(let J=0;J<Y.added.length;J++){const mt=Y.added[J];let Ft=w.indexOf(mt);if(Ft===-1){for(let Yt=0;Yt<A.length;Yt++)if(Yt>=w.length){w.push(mt),Ft=Yt;break}else if(w[Yt]===null){w[Yt]=mt,Ft=Yt;break}if(Ft===-1)break}const Tt=A[Ft];Tt&&Tt.connect(mt)}}const W=new E,ct=new E;function dt(Y,J,mt){W.setFromMatrixPosition(J.matrixWorld),ct.setFromMatrixPosition(mt.matrixWorld);const Ft=W.distanceTo(ct),Tt=J.projectionMatrix.elements,Yt=mt.projectionMatrix.elements,Le=Tt[14]/(Tt[10]-1),L=Tt[14]/(Tt[10]+1),me=(Tt[9]+1)/Tt[5],Bt=(Tt[9]-1)/Tt[5],Nt=(Tt[8]-1)/Tt[0],xt=(Yt[8]+1)/Yt[0],ge=Le*Nt,vt=Le*xt,Ht=Ft/(-Nt+xt),Re=Ht*-Nt;if(J.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(Re),Y.translateZ(Ht),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),Tt[10]===-1)Y.projectionMatrix.copy(J.projectionMatrix),Y.projectionMatrixInverse.copy(J.projectionMatrixInverse);else{const Me=Le+Ht,C=L+Ht,M=ge-Re,B=vt+(Ft-Re),K=me*L/C*Me,$=Bt*L/C*Me;Y.projectionMatrix.makePerspective(M,B,K,$,Me,C),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function Et(Y,J){J===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(J.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(i===null)return;let J=Y.near,mt=Y.far;m.texture!==null&&(m.depthNear>0&&(J=m.depthNear),m.depthFar>0&&(mt=m.depthFar)),D.near=x.near=v.near=J,D.far=x.far=v.far=mt,(k!==D.near||H!==D.far)&&(i.updateRenderState({depthNear:D.near,depthFar:D.far}),k=D.near,H=D.far),D.layers.mask=Y.layers.mask|6,v.layers.mask=D.layers.mask&3,x.layers.mask=D.layers.mask&5;const Ft=Y.parent,Tt=D.cameras;Et(D,Ft);for(let Yt=0;Yt<Tt.length;Yt++)Et(Tt[Yt],Ft);Tt.length===2?dt(D,v,x):D.projectionMatrix.copy(v.projectionMatrix),Wt(Y,D,Ft)};function Wt(Y,J,mt){mt===null?Y.matrix.copy(J.matrixWorld):(Y.matrix.copy(mt.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(J.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(J.projectionMatrix),Y.projectionMatrixInverse.copy(J.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=ji*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(Y){c=Y,d!==null&&(d.fixedFoveation=Y),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Y)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(D)},this.getCameraTexture=function(Y){return p[Y]};let he=null;function pe(Y,J){if(h=J.getViewerPose(l||o),g=J,h!==null){const mt=h.views;f!==null&&(t.setRenderTargetFramebuffer(y,f.framebuffer),t.setRenderTarget(y));let Ft=!1;mt.length!==D.cameras.length&&(D.cameras.length=0,Ft=!0);for(let L=0;L<mt.length;L++){const me=mt[L];let Bt=null;if(f!==null)Bt=f.getViewport(me);else{const xt=u.getViewSubImage(d,me);Bt=xt.viewport,L===0&&(t.setRenderTargetTextures(y,xt.colorTexture,xt.depthStencilTexture),t.setRenderTarget(y))}let Nt=P[L];Nt===void 0&&(Nt=new Ve,Nt.layers.enable(L),Nt.viewport=new Jt,P[L]=Nt),Nt.matrix.fromArray(me.transform.matrix),Nt.matrix.decompose(Nt.position,Nt.quaternion,Nt.scale),Nt.projectionMatrix.fromArray(me.projectionMatrix),Nt.projectionMatrixInverse.copy(Nt.projectionMatrix).invert(),Nt.viewport.set(Bt.x,Bt.y,Bt.width,Bt.height),L===0&&(D.matrix.copy(Nt.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),Ft===!0&&D.cameras.push(Nt)}const Tt=i.enabledFeatures;if(Tt&&Tt.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&_){u=n.getBinding();const L=u.getDepthInformation(mt[0]);L&&L.isValid&&L.texture&&m.init(L,i.renderState)}if(Tt&&Tt.includes("camera-access")&&_){t.state.unbindTexture(),u=n.getBinding();for(let L=0;L<mt.length;L++){const me=mt[L].camera;if(me){let Bt=p[me];Bt||(Bt=new dh,p[me]=Bt);const Nt=u.getCameraImage(me);Bt.sourceTexture=Nt}}}}for(let mt=0;mt<A.length;mt++){const Ft=w[mt],Tt=A[mt];Ft!==null&&Tt!==void 0&&Tt.update(Ft,J,l||o)}he&&he(Y,J),J.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:J}),g=null}const ee=new _h;ee.setAnimationLoop(pe),this.setAnimationLoop=function(Y){he=Y},this.dispose=function(){}}}const li=new gn,U0=new kt;function F0(r,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,ih(r)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function i(m,p,b,T,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),u(m,p)):p.isMeshPhongMaterial?(s(m,p),h(m,p)):p.isMeshStandardMaterial?(s(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,y)):p.isMeshMatcapMaterial?(s(m,p),g(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),_(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,b,T):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Xe&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Xe&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const b=t.get(p),T=b.envMap,y=b.envMapRotation;T&&(m.envMap.value=T,li.copy(y),li.x*=-1,li.y*=-1,li.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(li.y*=-1,li.z*=-1),m.envMapRotation.value.setFromMatrix4(U0.makeRotationFromEuler(li)),m.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,b,T){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*b,m.scale.value=T*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,b){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Xe&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){const b=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function O0(r,t,e,n){let i={},s={},o=[];const a=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function c(b,T){const y=T.program;n.uniformBlockBinding(b,y)}function l(b,T){let y=i[b.id];y===void 0&&(g(b),y=h(b),i[b.id]=y,b.addEventListener("dispose",m));const A=T.program;n.updateUBOMapping(b,A);const w=t.render.frame;s[b.id]!==w&&(d(b),s[b.id]=w)}function h(b){const T=u();b.__bindingPointIndex=T;const y=r.createBuffer(),A=b.__size,w=b.usage;return r.bindBuffer(r.UNIFORM_BUFFER,y),r.bufferData(r.UNIFORM_BUFFER,A,w),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,T,y),y}function u(){for(let b=0;b<a;b++)if(o.indexOf(b)===-1)return o.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(b){const T=i[b.id],y=b.uniforms,A=b.__cache;r.bindBuffer(r.UNIFORM_BUFFER,T);for(let w=0,R=y.length;w<R;w++){const I=Array.isArray(y[w])?y[w]:[y[w]];for(let v=0,x=I.length;v<x;v++){const P=I[v];if(f(P,w,v,A)===!0){const D=P.__offset,k=Array.isArray(P.value)?P.value:[P.value];let H=0;for(let G=0;G<k.length;G++){const q=k[G],Z=_(q);typeof q=="number"||typeof q=="boolean"?(P.__data[0]=q,r.bufferSubData(r.UNIFORM_BUFFER,D+H,P.__data)):q.isMatrix3?(P.__data[0]=q.elements[0],P.__data[1]=q.elements[1],P.__data[2]=q.elements[2],P.__data[3]=0,P.__data[4]=q.elements[3],P.__data[5]=q.elements[4],P.__data[6]=q.elements[5],P.__data[7]=0,P.__data[8]=q.elements[6],P.__data[9]=q.elements[7],P.__data[10]=q.elements[8],P.__data[11]=0):(q.toArray(P.__data,H),H+=Z.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,D,P.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function f(b,T,y,A){const w=b.value,R=T+"_"+y;if(A[R]===void 0)return typeof w=="number"||typeof w=="boolean"?A[R]=w:A[R]=w.clone(),!0;{const I=A[R];if(typeof w=="number"||typeof w=="boolean"){if(I!==w)return A[R]=w,!0}else if(I.equals(w)===!1)return I.copy(w),!0}return!1}function g(b){const T=b.uniforms;let y=0;const A=16;for(let R=0,I=T.length;R<I;R++){const v=Array.isArray(T[R])?T[R]:[T[R]];for(let x=0,P=v.length;x<P;x++){const D=v[x],k=Array.isArray(D.value)?D.value:[D.value];for(let H=0,G=k.length;H<G;H++){const q=k[H],Z=_(q),W=y%A,ct=W%Z.boundary,dt=W+ct;y+=ct,dt!==0&&A-dt<Z.storage&&(y+=A-dt),D.__data=new Float32Array(Z.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=y,y+=Z.storage}}}const w=y%A;return w>0&&(y+=A-w),b.__size=y,b.__cache={},this}function _(b){const T={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(T.boundary=4,T.storage=4):b.isVector2?(T.boundary=8,T.storage=8):b.isVector3||b.isColor?(T.boundary=16,T.storage=12):b.isVector4?(T.boundary=16,T.storage=16):b.isMatrix3?(T.boundary=48,T.storage=48):b.isMatrix4?(T.boundary=64,T.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),T}function m(b){const T=b.target;T.removeEventListener("dispose",m);const y=o.indexOf(T.__bindingPointIndex);o.splice(y,1),r.deleteBuffer(i[T.id]),delete i[T.id],delete s[T.id]}function p(){for(const b in i)r.deleteBuffer(i[b]);o=[],i={},s={}}return{bind:c,update:l,dispose:p}}class B0{constructor(t={}){const{canvas:e=ku(),context:n=null,depth:i=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;const g=new Uint32Array(4),_=new Int32Array(4);let m=null,p=null;const b=[],T=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Jn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const y=this;let A=!1;this._outputColorSpace=we;let w=0,R=0,I=null,v=-1,x=null;const P=new Jt,D=new Jt;let k=null;const H=new yt(0);let G=0,q=e.width,Z=e.height,W=1,ct=null,dt=null;const Et=new Jt(0,0,q,Z),Wt=new Jt(0,0,q,Z);let he=!1;const pe=new Va;let ee=!1,Y=!1;const J=new kt,mt=new E,Ft=new Jt,Tt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Yt=!1;function Le(){return I===null?W:1}let L=n;function me(S,F){return e.getContext(S,F)}try{const S={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Aa}`),e.addEventListener("webglcontextlost",ot,!1),e.addEventListener("webglcontextrestored",pt,!1),e.addEventListener("webglcontextcreationerror",et,!1),L===null){const F="webgl2";if(L=me(F,S),L===null)throw me(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let Bt,Nt,xt,ge,vt,Ht,Re,Me,C,M,B,K,$,X,wt,rt,Mt,bt,it,ut,Dt,St,lt,zt;function N(){Bt=new Ym(L),Bt.init(),St=new P0(L,Bt),Nt=new Vm(L,Bt,t,St),xt=new R0(L,Bt),Nt.reversedDepthBuffer&&d&&xt.buffers.depth.setReversed(!0),ge=new Zm(L),vt=new m0,Ht=new C0(L,Bt,xt,vt,Nt,St,ge),Re=new Gm(y),Me=new Km(y),C=new nf(L),lt=new km(L,C),M=new jm(L,C,ge,lt),B=new Qm(L,M,C,ge),it=new Jm(L,Nt,Ht),rt=new Hm(vt),K=new p0(y,Re,Me,Bt,Nt,lt,rt),$=new F0(y,vt),X=new _0,wt=new S0(Bt),bt=new Bm(y,Re,Me,xt,B,f,c),Mt=new E0(y,B,Nt),zt=new O0(L,ge,Nt,xt),ut=new zm(L,Bt,ge),Dt=new $m(L,Bt,ge),ge.programs=K.programs,y.capabilities=Nt,y.extensions=Bt,y.properties=vt,y.renderLists=X,y.shadowMap=Mt,y.state=xt,y.info=ge}N();const st=new N0(y,L);this.xr=st,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){const S=Bt.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){const S=Bt.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(S){S!==void 0&&(W=S,this.setSize(q,Z,!1))},this.getSize=function(S){return S.set(q,Z)},this.setSize=function(S,F,z=!0){if(st.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}q=S,Z=F,e.width=Math.floor(S*W),e.height=Math.floor(F*W),z===!0&&(e.style.width=S+"px",e.style.height=F+"px"),this.setViewport(0,0,S,F)},this.getDrawingBufferSize=function(S){return S.set(q*W,Z*W).floor()},this.setDrawingBufferSize=function(S,F,z){q=S,Z=F,W=z,e.width=Math.floor(S*z),e.height=Math.floor(F*z),this.setViewport(0,0,S,F)},this.getCurrentViewport=function(S){return S.copy(P)},this.getViewport=function(S){return S.copy(Et)},this.setViewport=function(S,F,z,V){S.isVector4?Et.set(S.x,S.y,S.z,S.w):Et.set(S,F,z,V),xt.viewport(P.copy(Et).multiplyScalar(W).round())},this.getScissor=function(S){return S.copy(Wt)},this.setScissor=function(S,F,z,V){S.isVector4?Wt.set(S.x,S.y,S.z,S.w):Wt.set(S,F,z,V),xt.scissor(D.copy(Wt).multiplyScalar(W).round())},this.getScissorTest=function(){return he},this.setScissorTest=function(S){xt.setScissorTest(he=S)},this.setOpaqueSort=function(S){ct=S},this.setTransparentSort=function(S){dt=S},this.getClearColor=function(S){return S.copy(bt.getClearColor())},this.setClearColor=function(){bt.setClearColor(...arguments)},this.getClearAlpha=function(){return bt.getClearAlpha()},this.setClearAlpha=function(){bt.setClearAlpha(...arguments)},this.clear=function(S=!0,F=!0,z=!0){let V=0;if(S){let O=!1;if(I!==null){const nt=I.texture.format;O=nt===Ua||nt===Na||nt===Da}if(O){const nt=I.texture.type,ht=nt===wn||nt===mi||nt===As||nt===Rs||nt===Pa||nt===Ia,gt=bt.getClearColor(),ft=bt.getClearAlpha(),Lt=gt.r,Ut=gt.g,At=gt.b;ht?(g[0]=Lt,g[1]=Ut,g[2]=At,g[3]=ft,L.clearBufferuiv(L.COLOR,0,g)):(_[0]=Lt,_[1]=Ut,_[2]=At,_[3]=ft,L.clearBufferiv(L.COLOR,0,_))}else V|=L.COLOR_BUFFER_BIT}F&&(V|=L.DEPTH_BUFFER_BIT),z&&(V|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ot,!1),e.removeEventListener("webglcontextrestored",pt,!1),e.removeEventListener("webglcontextcreationerror",et,!1),bt.dispose(),X.dispose(),wt.dispose(),vt.dispose(),Re.dispose(),Me.dispose(),B.dispose(),lt.dispose(),zt.dispose(),K.dispose(),st.dispose(),st.removeEventListener("sessionstart",vn),st.removeEventListener("sessionend",$a),ni.stop()};function ot(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function pt(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;const S=ge.autoReset,F=Mt.enabled,z=Mt.autoUpdate,V=Mt.needsUpdate,O=Mt.type;N(),ge.autoReset=S,Mt.enabled=F,Mt.autoUpdate=z,Mt.needsUpdate=V,Mt.type=O}function et(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function j(S){const F=S.target;F.removeEventListener("dispose",j),_t(F)}function _t(S){Ot(S),vt.remove(S)}function Ot(S){const F=vt.get(S).programs;F!==void 0&&(F.forEach(function(z){K.releaseProgram(z)}),S.isShaderMaterial&&K.releaseShaderCache(S))}this.renderBufferDirect=function(S,F,z,V,O,nt){F===null&&(F=Tt);const ht=O.isMesh&&O.matrixWorld.determinant()<0,gt=Ph(S,F,z,V,O);xt.setMaterial(V,ht);let ft=z.index,Lt=1;if(V.wireframe===!0){if(ft=M.getWireframeAttribute(z),ft===void 0)return;Lt=2}const Ut=z.drawRange,At=z.attributes.position;let Kt=Ut.start*Lt,re=(Ut.start+Ut.count)*Lt;nt!==null&&(Kt=Math.max(Kt,nt.start*Lt),re=Math.min(re,(nt.start+nt.count)*Lt)),ft!==null?(Kt=Math.max(Kt,0),re=Math.min(re,ft.count)):At!=null&&(Kt=Math.max(Kt,0),re=Math.min(re,At.count));const ve=re-Kt;if(ve<0||ve===1/0)return;lt.setup(O,V,gt,z,ft);let de,ae=ut;if(ft!==null&&(de=C.get(ft),ae=Dt,ae.setIndex(de)),O.isMesh)V.wireframe===!0?(xt.setLineWidth(V.wireframeLinewidth*Le()),ae.setMode(L.LINES)):ae.setMode(L.TRIANGLES);else if(O.isLine){let Pt=V.linewidth;Pt===void 0&&(Pt=1),xt.setLineWidth(Pt*Le()),O.isLineSegments?ae.setMode(L.LINES):O.isLineLoop?ae.setMode(L.LINE_LOOP):ae.setMode(L.LINE_STRIP)}else O.isPoints?ae.setMode(L.POINTS):O.isSprite&&ae.setMode(L.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)Ns("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ae.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if(Bt.get("WEBGL_multi_draw"))ae.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{const Pt=O._multiDrawStarts,_e=O._multiDrawCounts,$t=O._multiDrawCount,qe=ft?C.get(ft).bytesPerElement:1,vi=vt.get(V).currentProgram.getUniforms();for(let Ke=0;Ke<$t;Ke++)vi.setValue(L,"_gl_DrawID",Ke),ae.render(Pt[Ke]/qe,_e[Ke])}else if(O.isInstancedMesh)ae.renderInstances(Kt,ve,O.count);else if(z.isInstancedBufferGeometry){const Pt=z._maxInstanceCount!==void 0?z._maxInstanceCount:1/0,_e=Math.min(z.instanceCount,Pt);ae.renderInstances(Kt,ve,_e)}else ae.render(Kt,ve)};function ue(S,F,z){S.transparent===!0&&S.side===$e&&S.forceSinglePass===!1?(S.side=Xe,S.needsUpdate=!0,Hs(S,F,z),S.side=kn,S.needsUpdate=!0,Hs(S,F,z),S.side=$e):Hs(S,F,z)}this.compile=function(S,F,z=null){z===null&&(z=S),p=wt.get(z),p.init(F),T.push(p),z.traverseVisible(function(O){O.isLight&&O.layers.test(F.layers)&&(p.pushLight(O),O.castShadow&&p.pushShadow(O))}),S!==z&&S.traverseVisible(function(O){O.isLight&&O.layers.test(F.layers)&&(p.pushLight(O),O.castShadow&&p.pushShadow(O))}),p.setupLights();const V=new Set;return S.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;const nt=O.material;if(nt)if(Array.isArray(nt))for(let ht=0;ht<nt.length;ht++){const gt=nt[ht];ue(gt,z,O),V.add(gt)}else ue(nt,z,O),V.add(nt)}),p=T.pop(),V},this.compileAsync=function(S,F,z=null){const V=this.compile(S,F,z);return new Promise(O=>{function nt(){if(V.forEach(function(ht){vt.get(ht).currentProgram.isReady()&&V.delete(ht)}),V.size===0){O(S);return}setTimeout(nt,10)}Bt.get("KHR_parallel_shader_compile")!==null?nt():setTimeout(nt,10)})};let ne=null;function An(S){ne&&ne(S)}function vn(){ni.stop()}function $a(){ni.start()}const ni=new _h;ni.setAnimationLoop(An),typeof self<"u"&&ni.setContext(self),this.setAnimationLoop=function(S){ne=S,st.setAnimationLoop(S),S===null?ni.stop():ni.start()},st.addEventListener("sessionstart",vn),st.addEventListener("sessionend",$a),this.render=function(S,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),st.enabled===!0&&st.isPresenting===!0&&(st.cameraAutoUpdate===!0&&st.updateCamera(F),F=st.getCamera()),S.isScene===!0&&S.onBeforeRender(y,S,F,I),p=wt.get(S,T.length),p.init(F),T.push(p),J.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),pe.setFromProjectionMatrix(J,Sn,F.reversedDepth),Y=this.localClippingEnabled,ee=rt.init(this.clippingPlanes,Y),m=X.get(S,b.length),m.init(),b.push(m),st.enabled===!0&&st.isPresenting===!0){const nt=y.xr.getDepthSensingMesh();nt!==null&&Hr(nt,F,-1/0,y.sortObjects)}Hr(S,F,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(ct,dt),Yt=st.enabled===!1||st.isPresenting===!1||st.hasDepthSensing()===!1,Yt&&bt.addToRenderList(m,S),this.info.render.frame++,ee===!0&&rt.beginShadows();const z=p.state.shadowsArray;Mt.render(z,S,F),ee===!0&&rt.endShadows(),this.info.autoReset===!0&&this.info.reset();const V=m.opaque,O=m.transmissive;if(p.setupLights(),F.isArrayCamera){const nt=F.cameras;if(O.length>0)for(let ht=0,gt=nt.length;ht<gt;ht++){const ft=nt[ht];Ja(V,O,S,ft)}Yt&&bt.render(S);for(let ht=0,gt=nt.length;ht<gt;ht++){const ft=nt[ht];Za(m,S,ft,ft.viewport)}}else O.length>0&&Ja(V,O,S,F),Yt&&bt.render(S),Za(m,S,F);I!==null&&R===0&&(Ht.updateMultisampleRenderTarget(I),Ht.updateRenderTargetMipmap(I)),S.isScene===!0&&S.onAfterRender(y,S,F),lt.resetDefaultState(),v=-1,x=null,T.pop(),T.length>0?(p=T[T.length-1],ee===!0&&rt.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,b.pop(),b.length>0?m=b[b.length-1]:m=null};function Hr(S,F,z,V){if(S.visible===!1)return;if(S.layers.test(F.layers)){if(S.isGroup)z=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(F);else if(S.isLight)p.pushLight(S),S.castShadow&&p.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||pe.intersectsSprite(S)){V&&Ft.setFromMatrixPosition(S.matrixWorld).applyMatrix4(J);const ht=B.update(S),gt=S.material;gt.visible&&m.push(S,ht,gt,z,Ft.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||pe.intersectsObject(S))){const ht=B.update(S),gt=S.material;if(V&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Ft.copy(S.boundingSphere.center)):(ht.boundingSphere===null&&ht.computeBoundingSphere(),Ft.copy(ht.boundingSphere.center)),Ft.applyMatrix4(S.matrixWorld).applyMatrix4(J)),Array.isArray(gt)){const ft=ht.groups;for(let Lt=0,Ut=ft.length;Lt<Ut;Lt++){const At=ft[Lt],Kt=gt[At.materialIndex];Kt&&Kt.visible&&m.push(S,ht,Kt,z,Ft.z,At)}}else gt.visible&&m.push(S,ht,gt,z,Ft.z,null)}}const nt=S.children;for(let ht=0,gt=nt.length;ht<gt;ht++)Hr(nt[ht],F,z,V)}function Za(S,F,z,V){const O=S.opaque,nt=S.transmissive,ht=S.transparent;p.setupLightsView(z),ee===!0&&rt.setGlobalState(y.clippingPlanes,z),V&&xt.viewport(P.copy(V)),O.length>0&&Vs(O,F,z),nt.length>0&&Vs(nt,F,z),ht.length>0&&Vs(ht,F,z),xt.buffers.depth.setTest(!0),xt.buffers.depth.setMask(!0),xt.buffers.color.setMask(!0),xt.setPolygonOffset(!1)}function Ja(S,F,z,V){if((z.isScene===!0?z.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[V.id]===void 0&&(p.state.transmissionRenderTarget[V.id]=new gi(1,1,{generateMipmaps:!0,type:Bt.has("EXT_color_buffer_half_float")||Bt.has("EXT_color_buffer_float")?Bs:wn,minFilter:Un,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:jt.workingColorSpace}));const nt=p.state.transmissionRenderTarget[V.id],ht=V.viewport||P;nt.setSize(ht.z*y.transmissionResolutionScale,ht.w*y.transmissionResolutionScale);const gt=y.getRenderTarget(),ft=y.getActiveCubeFace(),Lt=y.getActiveMipmapLevel();y.setRenderTarget(nt),y.getClearColor(H),G=y.getClearAlpha(),G<1&&y.setClearColor(16777215,.5),y.clear(),Yt&&bt.render(z);const Ut=y.toneMapping;y.toneMapping=Jn;const At=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),p.setupLightsView(V),ee===!0&&rt.setGlobalState(y.clippingPlanes,V),Vs(S,z,V),Ht.updateMultisampleRenderTarget(nt),Ht.updateRenderTargetMipmap(nt),Bt.has("WEBGL_multisampled_render_to_texture")===!1){let Kt=!1;for(let re=0,ve=F.length;re<ve;re++){const de=F[re],ae=de.object,Pt=de.geometry,_e=de.material,$t=de.group;if(_e.side===$e&&ae.layers.test(V.layers)){const qe=_e.side;_e.side=Xe,_e.needsUpdate=!0,Qa(ae,z,V,Pt,_e,$t),_e.side=qe,_e.needsUpdate=!0,Kt=!0}}Kt===!0&&(Ht.updateMultisampleRenderTarget(nt),Ht.updateRenderTargetMipmap(nt))}y.setRenderTarget(gt,ft,Lt),y.setClearColor(H,G),At!==void 0&&(V.viewport=At),y.toneMapping=Ut}function Vs(S,F,z){const V=F.isScene===!0?F.overrideMaterial:null;for(let O=0,nt=S.length;O<nt;O++){const ht=S[O],gt=ht.object,ft=ht.geometry,Lt=ht.group;let Ut=ht.material;Ut.allowOverride===!0&&V!==null&&(Ut=V),gt.layers.test(z.layers)&&Qa(gt,F,z,ft,Ut,Lt)}}function Qa(S,F,z,V,O,nt){S.onBeforeRender(y,F,z,V,O,nt),S.modelViewMatrix.multiplyMatrices(z.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),O.onBeforeRender(y,F,z,V,S,nt),O.transparent===!0&&O.side===$e&&O.forceSinglePass===!1?(O.side=Xe,O.needsUpdate=!0,y.renderBufferDirect(z,F,V,O,S,nt),O.side=kn,O.needsUpdate=!0,y.renderBufferDirect(z,F,V,O,S,nt),O.side=$e):y.renderBufferDirect(z,F,V,O,S,nt),S.onAfterRender(y,F,z,V,O,nt)}function Hs(S,F,z){F.isScene!==!0&&(F=Tt);const V=vt.get(S),O=p.state.lights,nt=p.state.shadowsArray,ht=O.state.version,gt=K.getParameters(S,O.state,nt,F,z),ft=K.getProgramCacheKey(gt);let Lt=V.programs;V.environment=S.isMeshStandardMaterial?F.environment:null,V.fog=F.fog,V.envMap=(S.isMeshStandardMaterial?Me:Re).get(S.envMap||V.environment),V.envMapRotation=V.environment!==null&&S.envMap===null?F.environmentRotation:S.envMapRotation,Lt===void 0&&(S.addEventListener("dispose",j),Lt=new Map,V.programs=Lt);let Ut=Lt.get(ft);if(Ut!==void 0){if(V.currentProgram===Ut&&V.lightsStateVersion===ht)return ec(S,gt),Ut}else gt.uniforms=K.getUniforms(S),S.onBeforeCompile(gt,y),Ut=K.acquireProgram(gt,ft),Lt.set(ft,Ut),V.uniforms=gt.uniforms;const At=V.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(At.clippingPlanes=rt.uniform),ec(S,gt),V.needsLights=Lh(S),V.lightsStateVersion=ht,V.needsLights&&(At.ambientLightColor.value=O.state.ambient,At.lightProbe.value=O.state.probe,At.directionalLights.value=O.state.directional,At.directionalLightShadows.value=O.state.directionalShadow,At.spotLights.value=O.state.spot,At.spotLightShadows.value=O.state.spotShadow,At.rectAreaLights.value=O.state.rectArea,At.ltc_1.value=O.state.rectAreaLTC1,At.ltc_2.value=O.state.rectAreaLTC2,At.pointLights.value=O.state.point,At.pointLightShadows.value=O.state.pointShadow,At.hemisphereLights.value=O.state.hemi,At.directionalShadowMap.value=O.state.directionalShadowMap,At.directionalShadowMatrix.value=O.state.directionalShadowMatrix,At.spotShadowMap.value=O.state.spotShadowMap,At.spotLightMatrix.value=O.state.spotLightMatrix,At.spotLightMap.value=O.state.spotLightMap,At.pointShadowMap.value=O.state.pointShadowMap,At.pointShadowMatrix.value=O.state.pointShadowMatrix),V.currentProgram=Ut,V.uniformsList=null,Ut}function tc(S){if(S.uniformsList===null){const F=S.currentProgram.getUniforms();S.uniformsList=Er.seqWithValue(F.seq,S.uniforms)}return S.uniformsList}function ec(S,F){const z=vt.get(S);z.outputColorSpace=F.outputColorSpace,z.batching=F.batching,z.batchingColor=F.batchingColor,z.instancing=F.instancing,z.instancingColor=F.instancingColor,z.instancingMorph=F.instancingMorph,z.skinning=F.skinning,z.morphTargets=F.morphTargets,z.morphNormals=F.morphNormals,z.morphColors=F.morphColors,z.morphTargetsCount=F.morphTargetsCount,z.numClippingPlanes=F.numClippingPlanes,z.numIntersection=F.numClipIntersection,z.vertexAlphas=F.vertexAlphas,z.vertexTangents=F.vertexTangents,z.toneMapping=F.toneMapping}function Ph(S,F,z,V,O){F.isScene!==!0&&(F=Tt),Ht.resetTextureUnits();const nt=F.fog,ht=V.isMeshStandardMaterial?F.environment:null,gt=I===null?y.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:Ge,ft=(V.isMeshStandardMaterial?Me:Re).get(V.envMap||ht),Lt=V.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,Ut=!!z.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),At=!!z.morphAttributes.position,Kt=!!z.morphAttributes.normal,re=!!z.morphAttributes.color;let ve=Jn;V.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(ve=y.toneMapping);const de=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,ae=de!==void 0?de.length:0,Pt=vt.get(V),_e=p.state.lights;if(ee===!0&&(Y===!0||S!==x)){const Be=S===x&&V.id===v;rt.setState(V,S,Be)}let $t=!1;V.version===Pt.__version?(Pt.needsLights&&Pt.lightsStateVersion!==_e.state.version||Pt.outputColorSpace!==gt||O.isBatchedMesh&&Pt.batching===!1||!O.isBatchedMesh&&Pt.batching===!0||O.isBatchedMesh&&Pt.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&Pt.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&Pt.instancing===!1||!O.isInstancedMesh&&Pt.instancing===!0||O.isSkinnedMesh&&Pt.skinning===!1||!O.isSkinnedMesh&&Pt.skinning===!0||O.isInstancedMesh&&Pt.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&Pt.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&Pt.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&Pt.instancingMorph===!1&&O.morphTexture!==null||Pt.envMap!==ft||V.fog===!0&&Pt.fog!==nt||Pt.numClippingPlanes!==void 0&&(Pt.numClippingPlanes!==rt.numPlanes||Pt.numIntersection!==rt.numIntersection)||Pt.vertexAlphas!==Lt||Pt.vertexTangents!==Ut||Pt.morphTargets!==At||Pt.morphNormals!==Kt||Pt.morphColors!==re||Pt.toneMapping!==ve||Pt.morphTargetsCount!==ae)&&($t=!0):($t=!0,Pt.__version=V.version);let qe=Pt.currentProgram;$t===!0&&(qe=Hs(V,F,O));let vi=!1,Ke=!1,os=!1;const xe=qe.getUniforms(),Je=Pt.uniforms;if(xt.useProgram(qe.program)&&(vi=!0,Ke=!0,os=!0),V.id!==v&&(v=V.id,Ke=!0),vi||x!==S){xt.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),xe.setValue(L,"projectionMatrix",S.projectionMatrix),xe.setValue(L,"viewMatrix",S.matrixWorldInverse);const We=xe.map.cameraPosition;We!==void 0&&We.setValue(L,mt.setFromMatrixPosition(S.matrixWorld)),Nt.logarithmicDepthBuffer&&xe.setValue(L,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&xe.setValue(L,"isOrthographic",S.isOrthographicCamera===!0),x!==S&&(x=S,Ke=!0,os=!0)}if(O.isSkinnedMesh){xe.setOptional(L,O,"bindMatrix"),xe.setOptional(L,O,"bindMatrixInverse");const Be=O.skeleton;Be&&(Be.boneTexture===null&&Be.computeBoneTexture(),xe.setValue(L,"boneTexture",Be.boneTexture,Ht))}O.isBatchedMesh&&(xe.setOptional(L,O,"batchingTexture"),xe.setValue(L,"batchingTexture",O._matricesTexture,Ht),xe.setOptional(L,O,"batchingIdTexture"),xe.setValue(L,"batchingIdTexture",O._indirectTexture,Ht),xe.setOptional(L,O,"batchingColorTexture"),O._colorsTexture!==null&&xe.setValue(L,"batchingColorTexture",O._colorsTexture,Ht));const Qe=z.morphAttributes;if((Qe.position!==void 0||Qe.normal!==void 0||Qe.color!==void 0)&&it.update(O,z,qe),(Ke||Pt.receiveShadow!==O.receiveShadow)&&(Pt.receiveShadow=O.receiveShadow,xe.setValue(L,"receiveShadow",O.receiveShadow)),V.isMeshGouraudMaterial&&V.envMap!==null&&(Je.envMap.value=ft,Je.flipEnvMap.value=ft.isCubeTexture&&ft.isRenderTargetTexture===!1?-1:1),V.isMeshStandardMaterial&&V.envMap===null&&F.environment!==null&&(Je.envMapIntensity.value=F.environmentIntensity),Ke&&(xe.setValue(L,"toneMappingExposure",y.toneMappingExposure),Pt.needsLights&&Ih(Je,os),nt&&V.fog===!0&&$.refreshFogUniforms(Je,nt),$.refreshMaterialUniforms(Je,V,W,Z,p.state.transmissionRenderTarget[S.id]),Er.upload(L,tc(Pt),Je,Ht)),V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(Er.upload(L,tc(Pt),Je,Ht),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&xe.setValue(L,"center",O.center),xe.setValue(L,"modelViewMatrix",O.modelViewMatrix),xe.setValue(L,"normalMatrix",O.normalMatrix),xe.setValue(L,"modelMatrix",O.matrixWorld),V.isShaderMaterial||V.isRawShaderMaterial){const Be=V.uniformsGroups;for(let We=0,Gr=Be.length;We<Gr;We++){const ii=Be[We];zt.update(ii,qe),zt.bind(ii,qe)}}return qe}function Ih(S,F){S.ambientLightColor.needsUpdate=F,S.lightProbe.needsUpdate=F,S.directionalLights.needsUpdate=F,S.directionalLightShadows.needsUpdate=F,S.pointLights.needsUpdate=F,S.pointLightShadows.needsUpdate=F,S.spotLights.needsUpdate=F,S.spotLightShadows.needsUpdate=F,S.rectAreaLights.needsUpdate=F,S.hemisphereLights.needsUpdate=F}function Lh(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(S,F,z){const V=vt.get(S);V.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),vt.get(S.texture).__webglTexture=F,vt.get(S.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:z,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,F){const z=vt.get(S);z.__webglFramebuffer=F,z.__useDefaultFramebuffer=F===void 0};const Dh=L.createFramebuffer();this.setRenderTarget=function(S,F=0,z=0){I=S,w=F,R=z;let V=!0,O=null,nt=!1,ht=!1;if(S){const ft=vt.get(S);if(ft.__useDefaultFramebuffer!==void 0)xt.bindFramebuffer(L.FRAMEBUFFER,null),V=!1;else if(ft.__webglFramebuffer===void 0)Ht.setupRenderTarget(S);else if(ft.__hasExternalTextures)Ht.rebindTextures(S,vt.get(S.texture).__webglTexture,vt.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){const At=S.depthTexture;if(ft.__boundDepthTexture!==At){if(At!==null&&vt.has(At)&&(S.width!==At.image.width||S.height!==At.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Ht.setupDepthRenderbuffer(S)}}const Lt=S.texture;(Lt.isData3DTexture||Lt.isDataArrayTexture||Lt.isCompressedArrayTexture)&&(ht=!0);const Ut=vt.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Ut[F])?O=Ut[F][z]:O=Ut[F],nt=!0):S.samples>0&&Ht.useMultisampledRTT(S)===!1?O=vt.get(S).__webglMultisampledFramebuffer:Array.isArray(Ut)?O=Ut[z]:O=Ut,P.copy(S.viewport),D.copy(S.scissor),k=S.scissorTest}else P.copy(Et).multiplyScalar(W).floor(),D.copy(Wt).multiplyScalar(W).floor(),k=he;if(z!==0&&(O=Dh),xt.bindFramebuffer(L.FRAMEBUFFER,O)&&V&&xt.drawBuffers(S,O),xt.viewport(P),xt.scissor(D),xt.setScissorTest(k),nt){const ft=vt.get(S.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+F,ft.__webglTexture,z)}else if(ht){const ft=F;for(let Lt=0;Lt<S.textures.length;Lt++){const Ut=vt.get(S.textures[Lt]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+Lt,Ut.__webglTexture,z,ft)}}else if(S!==null&&z!==0){const ft=vt.get(S.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,ft.__webglTexture,z)}v=-1},this.readRenderTargetPixels=function(S,F,z,V,O,nt,ht,gt=0){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ft=vt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&ht!==void 0&&(ft=ft[ht]),ft){xt.bindFramebuffer(L.FRAMEBUFFER,ft);try{const Lt=S.textures[gt],Ut=Lt.format,At=Lt.type;if(!Nt.textureFormatReadable(Ut)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Nt.textureTypeReadable(At)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=S.width-V&&z>=0&&z<=S.height-O&&(S.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+gt),L.readPixels(F,z,V,O,St.convert(Ut),St.convert(At),nt))}finally{const Lt=I!==null?vt.get(I).__webglFramebuffer:null;xt.bindFramebuffer(L.FRAMEBUFFER,Lt)}}},this.readRenderTargetPixelsAsync=async function(S,F,z,V,O,nt,ht,gt=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ft=vt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&ht!==void 0&&(ft=ft[ht]),ft)if(F>=0&&F<=S.width-V&&z>=0&&z<=S.height-O){xt.bindFramebuffer(L.FRAMEBUFFER,ft);const Lt=S.textures[gt],Ut=Lt.format,At=Lt.type;if(!Nt.textureFormatReadable(Ut))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Nt.textureTypeReadable(At))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Kt=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,Kt),L.bufferData(L.PIXEL_PACK_BUFFER,nt.byteLength,L.STREAM_READ),S.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+gt),L.readPixels(F,z,V,O,St.convert(Ut),St.convert(At),0);const re=I!==null?vt.get(I).__webglFramebuffer:null;xt.bindFramebuffer(L.FRAMEBUFFER,re);const ve=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await zu(L,ve,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,Kt),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,nt),L.deleteBuffer(Kt),L.deleteSync(ve),nt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,F=null,z=0){const V=Math.pow(2,-z),O=Math.floor(S.image.width*V),nt=Math.floor(S.image.height*V),ht=F!==null?F.x:0,gt=F!==null?F.y:0;Ht.setTexture2D(S,0),L.copyTexSubImage2D(L.TEXTURE_2D,z,0,0,ht,gt,O,nt),xt.unbindTexture()};const Nh=L.createFramebuffer(),Uh=L.createFramebuffer();this.copyTextureToTexture=function(S,F,z=null,V=null,O=0,nt=null){nt===null&&(O!==0?(Ns("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),nt=O,O=0):nt=0);let ht,gt,ft,Lt,Ut,At,Kt,re,ve;const de=S.isCompressedTexture?S.mipmaps[nt]:S.image;if(z!==null)ht=z.max.x-z.min.x,gt=z.max.y-z.min.y,ft=z.isBox3?z.max.z-z.min.z:1,Lt=z.min.x,Ut=z.min.y,At=z.isBox3?z.min.z:0;else{const Qe=Math.pow(2,-O);ht=Math.floor(de.width*Qe),gt=Math.floor(de.height*Qe),S.isDataArrayTexture?ft=de.depth:S.isData3DTexture?ft=Math.floor(de.depth*Qe):ft=1,Lt=0,Ut=0,At=0}V!==null?(Kt=V.x,re=V.y,ve=V.z):(Kt=0,re=0,ve=0);const ae=St.convert(F.format),Pt=St.convert(F.type);let _e;F.isData3DTexture?(Ht.setTexture3D(F,0),_e=L.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(Ht.setTexture2DArray(F,0),_e=L.TEXTURE_2D_ARRAY):(Ht.setTexture2D(F,0),_e=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,F.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,F.unpackAlignment);const $t=L.getParameter(L.UNPACK_ROW_LENGTH),qe=L.getParameter(L.UNPACK_IMAGE_HEIGHT),vi=L.getParameter(L.UNPACK_SKIP_PIXELS),Ke=L.getParameter(L.UNPACK_SKIP_ROWS),os=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,de.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,de.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Lt),L.pixelStorei(L.UNPACK_SKIP_ROWS,Ut),L.pixelStorei(L.UNPACK_SKIP_IMAGES,At);const xe=S.isDataArrayTexture||S.isData3DTexture,Je=F.isDataArrayTexture||F.isData3DTexture;if(S.isDepthTexture){const Qe=vt.get(S),Be=vt.get(F),We=vt.get(Qe.__renderTarget),Gr=vt.get(Be.__renderTarget);xt.bindFramebuffer(L.READ_FRAMEBUFFER,We.__webglFramebuffer),xt.bindFramebuffer(L.DRAW_FRAMEBUFFER,Gr.__webglFramebuffer);for(let ii=0;ii<ft;ii++)xe&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,vt.get(S).__webglTexture,O,At+ii),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,vt.get(F).__webglTexture,nt,ve+ii)),L.blitFramebuffer(Lt,Ut,ht,gt,Kt,re,ht,gt,L.DEPTH_BUFFER_BIT,L.NEAREST);xt.bindFramebuffer(L.READ_FRAMEBUFFER,null),xt.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(O!==0||S.isRenderTargetTexture||vt.has(S)){const Qe=vt.get(S),Be=vt.get(F);xt.bindFramebuffer(L.READ_FRAMEBUFFER,Nh),xt.bindFramebuffer(L.DRAW_FRAMEBUFFER,Uh);for(let We=0;We<ft;We++)xe?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Qe.__webglTexture,O,At+We):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Qe.__webglTexture,O),Je?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Be.__webglTexture,nt,ve+We):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Be.__webglTexture,nt),O!==0?L.blitFramebuffer(Lt,Ut,ht,gt,Kt,re,ht,gt,L.COLOR_BUFFER_BIT,L.NEAREST):Je?L.copyTexSubImage3D(_e,nt,Kt,re,ve+We,Lt,Ut,ht,gt):L.copyTexSubImage2D(_e,nt,Kt,re,Lt,Ut,ht,gt);xt.bindFramebuffer(L.READ_FRAMEBUFFER,null),xt.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else Je?S.isDataTexture||S.isData3DTexture?L.texSubImage3D(_e,nt,Kt,re,ve,ht,gt,ft,ae,Pt,de.data):F.isCompressedArrayTexture?L.compressedTexSubImage3D(_e,nt,Kt,re,ve,ht,gt,ft,ae,de.data):L.texSubImage3D(_e,nt,Kt,re,ve,ht,gt,ft,ae,Pt,de):S.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,nt,Kt,re,ht,gt,ae,Pt,de.data):S.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,nt,Kt,re,de.width,de.height,ae,de.data):L.texSubImage2D(L.TEXTURE_2D,nt,Kt,re,ht,gt,ae,Pt,de);L.pixelStorei(L.UNPACK_ROW_LENGTH,$t),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,qe),L.pixelStorei(L.UNPACK_SKIP_PIXELS,vi),L.pixelStorei(L.UNPACK_SKIP_ROWS,Ke),L.pixelStorei(L.UNPACK_SKIP_IMAGES,os),nt===0&&F.generateMipmaps&&L.generateMipmap(_e),xt.unbindTexture()},this.initRenderTarget=function(S){vt.get(S).__webglFramebuffer===void 0&&Ht.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?Ht.setTextureCube(S,0):S.isData3DTexture?Ht.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?Ht.setTexture2DArray(S,0):Ht.setTexture2D(S,0),xt.unbindTexture()},this.resetState=function(){w=0,R=0,I=null,xt.reset(),lt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Sn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=jt._getDrawingBufferColorSpace(t),e.unpackColorSpace=jt._getUnpackColorSpace()}}const k0={KeyW:"w",KeyA:"a",KeyS:"s",KeyD:"d",KeyE:"e",KeyQ:"q",KeyR:"r",KeyC:"c",KeyT:"t",KeyY:"y",ArrowUp:"w",ArrowLeft:"a",ArrowDown:"s",ArrowRight:"d",Digit1:"1",Digit2:"2",Digit3:"3",Digit4:"4",Digit5:"5",Digit6:"6",Digit7:"7",Digit8:"8",Digit9:"9",ShiftLeft:"shift",ShiftRight:"shift",Escape:"escape",Enter:"enter",NumpadEnter:"enter",Space:" ",Tab:"tab"},bl={ㅈ:"w",ㅉ:"w",ㅁ:"a",ㄴ:"s",ㅇ:"d",ㄷ:"e",ㄸ:"e",ㅊ:"c",ㅅ:"t",ㅆ:"t",ㅛ:"y"};class z0{constructor(){this.keys=new Set,this.virtual=new Set,this.justPressed=new Set;const t=i=>{const s=k0[i.code];if(s)return s;const o=i.key?i.key.toLowerCase():"";return bl[i.key]??bl[o]??(["w","a","s","d","q","e","c","t","y","enter","1","2","3","4","5","6","7","8","9","tab","escape","shift"].includes(o)?o:null)},e=i=>{const s=t(i);s&&(["Tab","F12","F5","KeyR"].includes(i.code)||i.preventDefault(),!this.keys.has(s)&&!this.virtual.has(s)&&this.justPressed.add(s),this.keys.add(s))},n=i=>{const s=t(i);s&&this.keys.delete(s)};window.addEventListener("keydown",e,{passive:!1}),window.addEventListener("keyup",n),window.addEventListener("blur",()=>{this.keys.clear(),this.virtual.clear()}),document.addEventListener("visibilitychange",()=>{document.hidden&&(this.keys.clear(),this.virtual.clear())})}setVirtual(t,e){e?(!this.virtual.has(t)&&!this.keys.has(t)&&this.justPressed.add(t),this.virtual.add(t)):this.virtual.delete(t)}down(t){return this.keys.has(t)||this.virtual.has(t)}pressed(t){return this.justPressed.has(t)}endFrame(){this.justPressed.clear()}}const Sl="willowwake-inventory-v1",wl={wood:0,fruit:0,fish:0,bamboo:0,fishLog:{},fishInventory:{},foodInventory:{},furnitureInventory:{},placedFurniture:[],activeFoodBuff:null,firstFishTutorialSeen:!1,firstCookTutorialSeen:!1,firstEatTutorialSeen:!1,picnicComplete:!1,playerPosition:null,treeStates:{}};class V0{load(){try{return{...wl,...JSON.parse(localStorage.getItem(Sl))}}catch{return{...wl}}}save(t){try{localStorage.setItem(Sl,JSON.stringify(t))}catch{}}}function Tl(r,t){if(t===du)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),r;if(t===_a||t===$l){let e=r.getIndex();if(e===null){const o=[],a=r.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)o.push(c);r.setIndex(o),e=r.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),r}const n=e.count-2,i=[];if(t===_a)for(let o=1;o<=n;o++)i.push(e.getX(0)),i.push(e.getX(o)),i.push(e.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(i.push(e.getX(o)),i.push(e.getX(o+1)),i.push(e.getX(o+2))):(i.push(e.getX(o+2)),i.push(e.getX(o+1)),i.push(e.getX(o)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const s=r.clone();return s.setIndex(i),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",t),r}class H0 extends ss{constructor(t){super(t),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new K0(e)}),this.register(function(e){return new Y0(e)}),this.register(function(e){return new i_(e)}),this.register(function(e){return new s_(e)}),this.register(function(e){return new r_(e)}),this.register(function(e){return new $0(e)}),this.register(function(e){return new Z0(e)}),this.register(function(e){return new J0(e)}),this.register(function(e){return new Q0(e)}),this.register(function(e){return new q0(e)}),this.register(function(e){return new t_(e)}),this.register(function(e){return new j0(e)}),this.register(function(e){return new n_(e)}),this.register(function(e){return new e_(e)}),this.register(function(e){return new W0(e)}),this.register(function(e){return new o_(e)}),this.register(function(e){return new a_(e)})}load(t,e,n,i){const s=this;let o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){const l=ws.extractUrlBase(t);o=ws.resolveURL(l,this.path)}else o=ws.extractUrlBase(t);this.manager.itemStart(t);const a=function(l){i?i(l):console.error(l),s.manager.itemError(t),s.manager.itemEnd(t)},c=new mh(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(t,function(l){try{s.parse(l,o,function(h){e(h),s.manager.itemEnd(t)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(t){return this.dracoLoader=t,this}setKTX2Loader(t){return this.ktx2Loader=t,this}setMeshoptDecoder(t){return this.meshoptDecoder=t,this}register(t){return this.pluginCallbacks.indexOf(t)===-1&&this.pluginCallbacks.push(t),this}unregister(t){return this.pluginCallbacks.indexOf(t)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(t),1),this}parse(t,e,n,i){let s;const o={},a={},c=new TextDecoder;if(typeof t=="string")s=JSON.parse(t);else if(t instanceof ArrayBuffer)if(c.decode(new Uint8Array(t,0,4))===bh){try{o[qt.KHR_BINARY_GLTF]=new c_(t)}catch(u){i&&i(u);return}s=JSON.parse(o[qt.KHR_BINARY_GLTF].content)}else s=JSON.parse(c.decode(t));else s=t;if(s.asset===void 0||s.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const l=new M_(s,{path:e||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){const u=this.pluginCallbacks[h](l);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(s.extensionsUsed)for(let h=0;h<s.extensionsUsed.length;++h){const u=s.extensionsUsed[h],d=s.extensionsRequired||[];switch(u){case qt.KHR_MATERIALS_UNLIT:o[u]=new X0;break;case qt.KHR_DRACO_MESH_COMPRESSION:o[u]=new l_(s,this.dracoLoader);break;case qt.KHR_TEXTURE_TRANSFORM:o[u]=new h_;break;case qt.KHR_MESH_QUANTIZATION:o[u]=new u_;break;default:d.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,i)}parseAsync(t,e){const n=this;return new Promise(function(i,s){n.parse(t,e,i,s)})}}function G0(){let r={};return{get:function(t){return r[t]},add:function(t,e){r[t]=e},remove:function(t){delete r[t]},removeAll:function(){r={}}}}const qt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class W0{constructor(t){this.parser=t,this.name=qt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const t=this.parser,e=this.parser.json.nodes||[];for(let n=0,i=e.length;n<i;n++){const s=e[n];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&t._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(t){const e=this.parser,n="light:"+t;let i=e.cache.get(n);if(i)return i;const s=e.json,c=((s.extensions&&s.extensions[this.name]||{}).lights||[])[t];let l;const h=new yt(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],Ge);const u=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new gh(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new _n(h),l.distance=u;break;case"spot":l=new kd(h),l.distance=u,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),yn(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=e.createUniqueName(c.name||"light_"+t),i=Promise.resolve(l),e.cache.add(n,i),i}getDependency(t,e){if(t==="light")return this._loadLight(e)}createNodeAttachment(t){const e=this,n=this.parser,s=n.json.nodes[t],a=(s.extensions&&s.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(e.cache,a,c)})}}class X0{constructor(){this.name=qt.KHR_MATERIALS_UNLIT}getMaterialType(){return Ie}extendParams(t,e,n){const i=[];t.color=new yt(1,1,1),t.opacity=1;const s=e.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){const o=s.baseColorFactor;t.color.setRGB(o[0],o[1],o[2],Ge),t.opacity=o[3]}s.baseColorTexture!==void 0&&i.push(n.assignTexture(t,"map",s.baseColorTexture,we))}return Promise.all(i)}}class q0{constructor(t){this.parser=t,this.name=qt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(t,e){const i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=i.extensions[this.name].emissiveStrength;return s!==void 0&&(e.emissiveIntensity=s),Promise.resolve()}}class K0{constructor(t){this.parser=t,this.name=qt.KHR_MATERIALS_CLEARCOAT}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:En}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],o=i.extensions[this.name];if(o.clearcoatFactor!==void 0&&(e.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&s.push(n.assignTexture(e,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(e.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&s.push(n.assignTexture(e,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(s.push(n.assignTexture(e,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){const a=o.clearcoatNormalTexture.scale;e.clearcoatNormalScale=new It(a,a)}return Promise.all(s)}}class Y0{constructor(t){this.parser=t,this.name=qt.KHR_MATERIALS_DISPERSION}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:En}extendMaterialParams(t,e){const i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=i.extensions[this.name];return e.dispersion=s.dispersion!==void 0?s.dispersion:0,Promise.resolve()}}class j0{constructor(t){this.parser=t,this.name=qt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:En}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],o=i.extensions[this.name];return o.iridescenceFactor!==void 0&&(e.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&s.push(n.assignTexture(e,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(e.iridescenceIOR=o.iridescenceIor),e.iridescenceThicknessRange===void 0&&(e.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(e.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(e.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&s.push(n.assignTexture(e,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(s)}}class $0{constructor(t){this.parser=t,this.name=qt.KHR_MATERIALS_SHEEN}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:En}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[];e.sheenColor=new yt(0,0,0),e.sheenRoughness=0,e.sheen=1;const o=i.extensions[this.name];if(o.sheenColorFactor!==void 0){const a=o.sheenColorFactor;e.sheenColor.setRGB(a[0],a[1],a[2],Ge)}return o.sheenRoughnessFactor!==void 0&&(e.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&s.push(n.assignTexture(e,"sheenColorMap",o.sheenColorTexture,we)),o.sheenRoughnessTexture!==void 0&&s.push(n.assignTexture(e,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(s)}}class Z0{constructor(t){this.parser=t,this.name=qt.KHR_MATERIALS_TRANSMISSION}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:En}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],o=i.extensions[this.name];return o.transmissionFactor!==void 0&&(e.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&s.push(n.assignTexture(e,"transmissionMap",o.transmissionTexture)),Promise.all(s)}}class J0{constructor(t){this.parser=t,this.name=qt.KHR_MATERIALS_VOLUME}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:En}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],o=i.extensions[this.name];e.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&s.push(n.assignTexture(e,"thicknessMap",o.thicknessTexture)),e.attenuationDistance=o.attenuationDistance||1/0;const a=o.attenuationColor||[1,1,1];return e.attenuationColor=new yt().setRGB(a[0],a[1],a[2],Ge),Promise.all(s)}}class Q0{constructor(t){this.parser=t,this.name=qt.KHR_MATERIALS_IOR}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:En}extendMaterialParams(t,e){const i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=i.extensions[this.name];return e.ior=s.ior!==void 0?s.ior:1.5,Promise.resolve()}}class t_{constructor(t){this.parser=t,this.name=qt.KHR_MATERIALS_SPECULAR}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:En}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],o=i.extensions[this.name];e.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&s.push(n.assignTexture(e,"specularIntensityMap",o.specularTexture));const a=o.specularColorFactor||[1,1,1];return e.specularColor=new yt().setRGB(a[0],a[1],a[2],Ge),o.specularColorTexture!==void 0&&s.push(n.assignTexture(e,"specularColorMap",o.specularColorTexture,we)),Promise.all(s)}}class e_{constructor(t){this.parser=t,this.name=qt.EXT_MATERIALS_BUMP}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:En}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],o=i.extensions[this.name];return e.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&s.push(n.assignTexture(e,"bumpMap",o.bumpTexture)),Promise.all(s)}}class n_{constructor(t){this.parser=t,this.name=qt.KHR_MATERIALS_ANISOTROPY}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:En}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],o=i.extensions[this.name];return o.anisotropyStrength!==void 0&&(e.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(e.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&s.push(n.assignTexture(e,"anisotropyMap",o.anisotropyTexture)),Promise.all(s)}}class i_{constructor(t){this.parser=t,this.name=qt.KHR_TEXTURE_BASISU}loadTexture(t){const e=this.parser,n=e.json,i=n.textures[t];if(!i.extensions||!i.extensions[this.name])return null;const s=i.extensions[this.name],o=e.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return e.loadTextureImage(t,s.source,o)}}class s_{constructor(t){this.parser=t,this.name=qt.EXT_TEXTURE_WEBP}loadTexture(t){const e=this.name,n=this.parser,i=n.json,s=i.textures[t];if(!s.extensions||!s.extensions[e])return null;const o=s.extensions[e],a=i.images[o.source];let c=n.textureLoader;if(a.uri){const l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(t,o.source,c)}}class r_{constructor(t){this.parser=t,this.name=qt.EXT_TEXTURE_AVIF}loadTexture(t){const e=this.name,n=this.parser,i=n.json,s=i.textures[t];if(!s.extensions||!s.extensions[e])return null;const o=s.extensions[e],a=i.images[o.source];let c=n.textureLoader;if(a.uri){const l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(t,o.source,c)}}class o_{constructor(t){this.name=qt.EXT_MESHOPT_COMPRESSION,this.parser=t}loadBufferView(t){const e=this.parser.json,n=e.bufferViews[t];if(n.extensions&&n.extensions[this.name]){const i=n.extensions[this.name],s=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(e.extensionsRequired&&e.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(a){const c=i.byteOffset||0,l=i.byteLength||0,h=i.count,u=i.byteStride,d=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,d,i.mode,i.filter).then(function(f){return f.buffer}):o.ready.then(function(){const f=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(f),h,u,d,i.mode,i.filter),f})})}else return null}}class a_{constructor(t){this.name=qt.EXT_MESH_GPU_INSTANCING,this.parser=t}createNodeMesh(t){const e=this.parser.json,n=e.nodes[t];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const i=e.meshes[n.mesh];for(const l of i.primitives)if(l.mode!==nn.TRIANGLES&&l.mode!==nn.TRIANGLE_STRIP&&l.mode!==nn.TRIANGLE_FAN&&l.mode!==void 0)return null;const o=n.extensions[this.name].attributes,a=[],c={};for(const l in o)a.push(this.parser.getDependency("accessor",o[l]).then(h=>(c[l]=h,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(t)),Promise.all(a).then(l=>{const h=l.pop(),u=h.isGroup?h.children:[h],d=l[0].count,f=[];for(const g of u){const _=new kt,m=new E,p=new ei,b=new E(1,1,1),T=new md(g.geometry,g.material,d);for(let y=0;y<d;y++)c.TRANSLATION&&m.fromBufferAttribute(c.TRANSLATION,y),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,y),c.SCALE&&b.fromBufferAttribute(c.SCALE,y),T.setMatrixAt(y,_.compose(m,p,b));for(const y in c)if(y==="_COLOR_0"){const A=c[y];T.instanceColor=new va(A.array,A.itemSize,A.normalized)}else y!=="TRANSLATION"&&y!=="ROTATION"&&y!=="SCALE"&&g.geometry.setAttribute(y,c[y]);fe.prototype.copy.call(T,g),this.parser.assignFinalMaterial(T),f.push(T)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}}const bh="glTF",xs=12,El={JSON:1313821514,BIN:5130562};class c_{constructor(t){this.name=qt.KHR_BINARY_GLTF,this.content=null,this.body=null;const e=new DataView(t,0,xs),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(t.slice(0,4))),version:e.getUint32(4,!0),length:e.getUint32(8,!0)},this.header.magic!==bh)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const i=this.header.length-xs,s=new DataView(t,xs);let o=0;for(;o<i;){const a=s.getUint32(o,!0);o+=4;const c=s.getUint32(o,!0);if(o+=4,c===El.JSON){const l=new Uint8Array(t,xs+o,a);this.content=n.decode(l)}else if(c===El.BIN){const l=xs+o;this.body=t.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class l_{constructor(t,e){if(!e)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=qt.KHR_DRACO_MESH_COMPRESSION,this.json=t,this.dracoLoader=e,this.dracoLoader.preload()}decodePrimitive(t,e){const n=this.json,i=this.dracoLoader,s=t.extensions[this.name].bufferView,o=t.extensions[this.name].attributes,a={},c={},l={};for(const h in o){const u=wa[h]||h.toLowerCase();a[u]=o[h]}for(const h in t.attributes){const u=wa[h]||h.toLowerCase();if(o[h]!==void 0){const d=n.accessors[t.attributes[h]],f=Wi[d.componentType];l[u]=f.name,c[u]=d.normalized===!0}}return e.getDependency("bufferView",s).then(function(h){return new Promise(function(u,d){i.decodeDracoFile(h,function(f){for(const g in f.attributes){const _=f.attributes[g],m=c[g];m!==void 0&&(_.normalized=m)}u(f)},a,l,Ge,d)})})}}class h_{constructor(){this.name=qt.KHR_TEXTURE_TRANSFORM}extendTexture(t,e){return(e.texCoord===void 0||e.texCoord===t.channel)&&e.offset===void 0&&e.rotation===void 0&&e.scale===void 0||(t=t.clone(),e.texCoord!==void 0&&(t.channel=e.texCoord),e.offset!==void 0&&t.offset.fromArray(e.offset),e.rotation!==void 0&&(t.rotation=e.rotation),e.scale!==void 0&&t.repeat.fromArray(e.scale),t.needsUpdate=!0),t}}class u_{constructor(){this.name=qt.KHR_MESH_QUANTIZATION}}class Sh extends zs{constructor(t,e,n,i){super(t,e,n,i)}copySampleValue_(t){const e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=t*i*3+i;for(let o=0;o!==i;o++)e[o]=n[s+o];return e}interpolate_(t,e,n,i){const s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,h=i-e,u=(n-e)/h,d=u*u,f=d*u,g=t*l,_=g-l,m=-2*f+3*d,p=f-d,b=1-m,T=p-d+u;for(let y=0;y!==a;y++){const A=o[_+y+a],w=o[_+y+c]*h,R=o[g+y+a],I=o[g+y]*h;s[y]=b*A+T*w+m*R+p*I}return s}}const d_=new ei;class f_ extends Sh{interpolate_(t,e,n,i){const s=super.interpolate_(t,e,n,i);return d_.fromArray(s).normalize().toArray(s),s}}const nn={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},Wi={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Al={9728:He,9729:Ze,9984:Hl,9985:Mr,9986:ys,9987:Un},Rl={33071:$n,33648:Rr,10497:Yi},Ao={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},wa={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Kn={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},p_={CUBICSPLINE:void 0,LINEAR:Ls,STEP:Is},Ro={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function m_(r){return r.DefaultMaterial===void 0&&(r.DefaultMaterial=new Qt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:kn})),r.DefaultMaterial}function hi(r,t,e){for(const n in e.extensions)r[n]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[n]=e.extensions[n])}function yn(r,t){t.extras!==void 0&&(typeof t.extras=="object"?Object.assign(r.userData,t.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+t.extras))}function g_(r,t,e){let n=!1,i=!1,s=!1;for(let l=0,h=t.length;l<h;l++){const u=t[l];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(s=!0),n&&i&&s)break}if(!n&&!i&&!s)return Promise.resolve(r);const o=[],a=[],c=[];for(let l=0,h=t.length;l<h;l++){const u=t[l];if(n){const d=u.POSITION!==void 0?e.getDependency("accessor",u.POSITION):r.attributes.position;o.push(d)}if(i){const d=u.NORMAL!==void 0?e.getDependency("accessor",u.NORMAL):r.attributes.normal;a.push(d)}if(s){const d=u.COLOR_0!==void 0?e.getDependency("accessor",u.COLOR_0):r.attributes.color;c.push(d)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){const h=l[0],u=l[1],d=l[2];return n&&(r.morphAttributes.position=h),i&&(r.morphAttributes.normal=u),s&&(r.morphAttributes.color=d),r.morphTargetsRelative=!0,r})}function __(r,t){if(r.updateMorphTargets(),t.weights!==void 0)for(let e=0,n=t.weights.length;e<n;e++)r.morphTargetInfluences[e]=t.weights[e];if(t.extras&&Array.isArray(t.extras.targetNames)){const e=t.extras.targetNames;if(r.morphTargetInfluences.length===e.length){r.morphTargetDictionary={};for(let n=0,i=e.length;n<i;n++)r.morphTargetDictionary[e[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function x_(r){let t;const e=r.extensions&&r.extensions[qt.KHR_DRACO_MESH_COMPRESSION];if(e?t="draco:"+e.bufferView+":"+e.indices+":"+Co(e.attributes):t=r.indices+":"+Co(r.attributes)+":"+r.mode,r.targets!==void 0)for(let n=0,i=r.targets.length;n<i;n++)t+=":"+Co(r.targets[n]);return t}function Co(r){let t="";const e=Object.keys(r).sort();for(let n=0,i=e.length;n<i;n++)t+=e[n]+":"+r[e[n]]+";";return t}function Ta(r){switch(r){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function v_(r){return r.search(/\.jpe?g($|\?)/i)>0||r.search(/^data\:image\/jpeg/)===0?"image/jpeg":r.search(/\.webp($|\?)/i)>0||r.search(/^data\:image\/webp/)===0?"image/webp":r.search(/\.ktx2($|\?)/i)>0||r.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const y_=new kt;class M_{constructor(t={},e={}){this.json=t,this.extensions={},this.plugins={},this.options=e,this.cache=new G0,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,s=!1,o=-1;if(typeof navigator<"u"){const a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;const c=a.match(/Version\/(\d+)/);i=n&&c?parseInt(c[1],10):-1,s=a.indexOf("Firefox")>-1,o=s?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||s&&o<98?this.textureLoader=new Wa(this.options.manager):this.textureLoader=new Hd(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new mh(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(t){this.extensions=t}setPlugins(t){this.plugins=t}parse(t,e){const n=this,i=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){const a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return hi(s,a,i),yn(a,i),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(const c of a.scenes)c.updateMatrixWorld();t(a)})}).catch(e)}_markDefs(){const t=this.json.nodes||[],e=this.json.skins||[],n=this.json.meshes||[];for(let i=0,s=e.length;i<s;i++){const o=e[i].joints;for(let a=0,c=o.length;a<c;a++)t[o[a]].isBone=!0}for(let i=0,s=t.length;i<s;i++){const o=t[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(t,e){e!==void 0&&(t.refs[e]===void 0&&(t.refs[e]=t.uses[e]=0),t.refs[e]++)}_getNodeRef(t,e,n){if(t.refs[e]<=1)return n;const i=n.clone(),s=(o,a)=>{const c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(const[l,h]of o.children.entries())s(h,a.children[l])};return s(n,i),i.name+="_instance_"+t.uses[e]++,i}_invokeOne(t){const e=Object.values(this.plugins);e.push(this);for(let n=0;n<e.length;n++){const i=t(e[n]);if(i)return i}return null}_invokeAll(t){const e=Object.values(this.plugins);e.unshift(this);const n=[];for(let i=0;i<e.length;i++){const s=t(e[i]);s&&n.push(s)}return n}getDependency(t,e){const n=t+":"+e;let i=this.cache.get(n);if(!i){switch(t){case"scene":i=this.loadScene(e);break;case"node":i=this._invokeOne(function(s){return s.loadNode&&s.loadNode(e)});break;case"mesh":i=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(e)});break;case"accessor":i=this.loadAccessor(e);break;case"bufferView":i=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(e)});break;case"buffer":i=this.loadBuffer(e);break;case"material":i=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(e)});break;case"texture":i=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(e)});break;case"skin":i=this.loadSkin(e);break;case"animation":i=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(e)});break;case"camera":i=this.loadCamera(e);break;default:if(i=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(t,e)}),!i)throw new Error("Unknown type: "+t);break}this.cache.add(n,i)}return i}getDependencies(t){let e=this.cache.get(t);if(!e){const n=this,i=this.json[t+(t==="mesh"?"es":"s")]||[];e=Promise.all(i.map(function(s,o){return n.getDependency(t,o)})),this.cache.add(t,e)}return e}loadBuffer(t){const e=this.json.buffers[t],n=this.fileLoader;if(e.type&&e.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+e.type+" buffer type is not supported.");if(e.uri===void 0&&t===0)return Promise.resolve(this.extensions[qt.KHR_BINARY_GLTF].body);const i=this.options;return new Promise(function(s,o){n.load(ws.resolveURL(e.uri,i.path),s,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+e.uri+'".'))})})}loadBufferView(t){const e=this.json.bufferViews[t];return this.getDependency("buffer",e.buffer).then(function(n){const i=e.byteLength||0,s=e.byteOffset||0;return n.slice(s,s+i)})}loadAccessor(t){const e=this,n=this.json,i=this.json.accessors[t];if(i.bufferView===void 0&&i.sparse===void 0){const o=Ao[i.type],a=Wi[i.componentType],c=i.normalized===!0,l=new a(i.count*o);return Promise.resolve(new Oe(l,o,c))}const s=[];return i.bufferView!==void 0?s.push(this.getDependency("bufferView",i.bufferView)):s.push(null),i.sparse!==void 0&&(s.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(s).then(function(o){const a=o[0],c=Ao[i.type],l=Wi[i.componentType],h=l.BYTES_PER_ELEMENT,u=h*c,d=i.byteOffset||0,f=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,g=i.normalized===!0;let _,m;if(f&&f!==u){const p=Math.floor(d/f),b="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+p+":"+i.count;let T=e.cache.get(b);T||(_=new l(a,p*f,i.count*f/h),T=new ah(_,f/h),e.cache.add(b,T)),m=new Us(T,c,d%f/h,g)}else a===null?_=new l(i.count*c):_=new l(a,d,i.count*c),m=new Oe(_,c,g);if(i.sparse!==void 0){const p=Ao.SCALAR,b=Wi[i.sparse.indices.componentType],T=i.sparse.indices.byteOffset||0,y=i.sparse.values.byteOffset||0,A=new b(o[1],T,i.sparse.count*p),w=new l(o[2],y,i.sparse.count*c);a!==null&&(m=new Oe(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let R=0,I=A.length;R<I;R++){const v=A[R];if(m.setX(v,w[R*c]),c>=2&&m.setY(v,w[R*c+1]),c>=3&&m.setZ(v,w[R*c+2]),c>=4&&m.setW(v,w[R*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(t){const e=this.json,n=this.options,s=e.textures[t].source,o=e.images[s];let a=this.textureLoader;if(o.uri){const c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(t,s,a)}loadTextureImage(t,e,n){const i=this,s=this.json,o=s.textures[t],a=s.images[e],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];const l=this.loadImageSource(e,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);const d=(s.samplers||{})[o.sampler]||{};return h.magFilter=Al[d.magFilter]||Ze,h.minFilter=Al[d.minFilter]||Un,h.wrapS=Rl[d.wrapS]||Yi,h.wrapT=Rl[d.wrapT]||Yi,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==He&&h.minFilter!==Ze,i.associations.set(h,{textures:t}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(t,e){const n=this,i=this.json,s=this.options;if(this.sourceCache[t]!==void 0)return this.sourceCache[t].then(u=>u.clone());const o=i.images[t],a=self.URL||self.webkitURL;let c=o.uri||"",l=!1;if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(u){l=!0;const d=new Blob([u],{type:o.mimeType});return c=a.createObjectURL(d),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+t+" is missing URI and bufferView");const h=Promise.resolve(c).then(function(u){return new Promise(function(d,f){let g=d;e.isImageBitmapLoader===!0&&(g=function(_){const m=new Te(_);m.needsUpdate=!0,d(m)}),e.load(ws.resolveURL(u,s.path),g,void 0,f)})}).then(function(u){return l===!0&&a.revokeObjectURL(c),yn(u,o),u.userData.mimeType=o.mimeType||v_(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),u});return this.sourceCache[t]=h,h}assignTexture(t,e,n,i){const s=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),s.extensions[qt.KHR_TEXTURE_TRANSFORM]){const a=n.extensions!==void 0?n.extensions[qt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){const c=s.associations.get(o);o=s.extensions[qt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),s.associations.set(o,c)}}return i!==void 0&&(o.colorSpace=i),t[e]=o,o})}assignFinalMaterial(t){const e=t.geometry;let n=t.material;const i=e.attributes.tangent===void 0,s=e.attributes.color!==void 0,o=e.attributes.normal===void 0;if(t.isPoints){const a="PointsMaterial:"+n.uuid;let c=this.cache.get(a);c||(c=new Nr,on.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(t.isLine){const a="LineBasicMaterial:"+n.uuid;let c=this.cache.get(a);c||(c=new Ha,on.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(i||s||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),s&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),s&&(c.vertexColors=!0),o&&(c.flatShading=!0),i&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}t.material=n}getMaterialType(){return Qt}loadMaterial(t){const e=this,n=this.json,i=this.extensions,s=n.materials[t];let o;const a={},c=s.extensions||{},l=[];if(c[qt.KHR_MATERIALS_UNLIT]){const u=i[qt.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),l.push(u.extendParams(a,s,e))}else{const u=s.pbrMetallicRoughness||{};if(a.color=new yt(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){const d=u.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],Ge),a.opacity=d[3]}u.baseColorTexture!==void 0&&l.push(e.assignTexture(a,"map",u.baseColorTexture,we)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(l.push(e.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),l.push(e.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(t)}),l.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(t,a)})))}s.doubleSided===!0&&(a.side=$e);const h=s.alphaMode||Ro.OPAQUE;if(h===Ro.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===Ro.MASK&&(a.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&o!==Ie&&(l.push(e.assignTexture(a,"normalMap",s.normalTexture)),a.normalScale=new It(1,1),s.normalTexture.scale!==void 0)){const u=s.normalTexture.scale;a.normalScale.set(u,u)}if(s.occlusionTexture!==void 0&&o!==Ie&&(l.push(e.assignTexture(a,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&o!==Ie){const u=s.emissiveFactor;a.emissive=new yt().setRGB(u[0],u[1],u[2],Ge)}return s.emissiveTexture!==void 0&&o!==Ie&&l.push(e.assignTexture(a,"emissiveMap",s.emissiveTexture,we)),Promise.all(l).then(function(){const u=new o(a);return s.name&&(u.name=s.name),yn(u,s),e.associations.set(u,{materials:t}),s.extensions&&hi(i,u,s),u})}createUniqueName(t){const e=se.sanitizeNodeName(t||"");return e in this.nodeNamesUsed?e+"_"+ ++this.nodeNamesUsed[e]:(this.nodeNamesUsed[e]=0,e)}loadGeometries(t){const e=this,n=this.extensions,i=this.primitiveCache;function s(a){return n[qt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,e).then(function(c){return Cl(c,a,e)})}const o=[];for(let a=0,c=t.length;a<c;a++){const l=t[a],h=x_(l),u=i[h];if(u)o.push(u.promise);else{let d;l.extensions&&l.extensions[qt.KHR_DRACO_MESH_COMPRESSION]?d=s(l):d=Cl(new be,l,e),i[h]={primitive:l,promise:d},o.push(d)}}return Promise.all(o)}loadMesh(t){const e=this,n=this.json,i=this.extensions,s=n.meshes[t],o=s.primitives,a=[];for(let c=0,l=o.length;c<l;c++){const h=o[c].material===void 0?m_(this.cache):this.getDependency("material",o[c].material);a.push(h)}return a.push(e.loadGeometries(o)),Promise.all(a).then(function(c){const l=c.slice(0,c.length-1),h=c[c.length-1],u=[];for(let f=0,g=h.length;f<g;f++){const _=h[f],m=o[f];let p;const b=l[f];if(m.mode===nn.TRIANGLES||m.mode===nn.TRIANGLE_STRIP||m.mode===nn.TRIANGLE_FAN||m.mode===void 0)p=s.isSkinnedMesh===!0?new dd(_,b):new U(_,b),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===nn.TRIANGLE_STRIP?p.geometry=Tl(p.geometry,$l):m.mode===nn.TRIANGLE_FAN&&(p.geometry=Tl(p.geometry,_a));else if(m.mode===nn.LINES)p=new vd(_,b);else if(m.mode===nn.LINE_STRIP)p=new Br(_,b);else if(m.mode===nn.LINE_LOOP)p=new yd(_,b);else if(m.mode===nn.POINTS)p=new Ma(_,b);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&__(p,s),p.name=e.createUniqueName(s.name||"mesh_"+t),yn(p,s),m.extensions&&hi(i,p,m),e.assignFinalMaterial(p),u.push(p)}for(let f=0,g=u.length;f<g;f++)e.associations.set(u[f],{meshes:t,primitives:f});if(u.length===1)return s.extensions&&hi(i,u[0],s),u[0];const d=new tt;s.extensions&&hi(i,d,s),e.associations.set(d,{meshes:t});for(let f=0,g=u.length;f<g;f++)d.add(u[f]);return d})}loadCamera(t){let e;const n=this.json.cameras[t],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?e=new Ve(le.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(e=new qa(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(e.name=this.createUniqueName(n.name)),yn(e,n),Promise.resolve(e)}loadSkin(t){const e=this.json.skins[t],n=[];for(let i=0,s=e.joints.length;i<s;i++)n.push(this._loadNodeShallow(e.joints[i]));return e.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",e.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){const s=i.pop(),o=i,a=[],c=[];for(let l=0,h=o.length;l<h;l++){const u=o[l];if(u){a.push(u);const d=new kt;s!==null&&d.fromArray(s.array,l*16),c.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',e.joints[l])}return new za(a,c)})}loadAnimation(t){const e=this.json,n=this,i=e.animations[t],s=i.name?i.name:"animation_"+t,o=[],a=[],c=[],l=[],h=[];for(let u=0,d=i.channels.length;u<d;u++){const f=i.channels[u],g=i.samplers[f.sampler],_=f.target,m=_.node,p=i.parameters!==void 0?i.parameters[g.input]:g.input,b=i.parameters!==void 0?i.parameters[g.output]:g.output;_.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",b)),l.push(g),h.push(_))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(u){const d=u[0],f=u[1],g=u[2],_=u[3],m=u[4],p=[];for(let T=0,y=d.length;T<y;T++){const A=d[T],w=f[T],R=g[T],I=_[T],v=m[T];if(A===void 0)continue;A.updateMatrix&&A.updateMatrix();const x=n._createAnimationTracks(A,w,R,I,v);if(x)for(let P=0;P<x.length;P++)p.push(x[P])}const b=new Pd(s,void 0,p);return yn(b,i),b})}createNodeMesh(t){const e=this.json,n=this,i=e.nodes[t];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(s){const o=n._getNodeRef(n.meshCache,i.mesh,s);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=i.weights.length;c<l;c++)a.morphTargetInfluences[c]=i.weights[c]}),o})}loadNode(t){const e=this.json,n=this,i=e.nodes[t],s=n._loadNodeShallow(t),o=[],a=i.children||[];for(let l=0,h=a.length;l<h;l++)o.push(n.getDependency("node",a[l]));const c=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([s,Promise.all(o),c]).then(function(l){const h=l[0],u=l[1],d=l[2];d!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(d,y_)});for(let f=0,g=u.length;f<g;f++)h.add(u[f]);return h})}_loadNodeShallow(t){const e=this.json,n=this.extensions,i=this;if(this.nodeCache[t]!==void 0)return this.nodeCache[t];const s=e.nodes[t],o=s.name?i.createUniqueName(s.name):"",a=[],c=i._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(t)});return c&&a.push(c),s.camera!==void 0&&a.push(i.getDependency("camera",s.camera).then(function(l){return i._getNodeRef(i.cameraCache,s.camera,l)})),i._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(t)}).forEach(function(l){a.push(l)}),this.nodeCache[t]=Promise.all(a).then(function(l){let h;if(s.isBone===!0?h=new lh:l.length>1?h=new tt:l.length===1?h=l[0]:h=new fe,h!==l[0])for(let u=0,d=l.length;u<d;u++)h.add(l[u]);if(s.name&&(h.userData.name=s.name,h.name=o),yn(h,s),s.extensions&&hi(n,h,s),s.matrix!==void 0){const u=new kt;u.fromArray(s.matrix),h.applyMatrix4(u)}else s.translation!==void 0&&h.position.fromArray(s.translation),s.rotation!==void 0&&h.quaternion.fromArray(s.rotation),s.scale!==void 0&&h.scale.fromArray(s.scale);if(!i.associations.has(h))i.associations.set(h,{});else if(s.mesh!==void 0&&i.meshCache.refs[s.mesh]>1){const u=i.associations.get(h);i.associations.set(h,{...u})}return i.associations.get(h).nodes=t,h}),this.nodeCache[t]}loadScene(t){const e=this.extensions,n=this.json.scenes[t],i=this,s=new tt;n.name&&(s.name=i.createUniqueName(n.name)),yn(s,n),n.extensions&&hi(e,s,n);const o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(i.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let h=0,u=c.length;h<u;h++)s.add(c[h]);const l=h=>{const u=new Map;for(const[d,f]of i.associations)(d instanceof on||d instanceof Te)&&u.set(d,f);return h.traverse(d=>{const f=i.associations.get(d);f!=null&&u.set(d,f)}),u};return i.associations=l(s),s})}_createAnimationTracks(t,e,n,i,s){const o=[],a=t.name?t.name:t.uuid,c=[];Kn[s.path]===Kn.weights?t.traverse(function(d){d.morphTargetInfluences&&c.push(d.name?d.name:d.uuid)}):c.push(a);let l;switch(Kn[s.path]){case Kn.weights:l=Ji;break;case Kn.rotation:l=Qi;break;case Kn.translation:case Kn.scale:l=ts;break;default:n.itemSize===1?l=Ji:l=ts;break}const h=i.interpolation!==void 0?p_[i.interpolation]:Ls,u=this._getArrayFromAccessor(n);for(let d=0,f=c.length;d<f;d++){const g=new l(c[d]+"."+Kn[s.path],e.array,u,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(t){let e=t.array;if(t.normalized){const n=Ta(e.constructor),i=new Float32Array(e.length);for(let s=0,o=e.length;s<o;s++)i[s]=e[s]*n;e=i}return e}_createCubicSplineTrackInterpolant(t){t.createInterpolant=function(n){const i=this instanceof Qi?f_:Sh;return new i(this.times,this.values,this.getValueSize()/3,n)},t.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function b_(r,t,e){const n=t.attributes,i=new zn;if(n.POSITION!==void 0){const a=e.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(i.set(new E(c[0],c[1],c[2]),new E(l[0],l[1],l[2])),a.normalized){const h=Ta(Wi[a.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const s=t.targets;if(s!==void 0){const a=new E,c=new E;for(let l=0,h=s.length;l<h;l++){const u=s[l];if(u.POSITION!==void 0){const d=e.json.accessors[u.POSITION],f=d.min,g=d.max;if(f!==void 0&&g!==void 0){if(c.setX(Math.max(Math.abs(f[0]),Math.abs(g[0]))),c.setY(Math.max(Math.abs(f[1]),Math.abs(g[1]))),c.setZ(Math.max(Math.abs(f[2]),Math.abs(g[2]))),d.normalized){const _=Ta(Wi[d.componentType]);c.multiplyScalar(_)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}r.boundingBox=i;const o=new Tn;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,r.boundingSphere=o}function Cl(r,t,e){const n=t.attributes,i=[];function s(o,a){return e.getDependency("accessor",o).then(function(c){r.setAttribute(a,c)})}for(const o in n){const a=wa[o]||o.toLowerCase();a in r.attributes||i.push(s(n[o],a))}if(t.indices!==void 0&&!r.index){const o=e.getDependency("accessor",t.indices).then(function(a){r.setIndex(a)});i.push(o)}return jt.workingColorSpace!==Ge&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${jt.workingColorSpace}" not supported.`),yn(r,t),b_(r,t,e),Promise.all(i).then(function(){return t.targets!==void 0?g_(r,t.targets,e):r})}class S_{constructor(){this.loader=new H0,this.models=new Map}async load(t,e){try{const n=await this.loader.loadAsync(e);return this.models.set(t,n.scene),n.scene}catch{return null}}getOrFallback(t,e){return this.models.has(t)?this.models.get(t).clone(!0):e()}}class w_{constructor(){this.ctx=null}init(){if(!this.ctx){const t=window.AudioContext||window.webkitAudioContext;t&&(this.ctx=new t)}this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume()}play(t){try{if(this.init(),!this.ctx)return;const e=this.ctx.currentTime;switch(t){case"axe_swing":{const n=this.ctx.createOscillator(),i=this.ctx.createGain();n.type="sine",n.frequency.setValueAtTime(180,e),n.frequency.exponentialRampToValueAtTime(40,e+.12),i.gain.setValueAtTime(.15,e),i.gain.linearRampToValueAtTime(.01,e+.12),n.connect(i),i.connect(this.ctx.destination),n.start(e),n.stop(e+.12);break}case"axe_hit":{const n=this.ctx.createOscillator(),i=this.ctx.createGain();n.type="triangle",n.frequency.setValueAtTime(120,e),n.frequency.exponentialRampToValueAtTime(30,e+.15),i.gain.setValueAtTime(.35,e),i.gain.exponentialRampToValueAtTime(.01,e+.15),n.connect(i),i.connect(this.ctx.destination),n.start(e),n.stop(e+.15);break}case"tree_fall":{const n=this.ctx.createOscillator(),i=this.ctx.createGain();n.type="sawtooth",n.frequency.setValueAtTime(80,e),n.frequency.exponentialRampToValueAtTime(25,e+.45),i.gain.setValueAtTime(.4,e),i.gain.exponentialRampToValueAtTime(.01,e+.45),n.connect(i),i.connect(this.ctx.destination),n.start(e),n.stop(e+.45);break}case"wood_pickup":case"fruit_pickup":case"bamboo_pickup":{const n=this.ctx.createOscillator(),i=this.ctx.createGain();n.type="sine",n.frequency.setValueAtTime(440,e),n.frequency.exponentialRampToValueAtTime(880,e+.1),i.gain.setValueAtTime(.2,e),i.gain.linearRampToValueAtTime(.01,e+.1),n.connect(i),i.connect(this.ctx.destination),n.start(e),n.stop(e+.1);break}case"tree_shake":{const n=this.ctx.createOscillator(),i=this.ctx.createGain();n.type="sine",n.frequency.setValueAtTime(150,e),n.frequency.linearRampToValueAtTime(90,e+.25),i.gain.setValueAtTime(.2,e),i.gain.linearRampToValueAtTime(.01,e+.25),n.connect(i),i.connect(this.ctx.destination),n.start(e),n.stop(e+.25);break}case"fruit_drop":{const n=this.ctx.createOscillator(),i=this.ctx.createGain();n.type="triangle",n.frequency.setValueAtTime(280,e),n.frequency.exponentialRampToValueAtTime(110,e+.12),i.gain.setValueAtTime(.22,e),i.gain.linearRampToValueAtTime(.01,e+.12),n.connect(i),i.connect(this.ctx.destination),n.start(e),n.stop(e+.12);break}case"rod_cast":case"fishing_cast":{const n=this.ctx.createOscillator(),i=this.ctx.createGain();n.type="sine",n.frequency.setValueAtTime(320,e),n.frequency.exponentialRampToValueAtTime(640,e+.2),i.gain.setValueAtTime(.18,e),i.gain.linearRampToValueAtTime(.01,e+.2),n.connect(i),i.connect(this.ctx.destination),n.start(e),n.stop(e+.2);break}case"water_splash":case"bobber_splash":{const n=this.ctx.createOscillator(),i=this.ctx.createGain();n.type="sine",n.frequency.setValueAtTime(200,e),n.frequency.exponentialRampToValueAtTime(400,e+.15),i.gain.setValueAtTime(.25,e),i.gain.linearRampToValueAtTime(.01,e+.15),n.connect(i),i.connect(this.ctx.destination),n.start(e),n.stop(e+.15);break}case"fish_nibble":{const n=this.ctx.createOscillator(),i=this.ctx.createGain();n.type="sine",n.frequency.setValueAtTime(520,e),n.frequency.linearRampToValueAtTime(480,e+.08),i.gain.setValueAtTime(.15,e),i.gain.linearRampToValueAtTime(.01,e+.08),n.connect(i),i.connect(this.ctx.destination),n.start(e),n.stop(e+.08);break}case"fish_bite":{const n=this.ctx.createOscillator(),i=this.ctx.createGain();n.type="triangle",n.frequency.setValueAtTime(600,e),n.frequency.exponentialRampToValueAtTime(200,e+.2),i.gain.setValueAtTime(.4,e),i.gain.linearRampToValueAtTime(.01,e+.2),n.connect(i),i.connect(this.ctx.destination),n.start(e),n.stop(e+.2);break}case"fish_catch":{const n=this.ctx.createOscillator(),i=this.ctx.createGain();n.type="sine",n.frequency.setValueAtTime(523.25,e),n.frequency.setValueAtTime(659.25,e+.1),n.frequency.setValueAtTime(783.99,e+.2),i.gain.setValueAtTime(.25,e),i.gain.linearRampToValueAtTime(.01,e+.35),n.connect(i),i.connect(this.ctx.destination),n.start(e),n.stop(e+.35);break}case"fish_escape":{const n=this.ctx.createOscillator(),i=this.ctx.createGain();n.type="sawtooth",n.frequency.setValueAtTime(300,e),n.frequency.linearRampToValueAtTime(120,e+.25),i.gain.setValueAtTime(.2,e),i.gain.linearRampToValueAtTime(.01,e+.25),n.connect(i),i.connect(this.ctx.destination),n.start(e),n.stop(e+.25);break}case"bamboo_hit":{const n=this.ctx.createOscillator(),i=this.ctx.createGain();n.type="sine",n.frequency.setValueAtTime(350,e),n.frequency.exponentialRampToValueAtTime(100,e+.12),i.gain.setValueAtTime(.3,e),i.gain.linearRampToValueAtTime(.01,e+.12),n.connect(i),i.connect(this.ctx.destination),n.start(e),n.stop(e+.12);break}case"bamboo_cut":{const n=this.ctx.createOscillator(),i=this.ctx.createGain();n.type="triangle",n.frequency.setValueAtTime(450,e),n.frequency.exponentialRampToValueAtTime(150,e+.2),i.gain.setValueAtTime(.35,e),i.gain.linearRampToValueAtTime(.01,e+.2),n.connect(i),i.connect(this.ctx.destination),n.start(e),n.stop(e+.2);break}case"cooking":case"cooking_sizzle":{const n=this.ctx.createOscillator(),i=this.ctx.createGain();n.type="triangle",n.frequency.setValueAtTime(220,e),n.frequency.linearRampToValueAtTime(440,e+.4),i.gain.setValueAtTime(.15,e),i.gain.linearRampToValueAtTime(.01,e+.4),n.connect(i),i.connect(this.ctx.destination),n.start(e),n.stop(e+.4);break}case"food_complete":case"craft_complete":{const n=this.ctx.createOscillator(),i=this.ctx.createGain();n.type="sine",n.frequency.setValueAtTime(587.33,e),n.frequency.setValueAtTime(880,e+.12),i.gain.setValueAtTime(.25,e),i.gain.linearRampToValueAtTime(.01,e+.3),n.connect(i),i.connect(this.ctx.destination),n.start(e),n.stop(e+.3);break}case"eat":{const n=this.ctx.createOscillator(),i=this.ctx.createGain();n.type="sine",n.frequency.setValueAtTime(300,e),n.frequency.exponentialRampToValueAtTime(500,e+.18),i.gain.setValueAtTime(.2,e),i.gain.linearRampToValueAtTime(.01,e+.18),n.connect(i),i.connect(this.ctx.destination),n.start(e),n.stop(e+.18);break}default:break}}catch{}}startRainSound(){try{if(this.init(),!this.ctx||this.rainNode)return;const t=2*this.ctx.sampleRate,e=this.ctx.createBuffer(1,t,this.ctx.sampleRate),n=e.getChannelData(0);let i=0,s=0,o=0,a=0,c=0,l=0,h=0;for(let d=0;d<t;d++){const f=Math.random()*2-1;i=.99886*i+f*.0555179,s=.99332*s+f*.0750759,o=.969*o+f*.153852,a=.8665*a+f*.3104856,c=.55*c+f*.5329522,l=-.7616*l-f*.016898,n[d]=i+s+o+a+c+l+h+f*.5362,n[d]*=.04,h=f*.115926}this.rainNode=this.ctx.createBufferSource(),this.rainNode.buffer=e,this.rainNode.loop=!0;const u=this.ctx.createBiquadFilter();u.type="lowpass",u.frequency.value=1e3,this.rainGain=this.ctx.createGain(),this.rainGain.gain.setValueAtTime(.01,this.ctx.currentTime),this.rainGain.gain.linearRampToValueAtTime(.12,this.ctx.currentTime+1.5),this.rainNode.connect(u),u.connect(this.rainGain),this.rainGain.connect(this.ctx.destination),this.rainNode.start()}catch{}}stopRainSound(){try{this.rainGain&&this.ctx&&(this.rainGain.gain.linearRampToValueAtTime(.001,this.ctx.currentTime+1),setTimeout(()=>{this.rainNode?.stop(),this.rainNode?.disconnect(),this.rainNode=null,this.rainGain=null},1100))}catch{this.rainNode=null,this.rainGain=null}}}const Ts={shore:76,playerStart:{x:0,z:12}},vs={walkSpeed:4,runSpeed:6.5,acceleration:15,radius:.32},Pl={grass:9096051,sand:15913619},hn=r=>new Qt({color:r,roughness:.75,flatShading:!0});class T_{constructor(){this.group=new tt,this.group.position.set(0,0,12),this.velocity=new E,this.forward=new E,this.moving=!1,this.tool="hands",this.radius=vs.radius,this.bounds={minX:-74,maxX:74,minZ:-74,maxZ:74},this.motionTime=0,this.action=null,this.actionTime=0,this.blockedTime=0,this.jumpVelocity=0,this.walkable=()=>!0,this.buildLumo()}buildLumo(){const t=hn(5688243),e=hn(16775406),n=hn(2307924),i=hn(15791352),s=hn(16766023),o=hn(16768601),a=hn(1712946),c=hn(16749736),l=hn(16748648),h=hn(16777215),u=hn(16777215);this.visual=new tt,this.headGroup=new tt,this.headGroup.position.set(0,1.9,0);const d=new U(new Rt(.84,32,24),t);d.scale.set(1.05,.94,.94),this.headGroup.add(d);const f=new U(new Rt(.46,20,16),e);f.scale.set(1.04,.64,.32),f.position.set(0,-.12,.68),this.headGroup.add(f);const g=new U(new Rt(.085,12,10),a);g.scale.set(1.1,.8,.8),g.position.set(0,-.09,.88),this.headGroup.add(g),this.mouth=new tt,this.mouth.position.set(0,-.24,.82);const _=new U(new bn(.09,.018,8,16,Math.PI),a);_.rotation.x=Math.PI,this.mouth.add(_),this.headGroup.add(this.mouth);for(const P of[-.51,.51]){const D=new U(new Rt(.14,16,10),c);D.scale.set(1,.6,.2),D.position.set(P,-.12,.68),this.headGroup.add(D)}this.eyesGroup=new tt;for(const P of[-.32,.32]){const D=new tt;D.position.set(P,.08,.72),D.name=P<0?"leftEye":"rightEye";const k=new U(new Rt(.115,16,12),a);k.scale.set(.9,1.1,.4),D.add(k);const H=new U(new Rt(.042,10,8),h);H.position.set(.035,.04,.05),D.add(H);const G=new U(new Rt(.022,8,6),h);G.position.set(-.03,-.035,.05),D.add(G);const q=new U(new bn(.11,.018,6,12,Math.PI*.6),a);q.position.set(0,.11,.02),q.rotation.z=P<0?-.2:.2,D.add(q),this.eyesGroup.add(D)}this.headGroup.add(this.eyesGroup);const m=new tt;m.position.set(0,.65,.56);const p=new U(new Rt(.34,16,12),o);p.scale.set(1.15,.42,.38),p.rotation.z=-.12;const b=new U(new Rt(.22,12,10),o);b.position.set(-.16,-.05,.06),b.scale.set(.9,.38,.35),m.add(p,b),this.headGroup.add(m),this.earsGroup=new tt;for(const P of[-.32,.32]){const D=new tt;D.position.set(P,.78,0),D.rotation.z=P*-.12,D.rotation.x=-.05,D.name=P<0?"leftEar":"rightEar";const k=new U(new Pe(.14,.88,8,16),t);k.position.y=.45;const H=new U(new Pe(.095,.74,6,12),l);H.position.set(0,.44,.045),H.scale.set(1,1,.4),D.add(k,H),this.earsGroup.add(D)}this.headGroup.add(this.earsGroup),this.visual.add(this.headGroup),this.torsoGroup=new tt,this.torsoGroup.position.set(0,.95,0);const T=new U(new Pe(.44,.52,8,16),n);this.torsoGroup.add(T);const y=new U(new bn(.36,.05,8,20),s);y.rotation.x=Math.PI/2,y.position.y=.42,this.torsoGroup.add(y);const A=new U(new bn(.41,.045,8,20),s);A.rotation.x=Math.PI/2,A.position.y=-.28,this.torsoGroup.add(A);const w=new U(new Q(.06,.62,.04),i);w.position.set(0,.05,.43),this.torsoGroup.add(w);const R=new U(new Os(.11,16),s);R.position.set(.18,.18,.44),this.torsoGroup.add(R);const I=new U(new Ct(.42,.44,.26,16),n);I.position.y=-.38,this.torsoGroup.add(I);const v=new U(new Rt(.19,16,12),u);v.position.set(0,-.22,-.43),this.torsoGroup.add(v),this.visual.add(this.torsoGroup),this.arms=new tt;for(const P of[-.52,.52]){const D=new tt;D.position.set(P,1.24,0),D.name=P<0?"left":"right";const k=new U(new Pe(.11,.34,6,12),i);k.position.y=-.18;const H=new U(new bn(.11,.025,6,12),s);H.rotation.x=Math.PI/2,H.position.y=-.34;const G=new U(new Rt(.115,12,10),t);G.position.y=-.42,D.add(k,H,G),this.arms.add(D)}this.visual.add(this.arms),this.legs=new tt;for(const P of[-.24,.24]){const D=new tt;D.position.set(P,.52,0),D.name=P<0?"left":"right";const k=new U(new Pe(.125,.28,6,12),t);k.position.y=-.14;const H=new U(new Q(.21,.16,.34),h);H.position.set(0,-.32,.05);const G=new U(new Q(.22,.04,.35),t);G.position.set(0,-.41,.05),D.add(k,H,G),this.legs.add(D)}this.visual.add(this.legs),this.visual.traverse(P=>{P.isMesh&&(P.castShadow=!0)});const x=new U(new Os(.72,18),new Ie({color:2442812,transparent:!0,opacity:.2,depthWrite:!1}));x.rotation.x=-Math.PI/2,x.position.y=.015,this.group.add(x),this.group.add(this.visual)}setBounds(t,e,n,i){this.bounds={minX:t,maxX:e,minZ:n,maxZ:i}}setWalkableValidator(t){this.walkable=t??(()=>!0)}setToolVisual(t){if(this.toolVisual?.removeFromParent(),t==="hands")return;const e=new tt,n=new Qt({color:9330757}),i=new Qt({color:t==="axe"?11978178:15915170});if(t==="axe"){const s=new U(new Ct(.055,.055,.9,6),n);s.rotation.z=Math.PI/2;const o=new U(new Q(.12,.34,.16),i);o.position.x=.39,e.add(s,o)}else{const s=new U(new Ct(.025,.035,1.6,6),n);s.rotation.z=-.45,e.add(s)}e.position.set(.62,1.05,.08),e.rotation.z=-.45,this.visual.add(e),this.toolVisual=e}turnToward(t){if(!t)return;const e=t.x-this.group.position.x,n=t.z-this.group.position.z;(Math.abs(e)>.001||Math.abs(n)>.001)&&(this.group.rotation.y=Math.atan2(e,n))}get isActionLocked(){return this.action==="chop"||this.action==="shake"||this.action==="cast"||this.action==="cook"||this.action==="craft"}get isJumping(){return this.group.position.y>.001}startJump(){return this.isJumping?!1:(this.jumpVelocity=5.8,!0)}updateJump(t){!this.isJumping&&this.jumpVelocity<=0||(this.jumpVelocity-=15*t,this.group.position.y+=this.jumpVelocity*t,this.group.position.y<=0&&(this.group.position.y=0,this.jumpVelocity=0))}playAction(t){if(t==="sit"){this.action==="sit"?(this.action=null,this.visual.rotation.set(0,0,0),this.visual.position.set(0,0,0),this.headGroup&&this.headGroup.rotation.set(0,0,0)):(this.action="sit",this.actionTime=1/0);return}this.action=t,this.actionDuration=t==="chop"?.55:t==="shake"?.7:t==="cast"?.65:t==="cook"?.85:t==="wave"?1.2:t==="sing"?3:t==="coffee"?2.5:t==="nod"?.4:t==="hop"?.5:t==="bounce"?.6:.85,this.actionTime=this.actionDuration}animate(t){this.motionTime+=t;const e=this.motionTime*(this.moving?12:2.3),n=this.moving?.65:.06,i=this.arms?.getObjectByName("left"),s=this.arms?.getObjectByName("right"),o=this.legs?.getObjectByName("left"),a=this.legs?.getObjectByName("right"),c=this.earsGroup?.getObjectByName("leftEar"),l=this.earsGroup?.getObjectByName("rightEar");i&&i.rotation.set(Math.sin(e)*n,0,0),s&&s.rotation.set(-Math.sin(e)*n,0,0),o&&o.rotation.set(-Math.sin(e)*n,0,0),a&&a.rotation.set(Math.sin(e)*n,0,0);const h=Math.sin(e*.8)*.05,u=this.moving?Math.abs(Math.sin(e*1.5))*.12:Math.sin(e)*.03;if(c&&(c.rotation.z=.12+h,c.rotation.x=-.05+u),l&&(l.rotation.z=-.12-h,l.rotation.x=-.05+u),this.headGroup&&(this.headGroup.rotation.z=Math.sin(e*.5)*.02,this.headGroup.rotation.x=0),this.mouth&&this.mouth.scale.set(1,1,1),this.eyesGroup&&this.eyesGroup.position.set(0,0,0),this.visual.position.y=this.moving?Math.abs(Math.sin(e))*.05:Math.sin(e)*.018,!this.action)return;this.actionTime!==1/0&&(this.actionTime-=t);const d=this.actionDuration||.85,f=this.actionTime===1/0?1:Math.min(1,Math.max(0,1-this.actionTime/d));if(this.action==="chop")if(f<.2)this.visual.rotation.x=le.lerp(0,.15,f/.2),s&&(s.rotation.x=le.lerp(0,-1.8,f/.2));else if(f<.5){const g=(f-.2)/.3;this.visual.rotation.x=le.lerp(.15,-.35,g),s&&(s.rotation.x=le.lerp(-1.8,.6,g))}else{const g=(f-.5)/.5;this.visual.rotation.x=le.lerp(-.35,0,g),s&&(s.rotation.x=le.lerp(.6,0,g))}this.action==="shake"&&(this.visual.rotation.x=-.2,i&&(i.rotation.x=-1.2),s&&(s.rotation.x=-1.2),this.visual.rotation.z=Math.sin(f*Math.PI*4)*.12,c&&(c.rotation.z=.25),l&&(l.rotation.z=-.25)),this.action==="cast"&&(s&&(s.rotation.x=-1.4*Math.sin(f*Math.PI)),this.visual.rotation.x=-.16*Math.sin(f*Math.PI)),this.action==="cook"&&(this.visual.rotation.x=-.12,i&&(i.rotation.x=-.85+Math.sin(f*Math.PI*4)*.22),s&&(s.rotation.x=-.85-Math.sin(f*Math.PI*4)*.22)),this.action==="nod"&&this.headGroup&&(this.headGroup.rotation.x=Math.sin(f*Math.PI*2)*.22),this.action==="hop"&&(this.visual.position.y=Math.abs(Math.sin(f*Math.PI*2))*.35,i&&(i.rotation.z=.6),s&&(s.rotation.z=-.6),c&&(c.rotation.x=-.3),l&&(l.rotation.x=-.3)),this.action==="bounce"&&(this.visual.position.y=Math.abs(Math.sin(f*Math.PI*3))*.22,i&&(i.rotation.z=.4),s&&(s.rotation.z=-.4)),this.action==="wave"&&(s&&(s.rotation.z=-1.9,s.rotation.x=Math.sin(f*Math.PI*4)*.42),this.headGroup&&(this.headGroup.rotation.z=-.15),c&&(c.rotation.z=.3)),this.action==="think"&&(this.headGroup&&(this.headGroup.rotation.z=.2),i&&(i.rotation.x=-1.4,i.rotation.z=.3),this.eyesGroup&&(this.eyesGroup.position.y=.08)),this.action==="sit"&&(this.visual.position.y=-.34,o&&(o.rotation.x=-1.4),a&&(a.rotation.x=-1.4),i&&(i.rotation.x=-.3),s&&(s.rotation.x=-.3),c&&(c.rotation.x=.15),l&&(l.rotation.x=.15)),this.action==="surprise"&&(this.visual.position.y=Math.abs(Math.sin(f*Math.PI*3))*.14,i&&(i.rotation.z=.95),s&&(s.rotation.z=-.95),c&&(c.rotation.z=.45),l&&(l.rotation.z=-.45),this.mouth&&this.mouth.scale.set(1.5,1.5,1.5)),this.action==="sing"&&(this.visual.rotation.z=Math.sin(this.motionTime*5)*.08,i&&(i.rotation.z=.6,i.rotation.x=-.5),s&&(s.rotation.z=-.6,s.rotation.x=-.5),this.mouth&&this.mouth.scale.set(1.2,1.4,1.2)),this.action==="coffee"&&s&&(s.rotation.x=-1.4,s.rotation.z=-.4),this.actionTime<=0&&this.actionTime!==1/0&&(this.action=null,this.visual.rotation.set(0,0,0),this.headGroup&&this.headGroup.rotation.set(0,0,0))}update(t,e,n,i){if(e.pressed("4")&&this.playAction("wave"),e.pressed("5")&&this.playAction("sit"),e.pressed("6")&&this.playAction("think"),e.pressed("7")&&this.playAction("surprise"),e.pressed("8")&&this.playAction("sing"),e.pressed("9")&&this.playAction("coffee"),i){this.velocity.multiplyScalar(.8),this.moving=!1,this.updateJump(t),this.animate(t);return}e.pressed(" ")&&this.startJump(),this.updateJump(t);const s=n.depenetrate(this.group.position,this.radius,this.walkable,this.group.position.y);s!==this.group.position&&this.group.position.copy(s);const o=e.down("d")||e.down("right"),a=e.down("a")||e.down("left"),c=e.down("s")||e.down("down"),l=e.down("w")||e.down("up"),h=(o?1:0)-(a?1:0),u=(c?1:0)-(l?1:0);this.forward.set(h,0,u),this.moving=this.forward.lengthSq()>0,this.moving&&this.action&&(this.action=null,this.visual.rotation.set(0,0,0),this.headGroup&&this.headGroup.rotation.set(0,0,0));const d=(e.down("shift")?vs.runSpeed:vs.walkSpeed)*(this.foodBuffMultiplier??1);if(this.moving){this.forward.normalize();const f=this.forward.clone().multiplyScalar(d);this.velocity.lerp(f,Math.min(1,vs.acceleration*t)),this.group.rotation.y=le.lerp(this.group.rotation.y,Math.atan2(this.velocity.x,this.velocity.z),Math.min(1,10*t))}else this.velocity.multiplyScalar(Math.max(0,1-vs.acceleration*t));if(this.velocity.lengthSq()>1e-4){const f=this.velocity.clone().multiplyScalar(t),g=this.group.position.clone(),_=g.clone().add(f);if(_.x=le.clamp(_.x,this.bounds.minX,this.bounds.maxX),_.z=le.clamp(_.z,this.bounds.minZ,this.bounds.maxZ),n.canMove(_,this.radius,[],this.group.position.y)&&this.walkable(_))this.group.position.copy(_);else{const m=g.clone().setX(_.x),p=g.clone().setZ(_.z),b=n.canMove(m,this.radius,[],this.group.position.y)&&this.walkable(m),T=n.canMove(p,this.radius,[],this.group.position.y)&&this.walkable(p);if(b&&!T)this.group.position.copy(m),this.velocity.z=0;else if(T&&!b)this.group.position.copy(p),this.velocity.x=0;else{const y=this.velocity.clone().normalize();let A=null;for(const w of[Math.PI/4,-Math.PI/4,Math.PI/2,-Math.PI/2,3*Math.PI/4,-3*Math.PI/4]){const R=Math.cos(w),I=Math.sin(w),v=new E(y.x*R-y.z*I,0,y.x*I+y.z*R),x=g.clone().addScaledVector(v,f.length());if(x.x=le.clamp(x.x,this.bounds.minX,this.bounds.maxX),x.z=le.clamp(x.z,this.bounds.minZ,this.bounds.maxZ),n.canMove(x,this.radius,[],this.group.position.y)&&this.walkable(x)){A=x;break}}if(A)this.group.position.copy(A),this.blockedTime=0;else{if(this.blockedTime+=t,this.blockedTime>.25){const w=n.findNearestFree(g,this.radius,this.walkable,this.group.position.y);w&&(this.group.position.copy(w),this.onStuckRecovery?.()),this.blockedTime=0}this.velocity.set(0,0,0)}}}}else this.blockedTime=0;this.animate(t)}}const E_="modulepreload",A_=function(r){return"/"+r},Il={},wh=function(t,e,n){let i=Promise.resolve();if(e&&e.length>0){let l=function(h){return Promise.all(h.map(u=>Promise.resolve(u).then(d=>({status:"fulfilled",value:d}),d=>({status:"rejected",reason:d}))))};var o=l;document.getElementsByTagName("link");const a=document.querySelector("meta[property=csp-nonce]"),c=a?.nonce||a?.getAttribute("nonce");i=l(e.map(h=>{if(h=A_(h),h in Il)return;Il[h]=!0;const u=h.endsWith(".css"),d=u?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${h}"]${d}`))return;const f=document.createElement("link");if(f.rel=u?"stylesheet":E_,u||(f.as="script"),f.crossOrigin="",f.href=h,c&&f.setAttribute("nonce",c),document.head.appendChild(f),u)return new Promise((g,_)=>{f.addEventListener("load",g),f.addEventListener("error",()=>_(new Error(`Unable to preload CSS for ${h}`)))})}))}function s(a){const c=new Event("vite:preloadError",{cancelable:!0});if(c.payload=a,window.dispatchEvent(c),!c.defaultPrevented)throw a}return i.then(a=>{for(const c of a||[])c.status==="rejected"&&s(c.reason);return t().catch(s)})},Qn={Moru:["햇빛이 물결에 반짝이면, 오늘은 좋은 날이야.","강가에 앉아 있으면 시간이 아주 천천히 가는 것 같아.","나무들이 바람 이야기를 들려주고 있었어.","배가 조금 고프지만, 지금은 산책이 더 좋아."],Rumi:["오늘 바람은 과일 향이 나! 기분이 절로 좋아져.","해변까지 걸어가서 파도 수를 세어 볼까?","내일은 새 꽃이 필 것 같은 예감이 들어.","네가 지나가면 광장이 더 밝아지는 것 같아."],Nori:["조용한 오후에는 연못 물고기가 더 잘 보이더라.","낚싯줄을 드리우고 기다리는 시간도 꽤 멋져.","바다 쪽 구름이 아주 천천히 움직이고 있어.","오늘은 무리하지 말고, 하고 싶은 일만 하자."],Miro:["광장에서 들리는 바람 소리는 좋은 멜로디가 돼.","따뜻한 음료와 느린 산책은 늘 잘 어울리지.","연못가에서 새 곡의 리듬을 떠올렸어.","오늘 섬의 색은 유난히 부드럽네.","마음에 드는 장소를 찾으면 잠시 멈춰 봐."],Wolfgang:["오, 왔냐? 이 섬은 조용해서 마음에 드는군.","바람 소리를 들으며 걷는 게 내 스타일에 딱 맞아.","겉모습은 무뚝뚝해 보여도 마음까지 차가운 건 아니라고.","멋진 산책로를 발견하면 가장 먼저 말해줘라.","오늘따라 하늘 색이 꽤 그럴듯하군. 후후."],Panda:["우릴 맞이하는 대나무 숲 소리가 참 좋지 않니?","자! 신선하고 싱싱한 대나무 줄기 2개를 선물할게! 🎋 (대나무 +2)","대나무로 튼튼한 대나무 침대나 소파를 직접 제작(C)해봐!","내 집은 동양풍 기와지붕과 대나무 인테리어로 꾸몄어.","졸릴 땐 대나무 평상에 누워 쉬는 게 최고야!","대나무 수로에서 떨어지는 물소리를 듣고 있으면 기분이 싱그러워져."],picnic:{Moru:["피크닉 바구니가 생기니 광장이 더 따뜻해졌어.","네가 모은 재료가 모두를 잠시 쉬게 해 줬네."],Rumi:["과일 향이 광장까지 퍼지는 것 같아!","다음에는 꽃도 곁에 놓아 보자."],Nori:["잡은 물고기를 나눌 수 있다니, 멋진 하루야.","이제 산책을 마치고 피크닉에 들러야겠어."],Miro:["피크닉에 어울리는 멜로디가 떠올랐어.","이 섬의 작은 수고가 모두의 휴식이 되었네."]}};function Po(r){const t=document.createElement("canvas");t.width=96,t.height=68;const e=t.getContext("2d");return e.fillStyle="#fff9df",e.beginPath(),e.roundRect(6,6,84,48,16),e.fill(),e.fillStyle="#365c56",e.font="bold 28px sans-serif",e.textAlign="center",e.fillText(r,48,40),new kr(t)}class R_{constructor(t,e,n,i=[]){const s={Moru:{speed:.58,spotChance:.72,restMin:4,restRange:5,turnSpeed:.22},Rumi:{speed:.98,spotChance:.48,restMin:1,restRange:2.5,turnSpeed:.6},Nori:{speed:.78,spotChance:.66,restMin:2,restRange:3.5,turnSpeed:.4}};this.personality=s[t]??{speed:.75,spotChance:.55,restMin:2,restRange:5,turnSpeed:.35},this.name=t,this.group=new tt,this.group.position.copy(e),this.position=this.group.position,this.home=e.clone(),this.spots=i,this.radius=.7,this.color=n,this.active=!0,this.state="IDLE",this.wait=this.personality.restMin,this.target=e.clone(),this.lineIndex=-1,this.bubbleTimer=3+Math.random()*5,this.bubbleLife=0;const o=new U(new Pe(.43,.6,4,9),new Qt({color:n,roughness:.8}));o.position.y=.85,o.castShadow=!0;const a=new U(new Rt(.52,14,12),new Qt({color:15847597}));a.position.y=1.62,a.castShadow=!0;const c=new U(new Fe(.18,.6,6),new Qt({color:n}));c.position.set(0,2.1,0),this.group.add(o,a,c),this.bubble=new Ir(new Fs({map:Po("…"),transparent:!0,depthWrite:!1})),this.bubble.position.y=2.8,this.bubble.scale.set(.9,.64,1),this.bubble.visible=!1,this.group.add(this.bubble)}label(){return this.cooldown>0?null:`Talk to ${this.name}`}interact(t,e){this.state="TALK",this.group.lookAt(t.group.position.x,this.group.position.y,t.group.position.z),t.group.lookAt(this.group.position.x,this.group.position.y,this.group.position.z);const n=e.hud.data.picnicComplete?Qn.picnic[this.name]??Qn[this.name]:Qn[this.name];return this.lineIndex=(this.lineIndex+1)%n.length,e.dialogue.open(this.name,n[this.lineIndex],"#"+this.color.toString(16)),!0}chooseTarget(t){const e=this.spots.length&&Math.random()<this.personality.spotChance,n=e?this.spots[Math.floor(Math.random()*this.spots.length)].clone():new E(this.home.x+(Math.random()-.5)*14,0,this.home.z+(Math.random()-.5)*14);if(!t.island.isNpcSafe(n)){this.state="LOOK_AROUND",this.wait=this.personality.restMin+Math.random()*this.personality.restRange;return}this.target.copy(n),this.state=e?"VISIT_SPOT":"WANDER"}update(t,e){if(this.cooldown>0&&(this.cooldown-=t),e.dialogue.active){this.state="TALK";return}if(this.state==="TALK"&&(this.state="IDLE",this.wait=1.2,this.cooldown=3),this.wait-=t,this.wait<=0&&(this.state==="IDLE"||this.state==="LOOK_AROUND"?this.chooseTarget(e):(this.state=Math.random()<.45?"LOOK_AROUND":"IDLE",this.wait=this.personality.restMin+Math.random()*this.personality.restRange)),this.state==="WANDER"||this.state==="VISIT_SPOT"){const n=this.target.clone().sub(this.position);if(n.length()<.25)this.state="LOOK_AROUND",this.wait=this.personality.restMin+Math.random()*this.personality.restRange;else{n.normalize();const i=this.position.clone().addScaledVector(n,t*this.personality.speed);e.island.isNpcSafe(i)?(this.position.copy(i),this.group.rotation.y=Math.atan2(n.x,n.z)):(this.state="LOOK_AROUND",this.wait=this.personality.restMin)}}this.state==="LOOK_AROUND"&&(this.group.rotation.y+=t*this.personality.turnSpeed),this.group.position.y=Math.sin(performance.now()*.002+this.position.x)*.025,this.eatTimer>0&&(this.eatTimer-=t,this.group.position.y+=Math.sin((1.5-this.eatTimer)*Math.PI*4)*.15,this.eatTimer<=0&&this.foodSprite&&(this.group.remove(this.foodSprite),this.foodSprite=null,this.state="IDLE",this.wait=1)),this.bubbleTimer-=t,this.bubbleTimer<=0&&(this.bubbleTimer=6+Math.random()*8,this.bubbleLife=1.5,this.bubble.material.map=Po(["…","♪","!"][Math.floor(Math.random()*3)]),this.bubble.material.needsUpdate=!0,this.bubble.visible=!0),this.bubbleLife>0&&(this.bubbleLife-=t,this.bubble.position.y=2.8+Math.sin(performance.now()*.006)*.05,this.bubbleLife<=0&&(this.bubble.visible=!1))}eatFood(t,e){this.state="TALK",this.eatTimer=1.5,wh(()=>Promise.resolve().then(()=>Ch),void 0).then(n=>{const i=n.FOOD_DATA[t]?.sprite;if(!i)return;const o=new Wa().load("/textures/food_sprites.jpg");o.colorSpace=we,o.repeat.set(1/3,1/3),o.offset.set(i.u,i.v);const a=new Ie({map:o,transparent:!0,blending:Ar,depthWrite:!1});this.foodSprite=new U(new xi(1,1),a),this.foodSprite.position.set(0,1.2,.6),this.foodSprite.rotation.x=-Math.PI/4,this.group.add(this.foodSprite)}),e.audio.play("eat"),this.bubble.material.map=Po("❤️"),this.bubble.material.needsUpdate=!0,this.bubble.visible=!0,this.bubbleLife=2}}const un=(r,t=.8)=>new Qt({color:r,roughness:t,flatShading:!0});function C_(r){const t=document.createElement("canvas");t.width=64,t.height=64;const e=t.getContext("2d");return e.fillStyle="#ffffff",e.font="bold 42px sans-serif",e.textAlign="center",e.textBaseline="middle",e.fillText(r,32,32),new kr(t)}class P_{constructor(t=new E(9,0,12),e=[]){this.name="Miro",this.group=new tt,this.group.position.copy(t),this.position=this.group.position,this.home=t.clone(),this.preferredSpots=e,this.radius=.75,this.color=3298171,this.active=!0,this.action="idle",this.actionTimer=0,this.previewActive=!1,this.motionTime=0,this.state="IDLE",this.wait=2,this.target=t.clone(),this.lineIndex=-1,this.buildModel(),this.buildEffects()}buildModel(){const t=un(16513008),e=un(16116442),n=un(16178028),i=un(16031664),s=un(14071765),o=un(3298171),a=un(16109395),c=un(2307634);this.visual=new tt;const l=new U(new Pe(.42,.52,6,12),o);l.position.y=.82,l.castShadow=!0;const h=new U(new Ct(.44,.45,.15,10),e);h.position.y=1.08;const u=new U(new Rt(.045,8,6),a);u.position.set(0,.88,.43);const d=u.clone();d.position.set(0,.72,.43),l.add(h,u,d);const f=new tt;f.position.y=1.58;const g=new U(new Rt(.55,18,14),t);g.scale.set(1,.94,.95),g.castShadow=!0;for(const v of[-.36,.36]){const x=new U(new Rt(.12,10,8),i);x.scale.set(1,.6,.3),x.position.set(v,-.08,.48),g.add(x)}for(const v of[-.24,.24]){const x=new tt;x.position.set(v,.05,.48);const P=new U(new Rt(.09,10,8),c);P.scale.set(.9,1.1,.3);const D=new U(new Q(.15,.035,.04),c);D.position.set(0,.11,0),D.rotation.z=v>0?-.28:.28,x.add(P,D),g.add(x)}const _=new U(new bn(.05,.015,6,10,Math.PI),c);_.position.set(0,-.14,.52),_.rotation.x=Math.PI,_.rotation.z=-.15,g.add(_);const m=new tt;m.position.set(-.05,.32,.42);const p=new U(new Fe(.22,.48,6),n);p.rotation.z=-1,p.rotation.x=.2;const b=new U(new Fe(.16,.38,6),n);b.position.set(.18,-.05,-.05),b.rotation.z=-.8,m.add(p,b),g.add(m),this.ears=new tt;for(const v of[-.32,.32]){const x=new tt;x.position.set(v,.46,0),x.rotation.z=v*-.15;const P=new U(new Fe(.17,.55,8),t),D=new U(new Fe(.11,.38,8),s);D.position.set(0,0,.03),x.add(P,D),this.ears.add(x)}g.add(this.ears),f.add(g),this.arms=new tt,this.legs=new tt;for(const v of[-.46,.46]){const x=new U(new Pe(.09,.36,4,8),t);x.position.set(v,.92,0),x.name=v<0?"left":"right",this.arms.add(x);const P=new U(new Pe(.11,.28,4,8),t);P.position.set(v*.45,.24,0),P.name=v<0?"left":"right",this.legs.add(P)}this.tailGroup=new tt,this.tailGroup.position.set(0,.38,-.35);const T=new U(new Ct(.12,.24,.45,10),t);T.rotation.x=-.8,this.tailMid=new tt,this.tailMid.position.set(0,.2,-.15);const y=new U(new Rt(.48,14,12),t);y.scale.set(.9,1.35,1.1),y.position.set(0,.35,-.15);const A=new U(new bn(.26,.07,8,14),e);A.position.set(.22,.38,-.15),A.rotation.y=Math.PI/2,this.tailMid.add(y,A),this.tailGroup.add(T,this.tailMid),this.coffeeCup=new tt,this.coffeeCup.position.set(.28,.82,.38);const w=new U(new Ct(.09,.07,.22,10),un(16777215)),R=new U(new Ct(.095,.085,.11,10),un(11040075));R.position.y=.02;const I=new U(new Ct(.095,.095,.04,10),un(3355443));I.position.y=.12,this.coffeeCup.add(w,R,I),this.coffeeCup.visible=!1,this.visual.add(l,f,this.arms,this.legs,this.tailGroup,this.coffeeCup),this.group.add(this.visual),this.headGroup=f}buildEffects(){this.notesGroup=new tt,this.notesGroup.position.y=2.4,this.notes=[];const t=["♪","♫","♬"];for(let s=0;s<3;s++){const o=C_(t[s]),a=new Fs({map:o,transparent:!0,opacity:0}),c=new Ir(a);c.scale.set(.45,.45,1),this.notesGroup.add(c),this.notes.push({sprite:c,age:s*.6})}this.group.add(this.notesGroup);const e=document.createElement("canvas");e.width=64,e.height=64;const n=e.getContext("2d");n.fillStyle="#fff4bd",n.beginPath(),n.arc(32,32,28,0,Math.PI*2),n.fill(),n.fillStyle="#e64a19",n.font="bold 36px sans-serif",n.textAlign="center",n.textBaseline="middle",n.fillText("!",32,32);const i=new kr(e);this.exclamation=new Ir(new Fs({map:i,transparent:!0})),this.exclamation.position.y=2.65,this.exclamation.scale.set(.6,.6,1),this.exclamation.visible=!1,this.group.add(this.exclamation)}label(){return this.cooldown>0?null:`Talk to ${this.name}`}interact(t,e){this.state="TALK",this.playAction("smug_pose",3.5),this.group.lookAt(t.group.position.x,this.group.position.y,t.group.position.z),t.group.lookAt(this.group.position.x,t.group.position.y,this.group.position.z);const n=e.hud.data.picnicComplete?Qn.picnic?.[this.name]||Qn[this.name]:Qn[this.name]||["광장에 오면 좋은 멜로디가 떠올라.","따뜻한 음료와 산책은 늘 잘 어울리지.","오늘은 조금 느긋하게 걸어보자."];return this.lineIndex=(this.lineIndex+1)%n.length,e.dialogue.open(this.name,n[this.lineIndex],"#32537b"),!0}playAction(t,e=4){this.action=t,this.actionTimer=e,this.state=t==="idle"?"IDLE":"ACTION",this.wait=e,this.position&&this.target.copy(this.position),this.coffeeCup.visible=t==="coffee",this.exclamation.visible=t==="surprise"}updatePreview(t){this.animate(t)}animate(t){this.motionTime+=t;const e=this.arms.getObjectByName("left"),n=this.arms.getObjectByName("right"),i=this.legs.getObjectByName("left"),s=this.legs.getObjectByName("right"),o=this.state==="WANDER"||this.state==="VISIT_SPOT",a=this.motionTime*(o?11:2.5);if(this.tailGroup.rotation.z=Math.sin(this.motionTime*3)*.12,this.tailMid.rotation.x=Math.sin(this.motionTime*4)*.08,e.rotation.set(0,0,0),n.rotation.set(0,0,0),i.rotation.set(0,0,0),s.rotation.set(0,0,0),this.visual.position.set(0,0,0),this.visual.rotation.set(0,0,0),this.headGroup.rotation.set(0,0,0),o?(e.rotation.x=Math.sin(a)*.5,n.rotation.x=-Math.sin(a)*.5,i.rotation.x=-Math.sin(a)*.55,s.rotation.x=Math.sin(a)*.55,this.visual.position.y=Math.abs(Math.sin(a))*.04):(this.visual.position.y=Math.sin(a)*.015,this.ears.rotation.z=Math.sin(this.motionTime*2)*.04),this.action==="sing"?(this.headGroup.rotation.z=Math.sin(this.motionTime*5)*.12,this.headGroup.rotation.x=Math.sin(this.motionTime*4)*.08-.1,e.rotation.z=.6,n.rotation.z=-.6,e.rotation.x=-.5,n.rotation.x=-.5,this.notes.forEach((c,l)=>{c.age+=t*1.5;const h=c.age%2;c.sprite.material.opacity=Math.sin(h/2*Math.PI),c.sprite.position.set(Math.sin(h*4+l)*.35,h/2*1.2,Math.cos(h*3)*.1)})):this.notes.forEach(c=>c.sprite.material.opacity=0),this.action==="smug_pose"&&(this.headGroup.rotation.z=.15,this.headGroup.rotation.y=-.2,n.rotation.z=-1.6,n.rotation.x=-.8,e.rotation.z=.4,this.visual.rotation.y=Math.sin(this.motionTime*3)*.1),this.action==="coffee"&&(n.rotation.x=-1.4,n.rotation.z=-.5,this.headGroup.rotation.x=.15,this.coffeeCup.position.set(.18,.92+Math.sin(this.motionTime*3)*.02,.32)),this.action==="think"&&(e.rotation.x=-1.5,e.rotation.z=.4,this.headGroup.rotation.z=-.18,this.headGroup.rotation.x=.1),this.action==="wave"&&(n.rotation.z=-1.9,n.rotation.x=Math.sin(this.motionTime*12)*.35),this.action==="sit"&&(this.visual.position.y=-.32,i.rotation.x=-1.35,s.rotation.x=-1.35,e.rotation.x=-.4,n.rotation.x=-.4),this.action==="surprise"){const c=Math.abs(Math.sin(this.motionTime*14))*.22;this.visual.position.y=c,e.rotation.z=.9,n.rotation.z=-.9,this.exclamation.position.y=2.65+c}this.actionTimer>0&&(this.actionTimer-=t,this.actionTimer<=0&&this.playAction("idle"))}update(t,e){if(this.cooldown>0&&(this.cooldown-=t),e.dialogue.active){this.state="TALK",this.animate(t);return}if(this.state==="TALK"&&(this.state="IDLE",this.wait=1.5,this.cooldown=3),this.wait-=t,this.wait<=0)if(this.state==="IDLE")if(Math.random()<.62){const n=["sing","smug_pose","coffee","think","wave"];this.playAction(n[Math.floor(Math.random()*n.length)],4),this.state="ACTION",this.wait=4.5}else this.preferredSpots.length&&Math.random()<.55?(this.target.copy(this.preferredSpots[Math.floor(Math.random()*this.preferredSpots.length)]),this.state="VISIT_SPOT"):(this.target.set(this.home.x+(Math.random()-.5)*12,0,this.home.z+(Math.random()-.5)*12),this.state="WANDER"),e.island.isNpcSafe(this.target)||(this.state="IDLE",this.wait=2),this.playAction("idle");else this.state="IDLE",this.wait=1+Math.random()*2.5;if(this.state==="WANDER"||this.state==="VISIT_SPOT"){const n=this.target.clone().sub(this.position);if(n.length()<.25)this.state="IDLE",this.wait=2+Math.random()*4;else{n.normalize();const i=this.position.clone().addScaledVector(n,t*.95);if(!e.island.isNpcSafe(i)){this.state="IDLE",this.wait=2,this.animate(t);return}this.position.copy(i),this.group.rotation.y=le.lerp(this.group.rotation.y,Math.atan2(n.x,n.z),t*6)}}this.animate(t)}}const ui=(r,t=.8)=>new Qt({color:r,roughness:t,flatShading:!0});class I_{constructor(t=new E(-18,0,-28),e=[]){this.name="Wolfgang",this.group=new tt,this.group.position.copy(t),this.position=this.group.position,this.home=t.clone(),this.preferredSpots=e,this.radius=.8,this.color=5004144,this.active=!0,this.action="idle",this.actionTimer=0,this.motionTime=0,this.state="IDLE",this.wait=2,this.target=t.clone(),this.lineIndex=-1,this.buildModel()}buildModel(){const t=ui(5004144),e=ui(16117220),n=ui(15235656),i=ui(2764602),s=ui(15251509),o=ui(1909290);this.visual=new tt;const a=new U(new Pe(.46,.58,6,12),i);a.position.y=.88,a.castShadow=!0;const c=new U(new Ct(.48,.48,.12,10),e);c.position.y=1.15;const l=new U(new Q(.05,.6,.06),ui(13421772));l.position.set(0,.85,.44),a.add(c,l),this.headGroup=new tt,this.headGroup.position.y=1.68;const h=new U(new Rt(.58,16,14),t);h.scale.set(.95,1.05,1.1),h.castShadow=!0;const u=new U(new Fe(.28,.55,10),e);u.rotation.x=Math.PI/2,u.position.set(0,-.1,.55);const d=new U(new Rt(.08,8,8),o);d.position.set(0,-.06,.82),h.add(u,d);for(const _ of[-.26,.26]){const m=new tt;m.position.set(_,.08,.48);const p=new U(new Rt(.095,10,8),s);p.scale.set(.9,1.2,.3);const b=new U(new Rt(.04,8,6),o);b.position.set(0,0,.08),p.add(b);const T=new U(new Q(.18,.04,.04),o);T.position.set(0,.12,0),T.rotation.z=_>0?-.35:.35,m.add(p,T),h.add(m)}this.ears=new tt;for(const _ of[-.34,.34]){const m=new tt;m.position.set(_,.52,-.05),m.rotation.z=_*-.18,m.rotation.x=-.1;const p=new U(new Fe(.19,.68,8),t),b=new U(new Fe(.12,.48,8),n);b.position.set(0,-.02,.04),m.add(p,b),this.ears.add(m)}h.add(this.ears),this.headGroup.add(h),this.arms=new tt,this.legs=new tt;for(const _ of[-.48,.48]){const m=new U(new Pe(.1,.4,4,8),t);m.position.set(_,.96,0),m.name=_<0?"left":"right",this.arms.add(m);const p=new U(new Pe(.12,.32,4,8),t);p.position.set(_*.46,.26,0),p.name=_<0?"left":"right",this.legs.add(p)}this.tailGroup=new tt,this.tailGroup.position.set(0,.42,-.38);const f=new U(new Ct(.14,.28,.55,10),t);f.rotation.x=-.9;const g=new U(new Fe(.22,.45,10),e);g.position.set(0,-.35,-.15),g.rotation.x=-Math.PI/4,this.tailGroup.add(f,g),this.visual.add(a,this.headGroup,this.arms,this.legs,this.tailGroup),this.group.add(this.visual)}label(){return this.cooldown>0?null:"Talk to Wolfgang (로보)"}interact(t,e){this.state="TALK",this.playAction("smug_pose",3.5),this.group.lookAt(t.group.position.x,this.group.position.y,t.group.position.z),t.group.lookAt(this.group.position.x,t.group.position.y,this.group.position.z);const n=Qn[this.name]||["오, 왔냐? 좋은 하루 보내라."];return this.lineIndex=(this.lineIndex+1)%n.length,e.dialogue.open(this.name,n[this.lineIndex],"#4c5b70"),!0}playAction(t,e=4){this.action=t,this.actionTimer=e,this.state=t==="idle"?"IDLE":"ACTION",this.wait=e,this.position&&this.target.copy(this.position)}animate(t){this.motionTime+=t;const e=this.arms.getObjectByName("left"),n=this.arms.getObjectByName("right"),i=this.legs.getObjectByName("left"),s=this.legs.getObjectByName("right"),o=this.state==="WANDER"||this.state==="VISIT_SPOT",a=this.motionTime*(o?11:2.5);this.tailGroup.rotation.z=Math.sin(this.motionTime*3.5)*.15,e.rotation.set(0,0,0),n.rotation.set(0,0,0),i.rotation.set(0,0,0),s.rotation.set(0,0,0),this.visual.position.set(0,0,0),this.visual.rotation.set(0,0,0),this.headGroup.rotation.set(0,0,0),o?(e.rotation.x=Math.sin(a)*.55,n.rotation.x=-Math.sin(a)*.55,i.rotation.x=-Math.sin(a)*.6,s.rotation.x=Math.sin(a)*.6,this.visual.position.y=Math.abs(Math.sin(a))*.045):(this.visual.position.y=Math.sin(a)*.015,this.ears.rotation.z=Math.sin(this.motionTime*2)*.04),this.action==="smug_pose"&&(this.headGroup.rotation.z=.15,this.headGroup.rotation.y=-.2,n.rotation.z=-1.5,n.rotation.x=-.6,e.rotation.z=.3),this.action==="wave"&&(n.rotation.z=-1.9,n.rotation.x=Math.sin(this.motionTime*12)*.35),this.action==="sit"&&(this.visual.position.y=-.32,i.rotation.x=-1.35,s.rotation.x=-1.35),this.actionTimer>0&&(this.actionTimer-=t,this.actionTimer<=0&&this.playAction("idle"))}update(t,e){if(this.cooldown>0&&(this.cooldown-=t),e.dialogue.active){this.state="TALK",this.animate(t);return}if(this.state==="TALK"&&(this.state="IDLE",this.wait=1.5,this.cooldown=3),this.wait-=t,this.wait<=0)if(this.state==="IDLE")if(Math.random()<.28){const n=["smug_pose","wave","sit"];this.playAction(n[Math.floor(Math.random()*n.length)],4)}else this.preferredSpots.length&&Math.random()<.6?(this.target.copy(this.preferredSpots[Math.floor(Math.random()*this.preferredSpots.length)]),this.state="VISIT_SPOT"):(this.target.set(this.home.x+(Math.random()-.5)*14,0,this.home.z+(Math.random()-.5)*14),this.state="WANDER"),e.island&&!e.island.isNpcSafe(this.target)&&(this.state="IDLE",this.wait=2),this.playAction("idle");else this.state="IDLE",this.wait=4+Math.random()*5;if(this.state==="WANDER"||this.state==="VISIT_SPOT"){const n=this.target.clone().sub(this.position);if(n.length()<.25)this.state="IDLE",this.wait=2+Math.random()*4;else{n.normalize();const i=this.position.clone().addScaledVector(n,t*.62);if(e.island&&!e.island.isNpcSafe(i)){this.state="IDLE",this.wait=2,this.animate(t);return}this.position.copy(i),this.group.rotation.y=le.lerp(this.group.rotation.y,Math.atan2(n.x,n.z),t*6)}}this.animate(t)}}const zi=(r,t=.8)=>new Qt({color:r,roughness:t,flatShading:!0});class L_{constructor(t=new E(26,0,-18),e=[]){this.name="Panda",this.group=new tt,this.group.position.copy(t),this.position=this.group.position,this.home=t.clone(),this.preferredSpots=e,this.radius=.75,this.color=2976335,this.active=!0,this.action="idle",this.actionTimer=0,this.motionTime=0,this.state="IDLE",this.wait=2,this.target=t.clone(),this.lineIndex=-1,this.buildModel()}buildModel(){const t=zi(16645111),e=zi(2306370),n=zi(15702594),i=zi(16777215),s=zi(15432587),o=zi(1119773);this.visual=new tt;const a=new U(new Pe(.44,.54,6,12),n);a.position.y=.82,a.castShadow=!0;for(const f of[.65,.85,1.05]){const g=new U(new Ct(.455,.455,.07,14),i);g.position.y=f,a.add(g)}this.headGroup=new tt,this.headGroup.position.y=1.58;const c=new U(new Rt(.56,18,14),t);c.scale.set(1.05,.96,.98),c.castShadow=!0;for(const f of[-.36,.36]){const g=new U(new Rt(.105,10,8),s);g.scale.set(1,.6,.3),g.position.set(f,-.08,.48),c.add(g)}for(const f of[-.24,.24]){const g=new U(new Rt(.165,12,10),e);g.scale.set(1,1.25,.3),g.rotation.z=f>0?-.22:.22,g.position.set(f,.04,.45);const _=new U(new Rt(.055,8,6),i);_.position.set(f*.9,.06,.52);const m=new U(new Rt(.028,6,6),o);m.position.set(f*.9,.06,.56),c.add(g,_,m)}const l=new U(new Rt(.22,12,8),t);l.scale.set(1.1,.65,.5),l.position.set(0,-.12,.52);const h=new U(new Rt(.06,8,6),e);h.position.set(0,-.07,.62);const u=new U(new bn(.06,.015,6,10,Math.PI),e);u.position.set(0,-.15,.54),u.rotation.z=-.08,c.add(l,h,u),this.ears=new tt;for(const f of[-.38,.38]){const g=new U(new Rt(.2,12,10),e);g.scale.set(1,1.1,.6),g.position.set(f,.48,0),this.ears.add(g)}c.add(this.ears),this.headGroup.add(c),this.arms=new tt,this.legs=new tt;for(const f of[-.46,.46]){const g=new U(new Pe(.1,.38,4,8),e);g.position.set(f,.92,0),g.name=f<0?"left":"right",this.arms.add(g);const _=new U(new Pe(.12,.3,4,8),e);_.position.set(f*.45,.24,0),_.name=f<0?"left":"right",this.legs.add(_)}const d=new U(new Rt(.14,10,8),e);d.position.set(0,.36,-.38),this.visual.add(a,this.headGroup,this.arms,this.legs,d),this.group.add(this.visual)}label(){return this.cooldown>0?null:`Talk to ${this.name}`}interact(t,e){this.state="TALK",this.playAction("smug_pose",3.5),this.group.lookAt(t.group.position.x,this.group.position.y,t.group.position.z),t.group.lookAt(this.group.position.x,t.group.position.y,this.group.position.z),e.hud.add("bamboo",2);const n=Qn[this.name]||["대나무 향이 그윽한 우리 집에 온 걸 환영해!"];return this.lineIndex=(this.lineIndex+1)%n.length,e.dialogue.open(this.name,n[this.lineIndex],"#2d6a4f"),!0}playAction(t,e=4){this.action=t,this.actionTimer=e,this.state=t==="idle"?"IDLE":"ACTION",this.wait=e,this.position&&this.target.copy(this.position)}animate(t){this.motionTime+=t;const e=this.arms.getObjectByName("left"),n=this.arms.getObjectByName("right"),i=this.legs.getObjectByName("left"),s=this.legs.getObjectByName("right"),o=this.state==="WANDER"||this.state==="VISIT_SPOT",a=this.motionTime*(o?11:2.5);e.rotation.set(0,0,0),n.rotation.set(0,0,0),i.rotation.set(0,0,0),s.rotation.set(0,0,0),this.visual.position.set(0,0,0),this.visual.rotation.set(0,0,0),this.headGroup.rotation.set(0,0,0),o?(e.rotation.x=Math.sin(a)*.5,n.rotation.x=-Math.sin(a)*.5,i.rotation.x=-Math.sin(a)*.55,s.rotation.x=Math.sin(a)*.55,this.visual.position.y=Math.abs(Math.sin(a))*.04):(this.visual.position.y=Math.sin(a)*.015,this.ears.rotation.z=Math.sin(this.motionTime*2)*.04),this.action==="smug_pose"&&(this.headGroup.rotation.z=.15,n.rotation.z=-1.5,n.rotation.x=-.6,e.rotation.z=.3),this.action==="wave"&&(n.rotation.z=-1.9,n.rotation.x=Math.sin(this.motionTime*12)*.35),this.action==="sit"&&(this.visual.position.y=-.32,i.rotation.x=-1.35,s.rotation.x=-1.35),this.actionTimer>0&&(this.actionTimer-=t,this.actionTimer<=0&&this.playAction("idle"))}update(t,e){if(this.cooldown>0&&(this.cooldown-=t),e.dialogue.active){this.state="TALK",this.animate(t);return}if(this.state==="TALK"&&(this.state="IDLE",this.wait=1.5,this.cooldown=3),this.wait-=t,this.wait<=0)if(this.state==="IDLE")if(Math.random()<.55){const n=["sit","sit","wave","smug_pose"];this.playAction(n[Math.floor(Math.random()*n.length)],4)}else this.preferredSpots.length&&Math.random()<.6?(this.target.copy(this.preferredSpots[Math.floor(Math.random()*this.preferredSpots.length)]),this.state="VISIT_SPOT"):(this.target.set(this.home.x+(Math.random()-.5)*14,0,this.home.z+(Math.random()-.5)*14),this.state="WANDER"),e.island&&!e.island.isNpcSafe(this.target)&&(this.state="IDLE",this.wait=2),this.playAction("idle");else this.state="IDLE",this.wait=5+Math.random()*6;if(this.state==="WANDER"||this.state==="VISIT_SPOT"){const n=this.target.clone().sub(this.position);if(n.length()<.25)this.state="IDLE",this.wait=2+Math.random()*4;else{n.normalize();const i=this.position.clone().addScaledVector(n,t*.48);if(e.island&&!e.island.isNpcSafe(i)){this.state="IDLE",this.wait=2,this.animate(t);return}this.position.copy(i),this.group.rotation.y=le.lerp(this.group.rotation.y,Math.atan2(n.x,n.z),t*6)}}this.animate(t)}}class D_{constructor(){this.material=new Qt({color:6539735,roughness:.35,metalness:.05,transparent:!0,opacity:.92}),this.time=0,this.meshes=[]}add(t,e,n){const i=new U(e,this.material);return i.position.copy(n),i.receiveShadow=!0,t.add(i),this.meshes.push(i),i}update(t){this.time+=t,this.material.color.setHSL(.52,.56,.58+Math.sin(this.time*.8)*.025)}}class N_{constructor(t,e,n=new E){this.group=new tt,this.group.position.copy(t),this.onPickup=e,this.velocity=n.clone(),this.active=!0,this.age=0,this.collecting=!1,this.bounces=0;const i=new U(new Rt(.22,10,8),new Qt({color:15764569,roughness:.7}));i.castShadow=!0,this.group.add(i)}update(t,e){this.age+=t,this.group.rotation.y+=t*4,this.collecting||(this.velocity.y-=12*t,this.group.position.addScaledVector(this.velocity,t),this.group.position.y<.23&&(this.group.position.y=.23,this.velocity.y<0&&this.bounces<2?(this.velocity.y*=-.38,this.velocity.x*=.6,this.velocity.z*=.6,this.bounces++):this.velocity.set(0,0,0)),this.group.position.distanceToSquared(e.group.position)<2.1&&(this.collecting=!0,this.collectTime=.38)),this.collecting&&(this.collectTime-=t,this.group.position.lerp(e.group.position,Math.min(1,t*13)),this.group.position.y+=.95*t,this.group.scale.setScalar(Math.max(.05,this.collectTime/.38)),this.collectTime<=0&&(this.active=!1,this.group.visible=!1,this.onPickup()))}}const U_=12e4,F_=18e4;class O_{constructor(t,{fruit:e=!1,onDropWood:n,onDropFruit:i,id:s="tree",state:o={},onStateChange:a=()=>{}}){this.group=new tt,this.group.position.copy(t),this.position=this.group.position,this.radius=.62,this.isFruit=e,this.id=s,this.onDropWood=n,this.onDropFruit=i,this.onStateChange=a,this.hp=o.hp??3,this.active=!o.chopped,this.fruitReady=o.fruitReady??!0,this.regrowAt=o.regrowAt??0,this.shakeTime=0,this.shakeAmount=0,this.fallen=!!o.chopped,this.fallAngle=o.fallAngle??0,this.fallProgress=0,this.isFalling=!1,this.fallImpactTriggered=!1,this.trunk=new U(new Ct(.3,.43,2.3,7),new Qt({color:8411715,roughness:.9})),this.trunk.position.y=1.15,this.trunk.castShadow=!0,this.group.add(this.trunk),this.stump=new U(new Ct(.48,.55,.36,7),new Qt({color:7753787})),this.stump.position.y=.18,this.stump.visible=this.fallen,this.stump.castShadow=!0,this.group.add(this.stump),this.crown=new tt,this.crown.position.y=2.7;for(const[c,l,h,u]of[[0,0,0,1.12],[.5,.1,.1,.78],[-.5,.12,.1,.74],[.08,.36,-.35,.72]]){const d=new U(new _i(u,0),new Qt({color:e?6204001:5019750,flatShading:!0}));d.position.set(c,l,h),d.castShadow=!0,this.crown.add(d)}this.group.add(this.crown),this.fruitMeshes=[],e&&this.fruitReady&&!this.fallen&&this.createFruit(),this.fallen&&(this.trunk.visible=!1,this.crown.visible=!1)}createFruit(){if(this.isFruit){this.fruitMeshes.forEach(t=>t.removeFromParent()),this.fruitMeshes=[];for(const[t,e,n]of[[-.55,-.08,.42],[.55,.1,.25],[.05,.48,.48]]){const i=new U(new Rt(.18,10,8),new Qt({color:15830357}));i.position.set(t,e,n),this.crown.add(i),this.fruitMeshes.push(i)}this.fruitReady=!0}}save(t){this.onStateChange(this.id,t)}label(t,e){return!this.active||e&&this.position.distanceTo(e)>3.2?null:this.isFruit&&this.fruitReady&&this.fruitMeshes.length>0?t==="hands"?"[E] Shake Fruit Tree":t==="axe"?`[E] Chop Fruit Tree (${this.hp}/3)`:"[1] Equip Hands to Shake":t==="axe"?`[E] Chop Tree (${this.hp}/3)`:"[2] Equip Axe to Chop"}interact(t,e){if(!this.active||t.group.position.distanceTo(this.position)>2.8)return!1;if(this.isFruit&&t.tool==="hands"&&this.fruitReady&&this.fruitMeshes.length>0){t.turnToward(this.position),t.playAction("shake"),e.audio.play("tree_shake"),this.shakeTime=.7,this.shakeAmount=.6,this.fruitReady=!1,this.regrowAt=Date.now()+U_,this.save({fruitReady:!1,regrowAt:this.regrowAt}),e.showTutorialHint("fruit","Use your hands to shake fruit trees.");const i=[...this.fruitMeshes];this.fruitMeshes=[];const s=[180,280,380];return i.forEach((o,a)=>{setTimeout(()=>{const c=new E;o.getWorldPosition(c),o.removeFromParent(),e.audio.play("fruit_drop");const l=Math.random()*Math.PI*2,h=.7+Math.random()*.8,u=new E(this.position.x+Math.cos(l)*h,0,this.position.z+Math.sin(l)*h);e.addFruit(new N_(c,()=>e.hud.add("fruit"),new E((u.x-c.x)*1.5,1.6+Math.random()*.6,(u.z-c.z)*1.5)))},s[a]||200)}),e.hud.feedback("FRUIT SHAKEN!"),!0}return t.tool==="axe"?(t.turnToward(this.position),t.playAction("chop"),e.audio.play("axe_swing"),e.showTutorialHint("tree","Press 2 to equip your Axe."),setTimeout(()=>{if(this.active)if(this.hp--,this.shakeTime=.35,this.shakeAmount=.2+(3-this.hp)*.15,e.audio.play("axe_hit"),e.spawnWoodChips(this.position),e.triggerCameraImpulse(.12),this.hp>0)e.hud.feedback(`CHOP! ${this.hp}/3 HP`);else{this.active=!1,this.fallen=!0,this.isFalling=!0,this.fallProgress=0,this.stump.visible=!0;const i=this.position.clone().sub(t.group.position).setY(0).normalize();this.fallAngle=Math.atan2(i.x,i.z),this.regrowAt=Date.now()+F_,this.save({chopped:!0,regrowAt:this.regrowAt,fallAngle:this.fallAngle}),e.hud.feedback("TIMBER!")}},280),!0):!1}regrow(){this.fallen=!1,this.active=!0,this.hp=3,this.isFalling=!1,this.fallProgress=0,this.fallImpactTriggered=!1,this.trunk.visible=!0,this.crown.visible=!0,this.stump.visible=!1,this.trunk.rotation.set(0,0,0),this.crown.rotation.set(0,0,0),this.regrowAt=0,this.isFruit&&this.createFruit(),this.save({chopped:!1,fruitReady:this.fruitReady,hp:3})}update(t,e){const n=Date.now();if(this.isFalling){this.fallProgress+=t/.9;const i=Math.min(1,this.fallProgress),s=Math.sin(i*(Math.PI/2))*(Math.PI/2);if(this.trunk.rotation.x=Math.cos(this.fallAngle)*s,this.trunk.rotation.z=-Math.sin(this.fallAngle)*s,this.crown.rotation.x=this.trunk.rotation.x,this.crown.rotation.z=this.trunk.rotation.z,i>=1&&!this.fallImpactTriggered&&(this.fallImpactTriggered=!0,this.isFalling=!1,this.trunk.visible=!1,this.crown.visible=!1,e)){e.audio.play("tree_fall"),e.spawnFallParticles(this.position),e.triggerCameraImpulse(.35);const o=2+Math.floor(Math.random()*3);for(let a=0;a<o;a++){const c=a/o*Math.PI*2+(Math.random()-.5)*.5,l=1+Math.random()*.8,h=this.position.clone().add(new E(Math.cos(c)*l,.4+Math.random()*.2,Math.sin(c)*l));e.addWood(h)}}return}if(this.fallen){n>=this.regrowAt&&this.regrow();return}if(this.shakeTime>0){this.shakeTime-=t;const i=Math.sin(performance.now()*.04)*this.shakeAmount;this.crown.rotation.z=i,this.trunk.rotation.z=i*.3}else this.crown.rotation.z=Math.sin(performance.now()*.002+this.position.x)*.025,this.trunk.rotation.z=0;this.isFruit&&!this.fruitReady&&n>=this.regrowAt&&(this.createFruit(),this.save({fruitReady:!0}))}}const B_=18e4;class k_{constructor(t,{id:e="bamboo",state:n={},onStateChange:i=()=>{}}={}){this.group=new tt,this.group.position.copy(t),this.position=this.group.position,this.radius=.42,this.id=e,this.onStateChange=i,this.hp=n.hp??2,this.active=!n.chopped,this.regrowAt=n.regrowAt??0,this.shakeTime=0,this.shakeAmount=0,this.fallen=!!n.chopped,this.fallAngle=n.fallAngle??0,this.fallProgress=0,this.isFalling=!1,this.fallImpactTriggered=!1;const s=new Qt({color:5420936,roughness:.7,flatShading:!0}),o=new Qt({color:2976335,roughness:.9,flatShading:!0});this.stalk=new U(new Ct(.12,.15,3.2,8),s),this.stalk.position.y=1.6,this.stalk.castShadow=!0,this.group.add(this.stalk),this.stump=new U(new Ct(.16,.18,.35,8),o),this.stump.position.y=.18,this.stump.visible=this.fallen,this.stump.castShadow=!0,this.group.add(this.stump),this.fallen&&(this.stalk.visible=!1)}save(t){this.onStateChange(this.id,t)}label(t,e){return!this.active||e&&this.position.distanceTo(e)>3.2?null:t==="axe"?`[E] Cut Bamboo (${this.hp}/2)`:"[2] Equip Axe to Cut Bamboo"}interact(t,e){return!this.active||t.group.position.distanceTo(this.position)>2.8?!1:t.tool==="axe"?(t.turnToward(this.position),t.playAction("chop"),e.audio.play("axe_swing"),e.showTutorialHint("bamboo","Bamboo can be cut with an Axe."),setTimeout(()=>{if(this.active)if(this.hp--,this.shakeTime=.4,this.shakeAmount=.3,this.hp>0)e.audio.play("bamboo_hit"),e.triggerCameraImpulse(.1),e.hud.feedback(`CUT BAMBOO! ${this.hp}/2 HP`);else{e.audio.play("bamboo_cut"),this.active=!1,this.fallen=!0,this.isFalling=!0,this.fallProgress=0,this.stump.visible=!0;const i=this.position.clone().sub(t.group.position).setY(0).normalize();this.fallAngle=Math.atan2(i.x,i.z),this.regrowAt=Date.now()+B_,this.save({chopped:!0,regrowAt:this.regrowAt,fallAngle:this.fallAngle}),e.hud.feedback("BAMBOO CUT!")}},280),!0):!1}regrow(){this.fallen=!1,this.active=!0,this.hp=2,this.isFalling=!1,this.fallProgress=0,this.fallImpactTriggered=!1,this.stalk.visible=!0,this.stump.visible=!1,this.stalk.rotation.set(0,0,0),this.regrowAt=0,this.save({chopped:!1,hp:2})}update(t,e){const n=Date.now();if(this.isFalling){this.fallProgress+=t/.65;const i=Math.min(1,this.fallProgress),s=Math.sin(i*(Math.PI/2))*(Math.PI/2);if(this.stalk.rotation.x=Math.cos(this.fallAngle)*s,this.stalk.rotation.z=-Math.sin(this.fallAngle)*s,i>=1&&!this.fallImpactTriggered&&(this.fallImpactTriggered=!0,this.isFalling=!1,this.stalk.visible=!1,e)){e.triggerCameraImpulse(.2);const o=2+Math.floor(Math.random()*2);for(let a=0;a<o;a++){const c=a/o*Math.PI*2+(Math.random()-.5)*.4,l=.8+Math.random()*.6,h=this.position.clone().add(new E(Math.cos(c)*l,.4,Math.sin(c)*l));e.addBamboo(h)}}return}if(this.fallen){n>=this.regrowAt&&this.regrow();return}this.shakeTime>0?(this.shakeTime-=t,this.stalk.rotation.z=Math.sin(performance.now()*.05)*this.shakeAmount):this.stalk.rotation.z=Math.sin(performance.now()*.002+this.position.x)*.015}}const Th=r=>new Qt({color:r,roughness:.86,flatShading:!0}),en=(r,t,e,n,i,s,o=1)=>{const a=new U(t,Th(e));return a.position.set(n,i,s),a.scale.setScalar(o),a.castShadow=!0,a.receiveShadow=!0,r.add(a),a};function z_(r,t){const e=[],n=(o,a,c=7)=>Math.hypot(o-Ts.playerStart.x,a-Ts.playerStart.z)<c,i=Th(14990713);for(const[o,a,c,l,h]of[[0,-5,3,35,.08],[0,18,3,35,-.12],[12,27,3,26,.35],[-7,25,3,25,-.25],[8,44,3,25,.18]]){const u=new U(new Q(c,.05,l),i);u.position.set(o,.08,a),u.rotation.y=h,u.receiveShadow=!0,r.add(u)}for(const[o,a]of[[2,9],[2,17],[-3,23],[8,31],[-10,31],[13,41]]){if(n(o,a))continue;const c=new tt;c.position.set(o,.1,a),c.add(en(new oh,new Q(1.8,.55,.45),9528398,0,.6,0));for(const l of[-.7,.7])en(c,new Q(.12,.9,.12),7754047,l,.35,0);r.add(c),t&&t.interactions.add({position:new E(o,0,a),active:!0,priority:4,label:()=>t.player.action==="sit"?null:"Sit on Bench  🪑",interact:l=>(l.group.position.set(o,0,a),l.playAction("sit"),t.hud.feedback("✦ Resting on the wooden bench."),!0)})}for(const[o,a]of[[-3,-16],[3,-17],[-4,15],[17,27],[-18,28]]){if(n(o,a))continue;const c=new tt;c.position.set(o,0,a),c.add(en(c,new Ct(.12,.15,2.6,7),7754047,0,1.3,0));const l=en(c,new Rt(.32,8,6),16767361,0,2.55,0);l.material.emissive.setHex(16758846),l.material.emissiveIntensity=0,l.name="streetLampBulb";const h=new _n(16762726,0,13,1.7);h.position.set(0,2.45,0),h.name="streetLampLight",c.add(h),r.add(c)}for(const[o,a]of[[-4,-19],[4,10],[16,30],[-17,33]]){if(n(o,a))continue;const c=en(r,new Q(.75,.8,.6),7977373,o,.45,a);c.rotation.y=Math.random()*.4}for(let o=0;o<38;o++){const a=-42+Math.random()*84,c=-42+Math.random()*84;if(Math.abs(a+12)<5||n(a,c))continue;const l=[15765120,15781735,8565977,14195133][o%4];en(r,new Rt(.12,7,5),l,a,.25,c),en(r,new Fe(.08,.55,4),6069089,a,.1,c)}for(const[o,a,c]of[[-22,18,1],[-20,15,.8],[25,8,1.1],[20,6,.8],[-29,-9,1]])en(r,new _i(.75,0),6004581,o,.6,a,c);const s=new tt;s.position.set(-6,0,19),s.add(en(s,new Ct(.16,.18,3.2,8),9067331,0,1.6,0)),s.add(en(s,new Rt(.65,12,8),16042090,0,3.25,0)),r.add(s);for(let o=0;o<3;o++){const a=new tt;a.position.set(-5+o*1.6,.8,25+o*.6),a.add(en(a,new Rt(.11,6,5),o?16169587:10143973,-.14,0,0)),a.add(en(a,new Rt(.11,6,5),o?16169587:10143973,.14,0,0)),r.add(a),e.push({g:a,base:a.position.clone(),phase:o*2})}return{update(o,a){const c=performance.now()*.001;e.forEach(l=>{l.g.position.y=.8+Math.sin(c*3+l.phase)*.28,l.g.position.x=l.base.x+Math.sin(c+l.phase)*.8,l.g.rotation.y=c*4})}}}const Zt=r=>new Qt({color:r,roughness:.86,flatShading:!0});function V_(r,t,e,{home:n=!1}={}){const i=new tt;i.position.set(r,0,t);const s=new U(new Q(5,3.2,4.2),Zt(e));s.position.y=1.6,s.castShadow=!0;const o=new U(new Fe(3.8,2.5,4),Zt(n?15976805:14252385));o.position.y=4.45,o.rotation.y=Math.PI/4,o.castShadow=!0;const a=new U(new Q(.85,1.55,.1),Zt(8214856));a.position.set(0,.78,2.12);const c=new U(new Q(1.1,1,.11),Zt(10212550));return c.position.set(-1.5,1.85,2.12),i.add(s,o,a,c),i}function H_(r,t){const e=new tt;e.position.set(r,0,t);const n=new U(new Q(5.4,.5,4.4),Zt(4870749));n.position.y=.25,n.castShadow=!0,n.receiveShadow=!0;const i=new U(new Q(5,3.4,4.2),Zt(16119275));i.position.y=2.1,i.castShadow=!0;const s=Zt(3809813);for(const w of[-2.45,2.45])for(const R of[-2.05,2.05]){const I=new U(new Q(.32,3.5,.32),s);I.position.set(w,2.1,R),e.add(I)}const o=Zt(1715020),a=new U(new Q(5.8,.8,4.8),o);a.position.y=4.1,a.castShadow=!0;const c=new U(new Fe(3.6,2.2,4),o);c.position.y=5.2,c.rotation.y=Math.PI/4,c.castShadow=!0;for(let w=-2.6;w<=2.6;w+=.65){const R=new U(new Ct(.08,.08,4.9,8),Zt(1253432));R.rotation.x=Math.PI/2,R.position.set(w,4.15,0),e.add(R)}const l=new tt;l.position.set(-1.8,3.4,2.25);const h=new U(new Ct(.22,.22,.55,12),Zt(15612731)),u=new U(new Ct(.24,.24,.08,12),Zt(1710618));u.position.y=.3;const d=u.clone();d.position.y=-.3;const f=new _n(16739125,0,6);f.position.y=0,f.name="streetLampLight",l.add(h,u,d,f),e.add(l);const g=new U(new Ct(.45,.45,.08,16),s);g.rotation.x=Math.PI/2,g.position.set(-1.3,2.3,2.12);const _=new U(new Os(.38,16),Zt(4014171));_.position.set(-1.3,2.3,2.17),e.add(g,_);const m=new tt;m.position.set(.5,1.6,2.12);const p=Zt(15461355),b=new U(new Q(.78,2.2,.1),p);b.position.x=-.4;const T=new U(new Q(.78,2.2,.1),p);T.position.x=.4;const y=Zt(1710618);for(const w of[-.4,.4])for(const R of[-.5,0,.5]){const I=new U(new Rt(.05,8,6),y);I.position.set(w,R,.06),m.add(I)}m.add(b,T),e.add(m);const A=new U(new Q(2.2,.25,.8),Zt(4080716));return A.position.set(.5,.12,2.5),e.add(n,i,a,c,A),e}class G_{constructor(t,e){this.scene=t,this.game=e,this.water=new D_,this.trees=[],this.bamboos=[],this.create()}create(){const t=this.water.add(this.scene,new xi(220,220),new E(0,-.2,0));t.rotation.x=-Math.PI/2;const e=new U(new Ct(78,82,1.8,72),Zt(Pl.grass));e.position.y=-1,e.receiveShadow=!0,this.scene.add(e);const n=new U(new Zi(75,81,72),Zt(Pl.sand));n.rotation.x=-Math.PI/2,n.position.y=-.05,this.scene.add(n),this.water.add(this.scene,new Q(9,.12,145),new E(-12,.04,0)),this.water.add(this.scene,new Ct(7,8,.13,18),new E(22,.05,20));const i=new U(new Ct(10,10,.15,32),Zt(15320441));i.position.set(2,.04,12),this.scene.add(i),this.livingProps=z_(this.scene,this.game);for(const[w,R,I,v,x,P]of[[-30,35,15910277,!1,"Moru","Enter Moru's Cozy Cabin 🏡"],[27,39,13803975,!1,"Rumi","Enter Rumi's Floral Cottage 🌸"],[39,25,9881269,!1,"Nori","Enter Nori's Sea House ⚓"],[-18,-28,5004144,!1,"Wolfgang","Enter Wolfgang's Slate Studio 🐺"],[9,12,3298171,!1,"Miro","Enter Miro's Music Lounge 🎶"],[0,-22,11067074,!0,null,"Enter Lumo's cottage"]])this.scene.add(V_(w,R,I,{home:v})),this.game.collision.add(new E(w,0,R),2.4,{passThrough:!0}),v?(this.home={position:new E(w,0,R+3.1),active:!0,priority:5,label:()=>this.game.interiorOpen?null:P,interact:()=>(this.game.enterInterior(),!0)},this.game.interactions.add(this.home)):x&&this.game.interactions.add({position:new E(w,0,R+3.1),active:!0,priority:5,label:()=>this.game.interiorOpen?null:P,interact:()=>(this.game.enterVillagerInterior(x),!0)});this.pandaHouse=H_(25,-20),this.scene.add(this.pandaHouse),this.game.collision.add(new E(25,0,-20),2.6,{passThrough:!0}),this.pandaHouseEntrance={position:new E(25.5,0,-17.5),active:!0,priority:5,label:()=>this.game.interiorOpen?null:"Enter Panda's Bamboo House 🎋",interact:()=>(this.game.enterPandaInterior(),!0)},this.game.interactions.add(this.pandaHouseEntrance);let s=0;const o=(w,R)=>{const I=`bamboo-${s++}`,v=new k_(new E(w,0,R),{id:I,state:this.game.hud.data.treeStates?.[I],onStateChange:(x,P)=>this.game.hud.setTreeState(x,P)});this.scene.add(v.group),this.bamboos.push(v),this.game.interactions.add(v),this.game.collision.add(v.position,v.radius,{passThrough:!0})};[[20,-24],[30,-22],[18,-17],[31,-16],[22,-14],[28,-26]].forEach(w=>o(...w));const a=new tt;a.position.set(12,0,5);const c=new U(new Q(2.4,.25,1.4),Zt(7754047));c.position.y=.9;for(const w of[-1,1])for(const R of[-.5,.5]){const I=new U(new Q(.18,.9,.18),Zt(5650474));I.position.set(w,.45,R),a.add(I)}const l=new U(new Q(.4,.3,.3),Zt(3822173));l.position.set(.8,1.05,.4),a.add(c,l),this.scene.add(a),this.workbenchInteraction={position:new E(12,0,5),active:!0,priority:5,label:()=>this.game.interiorOpen?null:"[E] Use Workbench 🔨",interact:()=>(this.game.crafting.open(),!0)},this.game.interactions.add(this.workbenchInteraction);const h=new tt;h.position.set(14,0,3);for(let w=0;w<8;w++){const R=new U(new _i(.2,0),Zt(8029066));R.position.set(Math.cos(w*Math.PI/4)*.6,.1,Math.sin(w*Math.PI/4)*.6),R.castShadow=!0,h.add(R)}const u=new U(new Ct(.35,.4,.35,12),Zt(2767685));u.position.set(0,.25,0);const d=new _n(16739125,.8,4);d.position.set(0,.4,0);const f=new U(new Ct(.1,.1,.8,6),Zt(4860440));f.rotation.x=Math.PI/2,f.rotation.y=Math.PI/4,f.position.set(0,.05,0),h.add(u,d,f),this.scene.add(h),this.cookingInteraction={position:new E(14,0,3),active:!0,priority:5,label:()=>this.game.interiorOpen?null:"[E] Cook Food 🍲",interact:()=>(this.game.cooking.open(),!0)},this.game.interactions.add(this.cookingInteraction);let g=0;const _=(w,R,I=!1)=>{const v=`${I?"fruit":"tree"}-${g++}`,x=new O_(new E(w,0,R),{id:v,fruit:I,state:this.game.hud.data.treeStates?.[v],onStateChange:(P,D)=>this.game.hud.setTreeState(P,D),onDropWood:()=>this.game.hud.add("wood"),onDropFruit:()=>this.game.hud.add("fruit")});this.scene.add(x.group),this.trees.push(x),this.game.interactions.add(x),this.game.collision.add(x.position,x.radius,{passThrough:!0})};[[-41,42],[-36,31],[-45,22],[-30,49],[-23,43],[-42,-5],[-33,-14],[35,-15],[44,-7],[37,-28],[28,-37],[44,-38],[14,45],[-32,18],[-28,5],[-35,-25],[-24,-39],[18,35],[25,44],[40,12],[31,-33],[12,-42],[45,34],[-64,34],[-58,55],[-40,65],[-4,66],[19,63],[48,56],[65,32],[64,-8],[57,-42],[34,-62],[-2,-67],[-34,-61],[-60,-38],[-68,-4]].forEach(w=>_(...w)),[[-1,35],[8,37],[14,31],[5,27],[-20,25],[17,37],[28,31],[34,5],[16,-5],[38,20],[-15,40],[-38,15],[22,42],[40,-20],[-25,-10],[30,15],[-10,18],[42,28],[-52,48],[5,61],[55,42],[59,-25],[19,-61],[-48,-49],[-63,13]].forEach(w=>_(...w,!0));let m=0;for(let w=0;m<12&&w<120;w++){const R=-50+Math.random()*100,I=-48+Math.random()*96;if(Math.hypot(R-0,I-12)<9)continue;const v=new U(new _i(.45+Math.random()*.35,0),Zt(9543840));v.position.set(R,.25,I),v.castShadow=!0,this.scene.add(v),this.game.collision.add(v.position,.6,{passThrough:!0,jumpable:!0,jumpClearance:.55}),m++}this.fishingZones=[];const p=(w,R,I)=>{const v=new E(R,0,I),x=new tt;x.position.copy(v);const P=new U(new Zi(.42,.58,20),new Ie({color:6673896,transparent:!0,opacity:.72,side:$e,depthWrite:!1}));P.rotation.x=-Math.PI/2,P.position.y=.035;const D=new U(new Ct(.035,.045,.72,8),Zt(15323547));D.position.set(.62,.36,0);const k=new U(new Rt(.13,10,7),Zt(4892349));k.scale.set(1.5,.7,.45),k.position.set(.62,.78,0),x.add(P,D,k),this.scene.add(x);const H={position:v,active:!0,priority:3,label:()=>this.game.player.tool==="rod"?this.game.fishing.canCast(w)?"낚시하기 🎣":"낚시 중...":null,interact:()=>this.game.fishing.cast(w)};this.fishingZones.push(H),this.game.interactions.add(H)};[[-6.8,-18],[-6.8,0],[-17.2,20],[-17.2,36]].forEach(([w,R])=>p("river",w,R)),[[22,11.7],[30.3,20],[22,28.3],[13.7,20]].forEach(([w,R])=>p("pond",w,R)),[[-45,-66],[0,-73],[45,-66]].forEach(([w,R])=>p("ocean",w,R)),this.bridgeZ=8;const b=new tt;b.position.set(-12,.18,this.bridgeZ);for(let w=-4.2;w<=4.2;w+=.85){const R=new U(new Q(.7,.22,3.25),Zt(10121292));R.position.x=w,R.castShadow=!0,b.add(R)}for(const w of[-1.35,1.35]){const R=new U(new Q(9.2,.12,.12),Zt(7689020));R.position.set(0,.72,w),b.add(R)}this.scene.add(b),this.picnicRoot=new tt,this.picnicRoot.position.set(6,0,17);const T=new U(new Ct(1.5,1.5,.06,24),Zt(15902587));T.position.y=.08;const y=new U(new Ct(.32,.25,.36,10),Zt(10185541));y.position.set(0,.26,0);const A=new U(new Q(.6,.55,.08),Zt(16773074));A.position.set(-1.25,.65,0),this.picnicRoot.add(T,y,A),this.picnicRoot.visible=!1,this.scene.add(this.picnicRoot),this.picnic={position:this.picnicRoot.position,active:!0,priority:2,label:()=>this.game.player.tool==="hands"?this.game.hud.data.picnicComplete?"Rest at the shared picnic":"Prepare shared picnic  W2 F1 F1":null,interact:w=>this.game.hud.data.picnicComplete?(w.playAction("sit"),this.game.hud.feedback("A quiet moment together."),!0):this.game.hud.spend({wood:2,fruit:1,fish:1})?(this.game.hud.data.picnicComplete=!0,this.game.hud.setData(),this.completePicnic(),w.playAction("wave"),this.game.hud.feedback("SHARED PICNIC READY!"),!0):(this.game.hud.feedback("NEED: WOOD 2  FRUIT 1  FISH 1"),!0)},this.game.interactions.add(this.picnic)}completePicnic(){this.picnicRoot.visible=!0}isRiver(t,e=0){return t.x>-16.5-e&&t.x<-7.5+e}isPlayerWalkable(t){return Math.hypot(t.x,t.z)>74||Math.hypot(t.x-22,t.z-20)<7.7?!1:this.isRiver(t)?Math.abs(t.z-this.bridgeZ)<1.45:!0}isNpcSafe(t){return!(!t||!Number.isFinite(t.x)||!Number.isFinite(t.z)||Math.hypot(t.x,t.z)>73||this.isRiver(t,.35)||Math.hypot(t.x-22,t.z-20)<8.2)}update(t){this.water.update(t),this.trees.forEach(e=>e.update(t,this.game)),this.bamboos.forEach(e=>e.update(t,this.game)),this.livingProps.update(t,this.game.player)}}const W_=r=>new Qt({color:r,roughness:.82,flatShading:!0}),ce=(r,t,e,n,i)=>{const s=new U(r,W_(t));return s.position.set(e,n,i),s.castShadow=!0,s.receiveShadow=!0,s};class X_{constructor(t,e){this.game=e,this.group=new tt,this.group.position.x=200,this.group.visible=!1,t.add(this.group),this.create()}create(){const t=this.group,e=new _n(16767117,24,25,2);e.position.set(0,6,1),t.add(e),t.add(ce(new Q(20,.25,18),11983316,0,0,0)),t.add(ce(new Q(20,8,.3),15913651,0,4,-8.8)),t.add(ce(new Q(.3,8,18),15913651,-9.8,4,0)),t.add(ce(new Q(.3,8,18),15913651,9.8,4,0));for(let u=-8;u<=8;u+=2){const d=ce(new Q(.04,7.8,.05),14265233,u,4,-8.6);t.add(d)}const n=ce(new Ct(3.4,3.4,.07,24),16312765,1,.18,1);t.add(n);const i=new tt;i.position.set(-5.7,.2,-4.7),i.add(ce(new Q(3.6,.55,5.1),7653038,0,.35,0)),i.add(ce(new Q(3.75,.8,.35),5941129,0,.8,-2.35)),i.add(ce(new Q(3.25,.18,3.6),16048028,0,.72,.55));const s=ce(new Q(2.8,.22,1),16776159,0,.88,-1.25);i.add(s),t.add(i);const o=new tt;o.position.set(-4.9,.15,3.8),o.add(ce(new Q(4.4,.23,1.5),11368020,0,1.45,0));for(const u of[-1.8,1.8])for(const d of[-.55,.55])o.add(ce(new Q(.18,1.45,.18),8410176,u,.7,d));o.add(ce(new Q(.8,.65,.1),7249066,.7,1.9,-.45)),o.add(ce(new Ct(.14,.18,.75,8),15319387,-1.2,1.85,-.35)),t.add(o);const a=new tt;a.position.set(5.7,.1,-6.9),a.add(ce(new Q(3.8,5,.35),7845535,0,2.5,0));for(const u of[1.1,2.45,3.8]){a.add(ce(new Q(3.6,.12,.8),5083773,0,u,.25));for(let d=-1;d<2;d++)a.add(ce(new Q(.45,.65,.45),[15899768,15781742,9083847][d+1],d*1.05,u+.42,.25))}t.add(a);const c=new tt;c.position.set(2.6,4.6,-8.56),c.add(ce(new Q(3.6,2.5,.1),8637399,0,0,0)),c.add(ce(new Q(.14,2.6,.16),16773839,0,0,.02)),c.add(ce(new Q(3.7,.14,.16),16773839,0,0,.02)),t.add(c);const l=new tt;l.position.set(7.3,.15,5.6),l.add(ce(new Ct(.55,.7,1,8),14984047,0,.5,0));for(let u=0;u<7;u++){const d=ce(new Rt(.55,8,6),5941878,Math.sin(u)*.55,1.3,Math.cos(u)*.55);d.scale.set(.6,1.5,.6),l.add(d)}t.add(l);const h=new tt;h.position.set(5.8,.15,4.4),h.add(ce(new Q(4.1,1.25,1.45),11039570,0,.62,0)),h.add(ce(new Q(4.3,.14,1.65),15324846,0,1.3,0)),h.add(ce(new Q(1.35,.2,1.2),5597046,-.9,1.48,0)),this.cookingPot=ce(new Ct(.46,.55,.42,12),4020580,-.9,1.78,0),h.add(this.cookingPot),h.add(ce(new Q(1.1,.08,.72),14066782,1,1.42,0)),this.steam=[];for(let u=0;u<4;u++){const d=new U(new Rt(.09,8,6),new Ie({color:16775391,transparent:!0,opacity:0}));d.position.set(-.9+(u-1.5)*.09,2.05,-.03),h.add(d),this.steam.push({mesh:d,phase:u*.7})}this.kitchenRoot=h,this.cookingTime=0,t.add(h),this.exit={position:new E(200,0,7.5),active:!0,priority:5,label:()=>"Leave the cottage",interact:()=>(this.game.exitInterior(),!0)},this.exit.active=!1,this.game.interactions.add(this.exit),this.bedSeat={position:new E(194.3,0,-4.7),active:!1,priority:4,label:()=>this.game.player.action==="sit"?null:"Rest on Bed  🛏️",interact:u=>(u.group.position.set(194.3,0,-4.2),u.group.rotation.y=Math.PI,u.playAction("sit"),this.game.hud.feedback("✦ Resting on the cozy bed."),!0)},this.rugSeat={position:new E(201,0,1),active:!1,priority:3,label:()=>this.game.player.action==="sit"?null:"Sit on Rug  🛋️",interact:u=>(u.group.position.set(201,0,1),u.playAction("sit"),this.game.hud.feedback("✦ Relaxing on the warm rug."),!0)},this.game.interactions.add(this.bedSeat),this.game.interactions.add(this.rugSeat),this.kitchen={position:new E(205.8,0,4.4),active:!1,priority:6,label:()=>this.game.interiorOpen===!0?"Cook at Home Kitchen  🍲":null,interact:()=>(this.game.cooking.open(),!0)},this.game.interactions.add(this.kitchen)}enter(){this.group.visible=!0,this.exit.active=!0,this.bedSeat.active=!0,this.rugSeat.active=!0,this.kitchen.active=!0}leave(){this.group.visible=!1,this.exit.active=!1,this.bedSeat.active=!1,this.rugSeat.active=!1,this.kitchen.active=!1}beginCooking(){this.cookingTime=1.25}update(t){if(this.cookingTime<=0)return;this.cookingTime-=t;const e=performance.now()*.001;this.cookingPot.rotation.z=Math.sin(e*18)*.07,this.steam.forEach(({mesh:n,phase:i})=>{n.material.opacity=.48,n.position.y+=t*.32,n.position.x=-.9+Math.sin(e*3+i)*.11,n.position.y>2.72&&(n.position.y=2.05)}),this.cookingTime<=0&&(this.cookingPot.rotation.z=0,this.steam.forEach(({mesh:n})=>n.material.opacity=0))}}const Eh=r=>new Qt({color:r,roughness:.82,flatShading:!0}),Ue=(r,t,e,n,i)=>{const s=new U(r,Eh(t));return s.position.set(e,n,i),s.castShadow=!0,s.receiveShadow=!0,s};class q_{constructor(t,e){this.game=e,this.group=new tt,this.group.position.set(300,0,0),this.group.visible=!1,t.add(this.group),this.create()}create(){const t=this.group,e=new _n(16770484,22,28,2);e.position.set(0,6,1),t.add(e);const n=Ue(new Q(20,.25,18),10256970,0,0,0);t.add(n);const i=Ue(new Q(20,8,.3),2976335,0,4,-8.8),s=Ue(new Q(.3,8,18),2976335,-9.8,4,0),o=Ue(new Q(.3,8,18),2976335,9.8,4,0);t.add(i,s,o);const a=Eh(5420936);for(let A=-9.2;A<=9.2;A+=.9){const w=new U(new Ct(.12,.14,7.8,8),a);w.position.set(A,4,-8.6),t.add(w)}for(let A=-8.2;A<=8.2;A+=1.2){const w=new U(new Ct(.12,.14,7.8,8),a);w.position.set(-9.6,4,A);const R=w.clone();R.position.x=9.6,t.add(w,R)}const c=Ue(new Q(8,.06,4.5),12653087,0,.16,0);t.add(c);const l=new tt;l.position.set(0,.18,0);const h=Ue(new Ct(.08,.08,1.4,8),7653021,-1.2,.7,0),u=Ue(new Ct(.08,.08,1.4,8),7653021,1.2,.7,0),d=Ue(new Ct(.09,.09,2.8,8),7653021,0,.9,0);d.rotation.z=Math.PI/2;const f=Ue(new Ct(.4,.32,.5,10),12033259,1.5,.35,.2),g=new Qt({color:4770532,transparent:!0,opacity:.7}),_=new U(new Ct(.36,.36,.05,10),g);_.position.set(1.5,.56,.2),l.add(h,u,d,f,_),t.add(l);const m=new tt;m.position.set(-3.5,.15,-6.5);const p=new tt;p.position.set(3.5,.15,-6.5);for(const A of[m,p]){A.add(Ue(new Q(4.2,.22,1.6),4231532,0,.8,0));for(const w of[-1.8,1.8])for(const R of[-.6,.6])A.add(Ue(new Ct(.08,.08,.8,8),2976335,w,.4,R));t.add(A)}const b=new tt;b.position.set(3.8,1.05,-6.5);const T=Ue(new Rt(.5,14,12),16777215,0,.6,0),y=Ue(new Rt(.55,14,12),5420936,0,0,0);for(const A of[-.22,.22])b.add(Ue(new Rt(.14,8,8),1974306,A,.65,.42)),b.add(Ue(new Rt(.16,10,8),1974306,A,1.05,0));b.add(T,y),t.add(b);for(const A of[-4.5,4.5]){const w=new tt;w.position.set(A,.15,5.5),w.add(Ue(new Fe(.45,1.2,8),16032353,0,.6,0));const R=new _n(16758531,1.8,4);R.position.y=.8,w.add(R),t.add(w)}this.exit={position:new E(300,0,7.5),active:!1,priority:5,label:()=>"Leave Panda's House 🚪",interact:()=>(this.game.exitPandaInterior(),!0)},this.game.interactions.add(this.exit),this.benchSeat1={position:new E(296.5,0,-6.5),active:!1,priority:4,label:()=>this.game.player.action==="sit"?null:"Rest on Bamboo Bench 🎋",interact:A=>(A.group.position.set(296.5,0,-6.5),A.group.rotation.y=0,A.playAction("sit"),this.game.hud.feedback("✦ Relaxing on Panda's bamboo bench."),!0)},this.benchSeat2={position:new E(303.5,0,-6.5),active:!1,priority:4,label:()=>this.game.player.action==="sit"?null:"Rest on Bamboo Bench 🎋",interact:A=>(A.group.position.set(301.8,0,-6.5),A.group.rotation.y=0,A.playAction("sit"),this.game.hud.feedback("✦ Sitting next to the panda plushie."),!0)},this.game.interactions.add(this.benchSeat1),this.game.interactions.add(this.benchSeat2)}enter(){this.group.visible=!0,this.exit.active=!0,this.benchSeat1.active=!0,this.benchSeat2.active=!0}leave(){this.group.visible=!1,this.exit.active=!1,this.benchSeat1.active=!1,this.benchSeat2.active=!1}}const K_=r=>new Qt({color:r,roughness:.82,flatShading:!0}),ye=(r,t,e,n,i)=>{const s=new U(r,K_(t));return s.position.set(e,n,i),s.castShadow=!0,s.receiveShadow=!0,s};class Y_{constructor(t,e,n,i){this.name=t,this.config=e,this.game=i,this.offsetX=e.offsetX,this.group=new tt,this.group.position.set(this.offsetX,0,0),this.group.visible=!1,n.add(this.group),this.create()}create(){const t=this.group,e=this.config,n=new _n(e.lightColor||16767117,22,28,2);n.position.set(0,6,1),t.add(n);const i=ye(new Q(20,.25,18),e.floorColor,0,0,0),s=ye(new Q(20,8,.3),e.wallColor,0,4,-8.8),o=ye(new Q(.3,8,18),e.wallColor,-9.8,4,0),a=ye(new Q(.3,8,18),e.wallColor,9.8,4,0);t.add(i,s,o,a);const c=ye(new Ct(3.5,3.5,.07,24),e.rugColor,0,.18,0);t.add(c),this.buildThemeFurniture(t),this.exit={position:new E(this.offsetX,0,7.5),active:!1,priority:5,label:()=>`Leave ${this.config.title} 🚪`,interact:()=>(this.game.exitVillagerInterior(this.name),!0)},this.game.interactions.add(this.exit),this.seat={position:new E(this.offsetX+e.seatOffset.x,0,e.seatOffset.z),active:!1,priority:4,label:()=>this.game.player.action==="sit"?null:`Rest in ${this.config.title} 🛋️`,interact:l=>(l.group.position.set(this.offsetX+e.seatOffset.x,0,e.seatOffset.z),l.group.rotation.y=e.seatRotation||0,l.playAction("sit"),this.game.hud.feedback(`✦ Relaxing inside ${this.config.title}.`),!0)},this.game.interactions.add(this.seat)}buildThemeFurniture(t){const e=this.name;if(e==="Moru"){const n=new tt;n.position.set(-6,.15,-7),n.add(ye(new Q(3.2,4,1.8),5918017,0,2,0)),n.add(ye(new Q(1.8,1.8,1),2038037,0,1.1,.5));const i=new _n(16739125,2.5,5);i.position.set(0,1.2,.8),n.add(i),t.add(n);const s=ye(new Q(3.8,.8,1.6),10379835,4,.5,0);t.add(s)}else if(e==="Rumi"){const n=new tt;n.position.set(-5.5,.15,-5),n.add(ye(new Q(3.6,.6,5),16034999,0,.35,0)),n.add(ye(new Q(3.2,.2,1.2),16763604,0,.75,-1.5)),t.add(n);for(let i=-1;i<=1;i++){const s=ye(new Ct(.3,.22,.5,10),14213852,i*2,.4,6),o=ye(new Rt(.35,8,6),i?16758183:16569806,i*2,.9,6);t.add(s,o)}}else if(e==="Nori"){const n=new tt;n.position.set(-5.5,.15,-6),n.add(ye(new Q(4,2.8,1.8),4770532,0,2.4,0)),n.add(ye(new Q(4.2,1,2),1914199,0,.5,0)),t.add(n);const i=ye(new Q(4.2,.5,1.8),30646,4.5,.5,-1);t.add(i)}else if(e==="Wolfgang"){const n=new tt;n.position.set(-4.5,.15,-6),n.add(ye(new Q(4.8,.25,2.2),2172201,0,1.4,0));for(const s of[-2,2])for(const o of[-.8,.8])n.add(ye(new Q(.2,1.4,.2),3422784,s,.7,o));n.add(ye(new Q(1.2,.8,.1),4804695,0,1.95,-.6)),t.add(n);const i=ye(new Q(2.4,1.2,2.2),4804695,3.5,.6,0);t.add(i)}else if(e==="Miro"){const n=new tt;n.position.set(-5,.15,-5),n.add(ye(new Q(4.5,2.6,2.2),1912132,0,1.4,0)),n.add(ye(new Q(4.2,.2,.8),16777215,0,1.4,.7)),t.add(n);const i=ye(new Q(4.2,1.1,2),4020864,3.8,.6,0);t.add(i)}}enter(){this.group.visible=!0,this.exit.active=!0,this.seat.active=!0}leave(){this.group.visible=!1,this.exit.active=!1,this.seat.active=!1}}const j_={Moru:{title:"Moru's Cozy Cabin",floorColor:9199160,wallColor:16044973,rugColor:14251812,offsetX:400,doorPosOnIsland:new E(-30,0,38.1),seatOffset:{x:4,z:0},seatRotation:0},Rumi:{title:"Rumi's Floral Cottage",floorColor:15254990,wallColor:16442344,rugColor:16034999,offsetX:500,doorPosOnIsland:new E(27,0,42.1),seatOffset:{x:-5.5,z:-5},seatRotation:0},Nori:{title:"Nori's Sea House",floorColor:9494767,wallColor:13299960,rugColor:30646,offsetX:600,doorPosOnIsland:new E(39,0,28.1),seatOffset:{x:4.5,z:-1},seatRotation:0},Wolfgang:{title:"Wolfgang's Slate Studio",floorColor:4869720,wallColor:2830394,rugColor:7107965,offsetX:700,doorPosOnIsland:new E(-18,0,-25),seatOffset:{x:3.5,z:0},seatRotation:0},Miro:{title:"Miro's Music Lounge",floorColor:4020864,wallColor:2699841,rugColor:10011097,offsetX:800,doorPosOnIsland:new E(9,0,15.1),seatOffset:{x:3.8,z:0},seatRotation:0}};class $_{constructor(t){this.game=t,this.scene=t.scene,this.time=9,this.timeScale=24/240,this.weather="CLEAR",this.skyColor=new yt(9295331),this.scene.background=this.skyColor,this.scene.fog=new Or(9295331,78,190),this.sunLight=new gh(16772542,3.3),this.sunLight.castShadow=!0,this.sunLight.shadow.mapSize.set(1024,1024),this.sunLight.shadow.camera.left=this.sunLight.shadow.camera.bottom=-65,this.sunLight.shadow.camera.right=this.sunLight.shadow.camera.top=65,this.scene.add(this.sunLight),this.hemiLight=new Od(13036785,5933392,2.1),this.scene.add(this.hemiLight),this.buildStars(),this.buildClouds(),this.buildFireflies(),this.buildRain()}buildStars(){this.starsGroup=new tt;const t=new be,e=[];for(let i=0;i<80;i++){const s=(Math.random()-.5)*180,o=30+Math.random()*45,a=(Math.random()-.5)*180;e.push(s,o,a)}t.setAttribute("position",new te(e,3));const n=new Nr({color:16777215,size:.8,transparent:!0,opacity:0});this.stars=new Ma(t,n),this.starsGroup.add(this.stars),this.scene.add(this.starsGroup)}buildClouds(){this.clouds=[];const t=new Md({color:16776432,transparent:!0,opacity:.9});for(let e=0;e<6;e++){const n=new tt;for(let i=0;i<4;i++){const s=new U(new Rt(2+i*.4,10,8),t);s.position.set(i*1.6,Math.sin(i)*.35,(Math.random()-.5)*.5),n.add(s)}n.position.set(-55+e*22,20+e%2*4,-40-e%3*8),this.scene.add(n),this.clouds.push(n)}}buildFireflies(){this.fireflies=[];const t=new Ie({color:10944256});for(let e=0;e<18;e++){const n=new U(new Rt(.08,8,6),t),i=[[-10+(Math.random()-.5)*8,.8+Math.random()*1.8,(Math.random()-.5)*40],[22+(Math.random()-.5)*8,.8+Math.random()*1.8,20+(Math.random()-.5)*8],[25+(Math.random()-.5)*10,.8+Math.random()*2.2,-18+(Math.random()-.5)*10]][e%3];n.position.set(...i);const s=new _n(10944256,0,3.2);n.add(s),this.scene.add(n),this.fireflies.push({mesh:n,light:s,basePos:n.position.clone(),phase:Math.random()*Math.PI*2,speed:.8+Math.random()*.6})}}buildRain(){const e=new be;this.rainPositions=new Float32Array(420);for(let o=0;o<140;o++)this.rainPositions[o*3]=(Math.random()-.5)*120,this.rainPositions[o*3+1]=Math.random()*35,this.rainPositions[o*3+2]=(Math.random()-.5)*120;e.setAttribute("position",new Oe(this.rainPositions,3));const n=new Nr({color:9494767,size:.35,transparent:!0,opacity:.65});this.rainParticles=new Ma(e,n),this.rainParticles.visible=!1,this.scene.add(this.rainParticles),this.ripples=[];const i=new Zi(.1,.16,16),s=new Ie({color:14677759,side:$e,transparent:!0,opacity:0});for(let o=0;o<12;o++){const a=new U(i,s.clone());a.rotation.x=-Math.PI/2,a.position.set(-12+(Math.random()-.5)*6,.08,(Math.random()-.5)*60),a.visible=!1,this.scene.add(a),this.ripples.push({mesh:a,scale:.1,age:Math.random(),maxAge:1.2})}}get isNight(){return this.time>=19.5||this.time<5}get isSunset(){return this.time>=17&&this.time<19.5}get isDawn(){return this.time>=5&&this.time<7}get formattedTime(){const t=Math.floor(this.time),e=Math.floor(this.time%1*60),n=t>=12?"PM":"AM",i=t%12===0?12:t%12,s=String(i).padStart(2,"0"),o=String(e).padStart(2,"0"),a=this.isSunset?"🌅":this.isNight?"🌙":this.isDawn?"🌄":"☀️";return`${s}:${o} ${n} ${a}`}cycleTime(){this.time<12?this.time=18:this.time<20?this.time=22:this.time<23.5?this.time=5.5:this.time=9,this.game.hud.feedback(`✦ TIME: ${this.formattedTime}`)}toggleWeather(){this.weather=this.weather==="CLEAR"?"RAIN":"CLEAR",this.weather==="RAIN"?(this.game.audio.startRainSound(),this.game.hud.feedback("✦ WEATHER: GENTLE ISLAND RAIN 🌧️")):(this.game.audio.stopRainSound(),this.game.hud.feedback("✦ WEATHER: CLEAR ISLAND SKY ☀️"))}update(t){this.time=(this.time+t*this.timeScale)%24;let e=new yt(9295331),n=new yt(9295331),i=new yt(16772542),s=new yt(13036785),o=new yt(5933392),a=3.3,c=2.1,l=0;const h=(this.time-6)/24*Math.PI*2,u=60;if(this.sunLight.position.set(Math.cos(h)*u,Math.sin(h)*u,24),this.isNight)e.setHex(1320507),n.setHex(1320507),i.setHex(6324134),s.setHex(2505304),o.setHex(1713973),a=1.65,c=1.05,l=.95;else if(this.isSunset){const d=(this.time-17)/2.5;e.lerpColors(new yt(15965291),new yt(858922),d),n.copy(e),i.setHex(16752451),s.setHex(16032353),o.setHex(4864818),a=2.6,c=1.6,l=d*.8}else if(this.isDawn){const d=(this.time-5)/2;e.lerpColors(new yt(858922),new yt(14198705),d),n.copy(e),i.setHex(16765286),s.setHex(14723437),o.setHex(3493714),a=2.2,c=1.4,l=(1-d)*.8}if(this.scene.background.lerp(e,t*2),this.scene.fog&&(this.scene.fog.color.lerp(n,t*2),this.scene.fog.near=le.lerp(this.scene.fog.near,this.isNight?45:62,t*2),this.scene.fog.far=le.lerp(this.scene.fog.far,this.isNight?120:145,t*2)),this.sunLight.color.lerp(i,t*2),this.sunLight.intensity=le.lerp(this.sunLight.intensity,a,t*2),this.hemiLight.color.lerp(s,t*2),this.hemiLight.groundColor.lerp(o,t*2),this.hemiLight.intensity=le.lerp(this.hemiLight.intensity,c,t*2),this.stars&&(this.stars.material.opacity=le.lerp(this.stars.material.opacity,l,t*2),this.starsGroup.rotation.y+=t*.005),this.clouds.forEach((d,f)=>{d.position.x+=t*(.25+f*.04),d.position.x>60&&(d.position.x=-60)}),this.fireflies.forEach(d=>{this.isNight?(d.phase+=t*d.speed,d.mesh.position.x=d.basePos.x+Math.sin(d.phase)*.8,d.mesh.position.y=d.basePos.y+Math.cos(d.phase*1.3)*.35,d.mesh.position.z=d.basePos.z+Math.sin(d.phase*.7)*.8,d.light.intensity=le.lerp(d.light.intensity,.8+Math.sin(d.phase*3)*.3,t*3),d.mesh.visible=!0):(d.light.intensity=le.lerp(d.light.intensity,0,t*4),d.light.intensity<.05&&(d.mesh.visible=!1))}),this.weather==="RAIN"){this.rainParticles.visible=!0;const d=this.rainParticles.geometry.attributes.position.array;for(let f=0;f<d.length/3;f++)d[f*3+1]-=t*24,d[f*3]+=t*2,d[f*3+1]<0&&(d[f*3+1]=32,d[f*3]=(Math.random()-.5)*120);this.rainParticles.geometry.attributes.position.needsUpdate=!0,this.ripples.forEach(f=>{f.mesh.visible=!0,f.age+=t*1.2,f.age>=f.maxAge&&(f.age=0,f.mesh.position.set(-12+(Math.random()-.5)*6,.08,(Math.random()-.5)*60));const g=f.age/f.maxAge;f.mesh.scale.setScalar(.2+g*1.4),f.mesh.material.opacity=(1-g)*.5})}else this.rainParticles.visible=!1,this.ripples.forEach(d=>{d.mesh.visible=!1});this.game.hud.updateClock(this.formattedTime,this.weather)}}class Ll{constructor({type:t,position:e,onPickup:n}){this.type=t,this.onPickup=n,this.active=!0,this.age=0,this.collecting=!1,this.collectTime=.36,this.group=new tt,this.group.position.copy(e);const i=(s,o=.8)=>new Qt({color:s,roughness:o,flatShading:!0});if(t==="wood"){const s=new U(new Ct(.12,.12,.55,7),i(8804924));s.rotation.z=Math.PI/2,s.castShadow=!0,this.group.add(s)}else if(t==="bamboo"){const s=new U(new Ct(.1,.1,.5,8),i(4231532));s.rotation.z=Math.PI/2,s.castShadow=!0,this.group.add(s)}else{const s=new U(new Rt(.18,10,8),i(15830357));s.castShadow=!0,this.group.add(s)}this.velocity=new E((Math.random()-.5)*1.5,1.8+Math.random()*.8,(Math.random()-.5)*1.5),this.bounced=!1}update(t,e){if(this.age+=t,!this.collecting&&!this.bounced)this.group.position.addScaledVector(this.velocity,t),this.velocity.y-=9.8*t,this.group.position.y<=.2&&(this.group.position.y=.2,this.velocity.set(0,0,0),this.bounced=!0);else if(!this.collecting){this.group.position.y=.22+Math.abs(Math.sin(this.age*6))*.08,this.group.rotation.y+=t*2.2;const n=this.group.position.distanceToSquared(e.group.position),i=this.type==="fruit"?1.69:1.96;n<i&&(this.collecting=!0,this.collectTime=.36)}if(this.collecting){this.collectTime-=t;const n=e.group.position.clone().add(new E(0,1.1,0));this.group.position.lerp(n,Math.min(1,t*14)),this.group.scale.setScalar(Math.max(.02,this.collectTime/.36)),this.collectTime<=0&&(this.active=!1,this.group.visible=!1,this.onPickup(),e.playAction&&typeof e.playAction=="function"&&(e.action||e.playAction("nod")))}}}class Z_{constructor(){this.obstacles=[]}add(t,e,n={}){const i={position:t,radius:e,active:!0,...n};return this.obstacles.push(i),i}canMove(t,e,n=[],i=0){return!this.obstacles.some(s=>{if(s.active===!1||n.includes(s)||s.passThrough||s.jumpable&&i>=(s.jumpClearance??.6))return!1;const o=t.x-s.position.x,a=t.z-s.position.z,c=e+s.radius;return o*o+a*a<c*c})}depenetrate(t,e,n=()=>!0,i=0){const s=t.clone();for(let o=0;o<3;o++){let a=!1;for(const c of this.obstacles){if(c.active===!1||c.passThrough||c.jumpable&&i>=(c.jumpClearance??.6))continue;const l=s.x-c.position.x,h=s.z-c.position.z,u=e+c.radius,d=Math.hypot(l,h);if(d>=u)continue;const f=d>1e-4?l/d:1,g=d>1e-4?h/d:0,_=u-d+.025;s.x+=f*_,s.z+=g*_,a=!0}if(!a)break}return n(s)?s:t}findNearestFree(t,e,n=()=>!0,i=0){for(let s=.55;s<=4;s+=.45)for(let o=0;o<16;o++){const a=o/16*Math.PI*2,c=t.clone();if(c.x+=Math.cos(a)*s,c.z+=Math.sin(a)*s,n(c)&&this.canMove(c,e,[],i))return c}return null}}class J_{constructor(t){this.player=t,this.targets=[],this.nearest=null}add(t){this.targets.push(t)}update(){let t=null,e=7.84,n=-1;for(const i of this.targets){if(i.active===!1||!i.label(this.player.tool,this.player.group.position))continue;const o=this.player.group.position.distanceToSquared(i.position);if(o>7.84)continue;const a=i.priority??(i.name?4:2);(a>n||a===n&&o<e)&&(t=i,e=o,n=a)}return this.nearest=t,t}interact(t){return this.nearest?.interact(this.player,t)??!1}}const On={creek_minnow:{name:"Creek Minnow",description:"A tiny fish from the quiet river.",zone:"river",rarity:"common",biteDifficulty:1,cookable:!0,sellPrice:35,assetKey:"fish_creek_minnow",color:9159889,size:.4,swimSpeed:1.2,reactionWindow:1},silver_darter:{name:"Silver Darter",description:"A quick silver flash in clear water.",zone:"river",rarity:"uncommon",biteDifficulty:.85,cookable:!0,sellPrice:60,assetKey:"fish_silver_darter",color:14280682,size:.5,swimSpeed:1.5,reactionWindow:.85},river_sprig:{name:"River Sprig",description:"A gentle river fish with a leafy tail.",zone:"river",rarity:"rare",biteDifficulty:.7,cookable:!0,sellPrice:110,assetKey:"fish_river_sprig",color:12297184,size:.6,swimSpeed:.9,reactionWindow:.75},moss_carp:{name:"Moss Carp",description:"A calm pond dweller with mossy scales.",zone:"pond",rarity:"common",biteDifficulty:1,cookable:!0,sellPrice:35,assetKey:"fish_moss_carp",color:9485710,size:.7,swimSpeed:.8,reactionWindow:1},golden_pondling:{name:"Golden Pondling",description:"A warm glint beneath the lily pads.",zone:"pond",rarity:"uncommon",biteDifficulty:.85,cookable:!0,sellPrice:60,assetKey:"fish_golden_pondling",color:15777640,size:.5,swimSpeed:1.1,reactionWindow:.85},roundfin:{name:"Roundfin",description:"A round little swimmer from the pond.",zone:"pond",rarity:"rare",biteDifficulty:.7,cookable:!0,sellPrice:110,assetKey:"fish_roundfin",color:15376566,size:.4,swimSpeed:1.3,reactionWindow:.75},bluefinlet:{name:"Bluefinlet",description:"A lively little fish from open water.",zone:"ocean",rarity:"common",biteDifficulty:1,cookable:!0,sellPrice:35,assetKey:"fish_bluefinlet",color:7654354,size:.5,swimSpeed:1.4,reactionWindow:1},coastal_bream:{name:"Coastal Bream",description:"A bright fish from the island shore.",zone:"ocean",rarity:"uncommon",biteDifficulty:.85,cookable:!0,sellPrice:60,assetKey:"fish_coastal_bream",color:15899509,size:.7,swimSpeed:1,reactionWindow:.85},moon_mackerel:{name:"Moon Mackerel",description:"A rare sea fish with a moonlit sheen.",zone:"ocean",rarity:"rare",biteDifficulty:.7,cookable:!0,sellPrice:110,assetKey:"fish_moon_mackerel",color:14600051,size:.9,swimSpeed:1.6,reactionWindow:.75}};Object.entries(On).forEach(([r,t])=>{t.id=r});const Dl=Object.values(On).reduce((r,t)=>((r[t.zone]??=[]).push(t),r),{}),Q_={common:65,uncommon:28,rare:7},Ea={creek_minnow:{x:0,y:0},silver_darter:{x:50,y:0},river_sprig:{x:100,y:0},moss_carp:{x:0,y:50},golden_pondling:{x:50,y:50},roundfin:{x:100,y:50},bluefinlet:{x:0,y:100},coastal_bream:{x:50,y:100},moon_mackerel:{x:100,y:100}},tx=new Wa,Ah=tx.load("/textures/fish_sprites.jpg");Ah.colorSpace=we;const dn=new E;class Nl{constructor(t,e,n){this.game=t,this.zoneData=e,this.zoneName=n,this.fishData=this.pickRandomFishForZone(n),this.state="WANDER",this.active=!0,this.caught=!1,this.position=new E,this.velocity=new E,this.target=new E,this.timer=0,this.nibbleCount=0,this.depthOffset=.02+Math.random()*.04,this.setupVisuals(),this.spawn()}pickRandomFishForZone(t){let e=Math.random()*100;const n=Dl[t]||Dl.river;for(const i of n)if(e-=Q_[i.rarity],e<=0)return i;return n[0]}setupVisuals(){this.visualRoot=new tt;const t=Ea[this.fishData.id]||Ea.creek_minnow,e=Ah.clone();e.needsUpdate=!0,e.repeat.set(1/3,1/3),e.offset.set(t.x/100*(2/3),(100-t.y)/100*(2/3));const n=this.fishData.size*1.8,i=new xi(n*1.5,n),s=new Ie({map:e,transparent:!0,blending:Ar,opacity:.95,depthWrite:!1,depthTest:!1});this.mesh=new U(i,s),this.mesh.rotation.x=-Math.PI/2,this.mesh.rotation.z=Math.PI/2,this.mesh.renderOrder=10,this.visualRoot.add(this.mesh),this.game.scene.add(this.visualRoot)}getRandomPosition(){if(this.zoneData.size){const t=this.zoneData.center.x+(Math.random()-.5)*this.zoneData.size.x,e=this.zoneData.center.z+(Math.random()-.5)*this.zoneData.size.z;return new E(t,this.zoneData.center.y-this.depthOffset,e)}else{const t=Math.random()*Math.PI*2,e=Math.random()*(this.zoneData.radius-1);return new E(this.zoneData.center.x+Math.cos(t)*e,this.zoneData.center.y-this.depthOffset,this.zoneData.center.z+Math.sin(t)*e)}}spawn(){this.position.copy(this.getRandomPosition()),this.visualRoot.position.copy(this.position),this.setNewWanderTarget()}setNewWanderTarget(){this.target.copy(this.getRandomPosition())}update(t,e){if(!this.active||this.caught)return;const n=e.bobber;switch(this.state){case"WANDER":this.updateWander(t,n,e);break;case"IDLE":this.updateIdle(t,n,e);break;case"NOTICE_BOBBER":this.updateNotice(t,n);break;case"APPROACH_BOBBER":this.updateApproach(t,n);break;case"INSPECT_BOBBER":this.updateInspect(t,n);break;case"NIBBLE":this.updateNibble(t,n);break;case"BITE":break;case"ESCAPE":this.updateEscape(t);break}if(this.velocity.lengthSq()>.01){const i=performance.now()*.001;this.visualRoot.rotation.y+=Math.sin(i*10*this.fishData.swimSpeed)*.015;const s=1+Math.sin(i*8)*.05;this.visualRoot.scale.setScalar(s)}else this.visualRoot.scale.setScalar(1)}moveTowardsTarget(t,e=1){dn.subVectors(this.target,this.position);const n=dn.length();if(n>.05){dn.normalize();const i=this.fishData.swimSpeed*e*t;this.velocity.copy(dn).multiplyScalar(i),this.position.add(this.velocity);const s=Math.atan2(this.velocity.x,this.velocity.z),o=this.visualRoot.rotation.y;let a=s-o;for(;a<-Math.PI;)a+=Math.PI*2;for(;a>Math.PI;)a-=Math.PI*2;this.visualRoot.rotation.y+=a*5*t}return this.visualRoot.position.copy(this.position),n}updateWander(t,e,n){this.moveTowardsTarget(t,.7)<.5&&(this.state="IDLE",this.timer=.5+Math.random()*1.5),this.checkBobberDetection(e,n)}updateIdle(t,e,n){this.timer-=t,this.timer<=0&&(this.setNewWanderTarget(),this.state="WANDER"),this.checkBobberDetection(e,n)}checkBobberDetection(t,e){if(t&&e.zone===this.zoneName&&e.state==="WAITING"&&!e.hookedFish){const n=this.position.distanceToSquared(t.position);n<16&&e.registerCandidateFish(this,n)}}startNotice(){this.state="NOTICE_BOBBER",this.timer=.3+Math.random()*.4}updateNotice(t,e){this.timer-=t,dn.subVectors(e.position,this.position).normalize();let i=Math.atan2(dn.x,dn.z)-this.visualRoot.rotation.y;for(;i<-Math.PI;)i+=Math.PI*2;for(;i>Math.PI;)i-=Math.PI*2;this.visualRoot.rotation.y+=i*8*t,this.timer<=0&&(this.state="APPROACH_BOBBER")}updateApproach(t,e){this.target.copy(e.position),this.target.y=this.position.y,this.moveTowardsTarget(t,.6)<.45&&(this.state="INSPECT_BOBBER",this.timer=.5+Math.random()*.7,this.nibbleCount=Math.floor(Math.random()*2)+1)}updateInspect(t,e){this.timer-=t;const n=performance.now()*.001;this.target.set(e.position.x+Math.cos(n)*.4,this.position.y,e.position.z+Math.sin(n)*.4),this.moveTowardsTarget(t,.4),this.timer<=0&&(this.nibbleCount>0?(this.state="NIBBLE",this.timer=.4,this.nibbleCount--,this.game.fishing.beginNibble(this)):(this.state="BITE",this.game.fishing.beginBite(this)))}updateNibble(t,e){this.timer-=t,this.timer>.2?(this.target.copy(e.position).setY(this.position.y),this.moveTowardsTarget(t,1.5)):(dn.subVectors(this.position,e.position).normalize().multiplyScalar(.2),this.target.copy(this.position).add(dn),this.moveTowardsTarget(t,-1)),this.timer<=0&&(this.state="INSPECT_BOBBER",this.timer=.5+Math.random()*.5)}escape(){this.caught||(this.state="ESCAPE",this.timer=2,dn.subVectors(this.position,this.game.player.group.position).normalize().multiplyScalar(6),this.target.copy(this.position).add(dn))}updateEscape(t){this.timer-=t,this.moveTowardsTarget(t,2.5),this.timer<=0&&(this.state="WANDER",this.setNewWanderTarget())}remove(){this.visualRoot.removeFromParent(),this.mesh.material.dispose(),this.mesh.geometry.dispose(),this.active=!1}}const Io={river:{center:new E(-12,.05,0),size:new E(7,0,90),maxFish:5},pond:{center:new E(22,.05,20),size:new E(10,0,10),maxFish:0},ocean:{center:new E(0,-.1,-54),size:new E(80,0,12),maxFish:0}};class ex{constructor(t){this.game=t,this.state="IDLE",this.timer=0,this.zone="river",this.hookedFish=null,this.bobber=null,this.line=null,this.catchMesh=null,this.splash=[],this.target=new E,this.start=new E,this.lineStart=new E,this.waterFish=[],Object.entries(Io).forEach(([e,n])=>{for(let i=0;i<n.maxFish;i++)this.waterFish.push(new Nl(this.game,n,e))})}get isLocked(){return this.state!=="IDLE"}canCast(){return this.game.player.tool==="rod"&&this.state==="IDLE"}cast(t){if(!this.canCast(t))return this.game.hud.feedback(this.game.player.tool==="rod"?"낚싯줄이 이미 물에 있어요":"낚싯대를 먼저 선택하세요"),!1;const e=this.game.player.group.position,n=t==="ocean"?e.clone().setY(0).normalize():Io[t].center.clone().sub(e).setY(0).normalize();return this.game.player.group.rotation.y=Math.atan2(n.x,n.z),this.game.player.playAction("cast"),this.state="CASTING",this.zone=t,this.hookedFish=null,this.timer=.62,this.game.audio.play("fishing_cast"),this.start.set(e.x+n.x*.6,1.25,e.z+n.z*.6),this.target.copy(e).addScaledVector(n,4.2),this.target.y=.1,this.bobber=new U(new Rt(.14,10,8),new Qt({color:16249042,emissive:14047562,emissiveIntensity:.25})),this.bobber.position.copy(this.start),this.game.scene.add(this.bobber),this.line=new Br(new be,new Ha({color:16380111})),this.game.scene.add(this.line),!0}registerCandidateFish(t,e){this.state==="WAITING"&&(!this.candidateFish||e<this.candidateDistSq)&&(this.candidateFish=t,this.candidateDistSq=e)}beginNibble(t){this.state==="WAITING"&&(this.hookedFish=t,this.state="NIBBLE",this.game.audio.play("fish_nibble"))}beginBite(t){if(this.state!=="NIBBLE"&&this.state!=="WAITING")return;this.hookedFish=t,this.state="BITE";const e=this.game.hud.data.activeFoodBuff;this.timer=t.fishData.reactionWindow*(e?.reaction??1),this.game.audio.play("fish_bite"),this.addSplash(),this.game.hud.feedback("! BITE — PRESS E NOW!")}update(t,e){if(this.updateRespawn(t),this.candidateFish=null,this.candidateDistSq=1/0,this.waterFish.forEach(i=>i.update(t,this)),this.candidateFish&&!this.hookedFish&&this.state==="WAITING"&&(this.hookedFish=this.candidateFish,this.hookedFish.startNotice()),this.state==="IDLE")return;const n=this.game.player.group.position;if(this.lineStart.set(n.x,n.y+1.35,n.z),this.line&&this.bobber&&this.line.geometry.setFromPoints([this.lineStart,this.bobber.position]),e.pressed("escape")&&["CASTING","WAITING","NIBBLE"].includes(this.state)){this.game.hud.feedback("LINE REELED IN"),this.hookedFish?.escape(),this.clear();return}if(this.state==="CASTING"){this.timer-=t;const i=1-this.timer/.62;this.bobber.position.lerpVectors(this.start,this.target,i),this.bobber.position.y=.1+Math.sin(i*Math.PI)*1.5,this.timer<=0&&(this.bobber.position.copy(this.target),this.addSplash(),this.game.audio.play("bobber_splash"),this.state="WAITING",this.game.showTutorialHint("fishing","Watch the bobber. Press E when the fish bites."))}else if(this.state==="WAITING")this.bobber.position.y=.12+Math.sin(performance.now()*.006)*.025;else if(this.state==="NIBBLE")this.bobber.position.y=.1+Math.sin(performance.now()*.022)*.05,e.pressed("e")&&(this.game.hud.feedback("Too early! Fish escapes."),this.hookedFish?.escape(),this.game.audio.play("fish_escape"),this.clear());else if(this.state==="BITE")this.timer-=t,this.bobber.position.y=-.18+Math.sin(performance.now()*.03)*.05,e.pressed("e")?(this.state="REEL",this.timer=.8,this.game.player.playAction("cast"),this.hookedFish.caught=!0,this.game.audio.play("fish_catch")):this.timer<=0&&(this.hookedFish?.escape(),this.game.audio.play("fish_escape"),this.game.hud.feedback("THE FISH GOT AWAY."),this.clear());else if(this.state==="REEL"){this.timer-=t;const i=1-Math.max(this.timer,0)/.8;this.bobber.position.lerp(n,t*7),this.hookedFish&&(this.hookedFish.visualRoot.position.lerpVectors(this.target,n,i),this.hookedFish.visualRoot.position.y=.15+Math.sin(i*Math.PI)*1.5,this.hookedFish.visualRoot.rotation.z+=t*9),this.timer<=0&&(this.game.hud.addFish(this.hookedFish.fishData),this.game.player.playAction("hop"),this.state="CATCH_DISPLAY",this.timer=1.5,this.game.hud.feedback(`${this.hookedFish.fishData.name} +1 획득`))}else this.state==="CATCH_DISPLAY"&&(this.timer-=t,(e.pressed("e")||this.timer<=0)&&(this.hookedFish.remove(),this.waterFish=this.waterFish.filter(i=>i!==this.hookedFish),this.clear()));this.updateSplashes(t)}updateRespawn(t){Math.random()<t*.1&&Object.entries(Io).forEach(([e,n])=>{this.waterFish.filter(s=>s.zoneName===e).length<n.maxFish&&this.waterFish.push(new Nl(this.game,n,e))})}updateSplashes(t){this.splash.forEach(e=>{e.age+=t,e.scale.setScalar(1+e.age*4),e.material.opacity=Math.max(0,.65-e.age*1.6)}),this.splash=this.splash.filter(e=>e.age>.45?(e.removeFromParent(),e.material.dispose(),e.geometry.dispose(),!1):!0)}addSplash(){for(let t=0;t<5;t++){const e=new U(new Zi(.05,.1,8),new Ie({color:16777215,transparent:!0,opacity:.65,side:$e}));e.rotation.x=-Math.PI/2,e.position.copy(this.bobber?.position??this.target),e.position.x+=(t-2)*.12,e.position.z+=t%2*.1,e.age=0,this.game.scene.add(e),this.splash.push(e)}}clear(){this.bobber?.removeFromParent(),this.line?.removeFromParent(),this.catchMesh?.removeFromParent(),this.bobber=this.line=this.catchMesh=null,this.hookedFish&&!this.hookedFish.caught&&this.hookedFish.state!=="ESCAPE"&&(this.hookedFish.state="WANDER"),this.hookedFish=null,this.state="IDLE"}}const nx=r=>new Qt({color:r,roughness:.5,transparent:!0,opacity:.6,flatShading:!0}),ix=r=>new Qt({color:r,roughness:.8,flatShading:!0});class sx{constructor(t){this.game=t,this.active=!1,this.itemKey=null,this.recipe=null,this.ghostGroup=null,this.rotationY=0,this.targetPos=new E,this.placed=[],this.occupiedSeat=null,this.controls=document.createElement("div"),this.controls.className="placement-controls hidden",this.controls.innerHTML='<b>가구 배치</b><span>WASD</span><button data-place-move="0,-1">↑</button><button data-place-move="-1,0">←</button><button data-place-move="1,0">→</button><button data-place-move="0,1">↓</button><button data-place-rotate>↻ 회전</button><button data-place-confirm>✓ 배치</button><button data-place-cancel>× 취소</button>',document.querySelector("#hud")?.append(this.controls),this.controls.querySelector("[data-place-rotate]")?.addEventListener("click",()=>this.rotatePlacement()),this.controls.querySelector("[data-place-confirm]")?.addEventListener("click",()=>this.confirmPlacement()),this.controls.querySelector("[data-place-cancel]")?.addEventListener("click",()=>this.cancelPlacement()),this.controls.querySelectorAll("[data-place-move]").forEach(e=>e.addEventListener("click",()=>{const[n,i]=e.dataset.placeMove.split(",").map(Number);this.nudgePlacement(n,i)}))}startPlacement(t,e){this.active&&this.cancelPlacement(),this.active=!0,this.itemKey=t,this.recipe=e,this.rotationY=0;const n=this.game.player.group.position,i=new E(0,0,2).applyQuaternion(this.game.player.group.quaternion);this.targetPos.copy(n).add(i),this.targetPos.y=0,this.ghostGroup=this.createFurnitureMesh(t,!0),this.ghostGroup.position.copy(this.targetPos),this.game.scene.add(this.ghostGroup),this.controls.classList.remove("hidden"),this.game.hud.feedback("Ghost Mode: WASD position · Q/E rotate · ENTER place · ESC cancel")}cancelPlacement(){this.active&&(this.ghostGroup?.removeFromParent(),this.ghostGroup=null,this.active=!1,this.itemKey=null,this.controls.classList.add("hidden"),this.game.hud.feedback("Placement cancelled"))}confirmPlacement(){if(!this.active||!this.ghostGroup)return;const t=this.targetPos.clone(),e=this.rotationY,n=this.itemKey;if(!this.game.interiorOpen&&!this.game.island.isPlayerWalkable(t)){this.game.hud.feedback("이 위치에는 가구를 놓을 수 없어요");return}const i=this.game.hud.data.furnitureInventory??{};if((i[n]??0)<=0){this.cancelPlacement();return}i[n]--,this.game.hud.data.furnitureInventory=i,this.game.hud.data.placedFurniture=this.game.hud.data.placedFurniture??[],this.game.hud.data.placedFurniture.push({itemKey:n,x:t.x,y:t.y,z:t.z,rotY:e,interior:this.game.interiorOpen?this.game.interiorOpen:"island"}),this.game.hud.setData(),this.spawnPermanentFurniture(n,t,e,this.game.interiorOpen||"island"),this.ghostGroup.removeFromParent(),this.ghostGroup=null,this.active=!1,this.itemKey=null,this.controls.classList.add("hidden"),this.game.audio.play("craft_complete"),this.game.player.playAction("bounce"),this.game.hud.feedback(`Placed ${this.recipe?.name??"Furniture"}!`)}rotatePlacement(){this.active&&(this.rotationY-=Math.PI/4,this.ghostGroup&&(this.ghostGroup.rotation.y=this.rotationY))}nudgePlacement(t,e){this.active&&(this.targetPos.x+=t*.5,this.targetPos.z+=e*.5,this.ghostGroup?.position.copy(this.targetPos))}spawnPermanentFurniture(t,e,n,i="island"){const s=this.createFurnitureMesh(t,!1);s.position.copy(e),s.rotation.y=n,this.game.scene.add(s);const o={wooden_chair:.65,bamboo_stool:.58,bamboo_table:1.25,bamboo_lamp:.42,bamboo_screen:1.35,bamboo_bed:1.75,bamboo_sofa:1.65},a=this.game.collision.add(s.position,o[t]??.7);if(["wooden_chair","bamboo_stool","bamboo_bed","bamboo_sofa"].includes(t)){const c=t.includes("bed")?"침대에 앉기":t.includes("sofa")?"소파에 앉기":t.includes("stool")?"스툴에 앉기":"의자에 앉기",l={position:e.clone(),active:!0,priority:4,label:()=>this.game.player.action==="sit"?null:c,interact:h=>{this.occupiedSeat&&this.occupiedSeat!==a&&(this.occupiedSeat.active=!0),a.active=!1,this.occupiedSeat=a;const u=t==="bamboo_sofa"?new E(h.group.position.x<e.x?-.7:.7,0,.05):new E(0,0,.04);return u.applyAxisAngle(new E(0,1,0),n),h.velocity.set(0,0,0),h.group.position.copy(e).add(u),h.group.position.y=0,h.group.rotation.y=n,h.playAction("sit"),this.game.hud.feedback(`${c} · 이동하면 일어나요`),!0}};this.game.interactions.add(l),this.placed.push({group:s,interaction:l,obstacle:a,area:i})}else this.placed.push({group:s,interaction:null,obstacle:a,area:i});return this.syncVisibility(),s}syncVisibility(){const t=this.game.interiorOpen||"island";this.placed.forEach(e=>{const n=e.area===t;e.group.visible=n,e.interaction&&(e.interaction.active=n),e.obstacle!==this.occupiedSeat&&(e.obstacle.active=n)})}update(t,e){if(this.occupiedSeat&&this.game.player.action!=="sit"&&(this.occupiedSeat.active=!0,this.occupiedSeat=null),this.syncVisibility(),!this.active||!this.ghostGroup)return;const n=t*3.5;if((e.down("w")||e.down("up"))&&(this.targetPos.z-=n),(e.down("s")||e.down("down"))&&(this.targetPos.z+=n),(e.down("a")||e.down("left"))&&(this.targetPos.x-=n),(e.down("d")||e.down("right"))&&(this.targetPos.x+=n),e.pressed("q")&&(this.rotationY+=Math.PI/4),e.pressed("e")&&this.rotatePlacement(),e.pressed("enter")){this.confirmPlacement();return}if(e.pressed("escape")){this.cancelPlacement();return}this.ghostGroup.position.copy(this.targetPos),this.ghostGroup.rotation.y=this.rotationY}createFurnitureMesh(t,e=!1){const n=new tt,i=s=>e?nx(5420936):ix(s);if(t==="wooden_chair"){const s=new U(new Q(1.2,.15,1.2),i(9330757));s.position.y=.6;const o=new U(new Q(1.2,1.2,.15),i(7753787));o.position.set(0,1.2,-.52);for(const a of[-.5,.5])for(const c of[-.5,.5]){const l=new U(new Q(.14,.6,.14),i(6636321));l.position.set(a,.3,c),n.add(l)}n.add(s,o)}else if(t==="bamboo_stool"){const s=new U(new Ct(.65,.65,.18,12),i(5420936));s.position.y=.55;for(let o=0;o<3;o++){const a=new U(new Ct(.08,.08,.55,8),i(2976335)),c=o/3*Math.PI*2;a.position.set(Math.cos(c)*.45,.28,Math.sin(c)*.45),n.add(a)}n.add(s)}else if(t==="bamboo_table"){const s=new U(new Q(2.4,.18,1.8),i(5420936));s.position.y=.9;for(const o of[-1,1])for(const a of[-.7,.7]){const c=new U(new Ct(.1,.1,.9,8),i(2976335));c.position.set(o,.45,a),n.add(c)}n.add(s)}else if(t==="bamboo_lamp"){const s=new U(new Ct(.3,.4,.4,8),i(2976335));s.position.y=.2;const o=new U(new Fe(.35,1.2,8),i(5420936));if(o.position.y=.9,n.add(s,o),!e){const a=new _n(16758531,0,8);a.name="lampLight",a.position.y=1.2,n.add(a)}}else if(t==="bamboo_screen"){const s=new U(new Q(2.8,2.4,.15),i(4231532));s.position.y=1.2,n.add(s)}else if(t==="bamboo_bed"){const s=new U(new Q(3.2,.4,4.8),i(2976335));s.position.y=.2;const o=new U(new Q(2.8,.35,4.4),i(16645111));o.position.y=.5;const a=new U(new Q(2.2,.2,1),i(5420936));a.position.set(0,.7,-1.5),n.add(s,o,a)}else if(t==="bamboo_sofa"){const s=new U(new Q(3.6,.45,1.6),i(4231532));s.position.y=.25;const o=new U(new Q(3.6,1.2,.3),i(2976335));o.position.set(0,.85,-.65);const a=new U(new Q(3.4,.25,1.3),i(5420936));a.position.set(0,.5,.1),n.add(s,o,a)}else{const s=new U(new Q(1.2,1.2,1.2),i(9330757));s.position.y=.6,n.add(s)}return n}}const rx=[["Miro","Rumi",["오늘 바람, 리본처럼 살랑거리지 않아?","맞아! 발걸음까지 가벼워지는 기분이야.","광장에 가서 같이 노래할래?","좋아! 대신 첫 곡은 네가 골라 줘."]],["Miro","Moru",["강물 소리가 오늘따라 멋진데?","그럼 조용한 물결을 같이 찾아보자.","좋아, 반짝이는 곳이 있을지도 몰라.","간식도 챙겨 가면 완벽하겠네!"]],["Moru","Nori",["연못가에 작은 그림자가 지나갔어.","혹시 희귀한 물고기였을까?","낚싯대를 가져가 볼까?","좋아, 잡으면 반씩 자랑하자!"]],["Rumi","Nori",["이따가 해변 산책 갈래?","좋아, 돌아오는 길에 구름도 세자.","조개껍데기도 하나씩 줍자!","가장 예쁜 건 광장에 장식하자."]],["Wolfgang","Panda",["오늘은 따뜻한 차 한 잔이면 충분해.","대나무 향이 나는 차라면 더 좋겠어요.","흠, 생각보다 취향이 잘 맞는군.","다음에는 제가 간식도 가져올게요."]],["Panda","Rumi",["꽃밭에 나비가 정말 많이 왔어요.","그럼 조용히 인사하러 가 보자!","노란 나비가 제일 먼저 보일 거예요.","누가 더 많이 찾는지 내기할까?"]],["Moru","Rumi",["오늘 광장에 햇살이 포근해.","돗자리 펴고 잠깐 쉬어 갈까?","좋아, 과일도 조금 가져올게.","그럼 나는 시원한 주스를 준비할게!"]],["Miro","Nori",["새로운 노래가 떠올랐어!","파도 소리를 넣으면 더 멋질 것 같아.","역시 너한테 먼저 들려주길 잘했네.","완성되면 광장에서 꼭 불러 줘!"]]],vr="AMBIENT_APPROACH",yr="AMBIENT_TALK",ox=new Set(["IDLE","LOOK_AROUND"]);function ax(r){const t=document.createElement("canvas");t.width=384,t.height=128;const e=t.getContext("2d");e.fillStyle="#fffbed",e.strokeStyle="#e6bf7b",e.lineWidth=5,e.beginPath(),e.roundRect(8,8,368,92,24),e.fill(),e.stroke(),e.fillStyle="#315b54",e.font="700 22px Nunito, sans-serif",e.textAlign="center",e.textBaseline="middle";const n=[];let i="";for(const s of r.split(" ")){const o=`${i} ${s}`.trim();i&&e.measureText(o).width>330?(n.push(i),i=s):i=o}return n.push(i),n.slice(0,2).forEach((s,o)=>e.fillText(s,192,40+o*28)),new kr(t)}function Ul(){const r=new Ir(new Fs({transparent:!0,depthWrite:!1}));return r.position.y=3.2,r.scale.set(2.8,.93,1),r.visible=!1,r}function cx(r,t){r.material.map?.dispose(),r.material.map=ax(t),r.material.needsUpdate=!0}function Fl(r){r.removeFromParent(),r.material.map?.dispose(),r.material.dispose()}class lx{constructor(t){this.game=t,this.active=null,this.cooldowns=new Map,this.checkTimer=2.5}key(t,e){return[t.name,e.name].sort().join(":")}eligible(t){return!!(t?.active!==!1&&!t.previewActive&&ox.has(t.state))}findPair(){const t=[];for(const[e,n,i]of rx){const s=this.game.villagers.find(h=>h.name===e),o=this.game.villagers.find(h=>h.name===n);if(!this.eligible(s)||!this.eligible(o))continue;const a=this.key(s,o);if((this.cooldowns.get(a)??0)>performance.now())continue;const c=s.position.distanceTo(o.position),l=s.position.clone().add(o.position).multiplyScalar(.5);c<=18&&this.game.island.isNpcSafe(l)&&t.push({first:s,second:o,lines:i,key:a,distance:c})}return t.sort((e,n)=>e.distance-n.distance),t[Math.floor(Math.random()*Math.min(3,t.length))]??null}begin(t){if(!t)return!1;const e=t.first.position.clone().add(t.second.position).multiplyScalar(.5),n=t.second.position.clone().sub(t.first.position).setY(0).normalize();Object.assign(t,{phase:"approach",time:0,turn:-1,firstSpot:e.clone().addScaledVector(n,-1.05),secondSpot:e.clone().addScaledVector(n,1.05),bubbleA:Ul(),bubbleB:Ul()}),t.first.group.add(t.bubbleA),t.second.group.add(t.bubbleB);for(const i of[t.first,t.second])i.state=vr,i.wait=30,i.bubble&&(i.bubble.visible=!1);return this.active=t,!0}move(t,e,n){const i=e.clone().sub(t.position).setY(0);if(i.lengthSq()<.04)return!0;i.normalize();const s=t.position.clone().addScaledVector(i,n*.9);return this.game.island.isNpcSafe(s)&&(t.position.copy(s),t.group.rotation.y=le.lerp(t.group.rotation.y,Math.atan2(i.x,i.z),Math.min(1,n*7))),!1}showTurn(t){const e=this.active,n=t%2===0;e.turn=t,e.bubbleA.visible=n,e.bubbleB.visible=!n,cx(n?e.bubbleA:e.bubbleB,e.lines[t])}startTalking(){this.active.phase="talk",this.active.time=0;for(const t of[this.active.first,this.active.second])t.state=yr,t.wait=30;this.showTurn(0)}finish(t=!1){const e=this.active;if(e){Fl(e.bubbleA),Fl(e.bubbleB);for(const n of[e.first,e.second])(n.state===yr||n.state===vr)&&(n.state="IDLE",n.wait=2+Math.random()*2);this.cooldowns.set(e.key,performance.now()+(t?1e4:3e4)),this.active=null,this.checkTimer=t?6:12+Math.random()*8}}update(t){if(this.game.interiorOpen||this.game.dialogue.active||this.game.miroPreview?.active){this.finish(!0);return}if(!this.active){this.checkTimer-=t,this.checkTimer<=0&&!this.begin(this.findPair())&&(this.checkTimer=4);return}const e=this.active;if(!e.first.active||!e.second.active||e.first.previewActive||e.second.previewActive){this.finish(!0);return}if(e.time+=t,e.phase==="approach"){e.first.state=vr,e.second.state=vr;const i=this.move(e.first,e.firstSpot,t),s=this.move(e.second,e.secondSpot,t);i&&s?this.startTalking():e.time>16&&this.finish(!0);return}e.first.state=yr,e.second.state=yr,e.first.group.lookAt(e.second.position.x,e.first.position.y,e.second.position.z),e.second.group.lookAt(e.first.position.x,e.second.position.y,e.first.position.z);const n=Math.floor(e.time/2.15);n!==e.turn&&n<e.lines.length&&this.showTurn(n),e.time>=e.lines.length*2.15&&this.finish()}}class hx{constructor(t){this.save=t,this.data=t.load(),this.data.seenTutorials=this.data.seenTutorials??{},this.prompt=document.querySelector("#prompt"),this.feedbackEl=document.querySelector("#feedback"),this.buffEl=document.querySelector("#food-buff"),this.tool="hands",this.setData(),document.querySelectorAll("[data-tool]").forEach(e=>e.onclick=()=>this.setTool(e.dataset.tool)),document.querySelector("#time-toggle-btn")?.addEventListener("click",e=>{e.target.blur(),this.onTimeToggle?.()}),document.querySelector("#weather-toggle-btn")?.addEventListener("click",e=>{e.target.blur(),this.onWeatherToggle?.()})}updateClock(t,e){const n=document.querySelector("#time-text"),i=document.querySelector("#weather-text");if(n&&n.textContent!==t&&(n.textContent=t),i){const s=e==="RAIN"?"Rain 🌧️":"Clear ☀️";i.textContent!==s&&(i.textContent=s)}}setData(){for(const t of["wood","fruit","fish","bamboo"]){const e=document.querySelector(`#${t}-count`);e&&(e.textContent=String(this.data[t]??0).padStart(2,"0"))}this.save.save(this.data),this.onChange?.()}pulseCounter(t){const e=document.querySelector(`#${t}-count`);e&&(e.parentElement?.classList.remove("pulse"),e.parentElement?.offsetWidth,e.parentElement?.classList.add("pulse"))}showTutorialHint(t,e){this.data.seenTutorials?.[t]||(this.data.seenTutorials[t]=!0,this.setData(),setTimeout(()=>{this.feedback(`💡 HINT: ${e}`)},600))}updateBuff(t){const e=this.data.activeFoodBuff;if(!e){this.buffEl?.classList.add("hidden");return}if(e.remaining-=t,e.remaining<=0){this.data.activeFoodBuff=null,this.setData(),this.feedback("FOOD BUFF FADED");return}if(this.buffEl){this.buffEl.classList.remove("hidden");const n=Math.floor(e.remaining/60),i=Math.floor(e.remaining%60);this.buffEl.textContent=`${e.name}  ${String(n).padStart(2,"0")}:${String(i).padStart(2,"0")}`}}add(t,e=1){this.data[t]=(this.data[t]??0)+e,this.setData(),this.pulseCounter(t),this.feedback(`${t.toUpperCase()} +${e}`)}addFish(t){const e=typeof t=="string"?{id:t,name:t,rarity:"common"}:t;this.data.fish++,this.data.fishInventory=this.data.fishInventory??{},this.data.fishInventory[e.id]=(this.data.fishInventory[e.id]??0)+1,this.data.fishLog=this.data.fishLog??{};const n=this.data.fishLog[e.name];this.data.fishLog[e.name]={count:(typeof n=="number"?n:n?.count??0)+1,rarity:e.rarity},this.setData(),this.pulseCounter("fish"),this.feedback(`${e.name} +1 획득`)}addFood(t,e=1){this.data.foodInventory=this.data.foodInventory??{},this.data.foodInventory[t]=(this.data.foodInventory[t]??0)+e,this.setData()}setTreeState(t,e){this.data.treeStates=this.data.treeStates??{},this.data.treeStates[t]=e,this.setData()}canSpend(t){return Object.entries(t).every(([e,n])=>(this.data[e]??0)>=n)}spend(t){if(!this.canSpend(t))return!1;for(const[e,n]of Object.entries(t))this.data[e]-=n;return this.setData(),!0}setTool(t){this.tool=t,document.querySelectorAll("[data-tool]").forEach(e=>e.classList.toggle("active",e.dataset.tool===t))}promptFor(t){this.prompt.querySelector("span").textContent=t,this.prompt.classList.remove("hidden")}clearPrompt(){this.prompt.classList.add("hidden")}feedback(t){this.feedbackEl.textContent=t,this.feedbackEl.classList.add("show"),clearTimeout(this.timer),this.timer=setTimeout(()=>this.feedbackEl.classList.remove("show"),1600)}}const Ol={Moru:{avatar:"🐻",wants:{fruit:3},reward:{wood:5},rewardLabel:"🪵 목재 ×5",lines:["오! 과일을 가져왔구나? 목재 좀 나눠줄게!","맛있는 과일 고마워! 좋은 목재를 챙겨 뒀어.","과일 향이 참 좋아! 여기, 벌목한 나무야."],friendLines:["또 선물이야? 정말 친한 친구가 됐네!","네 덕분에 매일이 즐거워. 감사해!","이 섬에서 가장 든든한 친구야!"]},Rumi:{avatar:"🐰",wants:{fruit:2},reward:{fish:3},rewardLabel:"🐟 물고기 ×3",lines:["우와, 과일 선물이야? 물고기를 나눠줄게!","고마워! 해변에서 잡은 생선이야.","과일 주스 만들어 먹을게! 대신 생선 받아!"],friendLines:["너만 보면 기분이 좋아져!","우리 절친이 된 것 같아, 고마워!","최고의 이웃이야. 진심으로!"]},Nori:{avatar:"🐱",wants:{fish:2},reward:{fruit:4},rewardLabel:"🍎 과일 ×4",lines:["물고기? 바로 내가 좋아하는 거! 과일 가져가.","싱싱한 물고기 고마워! 과일 골라 가.","낚시 실력이 대단해! 과일 보답이야."],friendLines:["네 낚시 실력, 매번 놀라워!","같이 낚시하면 정말 즐겁겠다!","우리 이제 낚시 파트너야!"]},Miro:{avatar:"🎵",wants:{fruit:2,wood:1},reward:{bamboo:3},rewardLabel:"🎋 대나무 ×3",lines:["과일과 목재? 악기 만드는 데 딱이야! 대나무 가져가.","영감을 주는 선물이군! 대나무로 보답할게.","고마워, 이걸로 마림바를 만들 거야!"],friendLines:["자네 센스가 참 좋아. 느긋하게 한 곡 들려줄게.","진정한 예술적 교감이야!","이 섬의 뮤즈가 바로 자네군."]},Wolfgang:{avatar:"🐺",wants:{wood:3},reward:{fish:4},rewardLabel:"🐟 물고기 ×4",lines:["목재를 가져왔군. 쓸만하네. 물고기 가져가라.","후후, 좋은 나무야. 잡아 둔 생선이다.","자네 덕에 작업이 수월해졌군. 보답이야."],friendLines:["꽤 마음에 드는 녀석이군. 후후.","내가 누군가를 신뢰하다니… 드문 일이야.","이 섬에서 자네만큼 괜찮은 이웃은 없어."]},Panda:{avatar:"🐼",wants:{bamboo:2},reward:{fruit:3,wood:2},rewardLabel:"🍎 과일 ×3 + 🪵 목재 ×2",lines:["대나무 선물이라니! 과일이랑 목재 드릴게요!","감사해요! 대나무로 멋진 걸 만들 거예요!","대나무 향이 정말 좋아요! 여기, 보답이에요."],friendLines:["이제 우리 대나무 가족이에요!","최고의 이웃이에요, 정말 고마워요!","대나무 숲에서 차 한 잔 해요, 우리 사이니까!"]}};class ux{constructor(){this.el=document.querySelector("#dialogue"),this.text=document.querySelector("#dialogue-text"),this.speaker=document.querySelector("#speaker"),this.giftBtn=document.querySelector("#gift-btn"),this.active=!1,this.timer=null,this.currentNpc=null,this.game=null,this.onGift=null,document.querySelector("#next-dialogue").onclick=()=>this.close()}setGame(t){this.game=t,this.giftBtn&&(this.giftBtn.onclick=()=>this.handleGift())}open(t,e,n){this.active=!0,this.currentNpc=t,this.el.classList.remove("hidden"),this.speaker.textContent=t.toUpperCase(),document.querySelector("#portrait").style.background=`linear-gradient(145deg, ${n}, #f4d887)`,this.text.textContent="",clearInterval(this.timer);let i=0;this.timer=setInterval(()=>{this.text.textContent=e.slice(0,++i),i>=e.length&&clearInterval(this.timer)},27),this.updateGiftButton()}updateGiftButton(){if(!this.giftBtn||!this.game||!this.currentNpc)return;this.el.querySelectorAll(".food-gift-btn").forEach(i=>i.remove());const t=Ol[this.currentNpc];if(t){const i=this.game.hud.canSpend(t.wants);this.giftBtn.classList.remove("hidden"),this.giftBtn.disabled=!i;const s=[];for(const[o,a]of Object.entries(t.wants)){const c={fruit:"🍎",wood:"🪵",fish:"🐟",bamboo:"🎋"};s.push(`${c[o]||o} ×${a}`)}this.giftBtn.innerHTML=i?`🎁 선물하기 (${s.join(" + ")} → ${t.rewardLabel})`:`🎁 재료 부족 (${s.join(" + ")})`}else this.giftBtn.classList.add("hidden");const e=this.game.hud.data.foodInventory||{},n=Object.keys(e).filter(i=>e[i]>0);if(n.length>0){const i=document.querySelector(".dialogue-actions");wh(()=>Promise.resolve().then(()=>Ch),void 0).then(s=>{for(const o of n){const a=s.FOOD_DATA[o],c=document.createElement("button");c.className="food-gift-btn",c.style.marginLeft="8px",c.style.background="#e7a868",c.innerHTML=`🍲 ${a?.name||o} 주기`,c.onclick=()=>this.handleFoodGift(o,a),i.insertBefore(c,document.querySelector("#next-dialogue"))}})}}handleFoodGift(t,e){if(!this.game||!this.currentNpc)return;this.game.hud.data.foodInventory[t]--,this.game.hud.setData();const n=this.game.hud.data;n.npcFriendship=n.npcFriendship??{};const i=(n.npcFriendship[this.currentNpc]??0)+3;n.npcFriendship[this.currentNpc]=i,this.game.hud.save.save(n);const s=this.game.villagers.find(l=>l.name===this.currentNpc);s&&s.eatFood&&s.eatFood(t,this.game);const o=[`우와! ${e?.name}? 정말 맛있겠다! 고마워!`,"내가 제일 좋아하는 음식이야! 잘 먹을게!","냄새가 끝내주는데? 최고의 선물이야!"],a=o[Math.floor(Math.random()*o.length)];this.text.textContent="",clearInterval(this.timer);let c=0;this.timer=setInterval(()=>{this.text.textContent=a.slice(0,++c),c>=a.length&&clearInterval(this.timer)},27),this.game.hud.feedback(`🍔 ${this.currentNpc}에게 ${e?.name} 선물 완료!`),this.updateGiftButton()}handleGift(){if(!this.game||!this.currentNpc)return;const t=Ol[this.currentNpc];if(!t)return;if(!this.game.hud.canSpend(t.wants)){this.game.hud.feedback("❌ 재료가 부족합니다!");return}this.game.hud.spend(t.wants);for(const[o,a]of Object.entries(t.reward))this.game.hud.add(o,a);const e=this.game.hud.data;e.npcFriendship=e.npcFriendship??{};const n=(e.npcFriendship[this.currentNpc]??0)+1;e.npcFriendship[this.currentNpc]=n,this.game.hud.save.save(e);let i;n>=5&&t.friendLines?.length?i=t.friendLines[Math.floor(Math.random()*t.friendLines.length)]:i=t.lines[Math.floor(Math.random()*t.lines.length)],this.text.textContent="",clearInterval(this.timer);let s=0;this.timer=setInterval(()=>{this.text.textContent=i.slice(0,++s),s>=i.length&&clearInterval(this.timer)},27),this.game.hud.feedback(`🎁 ${this.currentNpc}에게 선물 완료! → ${t.rewardLabel}`),this.updateGiftButton()}close(){this.active=!1,this.currentNpc=null,clearInterval(this.timer),this.el.classList.add("hidden"),this.giftBtn&&this.giftBtn.classList.add("hidden")}}const Ur=[{id:"fresh_fruit_juice",name:"Fresh Fruit Juice",ingredients:[{type:"fruit",amount:2}],result:{item:"fresh_fruit_juice",amount:1},effect:{name:"ENERGIZED",description:"Run speed +5%",duration:180,runSpeed:1.05}},{id:"island_fruit_jam",name:"Island Fruit Jam",ingredients:[{type:"fruit",amount:3}],result:{item:"island_fruit_jam",amount:1},effect:{name:"SWEET TOOTH",description:"Run speed +6%",duration:240,runSpeed:1.06}},{id:"grilled_fish",name:"Grilled Fish",ingredients:[{type:"any_fish",amount:1}],result:{item:"grilled_fish",amount:1},effect:{name:"ENERGY",description:"Run speed +5%",duration:300,runSpeed:1.05}},{id:"fish_fruit_skewer",name:"Fish & Fruit Skewer",ingredients:[{type:"any_fish",amount:1},{type:"fruit",amount:1}],result:{item:"fish_fruit_skewer",amount:1},effect:{name:"LUCKY CATCH",description:"Fish bite wait time -10%",duration:300,biteWait:.9}},{id:"cozy_fish_soup",name:"Cozy Fish Soup",ingredients:[{type:"any_fish",amount:2},{type:"fruit",amount:1}],result:{item:"cozy_fish_soup",amount:1},effect:{name:"COZY",description:"Run speed +5% · reaction +10%",duration:300,runSpeed:1.05,reaction:1.1}},{id:"river_breakfast",name:"River Breakfast",ingredients:[{type:"river_fish",amount:1},{type:"fruit",amount:2}],result:{item:"river_breakfast",amount:1},effect:{name:"MORNING ENERGY",description:"Run speed +8%",duration:300,runSpeed:1.08}},{id:"seaside_plate",name:"Seaside Plate",ingredients:[{type:"ocean_fish",amount:1},{type:"fruit",amount:1}],result:{item:"seaside_plate",amount:1},effect:{name:"SEA LUCK",description:"Rare ocean fish chance improves",duration:300,oceanLuck:!0}},{id:"sweet_fruit_plate",name:"Sweet Fruit Plate",ingredients:[{type:"fruit",amount:4}],result:{item:"sweet_fruit_plate",amount:1},effect:{name:"FRUIT RUSH",description:"Run speed +10%",duration:180,runSpeed:1.1}},{id:"fruit_skewer",name:"Fruit Skewer",ingredients:[{type:"fruit",amount:2},{type:"bamboo",amount:1}],result:{item:"fruit_skewer",amount:1},effect:{name:"SNACK",description:"Run speed +3%",duration:120,runSpeed:1.03}}],Rh={grilled_fish:{u:0,v:2/3,x:0,y:0},fresh_fruit_juice:{u:1/3,v:2/3,x:-100,y:0},island_fruit_jam:{u:2/3,v:2/3,x:-200,y:0},fish_fruit_skewer:{u:0,v:1/3,x:0,y:-100},cozy_fish_soup:{u:1/3,v:1/3,x:-100,y:-100},river_breakfast:{u:2/3,v:1/3,x:-200,y:-100},seaside_plate:{u:0,v:0,x:0,y:-200},sweet_fruit_plate:{u:1/3,v:0,x:-100,y:-200},fruit_skewer:{u:2/3,v:0,x:-200,y:-200}},Es=Object.fromEntries(Ur.map(r=>[r.result.item,{name:r.name,effect:r.effect,assetKey:`food_${r.result.item}`,sprite:Rh[r.result.item]}])),Ch=Object.freeze(Object.defineProperty({__proto__:null,COOKING_RECIPES:Ur,FOOD_DATA:Es,FOOD_SPRITE_UV:Rh},Symbol.toStringTag,{value:"Module"}));class dx{constructor(t,e){this.hud=t,this.game=e,this.el=document.querySelector("#inventory-panel"),this.grid=document.querySelector("#inventory-grid"),this.opened=!1,this.hud.onChange=()=>this.opened&&this.render(),this.render()}toggle(){return this.opened=!this.opened,this.el.classList.toggle("hidden",!this.opened),this.render(),this.opened}close(){this.opened=!1,this.el.classList.add("hidden")}eat(t){const e=this.hud.data;if(!e.foodInventory?.[t])return;e.foodInventory[t]--;const n=Es[t].effect;e.activeFoodBuff={...n,remaining:n.duration},this.hud.setData(),this.game.playEatPresentation(t),this.game.player.playAction("nod"),this.game.audio.play("eat"),this.hud.feedback("THAT WAS DELICIOUS!")}placeFurniture(t){this.close();const e=this.game.crafting?.recipes?.[t]??{name:t.replace("_"," ")};this.game.placement?.startPlacement(t,e)}releaseFish(t){const e=this.hud.data,n=On[t];if(!n||(e.fishInventory?.[t]??0)<1)return;e.fishInventory[t]--,e.fish=Math.max(0,(e.fish??0)-1);const i={common:{name:"WATER'S THANKS",description:"Fish bite wait time -10%",duration:120,biteWait:.9},uncommon:{name:"RIVER LUCK",description:"Fish bite wait time -20%",duration:180,biteWait:.8},rare:{name:"GOLDEN TIDE",description:"Run speed +8% · bite wait -30%",duration:300,runSpeed:1.08,biteWait:.7}},s=i[n.rarity]??i.common;e.activeFoodBuff={...s,remaining:s.duration},this.hud.setData(),this.game.player.playAction("wave"),this.game.audio.play("fish_catch"),this.hud.feedback(`${n.name} 방생! ${s.name}`),this.render()}render(){const t=this.hud.data,e=[["WOOD","♢",t.wood??0],["FRUIT","●",t.fruit??0],["BAMBOO","🎋",t.bamboo??0]];Object.entries(t.fishInventory??{}).filter(([,c])=>c).map(([c,l])=>[On[c]?.name??c,"⌁",l]);const n=Object.entries(t.foodInventory??{}).filter(([,c])=>c).map(([c,l])=>{const h=Es[c]?.sprite,u=h?`<i style="background: url(/textures/food_sprites.jpg) ${h.x}% ${h.y}% / 300% 300%; width: 24px; height: 24px; display: inline-block; border-radius: 4px; vertical-align: middle; margin-right: 4px;"></i>`:"<i>🍲</i>";return[Es[c]?.name??c,u,l,c]}),i=Object.entries(t.fishInventory??{}).filter(([,c])=>c).map(([c,l])=>{const h=Ea[c],u=h?`<i style="background: url(/textures/fish_sprites.jpg) ${h.x}% ${h.y}% / 300% 300%; width: 24px; height: 24px; display: inline-block; border-radius: 4px; vertical-align: middle; margin-right: 4px;"></i>`:"<i>🐟</i>";return[On[c]?.name??c,u,l,c]}),s={wooden_chair:"Wooden Chair",bamboo_stool:"Bamboo Stool",bamboo_table:"Bamboo Table",bamboo_lamp:"Bamboo Lamp",bamboo_screen:"Bamboo Screen",bamboo_bed:"Bamboo Bed",bamboo_sofa:"Bamboo Sofa"},o=Object.entries(t.furnitureInventory??{}).filter(([,c])=>c>0).map(([c,l])=>[s[c]??c,"<i>🪑</i>",l,c]),a=(c,l,h=!1,u=!1,d=!1)=>`
      <h3>${c}</h3>
      ${l.length===0?'<p class="empty-slot">None</p>':l.map(([f,g,_,m])=>`
        <div class="slot filled">
          ${g}
          <span>${f}</span>
          <b>x${_}</b>
          ${h&&m?`<button data-eat="${m}">EAT</button>`:""}
          ${u&&m?`<button data-place="${m}">PLACE</button>`:""}
          ${d&&m?`<button data-release="${m}" title="방생하면 희귀도에 따라 낚시 행운 버프를 받아요">RELEASE</button>`:""}
        </div>
      `).join("")}
    `;this.grid.innerHTML=a("RESOURCES",e)+a("FISH · COOK OR RELEASE FOR LUCK",i,!1,!1,!0)+a("FOOD",n,!0)+a("FURNITURE",o,!1,!0),this.grid.querySelectorAll("[data-eat]").forEach(c=>c.addEventListener("click",()=>this.eat(c.dataset.eat))),this.grid.querySelectorAll("[data-place]").forEach(c=>c.addEventListener("click",()=>this.placeFurniture(c.dataset.place))),this.grid.querySelectorAll("[data-release]").forEach(c=>c.addEventListener("click",()=>this.releaseFish(c.dataset.release)))}}class fx{constructor(t){this.game=t,this.panel=document.querySelector("#crafting-panel"),this.openBtn=document.querySelector("#craft-open-btn"),this.closeBtn=document.querySelector("#craft-close-btn"),this.opened=!1,this.isCrafting=!1,this.recipes={wooden_chair:{name:"Wooden Chair",cost:{wood:2,bamboo:1}},bamboo_stool:{name:"Bamboo Stool",cost:{wood:1,bamboo:2}},bamboo_table:{name:"Bamboo Table",cost:{wood:2,bamboo:3}},bamboo_lamp:{name:"Bamboo Lamp",cost:{bamboo:3,wood:2}},bamboo_screen:{name:"Bamboo Screen",cost:{wood:1,bamboo:4}},bamboo_bed:{name:"Bamboo Bed",cost:{bamboo:3,wood:2}},bamboo_sofa:{name:"Bamboo Sofa",cost:{bamboo:2,wood:1}}},this.bindEvents()}bindEvents(){this.openBtn?.addEventListener("click",()=>this.toggle()),this.closeBtn?.addEventListener("click",()=>this.close()),window.addEventListener("keydown",t=>{t.key.toLowerCase()==="c"&&!this.game.dialogue?.active&&!this.game.fishing?.isLocked&&!this.game.cooking?.opened&&!this.game.placement?.active&&this.toggle()})}toggle(){this.isCrafting||(this.opened=!this.opened,this.panel.classList.toggle("hidden",!this.opened),this.openBtn?.classList.toggle("active",this.opened),this.opened&&(this.renderRecipes(),this.game.showTutorialHint("workbench","Collected materials can be crafted into furniture.")))}open(){this.isCrafting||(this.opened=!0,this.panel.classList.remove("hidden"),this.openBtn?.classList.add("active"),this.renderRecipes(),this.game.showTutorialHint("workbench","Collected materials can be crafted into furniture."))}close(){this.isCrafting||(this.opened=!1,this.panel.classList.add("hidden"),this.openBtn?.classList.remove("active"))}renderRecipes(){const t=this.panel.querySelector(".crafting-recipes");t&&(t.innerHTML=Object.entries(this.recipes).map(([e,n])=>{const i=this.game.hud.canSpend(n.cost),s=Object.entries(n.cost).map(([a,c])=>`${a==="wood"?"♢ Wood":"🎋 Bamboo"} x${c}`).join(" · ");return`
        <div class="recipe-card" data-recipe="${e}">
          <div class="recipe-icon">${{wooden_chair:"🪑",bamboo_stool:"🪑",bamboo_table:"🪵",bamboo_lamp:"🎋",bamboo_screen:"🎍",bamboo_bed:"🛏️",bamboo_sofa:"🛋️"}[e]||"🔨"}</div>
          <div class="recipe-info">
            <b>${n.name}</b>
            <span class="recipe-cost">${s}</span>
          </div>
          <button class="craft-btn" data-craft="${e}" ${i?"":"disabled"}>
            ${i?"CRAFT 🔨":"NEED MATERIALS"}
          </button>
        </div>
      `}).join(""),t.querySelectorAll("[data-craft]").forEach(e=>{e.addEventListener("click",()=>{const n=e.dataset.craft;this.craftItem(n)})}))}craftItem(t){if(this.isCrafting)return;const e=this.recipes[t];if(e){if(!this.game.hud.canSpend(e.cost)){const n=Object.entries(e.cost).filter(([i,s])=>(this.game.hud.data[i]??0)<s).map(([i,s])=>`${i.toUpperCase()} ${s-(this.game.hud.data[i]??0)}`).join(" · ");this.game.hud.feedback(`부족한 재료: ${n}`);return}this.isCrafting=!0,this.game.hud.spend(e.cost),this.game.player.playAction("chop"),this.game.audio.play("axe_swing"),this.game.hud.feedback("CRAFTING..."),setTimeout(()=>{this.game.spawnWoodChips(this.game.player.group.position)},300),setTimeout(()=>{this.game.audio.play("cooking_sizzle")},800),setTimeout(()=>{this.isCrafting=!1;const n=this.game.hud.data;n.furnitureInventory=n.furnitureInventory??{},n.furnitureInventory[t]=(n.furnitureInventory[t]??0)+1,this.game.hud.setData(),this.game.audio.play("craft_complete"),this.game.player.playAction("bounce"),this.game.hud.feedback(`${e.name.toUpperCase()} MADE!`),this.close(),setTimeout(()=>{this.game.hud.feedback(`Select ${e.name} in Inventory (TAB) and press PLACE.`)},1200)},1e3)}}}class px{constructor(t){this.game=t,this.el=document.querySelector("#cooking-panel"),this.list=document.querySelector("#cooking-recipes"),this.opened=!1,this.cooking=null,this.render()}open(){this.cooking||(this.opened=!0,this.el.classList.remove("hidden"),this.render(),this.game.showTutorialHint("kitchen","Fresh ingredients can be turned into meals."))}close(){this.cooking||(this.opened=!1,this.el.classList.add("hidden"))}totalFish(t){return Object.entries(this.game.hud.data.fishInventory??{}).reduce((e,[n,i])=>e+(!t||On[n]?.zone===t?i:0),0)}canCook(t){return t.ingredients.every(e=>e.type==="fruit"?(this.game.hud.data.fruit??0)>=e.amount:e.type==="bamboo"?(this.game.hud.data.bamboo??0)>=e.amount:e.type==="any_fish"?this.totalFish()>=e.amount:e.type.endsWith("_fish")?this.totalFish(e.type.replace("_fish",""))>=e.amount:!1)}fishChoices(t){const e=t.ingredients.find(n=>n.type.endsWith("_fish"))?.type.replace("_fish","");return Object.entries(this.game.hud.data.fishInventory??{}).filter(([n,i])=>i>0&&(!e||On[n]?.zone===e))}render(){this.list&&(this.list.innerHTML=Ur.map(t=>{const e=this.canCook(t),n=t.ingredients.map(a=>{const c=this.game.hud.data[a.type]??0;return`<span style="color:${c>=a.amount?"#8cc681":"#e66b6b"}">${a.type} ${c}/${a.amount}</span>`}).join(" "),i=Es[t.result.item]?.sprite,s=i?`background: url(/textures/food_sprites.jpg) ${i.x}% ${i.y}% / 300% 300%; width: 48px; height: 48px; display: inline-block; border-radius: 8px; margin-right: 12px;`:"font-size: 2em;";return`
        <article class="cook-card" style="display:flex; align-items:center;">
          ${i?`<div style="${s}"></div>`:'<div class="cook-icon">🍲</div>'}
          <div class="cook-info">
            <h4>${t.name}</h4>
            <p>${t.effect.name} · ${n}</p>
          </div>
          <button data-cook="${t.id}" ${e?"":"disabled"}>
            ${e?"COOK":"NEED MORE"}
          </button>
        </article>
      `}).join(""),this.list.querySelectorAll("[data-cook]").forEach(t=>{t.addEventListener("click",()=>{const e=Ur.find(i=>i.id===t.dataset.cook);if(!e)return;e.ingredients.some(i=>i.type.includes("fish"))?this.selectFish(e):this.cook(e,null)})}))}selectFish(t){const e=this.fishChoices(t),n=t.ingredients.find(s=>s.type.includes("fish"))?.amount??0;if(e.length===0)return;const i=e.map(([s,o])=>`<button data-fish="${s}">${On[s].name} x${o}</button>`).join("");document.querySelector("#cooking-choice").innerHTML=`<p>Choose fish for ${t.name} (${n} needed)</p>${i}`,document.querySelector("#cooking-choice").querySelectorAll("[data-fish]").forEach(s=>{s.addEventListener("click",()=>this.cook(t,s.dataset.fish))})}cook(t,e){const n=this.game.hud.data,i=t.ingredients.find(s=>s.type.includes("fish"))?.amount??0;if(i>0){if((n.fishInventory?.[e]??0)<i){this.game.hud.feedback(`Need ${i} ${On[e]?.name??"Fish"}`);return}n.fishInventory[e]-=i,n.fish-=i}for(const s of t.ingredients)s.type==="fruit"&&(n.fruit-=s.amount),s.type==="bamboo"&&(n.bamboo-=s.amount);this.cooking={recipe:t,timer:1.2},document.querySelector("#cooking-choice").innerHTML='<p class="cooking-status">MAKING JUICE / MEAL...</p>',this.game.player.playAction("cook"),this.game.interior?.beginCooking(),this.game.audio.play("cooking_sizzle"),this.game.hud.setData()}update(t){if(!this.cooking||(this.cooking.timer-=t,this.cooking.timer>0))return;const e=this.cooking.recipe;this.game.hud.addFood(e.result.item,e.result.amount),this.game.audio.play("food_complete"),this.game.player.playAction("bounce"),this.game.hud.feedback(`${e.name.toUpperCase()} READY!`),this.cooking=null,this.close()}}class mx{constructor(t){this.game=t,this.canvas=document.querySelector("#mini-map-canvas"),this.ctx=this.canvas?.getContext("2d"),this.timer=0}update(t){this.ctx&&(this.timer-=t,!(this.timer>0)&&(this.timer=.08,this.draw()))}draw(){const t=this.canvas,e=this.ctx,n=t.width,i=t.height,s=n/2,o=i/2;if(e.clearRect(0,0,n,i),e.fillStyle="#75cbd8",e.fillRect(0,0,n,i),this.game.interiorOpen){e.fillStyle="#fff8df",e.font="800 13px Nunito",e.textAlign="center",e.fillText("INDOOR",s,o);return}const a=(Math.min(n,i)-14)/(Ts.shore*2),c=(m,p)=>[s+m*a,o+p*a];e.beginPath(),e.arc(s,o,Ts.shore*a,0,Math.PI*2),e.fillStyle="#8acb73",e.fill(),e.lineWidth=4,e.strokeStyle="#f2d293",e.stroke();const l=c(-16.5,-76),h=c(-7.5,Ts.shore);e.fillStyle="#65cbd7",e.fillRect(l[0],l[1],h[0]-l[0],h[1]-l[1]);const u=c(22,20);e.beginPath(),e.arc(u[0],u[1],7.5*a,0,Math.PI*2),e.fillStyle="#65cbd7",e.fill(),[[0,-12],[-30,35],[27,39],[39,25],[9,12],[25,-16],[-18,-24]].forEach(([m,p])=>{const[b,T]=c(m,p);e.fillStyle="#fff4cf",e.fillRect(b-2.5,T-2.5,5,5)}),this.game.villagers.forEach(m=>{if(!m.group.visible)return;const[p,b]=c(m.position.x,m.position.z);e.beginPath(),e.arc(p,b,2.2,0,Math.PI*2),e.fillStyle=m===this.game.miro?"#f6db6c":"#32537b",e.fill()});const d=this.game.player.group.position,[f,g]=c(d.x,d.z),_=this.game.player.group.rotation.y;e.save(),e.translate(f,g),e.rotate(Math.PI-_),e.beginPath(),e.moveTo(0,-7),e.lineTo(5,5),e.lineTo(0,3),e.lineTo(-5,5),e.closePath(),e.fillStyle="#ef6f61",e.fill(),e.lineWidth=1.5,e.strokeStyle="#fff",e.stroke(),e.restore()}}class gx{constructor(){this.scene=new oh,this.scene.background=new yt(9295331),this.scene.fog=new Or(9295331,78,190),this.renderer=new B0({antialias:!0}),this.renderer.setPixelRatio(Math.min(devicePixelRatio,2)),this.renderer.setSize(innerWidth,innerHeight),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=kl,this.renderer.toneMapping=zl,this.renderer.toneMappingExposure=1.05,document.querySelector("#game").append(this.renderer.domElement),this.camera=new Ve(48,innerWidth/innerHeight,.1,300),this.camera.position.set(0,8,10),this.cameraGoal=new E,this.cameraShake=new E,this.clock=new Wd,this.input=new z0,this.assets=new S_,this.audio=new w_,this.hud=new hx(new V0),this.player=new T_,this.player.onStuckRecovery=()=>this.hud.feedback("FOUND A CLEAR PATH"),this.scene.add(this.player.group),this.collision=new Z_,this.interactions=new J_(this.player),this.fishing=new ex(this),this.placement=new sx(this),this.inventory=new dx(this.hud,this),this.crafting=new fx(this),this.cooking=new px(this),this.dialogue=new ux,this.items=[],this.particles=[],this.foodEffects=[],this.villagers=[],this.interiorOpen=!1,this.transitioning=!1,this.fade=document.querySelector("#scene-fade"),this.miroHud=document.querySelector("#marshal-hud"),this.clickTarget=null,this.clickMoveKeys=[],this.clickRaycaster=new tf,this.clickPointer=new It,this.island=new G_(this.scene,this),this.player.setWalkableValidator(t=>this.interiorOpen||this.island.isPlayerWalkable(t)),this.hud.data.picnicComplete&&this.island.completePicnic(),this.interior=new X_(this.scene,this),this.pandaInterior=new q_(this.scene,this),this.dialogue.setGame(this),this.villagerInteriors={};for(const[t,e]of Object.entries(j_))this.villagerInteriors[t]=new Y_(t,e,this.scene,this);this.loadPlacedFurniture(),this.environment=new $_(this),this.hud.onTimeToggle=()=>this.environment.cycleTime(),this.hud.onWeatherToggle=()=>this.environment.toggleWeather(),this.spawnVillagers(),this.miniMap=new mx(this),this.npcConversations=new lx(this),this.running=!1,addEventListener("resize",()=>this.resize()),document.querySelector("#start-button").onclick=()=>this.start(),document.querySelectorAll("[data-tool]").forEach(t=>t.addEventListener("click",()=>this.setTool(t.dataset.tool))),this.bindMovePad(),this.bindClickMove(),this.bindMarshalHUD(),this.bindPlayerHUD()}loadPlacedFurniture(){(this.hud.data.placedFurniture??[]).forEach(e=>{this.placement.spawnPermanentFurniture(e.itemKey,new E(e.x,e.y,e.z),e.rotY??0,e.interior??"island")})}spawnVillagers(){this.miro=new P_(new E(9,0,12),[new E(2,0,12),new E(8,0,27)]),new URLSearchParams(window.location.search).has("testMiro")&&this.runMiroTest(),this.scene.add(this.miro.group),this.miroPreview={active:!1,timer:null},this.villagers.push(this.miro),this.interactions.add(this.miro),this.collision.add(this.miro.position,.5),this.wolfgang=new I_(new E(-18,0,-24),[new E(-12,0,-18),new E(-22,0,-10)]),this.scene.add(this.wolfgang.group),this.villagers.push(this.wolfgang),this.interactions.add(this.wolfgang),this.collision.add(this.wolfgang.position,.52),this.panda=new L_(new E(25.5,0,-15.5),[new E(25,0,-12),new E(20,0,-18),new E(28,0,-10)]),this.scene.add(this.panda.group),this.villagers.push(this.panda),this.interactions.add(this.panda),this.collision.add(this.panda.position,.52);for(const[t,e,n,i,s]of[["Moru",-4,13,11039824,[new E(-7,0,0),new E(-12,0,8)]],["Rumi",7,8,14650523,[new E(2,0,12),new E(8,0,27)]],["Nori",14,13,7574727,[new E(25,0,20),new E(33,0,-5)]]]){const o=new R_(t,new E(e,0,n),i,s);this.scene.add(o.group),this.villagers.push(o),this.interactions.add(o),this.collision.add(o.position,.48)}}setTool(t){if(this.player.isActionLocked)return;this.player.tool=t,this.player.setToolVisual(t),this.hud.setTool(t);const e={hands:"HANDS: shake fruit trees",axe:"AXE: chop tree or bamboo",rod:"ROD: fish beside water"}[t];this.hud.feedback(e),document.activeElement?.blur()}bindMovePad(){document.querySelectorAll("[data-move]").forEach(t=>{const e=t.dataset.move,n=()=>this.input.setVirtual(e,!1);t.addEventListener("pointerdown",i=>{i.preventDefault(),t.setPointerCapture?.(i.pointerId),this.input.setVirtual(e,!0)}),t.addEventListener("pointerup",n),t.addEventListener("pointercancel",n),t.addEventListener("lostpointercapture",n)})}bindClickMove(){this.renderer.domElement.addEventListener("pointerdown",t=>{if(t.button!==0||!this.running||this.transitioning||this.placement.active)return;const e=this.renderer.domElement.getBoundingClientRect();this.clickPointer.set((t.clientX-e.left)/e.width*2-1,-((t.clientY-e.top)/e.height)*2+1),this.clickRaycaster.setFromCamera(this.clickPointer,this.camera);const n=new E;if(this.clickRaycaster.ray.intersectPlane(new Yn(new E(0,1,0),0),n)){if(n.x=le.clamp(n.x,this.player.bounds.minX,this.player.bounds.maxX),n.z=le.clamp(n.z,this.player.bounds.minZ,this.player.bounds.maxZ),!this.interiorOpen&&!this.island.isPlayerWalkable(n)){this.hud.feedback("그곳까지 걸어갈 수 없어요");return}this.clickTarget=n}})}stopClickMove(){this.clickMoveKeys.forEach(t=>this.input.setVirtual(t,!1)),this.clickMoveKeys=[],this.clickTarget=null}updateClickMove(t){if(this.clickMoveKeys.forEach(i=>this.input.setVirtual(i,!1)),this.clickMoveKeys=[],!this.clickTarget)return;if(t||this.input.keys.has("w")||this.input.keys.has("a")||this.input.keys.has("s")||this.input.keys.has("d")){this.stopClickMove();return}const e=this.clickTarget.x-this.player.group.position.x,n=this.clickTarget.z-this.player.group.position.z;if(Math.hypot(e,n)<.32){this.stopClickMove();return}Math.abs(e)>.12&&this.clickMoveKeys.push(e>0?"d":"a"),Math.abs(n)>.12&&this.clickMoveKeys.push(n>0?"s":"w"),this.clickMoveKeys.forEach(i=>this.input.setVirtual(i,!0))}setMiroHudVisible(t){this.miroHud.classList.toggle("hidden",!t)}bindPlayerHUD(){document.querySelectorAll("[data-player-action]").forEach(t=>{t.addEventListener("click",()=>{if(t.blur(),this.player.isActionLocked)return;const e=t.dataset.playerAction;this.player.playAction(e);const n={wave:"👋 인사",sit:"🪑 앉기",think:"🤔 생각",surprise:"❗ 놀람",sing:"🎶 노래",coffee:"☕ 커피"};this.hud.feedback(`✦ Lumo: ${n[e]||e}`)})})}bindMarshalHUD(){document.querySelectorAll("[data-marshal-action]").forEach(t=>{t.addEventListener("click",()=>{if(t.blur(),this.transitioning)return;const e=t.dataset.marshalAction;this.previewMiroAction(e);const n={sing:"🎶 노래하기",smug_pose:"✨ 느끼한 포즈",coffee:"☕ 커피 마시기",think:"🤔 생각하기",wave:"👋 손 흔들기",sit:"🪑 앉기",surprise:"❗ 놀람"};this.hud.feedback(`✦ Miro: ${n[e]||e}`)})})}previewMiroAction(t){const e=this.miroPreview;e.active=!0,this.miro.previewActive=!0,this.miro.playAction(t,3.2),clearTimeout(e.timer),e.timer=setTimeout(()=>this.endMiroPreview(),3300)}endMiroPreview(){const t=this.miroPreview;t?.active&&(this.miro.previewActive=!1,this.miro.playAction("idle",0),t.active=!1,t.timer=null)}runMiroTest(){const t=["sing","smug_pose","coffee","think","wave","sit","surprise"];let e=0;const n=()=>{if(e>=t.length)return;const i=t[e];this.miro.playAction(i,4.5),this.hud.feedback(`✦ Miro Test: ${i}`),e++,setTimeout(n,5e3)};n()}start(){document.querySelector("#start-screen").classList.add("leaving"),setTimeout(()=>document.querySelector("#start-screen").remove(),700),document.querySelector("#hud").classList.remove("hidden"),this.setMiroHudVisible(!0),this.setTool("hands"),this.running=!0,this.loop()}transition(t,e){this.transitioning||(this.transitioning=!0,this.fade.classList.add("active"),setTimeout(()=>{t(),this.hud.feedback(e),this.fade.classList.remove("active"),setTimeout(()=>this.transitioning=!1,320)},310))}enterInterior(){this.interiorOpen||this.transition(()=>{this.interiorOpen=!0,this.interior.enter(),this.player.group.position.set(200,0,4.3),this.player.velocity.set(0,0,0),this.player.setBounds(191,209,-7,7),this.setMiroHudVisible(!1)},"WELCOME HOME")}exitInterior(){this.interiorOpen&&this.transition(()=>{this.interiorOpen=!1,this.interior.leave(),this.player.group.position.set(0,0,-16.5),this.player.velocity.set(0,0,0),this.player.setBounds(-74,74,-74,74),this.setMiroHudVisible(!0)},"BACK TO THE ISLAND")}enterPandaInterior(){this.interiorOpen||this.transition(()=>{this.interiorOpen="panda",this.pandaInterior.enter(),this.player.group.position.set(300,0,4.3),this.player.velocity.set(0,0,0),this.player.setBounds(291,309,-7,7),this.setMiroHudVisible(!1)},"WELCOME TO PANDA'S BAMBOO HOUSE 🎋")}exitPandaInterior(){this.interiorOpen&&this.transition(()=>{this.interiorOpen=!1,this.pandaInterior.leave(),this.player.group.position.set(25.5,0,-16),this.player.velocity.set(0,0,0),this.player.setBounds(-74,74,-74,74),this.setMiroHudVisible(!0)},"BACK TO THE ISLAND")}enterVillagerInterior(t){if(this.interiorOpen)return;const e=this.villagerInteriors[t];e&&this.transition(()=>{this.interiorOpen=t,e.enter(),this.player.group.position.set(e.offsetX,0,4.3),this.player.velocity.set(0,0,0),this.player.setBounds(e.offsetX-9,e.offsetX+9,-7,7),this.setMiroHudVisible(!1)},`WELCOME TO ${e.config.title.toUpperCase()}`)}exitVillagerInterior(t){if(!this.interiorOpen)return;const e=this.villagerInteriors[t];if(!e)return;const n=e.config.doorPosOnIsland;this.transition(()=>{this.interiorOpen=!1,e.leave(),this.player.group.position.copy(n),this.player.velocity.set(0,0,0),this.player.setBounds(-74,74,-74,74),this.setMiroHudVisible(!0)},"BACK TO THE ISLAND")}addFruit(t){this.scene.add(t.group),this.items.push(t)}addWood(t){const e=new Ll({type:"wood",position:t,onPickup:()=>this.hud.add("wood")});this.scene.add(e.group),this.items.push(e)}addBamboo(t){const e=new Ll({type:"bamboo",position:t,onPickup:()=>this.hud.add("bamboo")});this.scene.add(e.group),this.items.push(e)}recoverPlayer(){this.dialogue.close(),this.inventory.close(),this.crafting.close(),this.cooking.close(),this.placement.active&&this.placement.cancelPlacement(),this.fishing.state!=="IDLE"&&this.fishing.clear(),this.transitioning=!1,this.fade.classList.remove("active"),this.player.action=null,this.player.actionTime=0,this.player.velocity.set(0,0,0),this.player.group.position.set(0,0,12),this.player.setBounds(-74,74,-74,74),this.hud.feedback("BACK TO THE ISLAND PATH")}playEatPresentation(t){const e=t.includes("soup")?15775068:t.includes("skewer")?14647384:16045453,n=new U(new Rt(.18,10,8),new Qt({color:e,emissive:e,emissiveIntensity:.15})),i=this.player.group.position;n.position.set(i.x+.45,1.1,i.z+.35),n.castShadow=!0,this.scene.add(n),this.foodEffects.push({mesh:n,age:0,maxAge:.46})}showTutorialHint(t,e){this.hud.showTutorialHint(t,e)}triggerCameraImpulse(t=.2){this.cameraShake.set((Math.random()-.5)*t,Math.random()*t,(Math.random()-.5)*t)}spawnWoodChips(t){const e=new Ie({color:13145693});for(let n=0;n<5;n++){const i=new U(new Q(.08,.08,.08),e);i.position.copy(t).add(new E((Math.random()-.5)*.4,1.2+Math.random()*.4,(Math.random()-.5)*.4)),this.scene.add(i),this.particles.push({mesh:i,vel:new E((Math.random()-.5)*2,2.5+Math.random()*1.5,(Math.random()-.5)*2),age:0,maxAge:.45})}}spawnFallParticles(t){const e=new Ie({color:5019750});for(let n=0;n<8;n++){const i=new U(new _i(.12,0),e);i.position.copy(t).add(new E((Math.random()-.5)*1.5,.2,(Math.random()-.5)*1.5)),this.scene.add(i),this.particles.push({mesh:i,vel:new E((Math.random()-.5)*3,1.5+Math.random(),(Math.random()-.5)*3),age:0,maxAge:.6})}}update(t){this.input.pressed("r")&&this.recoverPlayer(),this.input.pressed("e")&&this.dialogue.active&&this.dialogue.close(),this.input.pressed("tab")&&!this.fishing.isLocked&&!this.cooking.opened&&!this.placement.active&&!this.player.isActionLocked&&this.inventory.toggle(),this.input.pressed("escape")&&(this.placement.active?this.placement.cancelPlacement():(this.dialogue.close(),this.inventory.close(),this.cooking.close(),this.crafting.close()));const e=this.fishing.isLocked||this.placement.active||!!this.cooking.cooking||this.transitioning,n=e||this.dialogue.active||this.inventory.opened||this.cooking.opened||this.crafting.opened;this.updateClickMove(e),this.player.foodBuffMultiplier=this.hud.data.activeFoodBuff?.runSpeed??1,this.player.update(t,this.input,this.collision,e),n||(this.input.pressed("1")&&this.setTool("hands"),this.input.pressed("2")&&this.setTool("axe"),this.input.pressed("3")&&this.setTool("rod"));const i=this.interactions.update();i?this.hud.promptFor(i.label(this.player.tool,this.player.group.position)):this.hud.clearPrompt(),i&&this.villagers.includes(i)&&!n&&this.fishing.state==="IDLE"&&this.player.group.position.distanceToSquared(i.position)<2.5&&this.interactions.interact(this),this.input.pressed("e")&&!n&&this.fishing.state==="IDLE"&&!this.cooking.opened&&!this.crafting.opened&&this.interactions.interact(this),this.input.pressed("t")&&this.environment.cycleTime(),this.input.pressed("y")&&this.environment.toggleWeather(),this.fishing.update(t,this.input),this.placement.update(t,this.input),this.cooking.update(t),this.interior.update(t),this.hud.updateBuff(t),this.island.update(t),this.environment.update(t),this.miniMap.update(t),this.scene.traverse(s=>{if((s.name==="lampLight"||s.name==="streetLampLight")&&s.isPointLight){const o=s.name==="streetLampLight"?3.2:2.4;s.intensity=le.lerp(s.intensity,this.environment.isNight?o:0,t*3)}s.name==="streetLampBulb"&&s.isMesh&&(s.material.emissiveIntensity=le.lerp(s.material.emissiveIntensity,this.environment.isNight?1.8:0,t*3))}),this.interiorOpen?this.miroPreview.active&&this.miro.updatePreview(t):this.villagers.forEach(s=>s.update(t,this)),this.npcConversations.update(t),this.items.forEach(s=>s.active&&s.update(t,this.player)),this.foodEffects.forEach(s=>{s.age+=t;const o=this.player.group.position;s.mesh.position.lerp(new E(o.x,o.y+1.9,o.z+.15),Math.min(1,t*12)),s.mesh.scale.setScalar(Math.max(.02,1-s.age/s.maxAge))}),this.foodEffects=this.foodEffects.filter(s=>s.age<s.maxAge?!0:(s.mesh.removeFromParent(),s.mesh.material.dispose(),s.mesh.geometry.dispose(),!1)),this.particles.forEach(s=>{s.age+=t,s.mesh.position.addScaledVector(s.vel,t),s.vel.y-=9.8*t,s.mesh.position.y<.05&&(s.mesh.position.y=.05),s.mesh.scale.setScalar(Math.max(.01,1-s.age/s.maxAge))}),this.particles=this.particles.filter(s=>s.age>=s.maxAge?(s.mesh.removeFromParent(),s.mesh.material.dispose(),s.mesh.geometry.dispose(),!1):!0),this.cameraShake.lerp(new E(0,0,0),t*10),this.cameraGoal.copy(this.player.group.position).add(new E(0,this.interiorOpen?8.3:7.1,this.interiorOpen?10.7:9.4)).add(this.cameraShake),this.camera.position.lerp(this.cameraGoal,Math.min(1,t*3.4)),this.camera.lookAt(this.player.group.position.x,1,this.player.group.position.z-1)}loop(){if(!this.running)return;const t=Math.min(this.clock.getDelta(),.05);try{this.update(t),this.renderer.render(this.scene,this.camera)}catch(e){console.error("[Willowwake] recovered game-loop error:",e),this.player.action=null,this.player.actionTime=0,this.player.velocity.set(0,0,0),this.hud.feedback("WORLD HICCUP RECOVERED — YOU CAN KEEP WALKING")}finally{this.input.endFrame(),requestAnimationFrame(()=>this.loop())}}resize(){this.camera.aspect=innerWidth/innerHeight,this.camera.updateProjectionMatrix(),this.renderer.setSize(innerWidth,innerHeight)}}new gx;
