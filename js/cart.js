const cartItemsContainer = document.getElementById('cart-items');
const totalCountSpan = document.getElementById('total-count');
const subtotalPriceSpan = document.getElementById('subtotal-price');
const totalAmountSpan = document.getElementById('total-amount');

// 1. Get Cart Data
let cart = JSON.parse(localStorage.getItem('cart')) || [];

// 2. Render Cart
function renderCart() {
    cartItemsContainer.innerHTML = ''; // Clear current list
    let totalItems = 0;
    let totalPrice = 0;

    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<p>Your cart is empty.</p>';
    } else {
        cart.forEach(item => {
            // Math for totals
            totalItems += item.qty;
            totalPrice += item.price * item.qty;

            // HTML for each item
            const div = document.createElement('div');
            div.className = 'cart-item';
            div.innerHTML = `
                <img src="${item.image}" alt="${item.title}">
                <div class="item-details">
                    <h4>${item.title.substring(0, 20)}...</h4>
                    <p>Price: $${item.price}</p>
                    <p>Subtotal: $${(item.price * item.qty).toFixed(2)}</p>
                </div>
                <div class="qty-controls">
                    <button class="qty-btn" onclick="updateQty(${item.id}, -1)">-</button>
                    <span>${item.qty}</span>
                    <button class="qty-btn" onclick="updateQty(${item.id}, 1)">+</button>
                </div>
            `;
            cartItemsContainer.appendChild(div);
        });
    }

    // 3. Update Summary
    totalCountSpan.innerText = totalItems;
    subtotalPriceSpan.innerText = `$${totalPrice.toFixed(2)}`;
    
    // Add $30 shipping only if cart has items
    const finalTotal = totalItems > 0 ? totalPrice + 30 : 0;
    totalAmountSpan.innerText = `$${finalTotal.toFixed(2)}`;
}
// 3. Update Quantity Logic
function updateQty(id, change) {
    const itemIndex = cart.findIndex(item => item.id === id);

    if (itemIndex > -1) {
        // Update the quantity
        cart[itemIndex].qty += change;

        // If quantity drops to 0 or less, remove the item
        if (cart[itemIndex].qty <= 0) {
            cart.splice(itemIndex, 1);
        }

        // Save new state to LocalStorage
        localStorage.setItem('cart', JSON.stringify(cart));

        // Re-render the screen to show changes
        renderCart();
    }
}
// Initial Render
renderCart();