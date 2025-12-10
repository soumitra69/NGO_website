// Animated welcome text
const welcomeText = "Welcome to our\nOrganization";
const heroTitle = document.getElementById("heroTitle");
let charIndex = 0;

function typeWriter() {
  if (charIndex < welcomeText.length) {
    const char = welcomeText.charAt(charIndex);

    if (char === "\n") {
      heroTitle.innerHTML += "<br>";
    } else if (char === " ") {
      // FIX: Proper spacing
      heroTitle.innerHTML += "&nbsp;";
    } else {
      const span = document.createElement("span");
      span.textContent = char;
      span.style.animationDelay = `${charIndex * 0.05}s`;
      heroTitle.appendChild(span);
    }

    charIndex++;
    setTimeout(typeWriter, 50);
  }
}

typeWriter();

// Navbar scroll effect
const navbar = document.getElementById("mainNavbar");
window.addEventListener("scroll", () => {
  if (window.scrollY > 50) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }
});

// Active nav link on scroll
const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll(".nav-link");

window.addEventListener("scroll", () => {
  let current = "";
  sections.forEach((section) => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.clientHeight;
    if (scrollY >= sectionTop - 100) {
      current = section.getAttribute("id");
    }
  });

  navLinks.forEach((link) => {
    link.classList.remove("active");
    if (link.getAttribute("href").slice(1) === current) {
      link.classList.add("active");
    }
  });
});

// Smooth scroll
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });
});

// Intersection Observer for fade-in animations
const observerOptions = {
  threshold: 0.2,
  rootMargin: "0px 0px -100px 0px",
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
    }
  });
}, observerOptions);

document.querySelectorAll(".content-section").forEach((section) => {
  observer.observe(section);
});

// Counter animation for stats
function animateCounter(element) {
  const target = parseInt(element.getAttribute("data-count"));
  const duration = 2000;
  const increment = target / (duration / 16);
  let current = 0;

  const timer = setInterval(() => {
    current += increment;
    if (current >= target) {
      element.textContent = target + "+";
      clearInterval(timer);
    } else {
      element.textContent = Math.floor(current);
    }
  }, 16);
}

const statsObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const statNumbers = entry.target.querySelectorAll(".stat-number");
        statNumbers.forEach((num) => animateCounter(num));
        statsObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.5 }
);

const aboutSection = document.getElementById("about");
if (aboutSection) {
  statsObserver.observe(aboutSection);
}
