const body = document.body;
const preloader = document.getElementById("preloader");
const navbar = document.getElementById("navbar");
const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");
const navLinks = [...document.querySelectorAll(".nav-menu a")];
const typedTitle = document.getElementById("typedTitle");
const modal = document.getElementById("projectModal");
const modalTitle = document.getElementById("modalTitle");
const modalChannel = document.getElementById("modalChannel");
const canvas = document.getElementById("waves-bg");
const ctx = canvas.getContext("2d");

const heroText = "TRANSFORMANDO SEGUNDOS DE ATENÇÃO EM MILHARES DE VISUALIZAÇÕES.";

window.addEventListener("load", () => {
  setTimeout(() => {
    body.classList.add("loaded");
    typeText(heroText, typedTitle, 22);
  }, 800);
});

function typeText(text, target, speed = 28) {
  let index = 0;
  target.textContent = "";

  const interval = setInterval(() => {
    target.textContent += text[index];
    index += 1;

    if (index >= text.length) clearInterval(interval);
  }, speed);
}

window.addEventListener("scroll", () => {
  navbar.classList.toggle("is-scrolled", window.scrollY > 24);
});

menuToggle.addEventListener("click", () => {
  navMenu.classList.toggle("is-open");
});

navLinks.forEach((link) => {
  link.addEventListener("click", () => navMenu.classList.remove("is-open"));
});

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.16 }
);

document.querySelectorAll(".reveal").forEach((element) => revealObserver.observe(element));

const counterObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const counters = entry.target.querySelectorAll(".counter");
        counters.forEach(animateCounter);
        counterObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.35 }
);

document.querySelectorAll(".project-card").forEach((card) => counterObserver.observe(card));

function animateCounter(counter) {
  const target = Number(counter.dataset.target);
  const suffix = counter.dataset.suffix || "";
  const duration = 1250;
  const start = performance.now();

  function tick(now) {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 4);
    const value = target * eased;

    if (target % 1 !== 0) {
      counter.textContent = value.toFixed(1).replace(".0", "") + suffix;
    } else {
      counter.textContent = Math.round(value) + suffix;
    }

    if (progress < 1) requestAnimationFrame(tick);
  }

  requestAnimationFrame(tick);
}

const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;

      const id = entry.target.getAttribute("id");
      navLinks.forEach((link) => {
        link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
      });
    });
  },
  { rootMargin: "-42% 0px -48% 0px", threshold: 0 }
);

document.querySelectorAll("main section[id]").forEach((section) => sectionObserver.observe(section));

document.querySelectorAll(".project-card").forEach((card) => {
  card.addEventListener("click", () => openModal(card));
  card.addEventListener("keydown", (event) => {
    if (event.key === "Enter") openModal(card);
  });
  card.setAttribute("tabindex", "0");
});

function openModal(card) {
  modalTitle.textContent = card.dataset.title || "Projeto";
  modalChannel.textContent = card.dataset.channel || "Channel name";
  modal.classList.add("is-open");
  modal.setAttribute("aria-hidden", "false");
}

function closeModal() {
  modal.classList.remove("is-open");
  modal.setAttribute("aria-hidden", "true");
}

document.querySelectorAll("[data-close-modal]").forEach((button) => {
  button.addEventListener("click", closeModal);
});

window.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeModal();
});

let width = 0;
let height = 0;
let dpr = 1;
let time = 0;

function resizeCanvas() {
  dpr = Math.min(window.devicePixelRatio || 1, 2);
  width = window.innerWidth;
  height = window.innerHeight;
  canvas.width = width * dpr;
  canvas.height = height * dpr;
  canvas.style.width = `${width}px`;
  canvas.style.height = `${height}px`;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}

function drawWaves() {
  ctx.clearRect(0, 0, width, height);
  ctx.lineWidth = 1.35;
  ctx.strokeStyle = "#1e1e1e";
  ctx.globalAlpha = 0.92;

  const lines = Math.max(12, Math.floor(height / 64));
  const amplitude = Math.min(76, width * 0.05);
  const spacing = height / (lines - 2);

  for (let i = -2; i < lines + 2; i += 1) {
    const baseY = i * spacing + Math.sin(time * 0.00035 + i * 0.65) * 34;
    ctx.beginPath();

    for (let x = -80; x <= width + 80; x += 18) {
      const noise =
        Math.sin(x * 0.008 + time * 0.00042 + i * 0.72) * amplitude +
        Math.sin(x * 0.017 - time * 0.00028 + i) * (amplitude * 0.33);
      const y = baseY + noise;

      if (x === -80) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }

    ctx.stroke();
  }

  ctx.globalAlpha = 1;
  time += 16;
  requestAnimationFrame(drawWaves);
}

const heroLogoSequence = document.getElementById("heroLogoSequence");

if (heroLogoSequence) {
  const totalFrames = 442;
  const firstFrame = 0;
  const lastFrame = totalFrames - 1;
  const frameDuration = 35; // velocidade da animação

  let currentFrame = firstFrame;

  function getFramePath(frame) {
    const frameNumber = String(frame).padStart(5, "0");
    return `assets/moon-sequence/Comp 1/moon_${frameNumber}.png`;
  }

  // Pré-carrega as imagens para evitar piscadas
  for (let i = firstFrame; i <= lastFrame; i++) {
    const img = new Image();
    img.src = getFramePath(i);
  }

  const logoAnimation = setInterval(() => {
    currentFrame++;

    if (currentFrame <= lastFrame) {
      heroLogoSequence.src = getFramePath(currentFrame);
    } else {
      clearInterval(logoAnimation);

      // Congela exatamente no último frame
      heroLogoSequence.src = getFramePath(lastFrame);
      heroLogoSequence.classList.add("is-finished");
    }
  }, frameDuration);
}

resizeCanvas();
drawWaves();
window.addEventListener("resize", resizeCanvas);
