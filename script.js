// =========================
// TYPING ANIMATION
// =========================

const text = [
    "Pelajar SMK RPL",
    "Web Developer",
    "RPL Student",
    "Future Programmer"
];

let textIndex = 0;
let charIndex = 0;
let deleting = false;

const typing = document.getElementById("typing");

function typeEffect() {

    const currentText = text[textIndex];

    if (!deleting) {

        typing.textContent =
            currentText.substring(0, charIndex + 1);

        charIndex++;

        if (charIndex === currentText.length) {

            deleting = true;

            setTimeout(typeEffect, 1500);

            return;
        }

    } else {

        typing.textContent =
            currentText.substring(0, charIndex - 1);

        charIndex--;

        if (charIndex === 0) {

            deleting = false;

            textIndex++;

            if (textIndex >= text.length) {
                textIndex = 0;
            }
        }
    }

    const speed = deleting ? 50 : 100;

    setTimeout(typeEffect, speed);
}

typeEffect();


// =========================
// MOBILE MENU
// =========================

function toggleMenu() {

    const menu = document.querySelector(".nav-menu");

    menu.classList.toggle("active");

}


// =========================
// FOOTER YEAR
// =========================

document.getElementById("year").textContent =
    new Date().getFullYear();