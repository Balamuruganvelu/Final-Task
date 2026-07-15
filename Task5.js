let allProducts = [];
let cart = [];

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
            <button onclick="addToCart(${p.id})">Add to Cart</button>
        </div>
    `).join("");
}

function addToCart(id) {
    let product = allProducts.find(p => p.id === id);
    let existing = cart.find(item => item.id === id);

    if (existing) {
        existing.quantity += 1;
    } else {
        cart.push({ id: product.id, name: product.title, price: product.price, quantity: 1 });
    }

    updateCart();
}

function updateCart() {
    // Total item count
    let totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    document.getElementById("cartCount").innerText = totalItems;

    // Render cart items
    let cartItems = document.getElementById("cartItems");
    cartItems.innerHTML = cart.map(item => `
        <div>
            <p>${item.name}</p>
            <p>Quantity: ${item.quantity}</p>
            <p>Total Price: $${(item.price * item.quantity).toFixed(2)}</p>
        </div>
    `).join("");

    // Grand total
    let grand = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    document.getElementById("grandTotal").innerText = grand.toFixed(2);
}

function toggleCart() {
    let panel = document.getElementById("cartPanel");
    if (panel.style.display === "none") {
        panel.style.display = "block";
    } else {
        panel.style.display = "none";
    }
}



























