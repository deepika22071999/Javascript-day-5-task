//Task 6 - Code Structure


const container = document.getElementById("productContainer");

// Main Function
function fetchProducts() {

    fetch("https://fakestoreapi.com/products/")
        .then(response => response.json())
        .then(data => {
            displayProducts(data);   // Calling separate function
        })
        .catch(error => {
            container.innerHTML = "Failed to load data";
            console.log(error);
        });
}

// Separate Display Function
function displayProducts(data) {

    container.innerHTML = "";

    data.forEach(product => {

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

// Call Main Function
fetchProducts();