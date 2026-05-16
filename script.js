const header = document.getElementById("siteHeader");
const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");
const revealItems = document.querySelectorAll(".reveal");
const sliderCards = document.querySelectorAll(".transformation-card");
const sliderDots = document.querySelectorAll(".slider-dot");

const closeMenu = () => {
  document.body.classList.remove("menu-open");
  navMenu.classList.remove("is-open");
  menuToggle.setAttribute("aria-expanded", "false");
};

const updateHeader = () => {
  header.classList.toggle("scrolled", window.scrollY > 14);
};

menuToggle.addEventListener("click", () => {
  const isOpen = navMenu.classList.toggle("is-open");
  document.body.classList.toggle("menu-open", isOpen);
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

navMenu.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", closeMenu);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeMenu();
  }
});

window.addEventListener("scroll", updateHeader, { passive: true });
updateHeader();

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.14,
    rootMargin: "0px 0px -42px 0px",
  }
);

revealItems.forEach((item, index) => {
  item.style.transitionDelay = `${Math.min(index * 28, 180)}ms`;
  revealObserver.observe(item);
});

document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", (event) => {
    const target = document.querySelector(anchor.getAttribute("href"));

    if (!target) {
      return;
    }

    event.preventDefault();
    const headerOffset = header.offsetHeight + 12;
    const top = target.getBoundingClientRect().top + window.scrollY - headerOffset;

    window.scrollTo({ top, behavior: "smooth" });
  });
});

let currentSlide = 0;

const showSlide = (index) => {
  currentSlide = index;
  sliderCards.forEach((card, cardIndex) => {
    card.classList.toggle("active", cardIndex === currentSlide);
  });
  sliderDots.forEach((dot, dotIndex) => {
    dot.classList.toggle("active", dotIndex === currentSlide);
  });
};

sliderDots.forEach((dot, index) => {
  dot.addEventListener("click", () => showSlide(index));
});

if (sliderCards.length) {
  setInterval(() => {
    showSlide((currentSlide + 1) % sliderCards.length);
  }, 5200);
}

const palette = [
  ["#9f5f55", "#d8b98c"],
  ["#2b2022", "#c9897d"],
  ["#8d6e63", "#f0d6ca"],
  ["#6d4c4f", "#d8b98c"],
];

const createFallbackImage = (label, index) => {
  const [start, end] = palette[index % palette.length];
  const safeLabel = (label || "Maison Belle")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");

  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 620">
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="${start}"/>
          <stop offset="100%" stop-color="${end}"/>
        </linearGradient>
        <radialGradient id="light" cx="18%" cy="12%" r="74%">
          <stop offset="0%" stop-color="#fffaf7" stop-opacity=".42"/>
          <stop offset="100%" stop-color="#fffaf7" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <rect width="900" height="620" fill="url(#g)"/>
      <rect width="900" height="620" fill="url(#light)"/>
      <circle cx="740" cy="130" r="150" fill="#fff" opacity=".14"/>
      <circle cx="160" cy="540" r="240" fill="#1b1718" opacity=".12"/>
      <text x="64" y="94" fill="#fffaf7" font-family="Poppins, Arial, sans-serif" font-size="28" font-weight="800">Maison Belle</text>
      <text x="64" y="350" fill="#fffaf7" font-family="Georgia, serif" font-size="68" font-weight="700">${safeLabel}</text>
      <text x="64" y="412" fill="#fffaf7" opacity=".85" font-family="Poppins, Arial, sans-serif" font-size="28" font-weight="600">Beauty Atelier Premium</text>
    </svg>`;

  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
};

document.querySelectorAll("img").forEach((image, index) => {
  const applyFallback = () => {
    image.src = createFallbackImage(image.alt, index);
    image.classList.add("image-fallback");
  };

  image.addEventListener("error", applyFallback, { once: true });

  if (image.complete && image.naturalWidth === 0) {
    applyFallback();
  }
});
