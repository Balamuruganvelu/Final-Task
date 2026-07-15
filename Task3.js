let allProducts = [];

fetch("https://fakestoreapi.com/products")
    .then(res => res.json())
    .then(data => {
        allProducts = data;
        renderProducts(allProducts);
    });

function renderProducts(products) {
    let container = document.getElementById("productsContainer");

    container.innerHTML = products.map(p => `
        <div>
            <img src="${p.image}" width="80">
            <p>${p.title}</p>
            <p>$${p.price}</p>
        </div>
    `).join("");
}

function sortProducts(order) {
    let sorted = [...allProducts];

    if (order === 'low') {
        sorted.sort((a, b) => a.price - b.price);
    } else {
        sorted.sort((a, b) => b.price - a.price);
    }

    renderProducts(sorted);
}