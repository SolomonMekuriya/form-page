// ==========================================
// Inventory and Asset Management System
// Main JavaScript Functionality
// ==========================================

// Wait until the HTML document is fully loaded
document.addEventListener("DOMContentLoaded", () => {

    // Get Started button
    const getStartedBtn = document.querySelector(".get-started-btn");

    // Navigation links
    const navLinks = document.querySelectorAll(".nav-link");

    // Get Started button functionality
    if (getStartedBtn) {
        getStartedBtn.addEventListener("click", () => {
            alert("Welcome to the Inventory and Asset Management System!");
        });
    }

    // Navigation links functionality
    navLinks.forEach((link) => {
        link.addEventListener("click", (event) => {

            const href = link.getAttribute("href");

            if (href && href.startsWith("#")) {
                const section = document.querySelector(href);

                if (section) {
                    event.preventDefault();

                    section.scrollIntoView({
                        behavior: "smooth"
                    });
                }
            }
        });
    });

    console.log("Inventory Management System loaded successfully!");

});