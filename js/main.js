// Responsive Navbar
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

let menuTimer;

menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("active");

    clearTimeout(menuTimer);

    if (navLinks.classList.contains("active")) {
        menuTimer = setTimeout(() => {
            navLinks.classList.remove("active");
        }, 4000);
    }
});

// إغلاق القائمة عند اختيار أحد الروابط
navLinks.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("active");
        clearTimeout(menuTimer);
    });
});
// Dark Mode Toggle

const themeToggle = document.querySelector(".theme-toggle");

themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");
});
// Reveal Animation
const revealElements = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add("active");
        }
    });
});

revealElements.forEach((element) => {
    revealObserver.observe(element);
});