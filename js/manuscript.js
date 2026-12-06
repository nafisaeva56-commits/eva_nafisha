// Jumper data: [name, color, clearancePrice, stockStatus, imagePath, description]
const jumpers = [
['Legacy Jumper','Red','£7.99','good-stock','assets/images/jumpers/jumper1.jpg','Perfect for those graduating this year. Get a bargain whilst we have the stock.'],
['Legacy Jumper','Green','£7.99','last-few','assets/images/jumpers/jumper2.jpg','Limited stock. Grab these nostalgic items before they make their way onto eBay.'],
['Legacy Jumper','Blue','£7.99','out-of-stock','assets/images/jumpers/jumper3.jpg','Sadly we are sold out of this legendary item. Keep an eye out for future stock.'],
['Legacy Jumper','Cyan','£7.99','good-stock','assets/images/jumpers/jumper4.jpg','Perfect for those graduating this year. Get a bargain whilst we have the stock.'],
['Legacy Jumper','Magenta','£7.99','out-of-stock','assets/images/jumpers/jumper5.jpg','Sadly we are sold out of this legendary item. Keep an eye out for future stock.'],
['Legacy Jumper','Yellow','£7.99','last-few','assets/images/jumpers/jumper6.jpg','Limited stock. Grab these nostalgic items before they make their way onto eBay.'],
['Legacy Jumper','Black','£7.99','out-of-stock','assets/images/jumpers/jumper7.jpg','Sadly we are sold out of this legendary item. Keep an eye out for future stock.'],
['Legacy Jumper','Grey','£7.99','good-stock','assets/images/jumpers/jumper8.jpg','Perfect for those graduating this year. Get a bargain whilst we have the stock.'],
['Legacy Jumper','Burgundy','£7.99','last-few','assets/images/jumpers/jumper9.jpg','Limited stock. Grab these nostalgic items before they make their way onto eBay.'],
];

// Build HTML markup for a single jumper card and disable Buy when sold out
function createCardHTML(product, ind) {
    const productName = product[0];
    const productColor = product[1];
    const productPrice = product[2];
    const productAvailability = product[3];
    const productImage = product[4];
    const productDesc = product[5];
    const isOutOfStock = String(productAvailability).trim().toLowerCase() === "out-of-stock";
    const disabledAttr = isOutOfStock ? " disabled" : "";

    return `<div class='product-card'>
        <div class='card'>
            <img class='jump-img' src='${productImage}' alt='${productName} - ${productColor}'>
            <h3 class='name'>${productName} - ${productColor}</h3>
            <p class='desc'>${productDesc}</p>
            <p class='desc'>${productAvailability}</p>
            <p class='price'><span class="cross">£29.99</span> ${productPrice}</p>
            <div class="btn-cent">
                <button type='button' class='viewbtn' data-index='${ind}'>View Item</button>
                <button type='button' class='buybtn' data-index='${ind}'${disabledAttr}>Buy</button>
            </div>
            
        </div>
    </div>`;
}

// Render cards, handle stock filtering, and wire up detail/cart actions
function dom_product_placement() {
    const product_placement_el = document.getElementById("product-placement");
    if (!product_placement_el) return;
    const filterEl = document.getElementById("filter");
    const filter_statusEl = document.getElementById("filter-status");

    // Render all jumpers initially on page load
    product_placement_el.innerHTML = "";
    for (let i = 0; i < jumpers.length; i++) {
        product_placement_el.innerHTML += createCardHTML(jumpers[i], i);
    }

    // Re-render matching cards whenever the stock filter dropdown changes
    filterEl.addEventListener('change', (event) => {
        product_placement_el.innerHTML = "";
        const selected_val = event.target.value;
        filter_statusEl.textContent = `Showing: ${selected_val}`;

        for (let i = 0; i < jumpers.length; i++) {
            const productAvailability = jumpers[i][3];

            if (selected_val === productAvailability) {
                product_placement_el.innerHTML += createCardHTML(jumpers[i], i);
            } else if (selected_val === "all") {
                product_placement_el.innerHTML += createCardHTML(jumpers[i], i);
            } else if (selected_val === "in-stock" && (productAvailability === "good-stock" || productAvailability === "last-few")) {
                product_placement_el.innerHTML += createCardHTML(jumpers[i], i);
            }
        }
    });

    const cartNoticeEl = document.getElementById("cart-notice");

    // Handle View Item and Buy clicks via event delegation
    product_placement_el.addEventListener("click", (event) => {
        // Save chosen jumper to sessionStorage before navigating to item.html
        if (event.target.classList.contains("viewbtn")) {
            const index = event.target.getAttribute("data-index");
            const selectedJumper = jumpers[index];
            if (!selectedJumper) return;

            sessionStorage.setItem("selectedJumper", JSON.stringify(selectedJumper));
            window.location.href = "item.html";
        } else if (event.target.classList.contains("buybtn")) {
            const index = Number(event.target.getAttribute("data-index"));
            const selectedJumper = jumpers[index];
            if (!selectedJumper) return;

            const name = selectedJumper[0];
            const color = selectedJumper[1];
            const availability = selectedJumper[3];

            // Guard against adding sold-out items to the cart
            if (availability === "out-of-stock") {
                if (cartNoticeEl) {
                    cartNoticeEl.textContent = `${name} (${color}) is out of stock and cannot be added to the cart.`;

                }
                return;
            }

            // Append item to localStorage cart and show live status feedback
            const cart = JSON.parse(localStorage.getItem("cart")) || [];
            cart.push(selectedJumper);
            localStorage.setItem("cart", JSON.stringify(cart));

            if (cartNoticeEl) {
                cartNoticeEl.textContent = `Added ${name} (${color}) to cart (${cart.length} item(s) in cart).`;
                alert(`Added ${name} (${color}) to cart (${cart.length} item(s) in cart).`);
            }
        }
    });
}

// Run product placement once the script loads
dom_product_placement();







