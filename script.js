
document.addEventListener("DOMContentLoaded", () => {

    // MOBILE HAMBURGER MENU
    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");

    if (menuToggle && navLinks) {
        menuToggle.addEventListener("click", () => {
            const isOpen = navLinks.classList.toggle("active");

            menuToggle.classList.toggle("active", isOpen);
            menuToggle.setAttribute("aria-expanded", isOpen);
            menuToggle.setAttribute(
                "aria-label",
                isOpen ? "Close navigation menu" : "Open navigation menu"
            );
        });

        // Close menu after clicking a navigation link
        navLinks.querySelectorAll("a").forEach(link => {
            link.addEventListener("click", () => {
                navLinks.classList.remove("active");
                menuToggle.classList.remove("active");
                menuToggle.setAttribute("aria-expanded", "false");
                menuToggle.setAttribute("aria-label", "Open navigation menu");
            });
        });

        // Close menu using Escape
        document.addEventListener("keydown", event => {
            if (event.key === "Escape") {
                navLinks.classList.remove("active");
                menuToggle.classList.remove("active");
                menuToggle.setAttribute("aria-expanded", "false");
            }
        });

        // Close menu when switching to desktop width
        window.addEventListener("resize", () => {
            if (window.innerWidth > 768) {
                navLinks.classList.remove("active");
                menuToggle.classList.remove("active");
                menuToggle.setAttribute("aria-expanded", "false");
            }
        });
    }


    // PROJECT CARD REVEAL ANIMATION
    const projectCards = document.querySelectorAll(".project-card");

    if ("IntersectionObserver" in window) {
        const projectObserver = new IntersectionObserver(
            (entries, observer) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("show");
                        observer.unobserve(entry.target);
                    }
                });
            },
            {
                threshold: 0.15,
                rootMargin: "0px 0px -40px 0px"
            }
        );

        projectCards.forEach(card => {
            card.classList.add("reveal");
            projectObserver.observe(card);
        });
    } else {
        projectCards.forEach(card => card.classList.add("show"));
    }


    // ACTIVE NAVBAR LINK
    const navItems = document.querySelectorAll(".nav-links a");
    const sections = document.querySelectorAll("section[id]");

    if ("IntersectionObserver" in window) {
        const sectionObserver = new IntersectionObserver(
            entries => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        navItems.forEach(link => {
                            link.classList.toggle(
                                "active",
                                link.getAttribute("href") ===
                                `#${entry.target.id}`
                            );
                        });
                    }
                });
            },
            { threshold: 0.3 }
        );

        sections.forEach(section => sectionObserver.observe(section));
    }


    // DARK / LIGHT THEME TOGGLE
    const themeToggle = document.getElementById("themeToggle");

    if (themeToggle) {
        const themeIcon = themeToggle.querySelector("i");
        const savedTheme = localStorage.getItem("portfolio-theme");

        if (savedTheme === "dark") {
            document.body.classList.add("dark-theme");
        }

        function updateThemeIcon() {
            const isDark = document.body.classList.contains("dark-theme");

            if (themeIcon) {
                themeIcon.className = isDark
                    ? "fas fa-sun"
                    : "fas fa-moon";
            }

            themeToggle.setAttribute(
                "aria-label",
                isDark ? "Switch to light theme" : "Switch to dark theme"
            );
        }

        updateThemeIcon();

        themeToggle.addEventListener("click", () => {
            document.body.classList.toggle("dark-theme");

            const isDark =
                document.body.classList.contains("dark-theme");

            localStorage.setItem(
                "portfolio-theme",
                isDark ? "dark" : "light"
            );

            updateThemeIcon();
        });
    }


    // TYPING ANIMATION
    const typingElement = document.getElementById("typing-name");

    if (typingElement) {
        const text = "Sayan Kundu";
        let index = 0;

        typingElement.textContent = "";

        function typeName() {
            if (index < text.length) {
                typingElement.textContent += text.charAt(index);
                index++;
                setTimeout(typeName, 200);
            }
        }

        typeName();
    }

});
