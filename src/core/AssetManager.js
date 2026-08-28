import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
// Models are optional. Every entity calls `getOrFallback`, so empty public/models is valid.
export class AssetManager { constructor(){this.loader=new GLTFLoader();this.models=new Map();} async load(key,url){try{const gltf=await this.loader.loadAsync(url);this.models.set(key,gltf.scene);return gltf.scene;}catch{return null;}} getOrFallback(key,fallback){return this.models.has(key)?this.models.get(key).clone(true):fallback();} }
