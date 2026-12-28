const mobileMenuButton = document.getElementById("mobile-menu-btn");
const mobileMenuContainer = document.getElementById("mobile-nav-container");

mobileMenuButton.addEventListener("click", () => {
    const status = mobileMenuContainer.style.display;
    if (status === "none") {
        mobileMenuContainer.style.display = "block"
        mobileMenuButton.setAttribute("aria-expanded", "true")
    }
    else if (status === "block") {
        mobileMenuContainer.style.display = "none"
        mobileMenuButton.setAttribute("aria-expanded", "false")
    }
})