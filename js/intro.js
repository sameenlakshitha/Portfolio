(() => {
    const root = document.documentElement;
    const intro = document.getElementById("siteIntro");
    const canvas = document.getElementById("introCanvas");
    const skip = document.getElementById("introSkip");
    if (!intro || !root.classList.contains("intro-active")) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) {
        root.classList.remove("intro-active");
        return;
    }

    let width, height, centerX, centerY;
    let particles = [];
    let shapes = [];
    let animationFrame;
    let startTime;
    let finished = false;

    const TOTAL_DURATION = 6800;
    const PORTAL_START = 5500;

    const palette = [
        "#987b62",
        "#b99a7a",
        "#c5aa90",
        "#dfc5a8",
        "#fff5e5"
    ];

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );

    // Mathematical easing
    const clamp = value => Math.max(0, Math.min(1, value));
    const lerp = (a, b, t) => a + (b - a) * t;
    const smooth = t => t * t * (3 - 2 * t);
    const easeOut = t => 1 - Math.pow(1 - t, 3);

    // Four-point sparkle geometry
    function sparklePath(context, x, y, radius) {
        context.beginPath();
        context.moveTo(x, y - radius);

        context.bezierCurveTo(
            x + radius * 0.24, y - radius * 0.20,
            x + radius * 0.20, y - radius * 0.24,
            x + radius, y
        );

        context.bezierCurveTo(
            x + radius * 0.20, y + radius * 0.24,
            x + radius * 0.24, y + radius * 0.20,
            x, y + radius
        );

        context.bezierCurveTo(
            x - radius * 0.24, y + radius * 0.20,
            x - radius * 0.20, y + radius * 0.24,
            x - radius, y
        );

        context.bezierCurveTo(
            x - radius * 0.20, y - radius * 0.24,
            x - radius * 0.24, y - radius * 0.20,
            x, y - radius
        );

        context.closePath();
    }

    // Create particle positions from a shape or word
    function sampleShape(word, count) {
        const buffer = document.createElement("canvas");
        buffer.width = width;
        buffer.height = height;

        const brush = buffer.getContext("2d");
        brush.fillStyle = "#ffffff";

        if (word === "sparkle") {
            const radius = Math.min(width, height) * 0.115;
            sparklePath(brush, centerX, centerY, radius);
            brush.fill();
        } else {
            const fontSize = Math.min(width * 0.18, 150);
            brush.font = `italic 500 ${fontSize}px "Bodoni Moda", Georgia`;
            brush.textAlign = "center";
            brush.textBaseline = "middle";
            brush.fillText(word, centerX, centerY, width * 0.86);
        }

        const pixels = brush.getImageData(
            0, 0, width, height
        ).data;

        const points = [];

        for (let y = 0; y < height; y += 2) {
            for (let x = 0; x < width; x += 2) {
                const index = (y * width + x) * 4;
                if (pixels[index + 3] > 120) {
                    points.push({ x, y });
                }
            }
        }

        if (!points.length) {
            return Array.from({ length: count }, () => ({
                x: centerX,
                y: centerY
            }));
        }

        points.sort((a, b) => a.x - b.x || a.y - b.y);

        return Array.from({ length: count }, (_, i) => {
            return points[Math.floor(i / count * points.length)];
        });
    }

    // Initialize particle data
    function initialize() {
        width = Math.max(1, Math.floor(intro.clientWidth));
        height = Math.max(1, Math.floor(intro.clientHeight));

        centerX = width / 2;
        centerY = height / 2;

        const dpr = Math.min(window.devicePixelRatio || 1, 1.5);

        canvas.width = width * dpr;
        canvas.height = height * dpr;

        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

        const count = width < 600 ? 1000 : 2200;

        shapes = [
            sampleShape("sparkle", count),
            sampleShape("Imagine", count),
            sampleShape("Design.", count),
            sampleShape("Create.", count),
        ];

        particles = Array.from({ length: count }, () => {
            const angle = Math.random() * Math.PI * 2;
            const distance = Math.random() * Math.min(width, height) * 0.45;

            return {
                startX: centerX + Math.cos(angle) * distance,
                startY: centerY + Math.sin(angle) * distance,
                flowX: (Math.random() - 0.3) * 150,
                flowY: (Math.random() - 0.5) * 140,
                phase: Math.random() * Math.PI * 2,
                delay: Math.random() * 0.18,
                size: 0.6 + Math.random() * 1.1,
                color: palette[Math.floor(Math.random() * palette.length)]
            };
        });
    }

    // Champagne silk background
    function drawBackground(time) {
        ctx.globalAlpha = 1;
        ctx.globalCompositeOperation = "source-over";

        const gradient = ctx.createRadialGradient(
            width * 0.42, height * 0.38, 0,
            width * 0.5, height * 0.5,
            Math.hypot(width, height) * 0.65
        );

        gradient.addColorStop(0, "#fffaf5");
        gradient.addColorStop(0.5, "#f0e2d5");
        gradient.addColorStop(1, "#d5bba2");

        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, width, height);

        // Flowing silk curves
        for (let i = 0; i < 4; i++) {
            const wave = Math.sin(time * 0.7 + i) * 25;
            const y = height * (0.70 + i * 0.085);

            const silk = ctx.createLinearGradient(
                0, y - 100, 0, height
            );

            silk.addColorStop(0, "rgba(255,250,245,0.55)");
            silk.addColorStop(0.5, "rgba(197,170,144,0.14)");
            silk.addColorStop(1, "rgba(255,255,255,0.1)");

            ctx.beginPath();
            ctx.moveTo(-50, y + wave);
            ctx.bezierCurveTo(
                width * 0.25, y - height * 0.25,
                width * 0.65, y + height * 0.17,
                width + 50, y - height * 0.22 + wave
            );
            ctx.lineTo(width + 50, height + 50);
            ctx.lineTo(-50, height + 50);
            ctx.closePath();

            ctx.fillStyle = silk;
            ctx.fill();

            ctx.strokeStyle = "rgba(255,255,255,0.55)";
            ctx.lineWidth = 1.2;
            ctx.stroke();
        }
    }

    // Render particle transformations
    function drawParticles(from, to, progress, initial = false) {
        particles.forEach((particle, index) => {
            const local = smooth(clamp(
                (progress - particle.delay) / (1 - particle.delay)
            ));

            const vapor = Math.sin(local * Math.PI);

            const source = initial
                ? { x: particle.startX, y: particle.startY }
                : shapes[from][index];

            const target = shapes[to][index];

            const x = lerp(source.x, target.x, local)
                + particle.flowX * vapor;

            const y = lerp(source.y, target.y, local)
                + particle.flowY * vapor
                + Math.sin(particle.phase + local * 8) * 12 * vapor;

            ctx.globalAlpha = initial
                ? Math.min(1, 0.1 + local * 1.5)
                : 1 - vapor * 0.45;

            ctx.fillStyle = particle.color;
            ctx.beginPath();
            ctx.arc(x, y, particle.size, 0, Math.PI * 2);
            ctx.fill();
        });

        ctx.globalAlpha = 1;
    }

    // Soft light behind the particles
    function drawGlow(time) {
        const radius = Math.min(width, height) * 0.36;

        const glow = ctx.createRadialGradient(
            centerX, centerY, 0,
            centerX, centerY, radius
        );

        glow.addColorStop(
            0,
            `rgba(255,250,235,${0.45 + Math.sin(time * 2) * 0.1})`
        );

        glow.addColorStop(1, "rgba(255,250,235,0)");

        ctx.fillStyle = glow;
        ctx.fillRect(0, 0, width, height);
    }

    // Open the sparkle-shaped portal
    function drawPortal(progress) {
        const initialRadius = Math.min(width, height) * 0.115;
        const finalRadius = Math.hypot(width, height) * 2.8;

        const radius = lerp(
            initialRadius,
            finalRadius,
            progress * progress
        );

        ctx.save();

        // Golden illuminated portal border
        sparklePath(ctx, centerX, centerY, radius);
        ctx.strokeStyle = "#fff5df";
        ctx.lineWidth = 7;
        ctx.shadowColor = "#c5aa90";
        ctx.shadowBlur = 35;
        ctx.stroke();

        // Cut a transparent sparkle-shaped opening
        ctx.shadowBlur = 0;
        ctx.globalCompositeOperation = "destination-out";
        ctx.fillStyle = "#000000";
        ctx.fill();

        ctx.restore();
    }

    // Restore the website
    const inactiveElements = [];

    function finish() {
        if (finished) return;
        finished = true;

        cancelAnimationFrame(animationFrame);

        root.classList.remove("intro-active", "intro-reveal");

        inactiveElements.forEach(element => {
            element.inert = false;
        });

        try {
            sessionStorage.setItem("portfolioIntroSeen", "true");
        } catch (error) {
            // Continue if browser storage is unavailable
        }

        window.removeEventListener("resize", resize);
        window.removeEventListener("intro-timeout", finish);
        reducedMotion.removeEventListener("change", motionChanged);

        intro.remove();
    }

    // Complete cinematic timeline
    function animate(now) {
        if (finished) return;

        try {
            if (!startTime) startTime = now;

            const time = now - startTime;

            if (time >= TOTAL_DURATION) {
                finish();
                return;
            }

            ctx.clearRect(0, 0, width, height);
            drawBackground(time / 1000);
            drawGlow(time / 1000);

            if (time < 800) {
                // Golden dust forms the sparkle
                drawParticles(0, 0, easeOut(time / 800), true);

            } else if (time < 1150) {
                // Hold the sparkle
                drawParticles(0, 0, 1);

            } else if (time < 2000) {
                // Sparkle transforms into Imagine.
                drawParticles(0, 1, (time - 1150) / 850);

            } else if (time < 2200) {
                drawParticles(1, 1, 1);

            } else if (time < 3050) {
                // Imagine. transforms into Create.
                drawParticles(1, 2, (time - 2200) / 850);

            } else if (time < 3250) {
                drawParticles(2, 2, 1);

            } else if (time < 4100) {
                // Create. transforms into Sameen.
                drawParticles(2, 3, (time - 3250) / 850);

            } else if (time < 4350) {
                drawParticles(3, 3, 1);

            } else if (time < 5050) {
                // Create transforms into the sparkle
                drawParticles(3, 0, (time - 4350) / 700);

            } else if (time < PORTAL_START) {
                // Hold the final sparkle
                drawParticles(0, 0, 1);

            } else {
                // Reveal the actual homepage
                root.classList.add("intro-reveal");
                intro.classList.add("is-opening");

                const progress = clamp(
                    (time - PORTAL_START) /
                    (TOTAL_DURATION - PORTAL_START)
                );

                drawPortal(progress);
            }

            intro.classList.add("canvas-ready");
            animationFrame = requestAnimationFrame(animate);

        } catch (error) {
            console.error("Intro animation error:", error);
            finish();
        }
    }

    function resize() {
        if (finished) return;
        try {
            initialize();
        } catch (error) {
            finish();
        }
    }

    function motionChanged(event) {
        if (event.matches) finish();
    }

    // Skip and accessibility support
    skip.addEventListener("click", finish);

    intro.addEventListener("keydown", event => {
        if (event.key === "Escape") finish();
    });

    window.addEventListener("intro-timeout", finish);
    window.addEventListener("resize", resize);
    reducedMotion.addEventListener("change", motionChanged);

    // Prevent interaction with the website behind the intro
    Array.from(document.body.children).forEach(element => {
        if (
            element !== intro &&
            !["SCRIPT", "STYLE", "LINK"].includes(element.tagName) &&
            !element.inert
        ) {
            element.inert = true;
            inactiveElements.push(element);
        }
    });

    skip.focus({ preventScroll: true });

    // Wait briefly for our typography to load
    Promise.race([
        document.fonts.ready,
        new Promise(resolve => setTimeout(resolve, 700))
    ]).then(() => {
        if (finished) return;

        try {
            initialize();
            animationFrame = requestAnimationFrame(animate);
        } catch (error) {
            console.error("Intro initialization error:", error);
            finish();
        }
    });
})();