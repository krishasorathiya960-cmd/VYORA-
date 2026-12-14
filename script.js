// VYORA portfolio interactions
const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".nav");

if (menuButton && navigation) {
  menuButton.addEventListener("click", () => {
    const isOpen = menuButton.getAttribute("aria-expanded") === "true";
    menuButton.setAttribute("aria-expanded", String(!isOpen));
    navigation.classList.toggle("open", !isOpen);
  });

  navigation.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navigation.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");
    });
  });
}

// Update copyright year automatically.
const yearElement = document.getElementById("year");
if (yearElement) yearElement.textContent = new Date().getFullYear();

// Reveal sections gently as they enter the viewport.
const revealTargets = document.querySelectorAll(
  ".intro-grid, .service-item, .work-card, .process-grid article, .contact-content"
);
revealTargets.forEach((element) => element.classList.add("reveal"));

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        currentObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealTargets.forEach((element) => observer.observe(element));
} else {
  revealTargets.forEach((element) => element.classList.add("visible"));
}

// Subtle pointer glow on devices with a fine pointer.
const glow = document.querySelector(".cursor-glow");
if (glow && window.matchMedia("(pointer: fine)").matches) {
  window.addEventListener("pointermove", (event) => {
    glow.style.left = `${event.clientX}px`;
    glow.style.top = `${event.clientY}px`;
  }, { passive: true });
}

/* VYORA FEATURED VIDEO PLAYER */

document.addEventListener("DOMContentLoaded", function () {

  const video = document.getElementById(
    "vyoraFeaturedVideo"
  );

  const playButton = document.getElementById(
    "vyoraPlayButton"
  );

  if (!video || !playButton) return;

  playButton.addEventListener("click", function () {
    if (video.paused) {
      video.play().catch(function () {
        playButton.classList.remove("is-hidden");
      });
    } else {
      video.pause();
    }
  });

  video.addEventListener("play", function () {
    playButton.classList.add("is-hidden");
  });

  video.addEventListener("pause", function () {
    playButton.classList.remove("is-hidden");
  });

  video.addEventListener("ended", function () {
    playButton.classList.remove("is-hidden");
  });

});



 
  
  
  


 

