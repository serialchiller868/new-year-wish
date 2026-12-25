const friendName = "Dear Friend";

function setPersonalDetails(name) {
  if (!name || name === "Dear Friend") return;
  document.querySelectorAll("#friendName, #friendNameNav, #friendNameLetter, #friendNameFooter").forEach((node) => {
    node.textContent = node.id === "friendNameNav" ? name : node.id === "friendNameFooter" ? name : name;
  });
  document.title = `Happy New Year, ${name}`;
}

setPersonalDetails(friendName);

const uploadedPhotos = [
  "WhatsApp_Image_2026-12-24_at_7.16.29_PM.jpeg",
  "WhatsApp_Image_2026-12-24_at_7.16.30_PM.jpeg",
  "WhatsApp_Image_2026-12-24_at_7.16.30_PM_1.jpeg",
  "WhatsApp_Image_2026-12-24_at_7.16.31_PM.jpeg",
  "WhatsApp_Image_2026-12-24_at_7.16.32_PM.jpeg",
  "WhatsApp_Image_2026-12-24_at_7.16.32_PM_1.jpeg",
  "WhatsApp_Image_2026-12-24_at_7.16.33_PM.jpeg",
  "WhatsApp_Image_2026-12-24_at_7.16.34_PM.jpeg",
  "WhatsApp_Image_2026-12-24_at_7.16.34_PM_1.jpeg",
  "WhatsApp_Image_2026-12-24_at_7.16.35_PM.jpeg",
  "WhatsApp_Image_2026-12-24_at_7.16.35_PM_1.jpeg",
  "WhatsApp_Image_2026-12-24_at_7.16.36_PM.jpeg",
  "WhatsApp_Image_2026-12-24_at_7.16.37_PM.jpeg",
  "WhatsApp_Image_2026-12-24_at_7.16.37_PM_1.jpeg",
  "WhatsApp_Image_2026-12-24_at_7.16.37_PM_2.jpeg",
  "WhatsApp_Image_2026-12-24_at_7.16.38_PM.jpeg",
  "WhatsApp_Image_2026-12-24_at_7.16.39_PM.jpeg",
  "WhatsApp_Image_2026-12-24_at_7.16.39_PM_1.jpeg",
  "WhatsApp_Image_2026-12-24_at_7.16.40_PM.jpeg",
  "WhatsApp_Image_2026-12-24_at_7.16.40_PM_2.jpeg",
  "WhatsApp_Image_2026-12-24_at_7.16.42_PM.jpeg",
  "WhatsApp_Image_2026-12-24_at_7.16.42_PM_1.jpeg",
  "WhatsApp_Image_2026-12-24_at_7.16.42_PM_2.jpeg",
  "WhatsApp_Image_2026-12-24_at_7.16.43_PM_1.jpeg",
  "WhatsApp_Image_2026-12-24_at_7.16.44_PM_1.jpeg",
  "WhatsApp_Image_2026-12-24_at_7.16.46_PM_1.jpeg",
  "WhatsApp_Image_2026-12-24_at_7.16.49_PM_1-1.jpeg",
  "WhatsApp_Image_2026-12-24_at_7.16.52_PM.jpeg"
];

const uploadedGallery = document.getElementById("uploadedGallery");
uploadedPhotos.forEach((filename, index) => {
  const figure = document.createElement("figure");
  const image = document.createElement("img");
  image.src = `assets/photos/${filename}`;
  image.alt = `A treasured memory, photograph ${index + 1}`;
  image.loading = "lazy";
  const caption = document.createElement("figcaption");
  caption.textContent = `Keepsake ${String(index + 1).padStart(2, "0")}`;
  figure.appendChild(image);
  figure.appendChild(caption);
  uploadedGallery.appendChild(figure);
});

const nextYear = new Date(new Date().getFullYear() + 1, 0, 1);
function updateCountdown() {
  const remaining = Math.max(0, nextYear - new Date());
  const day = 1000 * 60 * 60 * 24;
  const hour = 1000 * 60 * 60;
  const minute = 1000 * 60;
  document.getElementById("days").textContent = String(Math.floor(remaining / day)).padStart(2, "0");
  document.getElementById("hours").textContent = String(Math.floor((remaining % day) / hour)).padStart(2, "0");
  document.getElementById("minutes").textContent = String(Math.floor((remaining % hour) / minute)).padStart(2, "0");
  document.getElementById("seconds").textContent = String(Math.floor((remaining % minute) / 1000)).padStart(2, "0");
}
updateCountdown();
setInterval(updateCountdown, 1000);

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.14 });
document.querySelectorAll(".reveal").forEach((element) => observer.observe(element));

