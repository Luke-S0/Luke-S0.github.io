const mobileMenuButton = document.getElementById("mobile-menu-btn");
const mobileMenuContainer = document.getElementById("mobile-nav-container");

mobileMenuButton.addEventListener("click", () => {
    mobileMenuContainer.hidden = !mobileMenuContainer.hidden
})