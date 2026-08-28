export const COOKING_RECIPES = [
  { id: 'fresh_fruit_juice', name: 'Fresh Fruit Juice', ingredients: [{ type: 'fruit', amount: 2 }], result: { item: 'fresh_fruit_juice', amount: 1 }, effect: { name: 'ENERGIZED', description: 'Run speed +5%', duration: 180, runSpeed: 1.05 } },
  { id: 'grilled_fish', name: 'Grilled Fish', ingredients: [{ type: 'any_fish', amount: 1 }], result: { item: 'grilled_fish', amount: 1 }, effect: { name: 'ENERGY', description: 'Run speed +5%', duration: 300, runSpeed: 1.05 } },
  { id: 'island_fish_skewer', name: 'Island Fish Skewer', ingredients: [{ type: 'any_fish', amount: 1 }, { type: 'fruit', amount: 1 }, { type: 'bamboo', amount: 1 }], result: { item: 'island_fish_skewer', amount: 1 }, effect: { name: 'ISLAND POWER', description: 'Run speed +8%', duration: 300, runSpeed: 1.08 } },
  { id: 'fish_fruit_skewer', name: 'Fish & Fruit Skewer', ingredients: [{ type: 'any_fish', amount: 1 }, { type: 'fruit', amount: 1 }], result: { item: 'fish_fruit_skewer', amount: 1 }, effect: { name: 'LUCKY CATCH', description: 'Fish bite wait time -10%', duration: 300, biteWait: .9 } },
  { id: 'cozy_fish_soup', name: 'Cozy Fish Soup', ingredients: [{ type: 'any_fish', amount: 2 }, { type: 'fruit', amount: 1 }], result: { item: 'cozy_fish_soup', amount: 1 }, effect: { name: 'COZY', description: 'Run speed +5% · reaction +10%', duration: 300, runSpeed: 1.05, reaction: 1.1 } },
  { id: 'river_breakfast', name: 'River Breakfast', ingredients: [{ type: 'river_fish', amount: 1 }, { type: 'fruit', amount: 2 }], result: { item: 'river_breakfast', amount: 1 }, effect: { name: 'MORNING ENERGY', description: 'Run speed +8%', duration: 300, runSpeed: 1.08 } },
  { id: 'seaside_plate', name: 'Seaside Plate', ingredients: [{ type: 'ocean_fish', amount: 1 }, { type: 'fruit', amount: 1 }], result: { item: 'seaside_plate', amount: 1 }, effect: { name: 'SEA LUCK', description: 'Rare ocean fish chance improves', duration: 300, oceanLuck: true } }
];

export const FOOD_DATA = Object.fromEntries(COOKING_RECIPES.map(recipe => [recipe.result.item, { name: recipe.name, effect: recipe.effect, assetKey: `food_${recipe.result.item}` }]));

