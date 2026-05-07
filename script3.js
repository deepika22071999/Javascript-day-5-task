//Task 3 - UI Design


const container = document.getElementById("productContainer");

fetch("https://fakestoreapi.com/products/")
    .then(res => res.json())
    .then(data => {

        data.forEach(product => {

            const card = document.createElement("div");
            card.className = "card";

            card.innerHTML = `
                <h3>${product.title.substring(0, 50)}</h3>
                <img src="${product.image}">
                <p><strong>$${product.price}</strong></p>
                <p>${product.description.substring(0, 60)}...</p>
            `;

            container.appendChild(card);
        });

    })
    .catch(err => {
        container.innerHTML = "Failed to load data";
        console.log(err);
    });