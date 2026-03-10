let monthlyBudget = 1000;

let food = 180;
let rent = 550;
let hobby = 120;

let totalSpent = food + rent + hobby;

let foodPercent = (food / monthlyBudget) * 100;
let rentPercent = (rent / monthlyBudget) * 100;
let hobbyPercent = (hobby / monthlyBudget) * 100;

console.log(`Monthly Budget: $${monthlyBudget}`);
console.log("---------------------------");

console.log(`Food: $${food} (${foodPercent.toFixed(1)}%)`);
console.log(`Rent: $${rent} (${rentPercent.toFixed(1)}%)`);
console.log(`Hobby: $${hobby} (${hobbyPercent.toFixed(1)}%)`);

console.log("---------------------------");
console.log(`Total Spent: $${totalSpent}`);