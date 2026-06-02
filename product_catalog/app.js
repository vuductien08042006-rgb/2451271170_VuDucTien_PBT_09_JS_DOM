const products = [
    { id: 1, name: "iPhone 16", price: 25990000, category: "phone", image: "https://placehold.co/200", rating: 4.5, inStock: true },
    { id: 2, name: "Samsung S25", price: 21990000, category: "phone", image: "https://placehold.co/200", rating: 4.7, inStock: true },
    { id: 3, name: "Xiaomi 15", price: 15990000, category: "phone", image: "https://placehold.co/200", rating: 4.3, inStock: true },

    { id: 4, name: "Macbook Air M4", price: 31990000, category: "laptop", image: "https://placehold.co/200", rating: 4.9, inStock: true },
    { id: 5, name: "Dell XPS", price: 28990000, category: "laptop", image: "https://placehold.co/200", rating: 4.6, inStock: true },
    { id: 6, name: "Asus Vivobook", price: 17990000, category: "laptop", image: "https://placehold.co/200", rating: 4.2, inStock: true },

    { id: 7, name: "iPad Pro", price: 23990000, category: "tablet", image: "https://placehold.co/200", rating: 4.8, inStock: true },
    { id: 8, name: "Galaxy Tab", price: 15990000, category: "tablet", image: "https://placehold.co/200", rating: 4.4, inStock: true },
    { id: 9, name: "Xiaomi Pad", price: 8990000, category: "tablet", image: "https://placehold.co/200", rating: 4.1, inStock: true },

    { id: 10, name: "Sony WH1000XM5", price: 8990000, category: "accessory", image: "https://placehold.co/200", rating: 4.9, inStock: true },
    { id: 11, name: "AirPods Pro", price: 5990000, category: "accessory", image: "https://placehold.co/200", rating: 4.7, inStock: true },
    { id: 12, name: "Logitech MX Master", price: 2490000, category: "accessory", image: "https://placehold.co/200", rating: 4.6, inStock: true }
];

document.body.innerHTML = `
<div class="header">
    <input type="text" id="search" placeholder="Search Product">

    <select id="sort">
        <option value="">Sort</option>
        <option value="priceAsc">Giá tăng</option>
        <option value="priceDesc">Giá giảm</option>
        <option value="name">Tên A-Z</option>
        <option value="rating">Đánh giá cao nhất</option>
    </select>

    <button class="category" data-category="all">All</button>
    <button class="category" data-category="phone">Phone</button>
    <button class="category" data-category="laptop">Laptop</button>
    <button class="category" data-category="tablet">Tablet</button>
    <button class="category" data-category="accessory">Accessory</button>

    <button id="darkBtn">Dark Mode</button>

    <div id="cart">
        🛒 <span id="badge">0</span>
    </div>
</div>

<div id="products"></div>

<div id="modal" class="modal"></div>
`;

let filteredProducts = [...products];
let cartCount = 0;

function renderProducts(list){
    const container = document.getElementById("products");

    container.innerHTML = "";

    list.forEach(product => {

        const card = document.createElement("div");

        card.className = "card";

        card.innerHTML = `
            <img src="${product.image}">
            <h3>${product.name}</h3>
            <p>${product.price.toLocaleString()} VNĐ</p>
            <p>⭐ ${product.rating}</p>
            <button class="add">Thêm giỏ</button>
        `;

        card.addEventListener("click", () => {
            showModal(product);
        });

        card.querySelector(".add").addEventListener("click", e => {
            e.stopPropagation();
            cartCount++;
            document.getElementById("badge").textContent = cartCount;
        });

        container.appendChild(card);
    });
}

function filterByCategory(category){

    if(category === "all"){
        filteredProducts = [...products];
    }
    else{
        filteredProducts = products.filter(
            p => p.category === category
        );
    }

    renderProducts(filteredProducts);
}

function searchProducts(keyword){

    filteredProducts = products.filter(product =>
        product.name
        .toLowerCase()
        .includes(keyword.toLowerCase())
    );

    renderProducts(filteredProducts);
}

function sortProducts(type){

    if(type === "priceAsc"){
        filteredProducts.sort((a,b)=>a.price-b.price);
    }

    if(type === "priceDesc"){
        filteredProducts.sort((a,b)=>b.price-a.price);
    }

    if(type === "name"){
        filteredProducts.sort((a,b)=>
            a.name.localeCompare(b.name)
        );
    }

    if(type === "rating"){
        filteredProducts.sort((a,b)=>
            b.rating-a.rating
        );
    }

    renderProducts(filteredProducts);
}

function showModal(product){

    const modal = document.getElementById("modal");

    modal.style.display = "flex";

    modal.innerHTML = `
        <div class="modal-content">
            <h2>${product.name}</h2>
            <img src="${product.image}">
            <p>${product.price.toLocaleString()} VNĐ</p>
            <p>Rating: ${product.rating}</p>
            <p>Category: ${product.category}</p>
            <button id="closeModal">Đóng</button>
        </div>
    `;

    document
    .getElementById("closeModal")
    .addEventListener("click", () => {
        modal.style.display = "none";
    });
}

document.getElementById("search")
.addEventListener("input", e => {
    searchProducts(e.target.value);
});

document.querySelectorAll(".category")
.forEach(button => {

    button.addEventListener("click", () => {
        filterByCategory(
            button.dataset.category
        );
    });

});

document.getElementById("sort")
.addEventListener("change", e => {
    sortProducts(e.target.value);
});

document.getElementById("darkBtn")
.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");
});

renderProducts(products);