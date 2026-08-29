const KEY='willowwake-inventory-v1';
const defaults = { wood:0, fruit:0, fish:0, bamboo:0, fishLog:{}, fishInventory:{}, foodInventory:{}, furnitureInventory:{}, placedFurniture:[], activeFoodBuff:null, firstFishTutorialSeen:false, firstCookTutorialSeen:false, firstEatTutorialSeen:false, picnicComplete:false, playerPosition:null, treeStates:{} };
export class SaveManager { load(){try{return {...defaults,...JSON.parse(localStorage.getItem(KEY))}}catch{return {...defaults}}} save(data){try{localStorage.setItem(KEY,JSON.stringify(data));}catch{/* safe default on unavailable storage */}} }
