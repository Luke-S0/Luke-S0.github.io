const deletionButton = document.getElementById("clear-local-storage")

deletionButton.addEventListener("click", () => {
    localStorage.clear()
})