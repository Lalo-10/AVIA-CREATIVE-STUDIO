/* =========================================================
   AVIA Creative Studio — Shared Interactions
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    /* =====================================================
       01. GENERAL CONFIGURATION
       ===================================================== */

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const header = document.querySelector(".site-header");
    const toggle = document.querySelector(".menu-toggle");
    const nav = document.querySelector(".main-nav");


    /* =====================================================
       02. HEADER SCROLL EFFECT
       ===================================================== */

    const updateHeader = () => {
        header?.classList.toggle("scrolled", window.scrollY > 40);
    };

    window.addEventListener("scroll", updateHeader, { passive: true });

    updateHeader();


    /* =====================================================
       03. MOBILE MENU
       ===================================================== */

    function closeMenu() {
        toggle?.classList.remove("active");
        nav?.classList.remove("active");
        document.body.classList.remove("menu-open");

        toggle?.setAttribute("aria-expanded", "false");
        toggle?.setAttribute("aria-label", "Abrir menú");
    }

    function openMenu() {
        toggle?.classList.add("active");
        nav?.classList.add("active");
        document.body.classList.add("menu-open");

        toggle?.setAttribute("aria-expanded", "true");
        toggle?.setAttribute("aria-label", "Cerrar menú");
    }

    if (toggle && nav) {

        // Toggle menu on click
        toggle.addEventListener("click", () =>
            nav.classList.contains("active") ? closeMenu() : openMenu()
        );

        // Close menu when clicking a navigation link
        nav.querySelectorAll("a").forEach(a =>
            a.addEventListener("click", closeMenu)
        );

        // Close menu using Escape key
        document.addEventListener("keydown", e => {
            if (e.key === "Escape") closeMenu();
        });

        // Close menu when resizing to desktop
        window.addEventListener("resize", () => {
            if (window.innerWidth > 768) closeMenu();
        });
    }


    /* =====================================================
       04. REVEAL ANIMATIONS
       ===================================================== */

    const reveals = document.querySelectorAll(".reveal");

    if (!reduced && "IntersectionObserver" in window) {

        const observer = new IntersectionObserver(
            (entries, obs) => entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");
                    obs.unobserve(entry.target);
                }
            }),
            {
                threshold: 0.12,
                rootMargin: "0px 0px -25px 0px"
            }
        );

        reveals.forEach(el => observer.observe(el));

    } else {

        // Display elements immediately when motion is reduced
        reveals.forEach(el => el.classList.add("visible"));
    }


    /* =====================================================
       05. PORTFOLIO CATEGORY FILTERS
       ===================================================== */

    const filterButtons = document.querySelectorAll("[data-filter]");
    const cards = document.querySelectorAll("[data-category]");

    filterButtons.forEach(btn => {

        btn.addEventListener("click", () => {

            // Update active filter button
            filterButtons.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");

            const filter = btn.dataset.filter;

            // Filter portfolio cards
            cards.forEach(card => {

                const cats = (card.dataset.category || "").split(/\s+/);
                const show = filter === "all" || cats.includes(filter);

                card.classList.toggle("hidden", !show);

                // Animate visible cards
                if (show && !reduced) {
                    card.animate(
                        [
                            {
                                opacity: 0,
                                transform: "translateY(12px)"
                            },
                            {
                                opacity: 1,
                                transform: "translateY(0)"
                            }
                        ],
                        {
                            duration: 350,
                            easing: "ease-out"
                        }
                    );
                }
            });
        });
    });


    /* =====================================================
       06. DYNAMIC COPYRIGHT YEAR
       ===================================================== */

    document.querySelectorAll("[data-current-year]").forEach(el =>
        el.textContent = new Date().getFullYear()
    );


    /* =====================================================
       07. CONTACT FORM — EMAIL DRAFT
       ===================================================== */

    // Opens an email draft with the form information.
    // Replace the placeholder email before publishing.

    const form = document.querySelector("#contact-form");

    if (form) {

        form.addEventListener("submit", event => {

            event.preventDefault();

            const data = new FormData(form);
            const to = "TU_CORREO@EJEMPLO.COM";

            const subject = encodeURIComponent(
                "Nuevo proyecto — AVIA Creative Studio"
            );

            const body = encodeURIComponent(
                `Nombre: ${data.get("name")}\n` +
                `Correo: ${data.get("email")}\n` +
                `Proyecto: ${data.get("project")}\n\n` +
                `Mensaje:\n${data.get("message")}`
            );

            window.location.href = `mailto:${to}?subject=${subject}&body=${body}`;
        });
    }


    /* =====================================================
       08. CONSOLE MESSAGE
       ===================================================== */

    console.log("AVIA Creative Studio — Ideas into visual experiences.");

});