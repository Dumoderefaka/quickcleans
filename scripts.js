document.addEventListener("DOMContentLoaded", function () {

    // Mobile navigation
    const menuToggle = document.getElementById("menu-toggle");
    const navigation = document.getElementById("navigation");

    if (menuToggle && navigation) {
        menuToggle.addEventListener("click", function () {
            const isOpen = navigation.classList.toggle("show");
            menuToggle.setAttribute("aria-expanded", isOpen);
        });
    }

    // Pricing calculator
    const servicePrice = document.getElementById("service-price");
    const addOns = document.querySelectorAll(".addon");
    const estimatedTotal = document.getElementById("estimated-total");

    function calculateTotal() {
        let total = Number(servicePrice.value);

        addOns.forEach(function (addon) {
            if (addon.checked) {
                total += Number(addon.value);
            }
        });

        estimatedTotal.textContent = "$" + total.toFixed(2);
    }

    if (servicePrice && estimatedTotal) {

        servicePrice.addEventListener("change", calculateTotal);

        addOns.forEach(function (addon) {
            addon.addEventListener("change", calculateTotal);
        });

        calculateTotal();
    }

});

// Prevent booking dates in the past

const bookingDate = document.getElementById("date");

if (bookingDate) {

    const today = new Date();

    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, "0");
    const day = String(today.getDate()).padStart(2, "0");

    bookingDate.min = year + "-" + month + "-" + day;

}