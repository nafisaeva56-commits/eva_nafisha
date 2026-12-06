// Grab the mobile menu button and navigation container
const menuToggle = document.querySelector(".menu-toggle");
const primaryNav = document.getElementById("primary-nav");

if (menuToggle && primaryNav) {
    // Open or close the mobile menu and keep aria-expanded in sync
    menuToggle.addEventListener("click", () => {
        const isOpen = primaryNav.classList.toggle("is-open");
        menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    // Close the menu automatically after tapping a nav link
    primaryNav.addEventListener("click", (event) => {
        if (event.target.tagName === "A") {
            primaryNav.classList.remove("is-open");
            menuToggle.setAttribute("aria-expanded", "false");
        }
    });

    // Reset mobile menu state if the window is resized back to desktop width
    window.addEventListener("resize", () => {
        if (window.innerWidth > 768 && primaryNav.classList.contains("is-open")) {
            primaryNav.classList.remove("is-open");
            menuToggle.setAttribute("aria-expanded", "false");
        }
    });
}