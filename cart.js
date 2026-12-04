

const cartContainer = document.getElementById("cart");
let discountRate = 0; 

function parsePrice(priceStr) {
    const numeric = parseFloat(String(priceStr).replace(/[^0-9.]/g, ""));
    return Number.isNaN(numeric) ? 0 : numeric;
}

function getCart() {
    return JSON.parse(localStorage.getItem("cart")) || [];
}

function saveCart(cartItems) {
    localStorage.setItem("cart", JSON.stringify(cartItems));
}

function renderCart() {
    if (!cartContainer) return;

    const cartItems = getCart();
    document.title = `Shopping Cart (${cartItems.length}) | Student Shop`;

    if (cartItems.length === 0) {
        cartContainer.innerHTML = `
            <div class="empty-cart">
                <h2>Your cart is empty</h2>
                <p>Browse our discounted jumpers and add items from a product's detail page.</p>
                <a href="products.html" class="browse-link">Go to Products</a>
            </div>
        `;
        return;
    }

    let subtotal = 0;
    let itemsHTML = "";

    for (let i = 0; i < cartItems.length; i++) {
        const item = cartItems[i];
        const name = item[0] || "Legacy Jumper";
        const color = item[1] || "";
        const priceStr = item[2] || "£0.00";
        const image = item[4] || "";

        subtotal += parsePrice(priceStr);

        itemsHTML += `
            <div class="cart-item" data-index="${i}">
                <img class="cart-item-img" src="${image}" alt="${name} - ${color}">
                <div class="cart-item-details">
                    <h3>${name} - ${color}</h3>
                    <p class="cart-item-price">${priceStr}</p>
                </div>
                <button type="button" class="remove-item-btn" data-index="${i}">Remove</button>
            </div>
        `;
    }

    const discountAmount = subtotal * discountRate;
    const finalTotal = Math.max(0, subtotal - discountAmount);

    cartContainer.innerHTML = `
        <div class="cart-list">
            ${itemsHTML}
        </div>

        <div class="cart-summary">
            <div class="discount-box">
                <label for="discount-input">Discount Code:</label>
                <input type="text" id="discount-input" placeholder="Try UCLAN10">
                <button type="button" id="apply-discount-btn">Apply</button>
                <p id="discount-msg" aria-live="polite"></p>
            </div>

            <p class="cart-subtotal">Subtotal: <strong>£${subtotal.toFixed(2)}</strong></p>
            ${discountRate > 0 ? `<p class="cart-discount">Discount (${Math.round(discountRate * 100)}%): <strong>-£${discountAmount.toFixed(2)}</strong></p>` : ""}
            <p class="cart-total">Total: <strong>£${finalTotal.toFixed(2)}</strong></p>

            <button type="button" id="clear-cart-btn">Empty Cart</button>
        </div>
    `;
}

if (cartContainer) {
    cartContainer.addEventListener("click", (event) => {
        if (event.target.classList.contains("remove-item-btn")) {
            const index = Number(event.target.getAttribute("data-index"));
            const updatedCart = getCart();
            updatedCart.splice(index, 1);
            saveCart(updatedCart);
            renderCart();
        }

        if (event.target.id === "clear-cart-btn") {
            localStorage.removeItem("cart");
            discountRate = 0;
            renderCart();
        }

        if (event.target.id === "apply-discount-btn") {
            const inputEl = document.getElementById("discount-input");
            const msgEl = document.getElementById("discount-msg");
            const code = inputEl ? inputEl.value.trim().toUpperCase() : "";

            if (code === "UCLAN10") {
                discountRate = 0.1;
                renderCart();
                const updatedMsg = document.getElementById("discount-msg");
                if (updatedMsg) updatedMsg.textContent = "10% student discount applied!";
            } else if (code === "LEGACY20") {
                discountRate = 0.2;
                renderCart();
                const updatedMsg = document.getElementById("discount-msg");
                if (updatedMsg) updatedMsg.textContent = "20% discount applied!";
            } else if (msgEl) {
                msgEl.textContent = "Invalid discount code. Try UCLAN10 or LEGACY20.";
            }
        }
    });
}

renderCart();