export const FISH_DATA = {
  creek_minnow: { name: 'Creek Minnow', description: 'A tiny fish from the quiet river.', zone: 'river', rarity: 'common', biteDifficulty: 1, cookable: true, sellPrice: 35, assetKey: 'fish_creek_minnow', color: 0x8bc4d1 },
  silver_darter: { name: 'Silver Darter', description: 'A quick silver flash in clear water.', zone: 'river', rarity: 'uncommon', biteDifficulty: .85, cookable: true, sellPrice: 60, assetKey: 'fish_silver_darter', color: 0xd9e7ea },
  river_sprig: { name: 'River Sprig', description: 'A gentle river fish with a leafy tail.', zone: 'river', rarity: 'rare', biteDifficulty: .7, cookable: true, sellPrice: 110, assetKey: 'fish_river_sprig', color: 0xbba3e0 },
  moss_carp: { name: 'Moss Carp', description: 'A calm pond dweller with mossy scales.', zone: 'pond', rarity: 'common', biteDifficulty: 1, cookable: true, sellPrice: 35, assetKey: 'fish_moss_carp', color: 0x90bd8e },
  golden_pondling: { name: 'Golden Pondling', description: 'A warm glint beneath the lily pads.', zone: 'pond', rarity: 'uncommon', biteDifficulty: .85, cookable: true, sellPrice: 60, assetKey: 'fish_golden_pondling', color: 0xf0bf68 },
  roundfin: { name: 'Roundfin', description: 'A round little swimmer from the pond.', zone: 'pond', rarity: 'rare', biteDifficulty: .7, cookable: true, sellPrice: 110, assetKey: 'fish_roundfin', color: 0xeaa0b6 },
  bluefinlet: { name: 'Bluefinlet', description: 'A lively little fish from open water.', zone: 'ocean', rarity: 'common', biteDifficulty: 1, cookable: true, sellPrice: 35, assetKey: 'fish_bluefinlet', color: 0x74cbd2 },
  coastal_bream: { name: 'Coastal Bream', description: 'A bright fish from the island shore.', zone: 'ocean', rarity: 'uncommon', biteDifficulty: .85, cookable: true, sellPrice: 60, assetKey: 'fish_coastal_bream', color: 0xf29b75 },
  moon_mackerel: { name: 'Moon Mackerel', description: 'A rare sea fish with a moonlit sheen.', zone: 'ocean', rarity: 'rare', biteDifficulty: .7, cookable: true, sellPrice: 110, assetKey: 'fish_moon_mackerel', color: 0xdec773 }
};

Object.entries(FISH_DATA).forEach(([id, fish]) => { fish.id = id; });
export const FISH_BY_ZONE = Object.values(FISH_DATA).reduce((zones, fish) => { (zones[fish.zone] ??= []).push(fish); return zones; }, {});
export const RARITY_WEIGHTS = { common: 65, uncommon: 28, rare: 7 };
export const pickFish = zone => { let roll = Math.random() * 100; for (const fish of FISH_BY_ZONE[zone] ?? FISH_BY_ZONE.river) { roll -= RARITY_WEIGHTS[fish.rarity]; if (roll <= 0) return fish; } return (FISH_BY_ZONE[zone] ?? FISH_BY_ZONE.river)[0]; };
