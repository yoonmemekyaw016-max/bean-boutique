
// ======================================
// 1. SEARCH FUNCTION
// ======================================

const searchInput = document.getElementById("searchInput");
const searchResult = document.getElementById("searchResult");

if (searchInput) {
    searchInput.addEventListener("input", function () {
        const searchValue = searchInput.value.toLowerCase();
        const categoryCards = document.querySelectorAll(".category-card");

        let found = 0;

        categoryCards.forEach(function (card) {
            const searchText = (card.dataset.search || "").toLowerCase();

            if (searchText.includes(searchValue)) {
                card.style.display = "block";
                found++;
            } else {
                card.style.display = "none";
            }
        });

        if (searchResult) {
            searchResult.textContent =
                searchValue === "" ? "" :
                found > 0 ? found + " result(s) found" :
                "No results found";
        }
    });
}


// ======================================
// 2. FEATURED PRODUCT SLIDESHOW
// ======================================

document.addEventListener("DOMContentLoaded", function () {

    const slides = document.querySelectorAll(".slider .slide");

    let currentSlide = 0;
    let autoSlide;

    function showSlide(index) {

        if (slides.length === 0) return;

        slides.forEach(function (slide) {
            slide.classList.remove("active");
        });

        currentSlide = (index + slides.length) % slides.length;

        slides[currentSlide].classList.add("active");
    }

    // PREVIOUS AND NEXT BUTTONS

    window.changeSlide = function (direction) {

        showSlide(currentSlide + direction);

        clearInterval(autoSlide);
        startAutoSlide();
    };

    // AUTOMATIC SLIDESHOW

    function startAutoSlide() {

        if (slides.length > 1) {

            autoSlide = setInterval(function () {
                showSlide(currentSlide + 1);
            }, 4000);

        }
    }

    if (slides.length > 0) {
        showSlide(0);
        startAutoSlide();
    }

});


// ======================================
// 3. DISCOUNT POPUP
// ======================================

document.addEventListener("DOMContentLoaded", function () {

    const discountModal = document.getElementById("discountModal");

    if (
        discountModal &&
        !localStorage.getItem("beanBoutiqueVisited")
    ) {

        setTimeout(function () {
            discountModal.style.display = "flex";
        }, 1500);

        localStorage.setItem("beanBoutiqueVisited", "yes");
    }

});


// CLOSE POPUP

function closeModal() {

    const discountModal = document.getElementById("discountModal");

    if (discountModal) {
        discountModal.style.display = "none";
    }
}


// ======================================
// 4. DISCOUNT SIGNUP
// ======================================

function signupDiscount(event) {

    event.preventDefault();

    alert("Thank you for joining Bean Boutique!");

    closeModal();
}


// ======================================
// 5. NEWSLETTER SIGNUP
// ======================================

function subscribeNewsletter(event) {

    event.preventDefault();

    alert("Thank you for subscribing to Bean Boutique!");

    event.target.reset();
}
