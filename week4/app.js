// ========================================
// Mini Web App with DOM, Local Storage, and Fetch API
// File: app.js
// ========================================

// Select DOM elements
const nameInput = document.getElementById("nameInput");
const priceInput = document.getElementById("priceInput");
const addButton = document.getElementById("addBtn");
const syncButton = document.getElementById("syncBtn");
const productList = document.getElementById("productList");

// Global array to store products
let products = [];

// Load products from Local Storage
const storedProducts = localStorage.getItem("products");

if (storedProducts) {
    products = JSON.parse(storedProducts);
    console.log("Products loaded from Local Storage:", products.length);

    products.forEach(product => renderProduct(product));
}

// Validate product data
function isValidProduct(product) {
    return (
        product.name.trim() !== "" &&
        typeof product.price === "number" &&
        product.price > 0
    );
}

// Add product to the list
addButton.addEventListener("click", function () {

    const name = nameInput.value.trim();
    const price = Number(priceInput.value);

    const newProduct = { id: Date.now(), name, price };

    if (!isValidProduct(newProduct)) {
        console.log("Invalid product data");
        return;
    }

    products.push(newProduct);
    saveToStorage();
    renderProduct(newProduct);

    console.log("Product added:", newProduct);

    nameInput.value = "";
    priceInput.value = "";
});

// Save array to Local Storage
function saveToStorage() {
    localStorage.setItem("products", JSON.stringify(products));
}

// Render product in the DOM
function renderProduct(product) {

    const li = document.createElement("li");
    li.textContent = `${product.name} - $${product.price}`;

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";

    li.appendChild(deleteBtn);
    productList.appendChild(li);

    deleteBtn.addEventListener("click", function () {
        productList.removeChild(li);
        products = products.filter(p => p.id !== product.id);
        saveToStorage();
        console.log("Product removed:", product);
    });
}

// ------------------------------
// Fetch API Integration (CRUD)
// ------------------------------

const API_URL = "http://localhost:3000/products";

// Get products from API
async function fetchProducts() {
    try {
        const response = await fetch(API_URL);
        const data = await response.json();
        console.log("GET response:", data);
    } catch (error) {
        console.log("GET error:", error);
    }
}

// Add product to API
async function postProduct(product) {
    try {
        const response = await fetch(API_URL, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(product)
        });
        const data = await response.json();
        console.log("POST response:", data);
    } catch (error) {
        console.log("POST error:", error);
    }
}

// Update product in API
async function updateProduct(product) {
    try {
        const response = await fetch(`${API_URL}/${product.id}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(product)
        });
        const data = await response.json();
        console.log("PUT response:", data);
    } catch (error) {
        console.log("PUT error:", error);
    }
}

// Delete product from API
async function deleteProduct(id) {
    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: "DELETE"
        });
        console.log("DELETE response:", response.status);
    } catch (error) {
        console.log("DELETE error:", error);
    }
}

// Sync button
syncButton.addEventListener("click", function () {
    fetchProducts();
});
