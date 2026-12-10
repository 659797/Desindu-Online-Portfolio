
/* =====================================
   1. PROJECT DETAILS
===================================== */

const projects = [

    {
        title: "Mango Tree Restaurant Website",
        category: "web",
        type: "WEB DEVELOPMENT",
        image: "assets/projects/mango-tree.jpg",
        description: "A modern, responsive restaurant website with attractive layouts, intuitive navigation and a customer-friendly experience.",
        tech: ["HTML", "CSS", "JavaScript"],
        link: "https://lnkd.in/g3zXaMXH"
    },

    {
        title: "Ancient Rock Villa",
        category: "web",
        type: "VILLA & GUEST HOUSE WEBSITE",
        image: "assets/projects/ancient-rock-villa.jpg",
        description: "A responsive hospitality website featuring accommodation showcases, room details, interactive restaurant menus, shopping cart, WhatsApp checkout and image gallery.",
        tech: ["HTML5", "CSS3", "JavaScript", "Vercel"],
        link: "https://lnkd.in/eY82uKMv"
    },

    {
        title: "Pineapple Café",
        category: "web",
        type: "PREMIUM CAFÉ WEBSITE",
        image: "assets/projects/pineapple-cafe.jpg",
        description: "A tropical-themed café website with menu filtering, shopping cart, checkout, pickup and delivery options and WhatsApp ordering.",
        tech: ["HTML5", "CSS3", "JavaScript"],
        link: "https://lnkd.in/gFT_zGMa"
    },

    {
        title: "D Travels",
        category: "web",
        type: "VEHICLE BOOKING WEBSITE",
        image: "assets/projects/d-travels.jpg",
        description: "A vehicle rental website with vehicle information, per-kilometre pricing, automatic trip cost estimation and WhatsApp booking inquiries.",
        tech: ["HTML5", "CSS3", "JavaScript", "GitHub Pages"],
        link: "https://lnkd.in/g3ZYbiEu"
    },

    {
        title: "EduTrack Student Portal",
        category: "application",
        type: "STUDENT MANAGEMENT APPLICATION",
        image: "assets/projects/edutrack.jpg",
        description: "An interactive academic portal for student and course management, assignments, grades, attendance, dashboard statistics and CRUD operations.",
        tech: ["HTML5", "CSS3", "JavaScript", "Chart.js"],
        link: "https://lnkd.in/gF_49u7u"
    },

    {
        title: "NextChat",
        category: "application",
        type: "CHAT APPLICATION",
        image: "assets/projects/nextchat.jpg",
        description: "A WhatsApp-inspired messaging application with user accounts, one-to-one messaging, search, reactions, file sharing, unread counts and dark mode.",
        tech: ["HTML5", "CSS3", "JavaScript", "LocalStorage"],
        link: "https://lnkd.in/gag-c7pz"
    },

    {
        title: "FitZone QA Dashboard",
        category: "qa",
        type: "QA MANAGEMENT MODULE",
        image: "assets/projects/fitzone-qa.jpg",
        description: "A QA dashboard for managing defects, priorities, severity, test cases and testing reports, with search, filtering and issue management.",
        tech: ["HTML5", "CSS3", "JavaScript"],
        link: "https://lnkd.in/gQEukjRZ"
    },

    {
        title: "Q-Track QA Management System",
        category: "qa",
        type: "SOFTWARE TESTING PLATFORM",
        image: "assets/projects/qtrack.jpg",
        description: "A web-based QA system covering requirements, test scenarios, test cases, test execution, defect tracking, RTM and quality reporting.",
        tech: ["HTML5", "CSS3", "JavaScript", "LocalStorage"],
        link: "https://lnkd.in/gw4DT4ps"
    }

];


/* =====================================
   2. DISPLAY PROJECTS
===================================== */

const projectsGrid = document.getElementById("projectsGrid");

function renderProjects(filter = "all") {

    const filteredProjects = projects.filter(project =>
        filter === "all" || project.category === filter
    );

    projectsGrid.innerHTML = filteredProjects.map(project => `

        <article class="project-card reveal">

            <a class="project-image"
               href="${project.link}"
               target="_blank"
               rel="noopener"
               aria-label="Open ${project.title}">

                <img
                    src="${project.image}"
                    alt="${project.title} screenshot"
                    loading="lazy"
                    onerror="this.parentElement.classList.add('no-image'); this.remove();"
                >

                <span class="image-fallback">
                    <span>DM<span>.</span></span>
                    <small>PROJECT PREVIEW</small>
                </span>

                <span class="image-arrow">↗</span>

            </a>

            <div class="project-info">

                <p class="project-type">${project.type}</p>

                <h3>${project.title}</h3>

                <p class="project-description">
                    ${project.description}
                </p>

                <div class="tech-list">

                    ${project.tech.map(technology =>
                        `<span>${technology}</span>`
                    ).join("")}

                </div>

                <a class="project-link"
                   href="${project.link}"
                   target="_blank"
                   rel="noopener">

                    View Project <span>↗</span>

                </a>

            </div>

        </article>

    `).join("");

    observeReveals();
}


/* =====================================
   3. PROJECT FILTERS
===================================== */

document.getElementById("projectFilters")
    .addEventListener("click", event => {

        const button = event.target.closest(".filter-btn");

        if (!button) return;

        document.querySelectorAll(".filter-btn")
            .forEach(item => item.classList.remove("active"));

        button.classList.add("active");

        renderProjects(button.dataset.filter);

    });


/* =====================================
   4. MOBILE NAVIGATION
===================================== */

const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");

menuToggle.addEventListener("click", () => {

    const isOpen = nav.classList.toggle("open");

    menuToggle.classList.toggle("open", isOpen);

    menuToggle.setAttribute("aria-expanded", String(isOpen));

});

nav.querySelectorAll("a").forEach(link => {

    link.addEventListener("click", () => {

        nav.classList.remove("open");
        menuToggle.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");

    });

});


/* =====================================
   5. ROTATING PROFESSIONAL TITLES
===================================== */

const roles = [
    "Software Development",
    "Quality Assurance",
    "Project Management",
    "Data Analytics"
];

let roleIndex = 0;

const typedRole = document.getElementById("typedRole");

setInterval(() => {

    typedRole.classList.add("role-out");

    setTimeout(() => {

        roleIndex = (roleIndex + 1) % roles.length;

        typedRole.textContent = roles[roleIndex];

        typedRole.classList.remove("role-out");

    }, 260);

}, 2400);


/* =====================================
   6. SCROLL REVEAL ANIMATIONS
===================================== */

function observeReveals() {

    const observer = new IntersectionObserver(entries => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("visible");

                observer.unobserve(entry.target);

            }

        });

    }, {
        threshold: 0.12
    });

    document.querySelectorAll(".reveal:not(.visible)")
        .forEach(element => observer.observe(element));

}

observeReveals();


/* =====================================
   7. ACTIVE NAVIGATION
===================================== */

const sections = document.querySelectorAll("main section[id]");
const navLinks = document.querySelectorAll(".nav-link");

const sectionObserver = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if (!entry.isIntersecting) return;

        navLinks.forEach(link => {

            link.classList.toggle(
                "active",
                link.getAttribute("href") === `#${entry.target.id}`
            );

        });

    });

}, {
    rootMargin: "-35% 0px -55% 0px"
});

sections.forEach(section => sectionObserver.observe(section));


/* =====================================
   8. CURRENT YEAR
===================================== */

document.getElementById("year").textContent =
    new Date().getFullYear();


/* =====================================
   9. INITIALIZE
===================================== */

renderProjects();
