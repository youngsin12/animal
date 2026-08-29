export const COOKING_RECIPES = [
  { id: 'fresh_fruit_juice', name: 'Fresh Fruit Juice', ingredients: [{ type: 'fruit', amount: 2 }], result: { item: 'fresh_fruit_juice', amount: 1 }, effect: { name: 'ENERGIZED', description: 'Run speed +5%', duration: 180, runSpeed: 1.05 } },
  { id: 'island_fruit_jam', name: 'Island Fruit Jam', ingredients: [{ type: 'fruit', amount: 3 }], result: { item: 'island_fruit_jam', amount: 1 }, effect: { name: 'SWEET TOOTH', description: 'Run speed +6%', duration: 240, runSpeed: 1.06 } },
  { id: 'grilled_fish', name: 'Grilled Fish', ingredients: [{ type: 'any_fish', amount: 1 }], result: { item: 'grilled_fish', amount: 1 }, effect: { name: 'ENERGY', description: 'Run speed +5%', duration: 300, runSpeed: 1.05 } },
  { id: 'fish_fruit_skewer', name: 'Fish & Fruit Skewer', ingredients: [{ type: 'any_fish', amount: 1 }, { type: 'fruit', amount: 1 }], result: { item: 'fish_fruit_skewer', amount: 1 }, effect: { name: 'LUCKY CATCH', description: 'Fish bite wait time -10%', duration: 300, biteWait: .9 } },
  { id: 'cozy_fish_soup', name: 'Cozy Fish Soup', ingredients: [{ type: 'any_fish', amount: 2 }, { type: 'fruit', amount: 1 }], result: { item: 'cozy_fish_soup', amount: 1 }, effect: { name: 'COZY', description: 'Run speed +5% · reaction +10%', duration: 300, runSpeed: 1.05, reaction: 1.1 } },
  { id: 'river_breakfast', name: 'River Breakfast', ingredients: [{ type: 'river_fish', amount: 1 }, { type: 'fruit', amount: 2 }], result: { item: 'river_breakfast', amount: 1 }, effect: { name: 'MORNING ENERGY', description: 'Run speed +8%', duration: 300, runSpeed: 1.08 } },
  { id: 'seaside_plate', name: 'Seaside Plate', ingredients: [{ type: 'ocean_fish', amount: 1 }, { type: 'fruit', amount: 1 }], result: { item: 'seaside_plate', amount: 1 }, effect: { name: 'SEA LUCK', description: 'Rare ocean fish chance improves', duration: 300, oceanLuck: true } },
  { id: 'sweet_fruit_plate', name: 'Sweet Fruit Plate', ingredients: [{ type: 'fruit', amount: 4 }], result: { item: 'sweet_fruit_plate', amount: 1 }, effect: { name: 'FRUIT RUSH', description: 'Run speed +10%', duration: 180, runSpeed: 1.1 } },
  { id: 'fruit_skewer', name: 'Fruit Skewer', ingredients: [{ type: 'fruit', amount: 2 }, { type: 'bamboo', amount: 1 }], result: { item: 'fruit_skewer', amount: 1 }, effect: { name: 'SNACK', description: 'Run speed +3%', duration: 120, runSpeed: 1.03 } }
];

export const FOOD_SPRITE_UV = {
  grilled_fish: { u: 0, v: 2/3, x: 0, y: 0 },
  fresh_fruit_juice: { u: 1/3, v: 2/3, x: -100, y: 0 },
  island_fruit_jam: { u: 2/3, v: 2/3, x: -200, y: 0 },
  fish_fruit_skewer: { u: 0, v: 1/3, x: 0, y: -100 },
  cozy_fish_soup: { u: 1/3, v: 1/3, x: -100, y: -100 },
  river_breakfast: { u: 2/3, v: 1/3, x: -200, y: -100 },
  seaside_plate: { u: 0, v: 0, x: 0, y: -200 },
  sweet_fruit_plate: { u: 1/3, v: 0, x: -100, y: -200 },
  fruit_skewer: { u: 2/3, v: 0, x: -200, y: -200 }
};

export const FOOD_DATA = Object.fromEntries(COOKING_RECIPES.map(recipe => [recipe.result.item, { name: recipe.name, effect: recipe.effect, assetKey: `food_${recipe.result.item}`, sprite: FOOD_SPRITE_UV[recipe.result.item] }]));

