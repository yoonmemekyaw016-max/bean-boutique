
document.addEventListener("DOMContentLoaded", function () {

    const CART_KEY = "beanBoutiqueCart";

    function getCart() {
        return JSON.parse(localStorage.getItem(CART_KEY)) || [];
    }

    function updateCartCount() {
        const cart = getCart();

        const totalItems = cart.reduce(
            (sum, item) => sum + Number(item.quantity || 0),
            0
        );

        document.querySelectorAll("#cartCount").forEach(count => {
            count.textContent = totalItems;
        });
    }

    const addCartButtons = document.querySelectorAll(".add-cart-btn");

    addCartButtons.forEach(button => {

        button.addEventListener("click", function () {

            const product = {
                id: button.dataset.id,
                name: button.dataset.name,
                price: Number(button.dataset.price),
                image: button.dataset.image
            };

            const cart = getCart();

            const existingItem = cart.find(
                item => item.id === product.id
            );

            if (existingItem) {
                existingItem.quantity =
                    Number(existingItem.quantity || 0) + 1;
            } else {
                cart.push({
                    ...product,
                    quantity: 1
                });
            }

            localStorage.setItem(CART_KEY, JSON.stringify(cart));

            updateCartCount();

            button.textContent = "Added to Cart ✓";

            setTimeout(() => {
                button.textContent = "Add to Cart";
            }, 1200);

        });

    });

    updateCartCount();

});
