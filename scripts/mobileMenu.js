const mobileMenuButton = document.getElementById("mobile-menu-btn");
const mobileMenuContainer = document.getElementById("mobile-nav-container");

mobileMenuButton.addEventListener("click", () => {
    isHidden = mobileMenuContainer.getAttribute("hidden")
    if (isHidden) {
        mobileMenuContainer.removeAttribute("hidden")
    }
    else {
        mobileMenuContainer.setAttribute("hidden", "")
    }
})