const menu = document.getElementById("menu");
const navbar = document.getElementById("navbar");

menu.addEventListener("click", () => {
  navbar.classList.toggle("active");
});

document.querySelectorAll("nav a").forEach(link => {
  link.addEventListener("click", () => {
    navbar.classList.remove("active");
  });
});

/* Typing only FRONTEND DEVELOPER */
const text = "FRONTEND DEVELOPER";
let index = 0;
let deleting = false;
const typing = document.getElementById("typing");

function typeEffect() {
  if (!deleting) {
    typing.textContent = text.substring(0, index++);
  } else {
    typing.textContent = text.substring(0, index--);
  }

  if (!deleting && index > text.length) {
    deleting = true;
    setTimeout(typeEffect, 1200);
    return;
  }

  if (deleting && index === 0) {
    deleting = false;
  }

  setTimeout(typeEffect, deleting ? 60 : 120);
}

typeEffect();

/* Stars */
const starsContainer = document.querySelector(".stars");

for (let i = 0; i < 130; i++) {
  const star = document.createElement("span");
  star.classList.add("star");

  star.style.left = Math.random() * 100 + "%";
  star.style.top = Math.random() * 100 + "%";
  star.style.animationDelay = Math.random() * 3 + "s";
  star.style.animationDuration = 2 + Math.random() * 3 + "s";

  starsContainer.appendChild(star);
}