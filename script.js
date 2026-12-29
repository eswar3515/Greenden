const menuButton = document.getElementById("menu-btn");
const navLinks = document.getElementById("nav-links");
const cartCount = document.getElementById("cart-count");
const cartButton = document.getElementById("cart-button");
const searchInput = document.getElementById("search");
const noResults = document.getElementById("no-results");
let itemCount = 0;

menuButton.addEventListener("click", () => {
    const isOpen = menuButton.getAttribute("aria-expanded") === "true";
    menuButton.setAttribute("aria-expanded", String(!isOpen));
    menuButton.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
    navLinks.classList.toggle("is-open", !isOpen);
});

navLinks.addEventListener("click", (event) => {
    if (event.target.closest("a")) {
        menuButton.setAttribute("aria-expanded", "false");
        menuButton.setAttribute("aria-label", "Open navigation");
        navLinks.classList.remove("is-open");
    }
});

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menuButton.getAttribute("aria-expanded") === "true") {
        menuButton.setAttribute("aria-expanded", "false");
        menuButton.setAttribute("aria-label", "Open navigation");
        navLinks.classList.remove("is-open");
        menuButton.focus();
    }
});

document.querySelectorAll(".add-button").forEach((button) => {
    button.addEventListener("click", () => {
        itemCount += 1;
        cartCount.textContent = String(itemCount);
        cartButton.setAttribute("aria-label", `Shopping cart, ${itemCount} ${itemCount === 1 ? "item" : "items"}`);
        const originalText = button.innerHTML;
        button.innerHTML = "Added to bag <span aria-hidden=\"true\">✓</span>";
        window.setTimeout(() => {
            button.innerHTML = originalText;
        }, 1400);
    });
});

searchInput.addEventListener("input", () => {
    const query = searchInput.value.trim().toLowerCase();
    const cards = document.querySelectorAll(".plant-card");
    let visibleCount = 0;

    cards.forEach((card) => {
        const matches = card.dataset.name.includes(query);
        card.hidden = !matches;
        if (matches) visibleCount += 1;
    });

    noResults.hidden = visibleCount > 0;
});

cartButton.addEventListener("click", () => {
    const message = itemCount === 0
        ? "Your bag is empty. Add a plant you love to get started."
        : `You have ${itemCount} ${itemCount === 1 ? "plant" : "plants"} in your bag.`;
    window.alert(message);
});

document.getElementById("contact-form").addEventListener("submit", (event) => {
    event.preventDefault();
    const name = document.getElementById("name").value.trim();
    const status = document.getElementById("form-status");
    status.textContent = `Thanks, ${name}! This demo form doesn't send email yet.`;
    event.currentTarget.reset();
});
