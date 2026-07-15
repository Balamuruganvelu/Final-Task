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
            <p>${p.category}</p>
            <p>$${p.price}</p>
        </div>
    `).join("");
}

function filterCategory(category) {
    if (category === 'all') {
        renderProducts(allProducts);
    } else {
        let filtered = allProducts.filter(p => p.category === category);
        renderProducts(filtered);
    }
}