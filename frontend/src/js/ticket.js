// Load the saved ticket from memory
function loadTicket() {
    const saved = localStorage.getItem('teelab_ticket');
    
    if (!saved) {
        window.location.href = "index.html"; // No ticket found, go home
        return;
    }
    
    const order = JSON.parse(saved);
    renderTicket(order);
}

// Print the ticket data onto the HTML
function renderTicket(order) {
    document.getElementById("ticketId").innerText = order.id;
    document.getElementById("ticketDate").innerText = new Date(order.date).toLocaleString();
    document.getElementById("ticketStatus").innerText = order.status;
    document.getElementById("ticketTotal").innerText = order.total.toFixed(2) + "€";
    
    const itemsList = document.getElementById("ticketItems");
    
    order.items.forEach(item => {
        const li = document.createElement("li");
        li.innerText = `${item.quantity}x ${item.name} (${item.color}, ${item.size}) - ${item.subtotal.toFixed(2)}€`;
        itemsList.appendChild(li);
    });
}

// Start the page
function init() {
    loadTicket();
}

init();