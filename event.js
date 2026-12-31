
        document.addEventListener("DOMContentLoaded", function () {

            const CART_KEY = "beanBoutiqueCart";

            let cart = [];

            try {
                cart = JSON.parse(localStorage.getItem(CART_KEY)) || [];
            } catch (error) {
                cart = [];
            }

            const totalItems = cart.reduce(function (total, item) {
                return total + Number(item.quantity || 1);
            }, 0);

            document.querySelectorAll("#cartCount").forEach(function (element) {
                element.textContent = totalItems;
            });

        });
