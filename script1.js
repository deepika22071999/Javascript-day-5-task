//Task 1- API Integration


const outputDiv = document.getElementById("output");


fetch("https://fakestoreapi.com/products/")
    .then(response => {
        console.log("Response Object:", response);
        return response.json(); // Convert to JSON
    })
    .then(data => {
        console.log("Converted JSON Data:", data);

        // Display total products in browser
        outputDiv.innerHTML = `
            <h2>Total Products: ${data.length}</h2>
            <p>Check console for full data</p>
        `;
    })
    .catch(error => {
        console.log("Error:", error);
        outputDiv.innerHTML = "Failed to load data";
    });