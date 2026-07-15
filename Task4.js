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
            <img src="${p.image}" width="80" onclick="openModal(${p.id})" style="cursor:pointer">
            <p>${p.title}</p>
            <p>$${p.price}</p>
        </div>
    `).join("");
}

function openModal(id) {
    let product = allProducts.find(p => p.id === id);

    document.getElementById("modalImg").src = product.image;
    document.getElementById("modalTitle").innerText = product.title;
    document.getElementById("modalCategory").innerText = "Category: " + product.category;
    document.getElementById("modalPrice").innerText = "Price: $" + product.price;
    document.getElementById("modalRating").innerText = "Rating: " + product.rating.rate + " (" + product.rating.count + " reviews)";
    document.getElementById("modalDesc").innerText = product.description;

    document.getElementById("modal").classList.add("open");
}

function closeModal(e) {
    if (e.target === document.getElementById("modal")) {
        document.getElementById("modal").classList.remove("open");
    }
}

function closeModalBtn() {
    document.getElementById("modal").classList.remove("open");
}