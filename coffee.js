
document.addEventListener("DOMContentLoaded", function () {

    "use strict";

    const CART_KEY = "beanBoutiqueCart";

    const productContainer = document.getElementById("productContainer");
    const searchInput = document.getElementById("coffeeSearch");
    const searchMessage = document.getElementById("searchMessage");
    const noProducts = document.getElementById("noProducts");
    const filterButtons = document.querySelectorAll(".filter-btn");

    let currentFilter = "all";

    // Read cart safely
    function getCart() {
        try {
            const data = JSON.parse(localStorage.getItem(CART_KEY));
            return Array.isArray(data) ? data : [];
        } catch (error) {
            return [];
        }
    }

    // Save cart
    function saveCart(cart) {
        localStorage.setItem(CART_KEY, JSON.stringify(cart));
    }

    // Update cart count in navigation
    function updateCartCount() {
        const cart = getCart();

        const total = cart.reduce(function (sum, item) {
            return sum + Number(item.quantity || 1);
        }, 0);

        document.querySelectorAll("#cartCount").forEach(function (element) {
            element.textContent = total;
        });
    }

    // Add product to cart
    if (productContainer) {
        productContainer.addEventListener("click", function (event) {

            const button = event.target.closest(".add-btn");

            if (!button) return;

            const card = button.closest(".product-card");

            if (!card) return;

            const id = button.dataset.id;
            const nameElement = card.querySelector("h3");
            const imageElement = card.querySelector("img");
            const priceElement = card.querySelector("h4");

            if (!id || !nameElement || !priceElement) {
                alert("Product information is incomplete.");
                return;
            }

            const name = nameElement.textContent.trim();
            const image = imageElement ? imageElement.getAttribute("src") : "";
            const price = Number(
                priceElement.textContent.replace(/[^0-9.]/g, "")
            );

            if (!price || Number.isNaN(price)) {
                alert("Please check the product price.");
                return;
            }

            const cart = getCart();

            const existingItem = cart.find(function (item) {
                return String(item.id) === String(id);
            });

            if (existingItem) {
                existingItem.quantity = Number(existingItem.quantity || 1) + 1;
            } else {
                cart.push({
                    id: id,
                    name: name,
                    image: image,
                    price: price,
                    quantity: 1
                });
            }

            try {
                saveCart(cart);
                updateCartCount();

                button.textContent = "Added to Cart!";
                button.disabled = true;

                setTimeout(function () {
                    button.textContent = "Add to Cart";
                    button.disabled = false;
                }, 900);

            } catch (error) {
                alert("Could not save your cart. Please check browser storage settings.");
            }
        });
    }

    // Search and category filter
    function filterProducts() {

        if (!productContainer) return;

        const searchText = searchInput
            ? searchInput.value.toLowerCase().trim()
            : "";

        const cards = productContainer.querySelectorAll(".product-card");
        let visibleCount = 0;

        cards.forEach(function (card) {

            const name = (card.dataset.name || "").toLowerCase();
            const category = (card.dataset.category || "").toLowerCase();
            const text = card.textContent.toLowerCase();

            const matchesSearch =
                name.includes(searchText) || text.includes(searchText);

            const matchesCategory =
                currentFilter === "all" || category === currentFilter;

            const showCard = matchesSearch && matchesCategory;

            card.style.display = showCard ? "" : "none";

            if (showCard) {
                visibleCount++;
            }
        });

        if (noProducts) {
            noProducts.hidden = visibleCount !== 0;
        }

        if (searchMessage) {
            if (searchText && visibleCount > 0) {
                searchMessage.textContent =
                    visibleCount + " product(s) found.";
            } else {
                searchMessage.textContent = "";
            }
        }
    }

    // Search as the user types
    if (searchInput) {
        searchInput.addEventListener("input", filterProducts);
    }

    // Category filter buttons
    filterButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            currentFilter = button.dataset.filter || "all";

            filterButtons.forEach(function (item) {
                item.classList.remove("active");
            });

            button.classList.add("active");

            filterProducts();
        });
    });

    // Refresh cart count when returning to this page
    window.addEventListener("pageshow", updateCartCount);

    // Initial setup
    updateCartCount();
    filterProducts();

});
