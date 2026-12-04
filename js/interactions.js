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

(() => {
    const cards = document.querySelectorAll(
        ".skill-card, .project-card, .info-card, .value-card"
    );
    const supported = window.matchMedia(
        "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)"
    );
    cards.forEach(card => {
        card.classList.add("glass-reflection");
        card.addEventListener("pointermove", event => {
            if (!supported.matches || event.pointerType !== "mouse") return;
            const rect = card.getBoundingClientRect();
            const x = event.clientX - rect.left;
            const y = event.clientY - rect.top;
            card.style.setProperty("--mouse-x", `${x}px`);
            card.style.setProperty("--mouse-y", `${y}px`);
            card.classList.add("reflection-active");
        });
        card.addEventListener("pointerleave", () => {
            card.classList.remove("reflection-active");
        });
    });
    supported.addEventListener("change", () => {
        cards.forEach(card => {
            card.classList.remove("reflection-active");
        });
    });
})();


(() => {
    const headings = document.querySelectorAll(".cinematic-heading");
    if (!("IntersectionObserver" in window) ||
        window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("text-reveal-visible");
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.25
    });
    headings.forEach(heading => {
        heading.classList.add("text-reveal-ready");
        observer.observe(heading);
    });
})();