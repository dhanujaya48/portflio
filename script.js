/* ============================================================
   script.js – Portfolio: Dhanunjaya Kumar Golive
   ============================================================ */

// ---- Typed Text Animation ----
const titles = [
  "Computer Science Student",
  "Aspiring Software Developer",
  "DevOps Enthusiast",
  "Problem Solver"
];

let titleIndex = 0;
let charIndex  = 0;
let isDeleting = false;
const typedEl  = document.getElementById("typedText");

function typeEffect() {
  const current = titles[titleIndex];
  if (isDeleting) {
    charIndex--;
    typedEl.textContent = current.slice(0, charIndex);
  } else {
    charIndex++;
    typedEl.textContent = current.slice(0, charIndex);
  }

  let speed = isDeleting ? 60 : 110;

  if (!isDeleting && charIndex === current.length) {
    speed = 1800;
    isDeleting = true;
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    titleIndex = (titleIndex + 1) % titles.length;
    speed = 400;
  }

  setTimeout(typeEffect, speed);
}
typeEffect();

// ---- Theme Toggle ----
const themeToggle = document.getElementById("themeToggle");
const themeIcon   = document.getElementById("themeIcon");
const html        = document.documentElement;

function applyTheme(theme) {
  html.setAttribute("data-theme", theme);
  localStorage.setItem("portfolio-theme", theme);
  themeIcon.className = theme === "dark" ? "fas fa-moon" : "fas fa-sun";
}

// Load saved theme
const savedTheme = localStorage.getItem("portfolio-theme") || "dark";
applyTheme(savedTheme);

themeToggle.addEventListener("click", () => {
  const current = html.getAttribute("data-theme");
  applyTheme(current === "dark" ? "light" : "dark");
});

// ---- Navbar Scroll + Active Link ----
const navbar = document.getElementById("navbar");
const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll(".nav-link");

function updateNav() {
  const scrollY = window.scrollY;

  // Scrolled style
  if (scrollY > 50) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }

  // Active link highlight
  let current = "";
  sections.forEach(sec => {
    if (scrollY >= sec.offsetTop - 120) {
      current = sec.getAttribute("id");
    }
  });

  navLinks.forEach(link => {
    link.classList.remove("active");
    if (link.getAttribute("href") === "#" + current) {
      link.classList.add("active");
    }
  });

  // Scroll-to-top button
  const scrollTop = document.getElementById("scrollTop");
  if (scrollY > 400) {
    scrollTop.classList.add("visible");
  } else {
    scrollTop.classList.remove("visible");
  }
}

window.addEventListener("scroll", updateNav, { passive: true });
updateNav();

// ---- Hamburger Menu ----
const hamburger = document.getElementById("hamburger");
const navLinksEl = document.getElementById("navLinks");

hamburger.addEventListener("click", () => {
  navLinksEl.classList.toggle("open");
  const isOpen = navLinksEl.classList.contains("open");
  hamburger.setAttribute("aria-expanded", isOpen);
  document.body.style.overflow = isOpen ? "hidden" : "";
});

// Close menu on link click
navLinksEl.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    navLinksEl.classList.remove("open");
    document.body.style.overflow = "";
  });
});

// ---- Scroll to Top ----
document.getElementById("scrollTop").addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// ---- Certificate Carousel ----
const track    = document.getElementById("certTrack");
const dots     = document.querySelectorAll(".cert-dot");
const prevBtn  = document.getElementById("prevCert");
const nextBtn  = document.getElementById("nextCert");
const slides   = document.querySelectorAll(".cert-slide");
let currentSlide = 0;
let autoSlide;

function goToSlide(index) {
  if (index < 0) index = slides.length - 1;
  if (index >= slides.length) index = 0;
  currentSlide = index;
  track.style.transform = `translateX(-${currentSlide * 100}%)`;
  dots.forEach((dot, i) => {
    dot.classList.toggle("active", i === currentSlide);
  });
}

function startAutoSlide() {
  autoSlide = setInterval(() => goToSlide(currentSlide + 1), 4000);
}

