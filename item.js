const savedItem = sessionStorage.getItem("selectedJumper");
const showItemEl = document.getElementById("showItem");

if (!savedItem) {
    document.title = "No Item Selected | Student Shop";
    showItemEl.innerHTML = `
        <div class="empty-item">
            <h2>No item selected</h2>
            <p>Please select a jumper from the Products page first.</p>
        </div>
    `;
} else {
    
    const jumper = JSON.parse(savedItem);

    const name = jumper[0];
    const color = jumper[1];
    const price = jumper[2];
    const stock = jumper[3];
    const image = jumper[4];
    const desc = jumper[5];

    document.title = `${name} - ${color} | Student Shop`;

    const imgEl = document.getElementById("item-img");
    imgEl.src = image;
    imgEl.alt = `${name} - ${color}`;

    document.getElementById("item-name").textContent = `${name} - ${color}`;
    document.getElementById("item-stock").textContent = `Availability: ${stock}`;
    document.getElementById("item-desc").textContent = desc;
    document.getElementById("item-price").textContent = price;


    const addBtn = document.getElementById("add-to-cart-btn");
    const feedbackEl = document.getElementById("cart-feedback");

    if (stock === "out-of-stock") {
        addBtn.disabled = true;
        addBtn.textContent = "Out of Stock";
    } else {
        addBtn.addEventListener("click", () => {
            
            const existingCart = JSON.parse(localStorage.getItem("cart")) || [];

            
            existingCart.push(jumper);
            localStorage.setItem("cart", JSON.stringify(existingCart));

            feedbackEl.textContent = `Added ${name} (${color}) to your cart!`;
        });
    }
}