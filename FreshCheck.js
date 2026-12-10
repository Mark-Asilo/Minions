const pantryItems = [
  { id: 1, name: "Chicken Breast", category: "Perishable", daysLeft: 1, estimatedCost: 185, shared: true },
  { id: 2, name: "Jasmine Rice (5kg)", category: "Staple", daysLeft: 180, estimatedCost: 260, shared: true },
  { id: 3, name: "Fresh Milk", category: "Perishable", daysLeft: 2, estimatedCost: 110, shared: true },
  { id: 4, name: "Soy Sauce", category: "Staple", daysLeft: 120, estimatedCost: 65, shared: false },
  { id: 5, name: "Spinach Bunch", category: "Perishable", daysLeft: 1, estimatedCost: 55, shared: true },
];

const itemLabels = pantryItems.map(
  (item) => `${item.name} [${item.category}]`
);
console.log("1. Pantry items logged:", itemLabels);

const expiringSoon = pantryItems
  .filter((item) => item.category === "Perishable" && item.daysLeft <= 2)
  .map((item) => `${item.name} (${item.daysLeft}d left)`);
console.log("2. Expiring soon (use for recipes first):", expiringSoon);

const atRiskValue = pantryItems
  .filter((item) => item.category === "Perishable" && item.daysLeft <= 2)
  .reduce((sum, item) => sum + item.estimatedCost, 0);
console.log("3. Total value at risk of spoilage:", atRiskValue);