const mouseLight = document.querySelector(".mouse-light");

document.addEventListener("mousemove", (event) => {
    mouseLight.style.left = event.clientX + "px";
    mouseLight.style.top = event.clientY + "px";
});