function stopAutoSlide() {
  clearInterval(autoSlide);
}

prevBtn.addEventListener("click", () => { stopAutoSlide(); goToSlide(currentSlide - 1); startAutoSlide(); });
nextBtn.addEventListener("click", () => { stopAutoSlide(); goToSlide(currentSlide + 1); startAutoSlide(); });

dots.forEach(dot => {
  dot.addEventListener("click", () => {
    stopAutoSlide();
    goToSlide(parseInt(dot.dataset.index));
    startAutoSlide();
  });
});

// Touch / swipe support for carousel
let touchStartX = 0;
track.addEventListener("touchstart", e => { touchStartX = e.changedTouches[0].screenX; }, { passive: true });
track.addEventListener("touchend", e => {
  const diff = touchStartX - e.changedTouches[0].screenX;
  if (Math.abs(diff) > 40) {
    stopAutoSlide();
    goToSlide(diff > 0 ? currentSlide + 1 : currentSlide - 1);
    startAutoSlide();
  }
});

startAutoSlide();

// ---- Contact Form ----
const contactForm = document.getElementById("contactForm");
const formFeedback = document.getElementById("formFeedback");

contactForm.addEventListener("submit", e => {
  e.preventDefault();
  const name    = document.getElementById("contactName").value.trim();
  const email   = document.getElementById("contactEmail").value.trim();
  const message = document.getElementById("contactMsg").value.trim();
  const submitBtn = document.getElementById("submitBtn");

  if (!name || !email || !message) {
    showFeedback("Please fill in all fields.", "error");
    return;
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    showFeedback("Please enter a valid email address.", "error");
    return;
  }

  submitBtn.disabled = true;
  submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';

  // Simulate send (no backend)
  setTimeout(() => {
    submitBtn.disabled = false;
    submitBtn.innerHTML = '<i class="fas fa-paper-plane"></i> Send Message';
    showFeedback(`Thanks, ${name}! Your message has been noted. I'll get back to you soon.`, "success");
    contactForm.reset();
  }, 1800);
});

function showFeedback(msg, type) {
  formFeedback.textContent = msg;
  formFeedback.className = `form-feedback ${type}`;
  setTimeout(() => { formFeedback.className = "form-feedback"; formFeedback.textContent = ""; }, 5000);
}

// ---- Intersection Observer – Entrance Animations ----
const observerOptions = {
  threshold: 0.12,
  rootMargin: "0px 0px -40px 0px"
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

// Elements to animate
const animatables = [
  ".timeline-item",
  ".skill-category",
  ".project-card",
  ".achievement-card",
  ".training-card",
  ".stat-card",
  ".section-header"
];

animatables.forEach(selector => {
  document.querySelectorAll(selector).forEach((el, i) => {
    el.style.opacity = "0";
    el.style.transform = "translateY(30px)";
    el.style.transition = `opacity 0.6s ease ${i * 0.1}s, transform 0.6s ease ${i * 0.1}s`;
    observer.observe(el);
  });
});

// Force re-check elements already in view
setTimeout(() => {
  document.querySelectorAll('.hero-text, .hero-image-wrap').forEach(el => {
    el.style.opacity = "1";
    el.style.transform = "none";
  });
}, 100);

// Visible class auto-applies transition
document.head.insertAdjacentHTML('beforeend', `
  <style>
    .visible { opacity: 1 !important; transform: translateY(0) !important; }
  </style>
`);

// ---- Resume Modal ----
function openResumeModal() {
  const modal = document.getElementById('resumeModal');
  modal.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeResumeModal(e) {
  // Close only if clicking the backdrop (not the box itself)
  if (e && e.target !== document.getElementById('resumeModal')) return;
  const modal = document.getElementById('resumeModal');
  modal.classList.remove('open');
  document.body.style.overflow = '';
}

// Also close on Escape key
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    const modal = document.getElementById('resumeModal');
    if (modal.classList.contains('open')) {
      modal.classList.remove('open');
      document.body.style.overflow = '';
    }
  }
});
