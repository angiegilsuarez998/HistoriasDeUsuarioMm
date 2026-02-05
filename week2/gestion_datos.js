// ========================================
// Data Management with Objects, Sets, and Maps
// File: gestion_datos.js
// ========================================

// This object stores all products using their id as the key.
const products = {
    1: { id: 1, name: "Laptop", price: 1200 },
    2: { id: 2, name: "Headphones", price: 150 },
    3: { id: 3, name: "Keyboard", price: 80 }
};

// This function checks if a product has valid data.
function isValidProduct(product) {
    return (
        product &&
        typeof product.id === "number" &&
        typeof product.name === "string" &&
        product.name.trim() !== "" &&
        typeof product.price === "number" &&
        product.price > 0
    );
}

// Validate all products before working with them.
for (let key in products) {
    if (!isValidProduct(products[key])) {
        console.error("Invalid product data found:", products[key]);
    }
}

// ----------------------------------------
// TASK 2: Working with Set
// ----------------------------------------

// This Set is created from an array that contains duplicate numbers.
const numbersSet = new Set([1, 2, 3, 3, 4, 5, 5, 6]);

// Show how duplicates are removed automatically.
console.log("Initial Set (no duplicates):", numbersSet);

// Add a new number to the Set.
numbersSet.add(7);

// Check if a specific number exists in the Set.
console.log("Set has 3:", numbersSet.has(3));

// Remove a number from the Set.
numbersSet.delete(2);

// Iterate through the Set using for...of.
for (const value of numbersSet) {
    console.log("Set value:", value);
}

// ----------------------------------------
// TASK 3: Working with Map
// ----------------------------------------

// This Map links a product category to the product name.
const categoryMap = new Map();

categoryMap.set("Technology", "Laptop");
categoryMap.set("Audio", "Headphones");
categoryMap.set("Accessories", "Keyboard");

// ----------------------------------------
// TASK 4: Iterating through data
// ----------------------------------------

// Using for...in to list object properties and values.
for (let key in products) {
    console.log("Product key:", key, "Value:", products[key]);
}

// Using Object methods to access object data.
console.log("Product keys:", Object.keys(products));
console.log("Product values:", Object.values(products));
console.log("Product entries:", Object.entries(products));

// Using forEach to iterate through the Map.
categoryMap.forEach((value, key) => {
    console.log("Category:", key, "Product:", value);
});

// ----------------------------------------
// TASK 5: Final test outputs
// ----------------------------------------

console.log("Complete product list:", products);
console.log("Unique numbers from Set:", numbersSet);
console.log("Category Map:", categoryMap);
