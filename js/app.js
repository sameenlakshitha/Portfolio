const silk1 = document.querySelector(".silk-1");
const silk2 = document.querySelector(".silk-2");
const silk3 = document.querySelector(".silk-3");

window.addEventListener("scroll", () => {
    const scrollY = window.scrollY;
    silk1.style.translate = `0 ${-scrollY * 0.15}px`;
    silk2.style.translate = `0 ${-scrollY * 0.25}px`;
    silk3.style.translate = `0 ${-scrollY * 0.10}px`;
});

//liquid glass nav
const navLinks = document.querySelectorAll(".nav-links a");
const glassIndicator = document.querySelector(".glass-indicator");

function moveGlass(link) {
    glassIndicator.style.width = link.offsetWidth + "px";
    glassIndicator.style.transform =
        `translateX(${link.offsetLeft}px)`;
}
navLinks.forEach(link => {
    link.addEventListener("click", () => {
        navLinks.forEach(item => {
            item.classList.remove("active");
        });
        link.classList.add("active");
        moveGlass(link);
    });
});
moveGlass(document.querySelector(".nav-links .active"));

window.addEventListener("resize", () => {
    moveGlass(document.querySelector(".nav-links .active"));
});

if (window.lucide) {
    lucide.createIcons();
}