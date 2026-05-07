//Bonus Task

const container = document.getElementById("productContainer");
const categoryFilter = document.getElementById("categoryFilter");
const sortPrice = document.getElementById("sortPrice");

let allProducts = [];

// Fetch Products
function fetchProducts() {
    fetch("https://fakestoreapi.com/products/")
        .then(res => res.json())
        .then(data => {
            allProducts = data;
            populateCategories(data);
            displayProducts(data);
        })
        .catch(err => {
            container.innerHTML = "Failed to load data";
            console.log(err);
        });
}

// Display Products
function displayProducts(data) {
    container.innerHTML = "";

    data.forEach(product => {
        const card = document.createElement("div");
        card.className = "card";

        card.innerHTML = `
            <h3>${product.title.substring(0,50)}</h3>
            <img src="${product.image}">
            <p><strong>$${product.price}</strong></p>
            <button onclick="addToCart(${product.id})">Add to Cart</button>
        `;

        container.appendChild(card);
    });
}

// Populate Categories
function populateCategories(products) {
    const categories = [...new Set(products.map(p => p.category))];

    categories.forEach(cat => {
        const option = document.createElement("option");
        option.value = cat;
        option.textContent = cat;
        categoryFilter.appendChild(option);
    });
}

// Category Filter
categoryFilter.addEventListener("change", function() {
    let filtered = allProducts;

    if (this.value !== "all") {
        filtered = allProducts.filter(p => p.category === this.value);
    }

    displayProducts(filtered);
});

// Sort Feature
sortPrice.addEventListener("change", function() {
    let sorted = [...allProducts];

    if (this.value === "low") {
        sorted.sort((a,b) => a.price - b.price);
    } 
    else if (this.value === "high") {
        sorted.sort((a,b) => b.price - a.price);
    }

    displayProducts(sorted);
});

// Add to Cart
function addToCart(id) {
    const product = allProducts.find(p => p.id === id);

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    cart.push(product);

    localStorage.setItem("cart", JSON.stringify(cart));

    alert("Product added to cart!");
}

// View Cart
function viewCart() {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];

    if(cart.length === 0){
        alert("Cart is empty");
    } else {
        alert("Cart Items:\n" + cart.map(item => item.title).join("\n"));
    }
}

fetchProducts();