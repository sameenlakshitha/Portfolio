(() => {
    const supported = window.matchMedia(
        "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)"
    );
    const buttons = document.querySelectorAll(
        ".hero-buttons a, .talk-btn, .about-btn, .send-btn"
    );
    buttons.forEach(button => {
        button.classList.add("magnetic-btn");
        button.addEventListener("pointermove", event => {
            if (!supported.matches || event.pointerType !== "mouse" || button.disabled) return;
            const rect = button.getBoundingClientRect();
            const x = event.clientX - rect.left - rect.width / 2;
            const y = event.clientY - rect.top - rect.height / 2;
            button.style.translate = `${x * 0.15}px ${y * 0.15}px`;
        });
        button.addEventListener("pointerleave", () => {
            button.style.translate = "0px 0px";
        });
    });
    supported.addEventListener("change", () => {
        buttons.forEach(button => {
            button.style.translate = "0px 0px";
        });
    });
})();