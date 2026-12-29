// DAY 23: JAVASCRIPT FUNCTIONS

// ===================================
// 1. GREETING FUNCTION
// ===================================

// Create a function with a parameter
function greet(name) {
    return `Hello, ${name}! Welcome to JavaScript.`;
}

// Call the function with different names
console.log("===== GREETING FUNCTION =====");

console.log(greet("Uzoge Charles Kesena"));
console.log(greet("Ada"));
console.log(greet("John"));


// ===================================
// 2. ADDITION FUNCTION
// ===================================

// Create a function that adds two numbers
function add(a, b) {
    return a + b;
}

// Store the returned result
console.log("===== ADDITION FUNCTION =====");

const sum = add(20, 30);

console.log("The sum is:", sum);


// ===================================
// 3. DISCOUNT CALCULATOR
// ===================================

// Calculate the discounted price
function calculateDiscount(price, percent) {
    const discount = (price * percent) / 100;

    return price - discount;
}

console.log("===== DISCOUNT CALCULATOR =====");

const finalPrice = calculateDiscount(5000, 10);

console.log("Original price: ₦5000");
console.log("Discount: 10%");
console.log("Final price: ₦", finalPrice);


// ===================================
// 4. ADULT ELIGIBILITY CHECKER
// ===================================

// Return true or false depending on age
function isAdult(age) {
    return age >= 18;
}

console.log("===== ADULT CHECKER =====");

const myAge = 25;

if (isAdult(myAge)) {
    console.log("You are an adult.");
} else {
    console.log("You are not yet an adult.");
}

console.log("Is someone aged 17 an adult?", isAdult(17));
console.log("Is someone aged 20 an adult?", isAdult(20));


// ===================================
// 5. ARROW FUNCTION
// ===================================

// Rewrite addition as an arrow function
const arrowAdd = (a, b) => a + b;

console.log("===== ARROW FUNCTION =====");

console.log("Arrow function result:", arrowAdd(15, 25));


// ===================================
// 6. DEFAULT PARAMETER
// ===================================

// Give the name parameter a default value
function welcome(name = "friend") {
    return `Hello, ${name}! Nice to meet you.`;
}

console.log("===== DEFAULT PARAMETER =====");

console.log(welcome("Charles"));
console.log(welcome());


// ===================================
// 7. FUNCTION SCOPE
// ===================================

// A variable created inside a function
// cannot normally be accessed outside it.

function showMessage() {
    const secretMessage = "I am inside the function.";

    console.log(secretMessage);
}

console.log("===== FUNCTION SCOPE =====");

showMessage();

// Demonstrate the error safely
try {
    console.log(secretMessage);
} catch (error) {
    console.error("Scope error:", error.message);
}


// ===================================
// 8. FINAL SUCCESS MESSAGE
// ===================================

document.getElementById("status").textContent =
    "Day 23 JavaScript functions completed successfully!";

console.log("Day 23 task completed!");