const canvas = document.getElementById("stars");
const context = canvas.getContext("2d");
let particles = [];

function resizeStars() {
  const scale = window.devicePixelRatio || 1;
  canvas.width = window.innerWidth * scale;
  canvas.height = window.innerHeight * scale;
  canvas.style.width = `${window.innerWidth}px`;
  canvas.style.height = `${window.innerHeight}px`;
  context.setTransform(scale, 0, 0, scale, 0, 0);
  particles = Array.from({ length: Math.min(150, Math.floor(window.innerWidth / 9)) }, () => ({
    x: Math.random() * window.innerWidth,
    y: Math.random() * window.innerHeight,
    r: Math.random() * 1.3 + .2,
    v: Math.random() * .12 + .03,
    a: Math.random() * .5 + .18,
    phase: Math.random() * Math.PI * 2
  }));
}

function drawStars() {
  context.clearRect(0, 0, window.innerWidth, window.innerHeight);
  particles.forEach((particle) => {
    particle.y += particle.v;
    if (particle.y > window.innerHeight) particle.y = -2;
    context.beginPath();
    context.arc(particle.x, particle.y, particle.r, 0, Math.PI * 2);
    particle.phase += .025;
    const shimmer = particle.a * (.7 + Math.sin(particle.phase) * .3);
    context.fillStyle = `rgba(235, 198, 112, ${shimmer})`;
    context.fill();
  });
  requestAnimationFrame(drawStars);
}

if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  resizeStars();
  drawStars();
  window.addEventListener("resize", resizeStars);
}

const music = document.getElementById("backgroundMusic");
const musicToggle = document.getElementById("musicToggle");
const musicSource = music.querySelector("source");
if (musicSource) {
  musicToggle.disabled = false;
  musicToggle.setAttribute("aria-label", "Play music");
  musicToggle.querySelector(".music-label").textContent = "Music";
  musicToggle.classList.add("paused");
  musicToggle.addEventListener("click", async () => {
    try {
      if (music.paused) {
        await music.play();
        musicToggle.classList.remove("paused");
        musicToggle.querySelector(".music-label").textContent = "Pause";
        musicToggle.setAttribute("aria-label", "Pause music");
      } else {
        music.pause();
        musicToggle.classList.add("paused");
        musicToggle.querySelector(".music-label").textContent = "Music";
        musicToggle.setAttribute("aria-label", "Play music");
      }
    } catch {
      musicToggle.querySelector(".music-label").textContent = "No audio";
    }
  });
}

document.getElementById("celebrateButton").addEventListener("click", () => {
  const cake = document.querySelector(".cake");
  cake.classList.toggle("cut");
  const cut = cake.classList.contains("cut");
  document.getElementById("cakeMessage").textContent = cut ? "The sweetest year starts now" : "Make a wish";
  if (cut) launchConfetti();
});

const giftOpen = document.getElementById("giftOpen");
const heartLetter = document.getElementById("heartLetter");
giftOpen.addEventListener("click", () => {
  const isOpening = heartLetter.hidden;
  heartLetter.hidden = !isOpening;
  giftOpen.setAttribute("aria-expanded", String(isOpening));
  giftOpen.innerHTML = isOpening
    ? 'Close your letter <span aria-hidden="true">✦</span>'
    : 'Open your letter <span aria-hidden="true">✦</span>';
  if (isOpening) {
    requestAnimationFrame(() => heartLetter.scrollIntoView({ behavior: "smooth", block: "nearest" }));
  }
});

function launchConfetti() {
  const colors = ["#d7b56d", "#f1e5cf", "#7d2942", "#8da8bd", "#e7c977"];
  for (let i = 0; i < 140; i++) {
    const piece = document.createElement("i");
    piece.className = "confetti";
    piece.style.left = `${Math.random() * 100}vw`;
    piece.style.background = colors[i % colors.length];
    piece.style.animationDuration = `${2.5 + Math.random() * 2.5}s`;
    piece.style.animationDelay = `${Math.random() * .35}s`;
    piece.style.setProperty("--drift", `${-120 + Math.random() * 240}px`);
    document.body.appendChild(piece);
    piece.addEventListener("animationend", () => piece.remove());
  }
}
