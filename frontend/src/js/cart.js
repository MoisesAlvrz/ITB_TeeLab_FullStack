const apiUrl = "http://localhost:3000/api/orders";
let cart = [];

// Get the saved cart from memory
function loadCart() {
    const saved = localStorage.getItem('teelab_cart');
    cart = saved ? JSON.parse(saved) : [];
}

// Save the cart back to memory
function saveCart() {
    localStorage.setItem('teelab_cart', JSON.stringify(cart));
}

// Draw the cart on the screen
function renderCart() {
    const container = document.getElementById("cartContainer");
    container.innerHTML = "";
    let grandTotal = 0;

    cart.forEach((item, index) => {
        const subtotal = item.price * item.quantity;
        grandTotal += subtotal;
        container.appendChild(createCartRow(item, subtotal, index));
    });

    document.getElementById("cartTotal").innerText = grandTotal.toFixed(2);
}

// Create the HTML for one cart row
function createCartRow(item, subtotal, i) {
    const div = document.createElement("div");
    div.className = "cart-item";
    div.innerHTML = `
        <p><strong>${item.name}</strong> (Color: ${item.color}, Size: ${item.size})</p>
        <p>Quantity: ${item.quantity} | Price: ${item.price}€ | Subtotal: ${subtotal.toFixed(2)}€</p>
        <button onclick="removeItem(${i})">Remove Item</button>
    `;
    return div;
}

// Delete one item
function removeItem(index) {
    cart.splice(index, 1);
    saveCart();
    renderCart();
}

// Delete all items
function emptyCart() {
    cart = [];
    saveCart();
    renderCart();
}

// Format the data exactly as the backend expects
function createOrderPayload() {
    return {
        client: { name: "Student User", email: "student@school.com" }, 
        address: "Main Street 123",
        items: cart.map(item => ({
            tshirtId: item.tshirtId,
            size: item.size,
            color: item.color,
            quantity: item.quantity
        }))
    };
}

// Send the order to the backend
async function finalizePurchase() {
    if (cart.length === 0) return alert("Cart is empty!");
    
    try {
        const res = await fetch(apiUrl, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(createOrderPayload())
        });
        handleOrderResponse(res);
    } catch (err) {
        console.error("Order error:", err);
    }
}

// Check if the backend accepted the order
async function handleOrderResponse(res) {
    if (!res.ok) {
        return alert("Server error. Check sizes/colors availability.");
    }
    
    const data = await res.json();
    localStorage.setItem("teelab_ticket", JSON.stringify(data.order));
    
    emptyCart(); // Clear the cart
    window.location.href = "ticket.html"; // Go to ticket page
}

// Start the page
function init() {
    loadCart();
    renderCart();
    document.getElementById("clearCartBtn").onclick = emptyCart;
    document.getElementById("finalizeBtn").onclick = finalizePurchase;
}

init();