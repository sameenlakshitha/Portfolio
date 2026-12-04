(() => {
    const navbar = document.querySelector(".navbar");
    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.querySelectorAll(".nav-links a");
    if (!navbar || !menuToggle) return;
    function setMenu(open) {
        navbar.classList.toggle("menu-open", open);
        menuToggle.setAttribute("aria-expanded", String(open));
        menuToggle.setAttribute(
            "aria-label",
            open ? "Close navigation" : "Open navigation"
        );
    }
    menuToggle.addEventListener("click", () => {
        setMenu(!navbar.classList.contains("menu-open"));
    });
    navLinks.forEach(link => {
        link.addEventListener("click", () => {
            setMenu(false);
        });
    });
    document.addEventListener("click", event => {
        if (!navbar.contains(event.target)) {
            setMenu(false);
        }
    });
    document.addEventListener("keydown", event => {
        if (event.key === "Escape" &&
            navbar.classList.contains("menu-open")) {
            setMenu(false);
            menuToggle.focus();
        }
    });
    window.matchMedia("(max-width: 992px)")
        .addEventListener("change", () => {
            setMenu(false);
        });
})();