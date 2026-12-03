
document.addEventListener("DOMContentLoaded", () => {
    const projectCards = document.querySelectorAll(".project-card");

    if (!("IntersectionObserver" in window)) {
        projectCards.forEach(card => card.classList.add("show"));
        return;
    }

    const observer = new IntersectionObserver(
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
        observer.observe(card);
    });
});

// ACTIVE NAVBAR LINK

document.addEventListener("DOMContentLoaded", () => {
    const navLinks = document.querySelectorAll(".navbar a");
    const sections = document.querySelectorAll("section[id]");

    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    navLinks.forEach((link) => {
                        link.classList.toggle(
                            "active",
                            link.getAttribute("href") ===
                            `#${entry.target.id}`
                        );
                    });
                }
            });
        },
        {
            threshold: 0.3
        }
    );

    sections.forEach((section) => observer.observe(section));
});


// =========================================
// DARK / LIGHT THEME TOGGLE
// =========================================

document.addEventListener("DOMContentLoaded", () => {

    const themeToggle = document.getElementById("themeToggle");
    const themeIcon = themeToggle.querySelector("i");

    // Apply saved theme
    const savedTheme = localStorage.getItem("portfolio-theme");

    if (savedTheme === "dark") {
        document.body.classList.add("dark-theme");
    }

    // Update toggle icon
    function updateThemeIcon() {

        const isDark = document.body.classList.contains("dark-theme");

        if (isDark) {
            themeIcon.className = "fas fa-sun";
            themeToggle.setAttribute(
                "aria-label",
                "Switch to light theme"
            );
            themeToggle.setAttribute(
                "title",
                "Switch to light theme"
            );
        } else {
            themeIcon.className = "fas fa-moon";
            themeToggle.setAttribute(
                "aria-label",
                "Switch to dark theme"
            );
            themeToggle.setAttribute(
                "title",
                "Switch to dark theme"
            );
        }
    }

    // Set initial icon
    updateThemeIcon();

    // Toggle theme on click
    themeToggle.addEventListener("click", () => {

        document.body.classList.toggle("dark-theme");

        const isDark = document.body.classList.contains("dark-theme");

        localStorage.setItem(
            "portfolio-theme",
            isDark ? "dark" : "light"
        );

        updateThemeIcon();

    });

});


document.addEventListener("DOMContentLoaded", () => {

    const typingElement = document.getElementById("typing-name");

    if (!typingElement) return;

    const text = "Sayan Kundu";
    let index = 0;

    function typeName() {
        if (index < text.length) {
            typingElement.textContent += text.charAt(index);
            index++;
            setTimeout(typeName, 200);
        }
    }

    typeName();

});
