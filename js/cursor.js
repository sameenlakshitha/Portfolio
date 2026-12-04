(() => {
    const cursor = document.getElementById("customCursor");
    if (!cursor) return;
    const label = cursor.querySelector(".cursor-label");
    const ripple = cursor.querySelector(".cursor-ripple");
    const supported = window.matchMedia(
        "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)"
    );

    function hideCursor() {
        cursor.classList.remove("visible", "is-clicking");
        document.body.classList.remove("cursor-enabled");
    }

    document.addEventListener("pointermove", (event) => {
        if (!supported.matches || event.pointerType !== "mouse") {
            hideCursor();
            return;
        }

        const target = event.target;
        document.body.classList.add("cursor-enabled");
        cursor.style.transform =
            `translate3d(${event.clientX}px, ${event.clientY}px, 0)`;

        cursor.classList.remove("is-hover", "is-context");
        label.textContent = "";

        // Keep native text cursor
        if (target.closest("input, textarea, [contenteditable='true']")) {
            cursor.classList.remove("visible");
            return;
        }

        cursor.classList.add("visible");

        // Interactive 3D model
        if (target.closest("#three-container")) {
            cursor.classList.add("is-context");
            label.textContent = "DRAG";
        }
        // Clickable project previews
        else if (target.closest(".project-preview a, a.project-preview")) {
            cursor.classList.add("is-context");
            label.textContent = "VIEW";
        }
        // Buttons and links
        else if (target.closest("a, button, select, [role='button']")) {
            cursor.classList.add("is-hover");
        }
    }, { passive: true });

    document.addEventListener("pointerdown", (event) => {
        if (!cursor.classList.contains("visible")) return;
        if (event.pointerType !== "mouse") return;
        cursor.classList.add("is-clicking");
        ripple.classList.remove("active");
        void ripple.offsetWidth;
        ripple.classList.add("active");
    });

    window.addEventListener("pointerup", () => {
        cursor.classList.remove("is-clicking");
    });

    window.addEventListener("pointercancel", hideCursor);
    document.documentElement.addEventListener("pointerleave", hideCursor);
    window.addEventListener("blur", hideCursor);
    supported.addEventListener("change", hideCursor);
})();