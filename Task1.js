let allProducts = [];

// Fetch products from API
fetch("https://fakestoreapi.com/products")
    .then(res => res.json())
    .then(data => {
        allProducts = data;
        renderProducts(allProducts);
    });

// Render products to page
function renderProducts(products) {
    let container = document.getElementById("productsContainer");

    if (products.length === 0) {
        container.innerHTML = "<p>No Products Found</p>";
        return;
    }

    container.innerHTML = products.map(p => `
        <div>
            <img src="${p.image}" width="80">
            <p>${p.title}</p>
            <p>$${p.price}</p>
        </div>
    `).join("");
}

// Search function
function searchProducts() {
    let input = document.getElementById("searchInput").value.toLowerCase();

    let filtered = allProducts.filter(p => p.title.toLowerCase().includes(input));

    renderProducts(filtered);
}