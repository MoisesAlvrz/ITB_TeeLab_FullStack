const baseApiUrl = "http://localhost:3000";
let controller;
let currentPage = 1;
let cart = [];

// Load cart from WebStorage
function loadCart() {
    const saved = localStorage.getItem('teelab_cart');
    cart = saved ? JSON.parse(saved) : [];
    updateCartCount();
}

// Save cart to WebStorage
function saveCart() {
    localStorage.setItem('teelab_cart', JSON.stringify(cart));
    updateCartCount();
}

// Update the bubble number on the cart icon
function updateCartCount() {
    const counter = document.getElementById("cartCount");
    if (counter) {
        counter.innerText = cart.reduce((sum, item) => sum + item.quantity, 0);
    }
}

// Add a specific product to the cart array
function addToCart(id, name, price) {
    const card = document.querySelector(`article[data-id="${id}"]`);
    cart.push({
        tshirtId: id,
        name: name,
        size: card.querySelector('.size-select').value,
        color: card.querySelector('.color-select').value,
        quantity: parseInt(card.querySelector('.qty-input').value),
        price: price
    });
    saveCart();
    alert("Added to cart!");
}

// Fetch data from the API
async function getTshirts(filters = {}, page = 1) {
    if (controller) controller.abort();
    controller = new AbortController();
    const params = new URLSearchParams({ ...filters, page });
    
    try {
        const res = await fetch(`${baseApiUrl}/api/tshirts?${params}`, { signal: controller.signal });
        return await res.json();
    } catch (err) {
        if (err.name !== "AbortError") console.error(err);
    }
}

// Draw the t-shirts on the screen
function renderTshirts(data, append = false) {
    const viewer = document.getElementById("tshirtsViewer");
    if (!append) viewer.innerHTML = "";
    if (!data || data.length === 0) return handleEmptyState(viewer, append);

    const colorNode = document.querySelector('input[name="color"]:checked');
    const activeColor = colorNode ? colorNode.value : null;

    data.forEach(t => viewer.appendChild(createCard(t, activeColor)));
    
    const btn = document.getElementById("viewMoreBtn");
    if (btn) btn.style.display = data.length < 8 ? "none" : "block";
}

// Show a message if no shirts are found
function handleEmptyState(viewer, append) {
    if (!append) viewer.innerHTML = `<p>No t-shirts found.</p>`;
    document.getElementById("viewMoreBtn").style.display = "none";
}

// Create HTML for a single product card
function createCard(tshirt, color) {
    const art = document.createElement("article");
    art.className = "productCard";
    art.setAttribute('data-id', tshirt.id);
    
    art.innerHTML = `
        <img src="${getBestImage(tshirt, color)}" onerror="this.src='src/images/placeholder.png'">
        <div class="textContainer">
            <h3>${tshirt.name}</h3>
            <p class="description" style="font-size: 0.9rem; color: #666; margin: 10px 0;">${tshirt.description}</p>
            <p class="price">${tshirt.basePrice.toFixed(2)}€</p>
            ${getSelectorsHTML(tshirt)}
        </div>
        <button onclick="addToCart('${tshirt.id}', '${tshirt.name}', ${tshirt.basePrice})">Add to Cart</button>
    `;
    return art;
}

// Find the image that matches the selected color
function getBestImage(tshirt, color) {
    const keys = Object.keys(tshirt.images);
    const match = keys.find(key => color && key.toLowerCase() === color.toLowerCase() && tshirt.images[key] !== "x");
    
    if (match) return tshirt.images[match];
    
    const valid = keys.find(key => tshirt.images[key] !== "x");
    return valid ? tshirt.images[valid] : 'src/images/placeholder.png';
}

// Build the dropdowns for size and color
function getSelectorsHTML(t) {
    const sizes = t.sizes.map(s => `<option value="${s}">${s}</option>`).join('');
    const colors = t.colors.map(c => `<option value="${c}">${c}</option>`).join('');
    return `
        <div class="selectors">
            <select class="size-select">${sizes}</select>
            <select class="color-select">${colors}</select>
            <input type="number" class="qty-input" value="1" min="1" style="width: 50px">
        </div>
    `;
}

// Read the values from the filter sidebar
function gatherFilters() {
    const filters = {};
    const q = document.querySelector(".filterBar input").value;
    const s = document.querySelector('input[name="size"]:checked');
    const c = document.querySelector('input[name="color"]:checked');
    const sort = document.querySelector('input[name="sort"]:checked');

    if (q) filters.q = q;
    if (s) filters.size = s.value;
    if (c) filters.color = c.value;
    if (sort) [filters.sort, filters.order] = sort.value.split("-");
    
    return filters;
}

// Call the API again when filters change
async function handleFiltersChanged() {
    currentPage = 1;
    const data = await getTshirts(gatherFilters(), currentPage);
    if (data) {
        renderTshirts(data, false);
    }
}

// Add the checkboxes and radio buttons to the HTML dynamically
function populateFilters() {
    const sizes = ["S", "M", "L", "XL", "XXL"];
    const colors = ["Black", "White", "Blue", "Red", "Gray", "Brown", "Green", "Navy", "Mustard", "Pink", "Beige", "Orange"];
    const sorts = [{v:"price-asc", l:"Price: Low-High"}, {v:"price-desc", l:"Price: High-Low"}, {v:"name-asc", l:"Name: A-Z"}];
    
    sizes.forEach(s => document.getElementById("sizeOptions").innerHTML += `<label><input type="checkbox" name="size" value="${s}"> ${s}</label>`);
    colors.forEach(c => document.getElementById("colorOptions").innerHTML += `<label><input type="checkbox" name="color" value="${c.toLowerCase()}"> ${c}</label>`);
    sorts.forEach(o => document.getElementById("sortOptions").innerHTML += `<label><input type="radio" name="sort" value="${o.v}"> ${o.l}</label>`);
}

// Setup all click events
function setupEvents() {
    document.getElementById("viewMoreBtn").onclick = async () => {
        currentPage++;
        const data = await getTshirts(gatherFilters(), currentPage);
        if (data) renderTshirts(data, true);
    };
    
    document.getElementById("filterMenu").onchange = handleFiltersChanged;
    document.querySelector(".filterBar button:first-of-type").onclick = handleFiltersChanged;
    document.querySelectorAll(".filterBar button")[1].onclick = () => document.getElementById("filterMenu").classList.add("open");
    document.getElementById("closeFilterMenuButton").onclick = () => document.getElementById("filterMenu").classList.remove("open");
}

// Main starting function
function init() {
    loadCart();
    populateFilters();
    setupEvents();
    handleFiltersChanged();
}

init();