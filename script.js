
// =====================================
// MOBILE NAVIGATION
// =====================================

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", function () {

        navLinks.classList.toggle("active");

        const isOpen = navLinks.classList.contains("active");

        menuToggle.textContent = isOpen ? "✕" : "☰";

        menuToggle.setAttribute("aria-expanded", isOpen);

    });

    const navigationLinks = document.querySelectorAll(".nav-links a");

    navigationLinks.forEach(function (link) {

        link.addEventListener("click", function () {

            navLinks.classList.remove("active");

            menuToggle.textContent = "☰";

            menuToggle.setAttribute("aria-expanded", "false");

        });

    });

}

// CLOSE MENU AFTER CLICKING A LINK

const navigationLinks = document.querySelectorAll(".nav-links a");

navigationLinks.forEach(function (link) {

    link.addEventListener("click", function () {

        navLinks.classList.remove("active");

        menuToggle.textContent = "☰";

        menuToggle.setAttribute("aria-expanded", "false");

    });

});


// =====================================
// HANDLE MISSING PHOTOGRAPHS
// =====================================

const allImages = document.querySelectorAll("img");

allImages.forEach(function (img) {

    img.addEventListener("error", function () {

        img.style.display = "none";

    });

});


// =====================================
// SCROLL REVEAL ANIMATION
// =====================================

const revealElements = document.querySelectorAll(
    ".section-heading, .intro-grid, .profile-facts, " +
    ".early-grid, .education-item, .career-card, " +
    ".achievement-box, .family-grid, .experience-card, " +
    ".inspiration, .interest-card, .advice-box, " +
    ".future-message, .gallery-item"
);

revealElements.forEach(function (element) {

    element.classList.add("reveal");

});

const observer = new IntersectionObserver(function (entries) {

    entries.forEach(function (entry) {

        if (entry.isIntersecting) {

            entry.target.classList.add("visible");

            observer.unobserve(entry.target);

        }

    });

}, {
    threshold: 0.12
});

revealElements.forEach(function (element) {

    observer.observe(element);

});


// =====================================
// CURRENT FOOTER YEAR
// =====================================

const footerYear = document.querySelector("footer span");

if (footerYear) {

    footerYear.textContent =
        "© " + new Date().getFullYear() + " · A FAMILY BIOGRAPHY";

}

// =====================================
// LIVE DATE AND TIME
// =====================================

function updateClock() {

    const now = new Date();

    const dateElement = document.getElementById("currentDate");
    const timeElement = document.getElementById("currentTime");

    if (dateElement && timeElement) {

        dateElement.textContent = now.toLocaleDateString("en-MY", {
            weekday: "long",
            day: "numeric",
            month: "long",
            year: "numeric"
        });

        timeElement.textContent = now.toLocaleTimeString("en-MY", {
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit",
            hour12: true
        });

    }
}

updateClock();
setInterval(updateClock, 1000);