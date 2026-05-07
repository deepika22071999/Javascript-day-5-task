//Task 5 - Intermediate Level Features


const container = document.getElementById("productContainer");
const searchInput = document.getElementById("searchInput");

let allProducts = [];

// Fetch Products
fetch("https://fakestoreapi.com/products/")
    .then(res => res.json())
    .then(data => {
        allProducts = data;
        displayProducts(data);
    })
    .catch(err => {
        container.innerHTML = "Failed to load data";
        console.log(err);
    });

// Display Function
function displayProducts(products) {

    container.innerHTML = "";

    products.forEach(product => {

        const card = document.createElement("div");
        card.className = "card";

        card.innerHTML = `
            <h3>${product.title.substring(0,50)}</h3>
            <img src="${product.image}">
            <p><strong>$${product.price}</strong></p>
        `;

        container.appendChild(card);
    });
}

// Real-time Search
searchInput.addEventListener("input", function () {

    const value = this.value.toLowerCase();

    const filteredProducts = allProducts.filter(product =>
        product.title.toLowerCase().includes(value)
    );

    displayProducts(filteredProducts);
});