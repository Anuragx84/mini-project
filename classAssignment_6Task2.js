let total = 850;
let discount = Math.floor(Math.random() * 11) + 5;

let savedAmount = (total * discount) / 100;
let finalExpense = total - savedAmount;

console.log(`Original Total: $${total}`);
console.log(`Random Discount: ${discount}%`);
console.log(`Amount Saved: $${savedAmount.toFixed(2)}`);
console.log(`Final Adjusted Expense: $${finalExpense.toFixed(2)}`);