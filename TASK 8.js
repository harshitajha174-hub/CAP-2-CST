const menu = [
  { itemId: 101, itemName: "Paneer Tikka", price: 250, isAvailable: true },
  { itemId: 102, itemName: "Masala Dosa", price: 120, isAvailable: true },
  { itemId: 103, itemName: "Veg Biryani", price: 180, isAvailable: true },
  { itemId: 104, itemName: "Butter Naan", price: 50, isAvailable: false },
  { itemId: 105, itemName: "Chole Bhature", price: 150, isAvailable: true }
];

let restaurantName = "Spice Garden";
let taxRate = 0.05;
let isRestaurantOpen = true;
let couponApplied = null;
let specialInstructions;
let restaurantInfo = { city: "Chandigarh", rating: 4.5 };
let categories = ["Starters", "Main Course", "Breads"];

console.log("2. Data Types:", typeof restaurantName, typeof taxRate, typeof isRestaurantOpen, couponApplied, typeof specialInstructions, typeof restaurantInfo, Array.isArray(categories));

const foundItem = menu.find(item => item.itemId === 103);
console.log("5. Found Item (ID 103):", foundItem);

const itemNames = menu.map(item => item.itemName);
console.log("6. All Food Item Names:", itemNames);

const budgetItems = menu.filter(item => item.price < 200);
console.log("7. Items Below ₹200:", budgetItems);

console.log("8. Available Food Items:");
menu.forEach(item => {
  if (item.isAvailable) {
    console.log(`   ${item.itemName}: ₹${item.price}`);
  }
});

const totalMenuValue = menu.reduce((total, item) => total + item.price, 0);
console.log("9. Total Value of Menu:", totalMenuValue);

let customerName = prompt("Enter your name:");
let selectedItemId = Number(prompt("Enter Item ID to order (101 - 105):"));
let quantity = Number(prompt("Enter the quantity:"));
let isMember = confirm("Are you a registered member of the restaurant?");

const orderedItem = menu.find(item => item.itemId === selectedItemId) || menu[0];

let totalAmount = 0;
totalAmount += orderedItem.price * quantity;

let isEligibleForMemberDiscount = isMember && totalAmount >= 500;
let isEligibleForRegularDiscount = !isMember && totalAmount >= 500;

let discountRate = isEligibleForMemberDiscount ? 0.15 : (isEligibleForRegularDiscount ? 0.05 : 0);
let discountAmount = totalAmount * discountRate;
let finalPayableAmount = totalAmount - discountAmount;

alert(
  `--- Final Billing Summary ---\n` +
  `Customer Name: ${customerName}\n` +
  `Selected Item: ${orderedItem.itemName} (₹${orderedItem.price})\n` +
  `Quantity: ${quantity}\n` +
  `Total Amount: ₹${totalAmount}\n` +
  `Discount Received: ₹${discountAmount}\n` +
  `Final Payable Amount: ₹${finalPayableAmount}`
);
