//
// 🌙 DARK MODE TOGGLE
//
const toggle = document.getElementById("darkToggle");

if (toggle) {
    toggle.addEventListener("click", () => {
        document.body.classList.toggle("dark");
    });
}

//
// 🍔 MOBILE MENU (if exists)
//
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.querySelector(".nav-links");

if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
        navLinks.classList.toggle("active");
    });
}

//
// ✨ TYPING EFFECT
//
const textArray = [
    "Software Development Student",
    "Web Developer",
    "Database Enthusiast"
];

let index = 0;
let charIndex = 0;
let isDeleting = false;

const typingElement = document.querySelector(".typing");

function typeEffect() {
    if (!typingElement) return;

    const currentText = textArray[index];

    if (isDeleting) {
        charIndex--;
    } else {
        charIndex++;
    }

    typingElement.textContent = currentText.substring(0, charIndex);

    if (!isDeleting && charIndex === currentText.length) {
        isDeleting = true;
        setTimeout(typeEffect, 1200);
        return;
    }

    if (isDeleting && charIndex === 0) {
        isDeleting = false;
        index = (index + 1) % textArray.length;
    }

    setTimeout(typeEffect, isDeleting ? 50 : 100);
}

typeEffect();

//
// ✨ SCROLL REVEAL ANIMATION
//
const sections = document.querySelectorAll("section");

function revealSections() {
    sections.forEach(sec => {
        const top = sec.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;

        if (top < windowHeight - 100) {
            sec.classList.add("show");
        }
    });
}

window.addEventListener("scroll", revealSections);
revealSections();