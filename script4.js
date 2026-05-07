//Task 4 - Functional Requirements


const container = document.getElementById("productContainer");
const loading = document.getElementById("loading");
const errorDiv = document.getElementById("error");

fetch("https://fakestoreapi.com/products/")
    .then(response => response.json())
    .then(data => {

        // Hide Loading
        loading.style.display = "none";

        displayProducts(data);
    })
    .catch(error => {

        // Hide Loading
        loading.style.display = "none";

        // Show Error
        errorDiv.innerText = "Failed to load data";

        console.log(error);
    });

function displayProducts(products) {

    products.forEach(product => {

        const card = document.createElement("div");
        card.className = "card";

        card.innerHTML = `
            <h3>${product.title.substring(0,50)}</h3>
            <img src="${product.image}">
            <p><strong>$${product.price}</strong></p>
            <button onclick="viewMore(${product.id})">View More</button>
        `;

        container.appendChild(card);
    });
}

function viewMore(id) {

    fetch("https://fakestoreapi.com/products/" + id)
        .then(res => res.json())
        .then(product => {

            alert(
                "Title: " + product.title +
                "\nPrice: $" + product.price +
                "\nCategory: " + product.category +
                "\n\nDescription: " + product.description
            );

        });
}