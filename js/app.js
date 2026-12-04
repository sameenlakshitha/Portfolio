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

// about scroll anim
const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.remove("reveal-hidden");
                entry.target.classList.add("reveal-visible");
                revealObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15
    });
    revealElements.forEach(element => {
        element.classList.add("reveal-hidden");
        revealObserver.observe(element);
    });
}

if (window.lucide) {
    lucide.createIcons();
}

// email sender from Formspree
const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");
const sendBtn = contactForm.querySelector(".send-btn");

contactForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    sendBtn.disabled = true;
    formStatus.textContent = "Sending your message...";
    formStatus.style.color = "#92775d";

    try {
        const response = await fetch(contactForm.action, {
            method: "POST",
            body: new FormData(contactForm),
            headers: {
                Accept: "application/json"
            }
        });
        if (!response.ok) {
            throw new Error("Message failed");
        }
        formStatus.textContent = "Message sent successfully!";
        formStatus.style.color = "#43845b";
        contactForm.reset();
    } catch (error) {
        formStatus.textContent = "Unable to send. Please try again.";
        formStatus.style.color = "#b94a48";
    } finally {
        sendBtn.disabled = false;
    }
});