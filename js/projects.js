const projectData = {
    staffflow: {
        title: "StaffFlow",
        category: "Employee Management System",
        image: "../assets/images/staffflow.png",
        description: "A modern employee management platform designed to simplify workforce administration, employee records and departmental operations through an intuitive dashboard.",
        features: [
            "Employee CRUD Operations",
            "Dashboard Analytics",
            "Department Management",
            "Search and Filtering",
            "User Authentication",
            "REST API Integration"
        ],
        technologies: [
            "HTML5", "CSS3", "JavaScript",
            "Bootstrap", "REST API", "Supabase"
        ],
        github: "https://github.com/sameenlakshitha/StaffFlow-Employee-Management-System",
        demo: "https://frolicking-elf-c0ff66.netlify.app/html/login.html"
    },
    grillmaster: {
        title: "GrillMaster",
        category: "Point of Sale System",
        image: "../assets/images/grillmaster.png",
        description: "A restaurant point of sale system designed to simplify customer orders, product management and billing through a modern and user-friendly interface.",
        features: [
            "Product Management",
            "Customer Management",
            "Order Management",
            "Automatic Price Calculation",
            "Order Summary",
            "Shopping Cart"
        ],
        technologies: [
            "HTML5", "CSS3", "JavaScript"
        ],
        github: "https://github.com/sameenlakshitha/GrillMaster-POS-System",
        demo: "https://grillmasterpossystem.netlify.app/"
    },
    tiebreaker: {
        title: "The Tiebreaker",
        category: "AI Decision Intelligence",
        image: "../assets/images/tiebreaker.png",
        description: "An AI-powered decision intelligence platform designed to help users evaluate alternatives and make informed decisions through interactive analysis.",
        features: [
            "AI-Powered Analysis",
            "Interactive SWOT Analysis",
            "Decision Evaluation",
            "PDF Report Generation"
        ],
        technologies: [
            "TypeScript", "AI"
        ],
        github: "https://github.com/sameenlakshitha/the-tiebreaker",
        demo: null
    }
};


const projectModal = document.getElementById("projectModal");
const modalClose = document.getElementById("modalClose");
const projectButtons = document.querySelectorAll("[data-project]");

function openProject(projectKey) {
    const project = projectData[projectKey];
    if (!project) return;

    document.getElementById("modalTitle").textContent = project.title;
    document.getElementById("modalCategory").textContent = project.category;
    document.getElementById("modalDescription").textContent = project.description;

    const modalImage = document.getElementById("modalImage");
    modalImage.src = project.image;
    modalImage.alt = project.title + " preview";

    document.getElementById("modalFeatures").innerHTML =
        project.features.map(feature => `
            <div class="modal-feature">
                <i data-lucide="check-circle"></i>
                <span>${feature}</span>
            </div>
        `).join("");

    document.getElementById("modalTechnologies").innerHTML =
        project.technologies.map(tech => `
            <span>${tech}</span>
        `).join("");

    document.getElementById("modalLinks").innerHTML = `
        <a href="${project.github}" target="_blank" rel="noopener noreferrer">
            <i data-lucide="github"></i>
            Source Code
            <i data-lucide="arrow-up-right"></i>
        </a>
        ${project.demo ? `
            <a href="${project.demo}" target="_blank" rel="noopener noreferrer">
                <i data-lucide="globe"></i>
                Live Demo
                <i data-lucide="arrow-up-right"></i>
            </a>
        ` : ""}
    `;

    projectModal.showModal();
    projectModal.scrollTop = 0;
    document.body.classList.add("modal-open");

    if (window.lucide) lucide.createIcons();
}

projectButtons.forEach(button => {
    button.addEventListener("click", () => {
        openProject(button.dataset.project);
    });
});

modalClose.addEventListener("click", () => {
    projectModal.close();
});

projectModal.addEventListener("click", event => {
    if (event.target === projectModal) {
        const rect = projectModal.getBoundingClientRect();
        if (event.clientX < rect.left ||
            event.clientX > rect.right ||
            event.clientY < rect.top ||
            event.clientY > rect.bottom) {
            projectModal.close();
        }
    }
});

projectModal.addEventListener("close", () => {
    document.body.classList.remove("modal-open");
});