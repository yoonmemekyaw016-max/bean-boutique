
document.addEventListener("DOMContentLoaded", function () {

    const CART_KEY = "beanBoutiqueCart";

    // =========================
    // SELECT HTML ELEMENTS
    // =========================

    const cartItemsContainer = document.getElementById("cartItems");
    const emptyCartMessage = document.getElementById("emptyCart");
    const cartCountElement = document.getElementById("cartCount");
    const subtotalElement = document.getElementById("subtotal");
    const totalElement = document.getElementById("total");
    const summaryQuantityElement = document.getElementById("summaryQuantity");
    const clearCartBtn = document.getElementById("clearCartBtn");
    const checkoutBtn = document.getElementById("checkoutBtn");

    // =========================
    // GET CART DATA
    // =========================

    function getCart() {
        try {
            const savedCart = JSON.parse(localStorage.getItem(CART_KEY));
            return Array.isArray(savedCart) ? savedCart : [];
        } catch (error) {
            return [];
        }
    }

    // =========================
    // SAVE CART DATA
    // =========================

    function saveCart(cart) {
        localStorage.setItem(CART_KEY, JSON.stringify(cart));
    }

    // =========================
    // FORMAT PRICE
    // =========================

    function formatPrice(price) {
        return Number(price).toLocaleString("en-US") + " MMK";
    }

    // =========================
    // UPDATE NAVIGATION CART COUNT
    // =========================

    function updateCartCount() {
        const cart = getCart();

        const totalQuantity = cart.reduce(function (total, item) {
            return total + (Number(item.quantity) || 1);
        }, 0);

        if (cartCountElement) {
            cartCountElement.textContent = totalQuantity;
        }
    }

    // =========================
    // DISPLAY CART PRODUCTS
    // =========================

    function updateCart() {

        // Update count on every page
        updateCartCount();

        // Stop here if this is not the Cart page
        if (
            !cartItemsContainer ||
            !emptyCartMessage ||
            !subtotalElement ||
            !totalElement ||
            !summaryQuantityElement ||
            !clearCartBtn ||
            !checkoutBtn
        ) {
            return;
        }

        const cart = getCart();

        cartItemsContainer.innerHTML = "";

        let subtotal = 0;
        let totalQuantity = 0;

        cart.forEach(function (item, index) {

            const quantity = Number(item.quantity) || 1;
            const price = Number(item.price) || 0;
            const itemTotal = price * quantity;

            subtotal += itemTotal;
            totalQuantity += quantity;

            const cartItem = document.createElement("article");
            cartItem.className = "cart-item";

            const image = document.createElement("img");
            image.className = "cart-product-image";
            image.src = item.image || "";
            image.alt = item.name || "Product";

            image.onerror = function () {
                this.style.display = "none";
            };

            const details = document.createElement("div");
            details.className = "cart-product-details";

            const name = document.createElement("h3");
            name.textContent = item.name || "Product";

            const priceText = document.createElement("p");
            priceText.className = "cart-product-price";
            priceText.textContent = formatPrice(price);

            const controls = document.createElement("div");
            controls.className = "quantity-controls";

            const decreaseBtn = document.createElement("button");
            decreaseBtn.type = "button";
            decreaseBtn.textContent = "−";
            decreaseBtn.setAttribute("aria-label", "Decrease quantity");

            const quantityText = document.createElement("span");
            quantityText.textContent = quantity;

            const increaseBtn = document.createElement("button");
            increaseBtn.type = "button";
            increaseBtn.textContent = "+";
            increaseBtn.setAttribute("aria-label", "Increase quantity");

            decreaseBtn.addEventListener("click", function () {
                changeQuantity(index, -1);
            });

            increaseBtn.addEventListener("click", function () {
                changeQuantity(index, 1);
            });

            controls.append(decreaseBtn, quantityText, increaseBtn);

            const itemTotalText = document.createElement("p");
            itemTotalText.className = "cart-item-total";
            itemTotalText.textContent = formatPrice(itemTotal);

            const removeBtn = document.createElement("button");
            removeBtn.type = "button";
            removeBtn.className = "remove-item-btn";
            removeBtn.textContent = "Remove";

            removeBtn.addEventListener("click", function () {
                removeItem(index);
            });

            details.append(
                name,
                priceText,
                controls,
                itemTotalText,
                removeBtn
            );

            cartItem.append(image, details);
            cartItemsContainer.appendChild(cartItem);
        });

        // UPDATE SUMMARY

        summaryQuantityElement.textContent = totalQuantity;
        subtotalElement.textContent = formatPrice(subtotal);
        totalElement.textContent = formatPrice(subtotal);

        // EMPTY CART

        const isEmpty = cart.length === 0;

        emptyCartMessage.hidden = !isEmpty;
        cartItemsContainer.hidden = isEmpty;
        clearCartBtn.hidden = isEmpty;
        checkoutBtn.disabled = isEmpty;
    }

    // =========================
    // CHANGE QUANTITY
    // =========================

    function changeQuantity(index, amount) {

        const cart = getCart();

        if (!cart[index]) return;

        const currentQuantity = Number(cart[index].quantity) || 1;
        const newQuantity = currentQuantity + amount;

        if (newQuantity <= 0) {
            cart.splice(index, 1);
        } else {
            cart[index].quantity = newQuantity;
        }

        saveCart(cart);
        updateCart();
    }

    // =========================
    // REMOVE PRODUCT
    // =========================

    function removeItem(index) {

        const cart = getCart();

        cart.splice(index, 1);

        saveCart(cart);
        updateCart();
    }

    // =========================
    // CLEAR CART
    // =========================

    if (clearCartBtn) {
        clearCartBtn.addEventListener("click", function () {

            if (confirm("Are you sure you want to clear your cart?")) {
                saveCart([]);
                updateCart();
            }

        });
    }

    // =========================
    // CHECKOUT
    // =========================

    if (checkoutBtn) {
        checkoutBtn.addEventListener("click", function () {

            const cart = getCart();

            if (cart.length === 0) {
                alert("Your cart is empty.");
                return;
            }

            alert(
                "Thank you for shopping with Bean Boutique! " +
                "This is a checkout demonstration. " +
                "No payment or order has been submitted."
            );

        });
    }

    // =========================
    // INITIAL UPDATE
    // =========================

    updateCart();

    // Refresh count when returning to a page
    window.addEventListener("pageshow", updateCartCount);

    // Update when cart changes in another browser tab
    window.addEventListener("storage", function (event) {
        if (event.key === CART_KEY) {
            updateCart();
        }
    });

});
