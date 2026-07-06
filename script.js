// ===============================
// MWAS ANIMATION
// script.js
// ===============================

// Smooth fade-in animation
const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        }
    });
}, {
    threshold: 0.2
});

document.querySelectorAll("section").forEach((section) => {
    section.classList.add("hidden");
    observer.observe(section);
});

// Highlight active navigation link
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {
        const sectionTop = section.offsetTop - 120;

        if (pageYOffset >= sectionTop) {
            current = section.getAttribute("id");
        }
    });

    navLinks.forEach(link => {
        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {
            link.classList.add("active");
        }
    });

});

// Mobile Menu
const menuBtn = document.querySelector(".menu-btn");
const navMenu = document.querySelector(".nav-links");

menuBtn.addEventListener("click", () => {
    navMenu.classList.toggle("mobile-menu");
});

// Current Year
const footer = document.querySelector("footer p");

if (footer) {
    footer.innerHTML = `© ${new Date().getFullYear()} Mwas Animation. All Rights Reserved.`;
}

// Button Click Animation
const buttons = document.querySelectorAll(".hero-btn, .email-btn, .card");

buttons.forEach(button => {

    button.addEventListener("mouseenter", () => {
        button.style.transform = "translateY(-6px) scale(1.02)";
    });

    button.addEventListener("mouseleave", () => {
        button.style.transform = "";
    });

});

// Logo Rotation
const logo = document.querySelector(".hero-logo");

if (logo) {

    logo.addEventListener("mouseenter", () => {
        logo.style.transition = ".5s";
        logo.style.transform = "rotate(8deg) scale(1.08)";
    });

    logo.addEventListener("mouseleave", () => {
        logo.style.transform = "rotate(0deg) scale(1)";
    });

}