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

/* =================================
   VYORA VIDEO SHOWCASE
================================= */

.vyora-video-section {
  padding: 100px 7%;
  position: relative;
  overflow: hidden;
  background: #111018;
  color: #fff;
}

.video-heading {
  max-width: 750px;
  margin: 0 auto 55px;
  text-align: center;
}

.video-eyebrow {
  color: #d6a6ff;
  font-size: 11px;
  letter-spacing: 4px;
  font-weight: 700;
}

.video-heading h2 {
  font-size: clamp(35px, 6vw, 65px);
  line-height: 1.1;
  margin: 22px 0;
  font-weight: 800;
}

.video-heading h2 span {
  background: linear-gradient(
    90deg,
    #ff8a65,
    #d49bff,
    #73d8cf
  );
  background-clip: text;
  -webkit-background-clip: text;
  color: transparent;
}

.video-heading p {
  color: #b7b3c2;
  font-size: 15px;
  line-height: 1.8;
}

/* TWO-COLUMN SHOWCASE */

.video-showcase {
  max-width: 1150px;
  margin: auto;
  display: grid;
  grid-template-columns: 0.85fr 1.15fr;
  gap: 30px;
  align-items: center;
}

/* CREATIVE MOCKUP */

.video-art-card {
  padding: 18px;
  border-radius: 22px;
  background: linear-gradient(
    145deg,
    #f5b9a8,
    #c8a7f9,
    #8cdcd2
  );
  color: #17131d;
  transform: rotate(-2deg);
  transition: 0.4s ease;
  box-shadow: 0 25px 65px #0008;
}

.video-art-card:hover {
  transform: rotate(0deg) translateY(-8px);
}

.art-topline,
.art-footer {
  display: flex;
  justify-content: space-between;
  gap: 8px;
  font-size: 9px;
  letter-spacing: 1.5px;
  font-weight: 800;
  padding: 10px 2px;
}

.art-poster {
  height: 340px;
  position: relative;
  overflow: hidden;
  background: #eee5d7;
}

.art-poster img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  opacity: 0.22;
}

.poster-overlay {
  position: absolute;
  inset: 0;
  padding: 24px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  text-align: center;
}

.poster-small {
  font-size: 9px;
  letter-spacing: 3px;
  font-weight: 800;
}

.poster-overlay h3 {
  font-size: clamp(75px, 10vw, 125px);
  line-height: 0.76;
  letter-spacing: -7px;
  font-weight: 950;
  margin: 28px 0;
  color: #151522;
}

.poster-bottom {
  font-size: 9px;
  letter-spacing: 2px;
  font-weight: 800;
}

/* VIDEO PLAYER */

.video-player-card {
  background: #211d2b;
  padding: 18px;
  border: 1px solid #494052;
  border-radius: 22px;
  box-shadow: 0 25px 65px #0007;
}

.player-label {
  display: flex;
  justify-content: space-between;
  gap: 10px;
  flex-wrap: wrap;
  font-size: 10px;
  letter-spacing: 2px;
  padding: 5px 3px 17px;
  color: #d9d1e5;
}

.live-dot {
  color: #a8e9cf;
}

.video-screen {
  width: 100%;
  aspect-ratio: 16 / 10;
  position: relative;
  background: #08070b;
  border-radius: 12px;
  overflow: hidden;
}

.video-screen video {
  width: 100%;
  height: 100%;
  display: block;
  object-fit: contain;
}

.custom-play {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 68px;
  height: 68px;
  border: 0;
  border-radius: 50%;
  background: linear-gradient(
    135deg,
    #ff9b78,
    #c59bff
  );
  color: #17131d;
  font-size: 24px;
  cursor: pointer;
  display: grid;
  place-items: center;
  transition: 0.3s;
}

.custom-play:hover {
  transform: translate(-50%, -50%) scale(1.12);
}

.custom-play.is-hidden {
  display: none;
}

.player-info {
  padding: 20px 5px 5px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 15px;
}

.player-info h3 {
  font-size: 19px;
  margin: 0 0 7px;
}

.player-info p {
  color: #aaa3b7;
  font-size: 12px;
  margin: 0;
}

.project-number {
  font-size: 25px;
  font-weight: 800;
  color: #c59bff;
}

.video-bottom-line {
  max-width: 1150px;
  margin: 55px auto 0;
  padding-top: 20px;
  border-top: 1px solid #484050;
  display: flex;
  justify-content: space-between;
  gap: 15px;
  color: #b9b1c4;
  font-size: 10px;
  letter-spacing: 3px;
}

/* MOBILE RESPONSIVE */

@media (max-width: 768px) {

  .vyora-video-section {
    padding: 70px 6%;
  }

  .video-showcase {
    grid-template-columns: 1fr;
    gap: 35px;
  }

  .video-art-card {
    max-width: 420px;
    width: 100%;
    margin: auto;
  }

  .art-poster {
    height: 300px;
  }

  .video-player-card {
    width: 100%;
  }

  .video-bottom-line {
    flex-direction: column;
    text-align: center;
  }
}

@media (max-width: 400px) {
  .art-poster {
    height: 260px;
  }

  .poster-overlay h3 {
    font-size: 85px;
  }

  .player-info h3 {
    font-size: 16px;
  }
}
