// ==========================================================================
// Mobile-First Wireframe Scripts
// Grouped by HTML section for quick scanning.
// ==========================================================================

// ###### HEADER / NAVIGATION ########
const menuToggle = document.getElementById("menuToggle");
const primaryNav = document.getElementById("primaryNav");
const siteHeader = document.querySelector(".site-header");
// References #features (Services & Product Showcases) as the scroll threshold to compact the navbar
const featuresSection = document.getElementById("features");

// Toggle mobile navigation drawer open/closed and sync ARIA state
if (menuToggle && primaryNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = primaryNav.classList.toggle("is-open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });
}

let scrollTicking = false;
let expandTimerId = null;

// Shrink navbar when >= 70% of #features is visible (or once scrolled past it)
function updateHeaderCompactState() {
  scrollTicking = false;
  if (!siteHeader || !featuresSection) return;

  // Measure how much of #features is currently visible inside the viewport
  const rect = featuresSection.getBoundingClientRect();
  const visibleTop = Math.max(rect.top, 0);
  const visibleBottom = Math.min(rect.bottom, window.innerHeight);
  const visibleHeight = Math.max(0, visibleBottom - visibleTop);
  // Cap target height to viewport height so tall mobile sections can still reach 60%
  const targetHeight = Math.min(rect.height, window.innerHeight);

  const featuresViewed =
    window.scrollY > 0 &&
    ((targetHeight > 0 && visibleHeight >= targetHeight * 0.6) ||
      rect.bottom <= window.innerHeight);

  siteHeader.classList.toggle("is-compact", featuresViewed);

  // Reset temporary expansion if user scrolls back above compact threshold
  if (!featuresViewed) {
    siteHeader.classList.remove("is-expanded");
    window.clearTimeout(expandTimerId);
  }
}

// Throttle scroll/resize updates to animation frames for smooth performance
function requestHeaderUpdate() {
  if (!scrollTicking) {
    scrollTicking = true;
    window.requestAnimationFrame(updateHeaderCompactState);
  }
}

// Expand compact navbar on hover/touch, then shrink again after 3 seconds
function expandHeaderTemporarily() {
  if (!siteHeader || !siteHeader.classList.contains("is-compact")) return;
  siteHeader.classList.add("is-expanded");
  window.clearTimeout(expandTimerId);
  expandTimerId = window.setTimeout(() => {
    siteHeader.classList.remove("is-expanded");
  }, 3000);
}

if (siteHeader) {
  siteHeader.addEventListener("mouseenter", expandHeaderTemporarily);
  siteHeader.addEventListener("touchstart", expandHeaderTemporarily, { passive: true });
  siteHeader.addEventListener("focusin", expandHeaderTemporarily);
}

window.addEventListener("scroll", requestHeaderUpdate, { passive: true });
window.addEventListener("resize", requestHeaderUpdate, { passive: true });

// ###### OVERVIEW / SPLIT CONTENT ########
// Auto-scroll #overviewCarousel horizontally to each media slide every 3 seconds
const overviewCarousel = document.getElementById("overviewCarousel");
const overviewPrevBtn = document.getElementById("overviewPrevBtn");
const overviewNextBtn = document.getElementById("overviewNextBtn");
if (overviewCarousel) {
  const slides = overviewCarousel.querySelectorAll(".media-placeholder");
  const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  let currentSlide = 0;
  let carouselTimerId = null;

  const syncCurrentSlide = () => {
    if (overviewCarousel.clientWidth > 0) {
      currentSlide = Math.round(overviewCarousel.scrollLeft / overviewCarousel.clientWidth);
    }
  };

  const scrollToSlide = (index) => {
    if (!slides.length) return;
    currentSlide = (index + slides.length) % slides.length;
    overviewCarousel.scrollTo({
      left: currentSlide * overviewCarousel.clientWidth,
      behavior: reducedMotionQuery.matches ? "auto" : "smooth",
    });
  };

  const startCarouselAutoScroll = () => {
    if (slides.length <= 1) return;
    window.clearInterval(carouselTimerId);
    carouselTimerId = window.setInterval(() => {
      syncCurrentSlide();
      scrollToSlide(currentSlide + 1);
    }, 3000);
  };

  const stopCarouselAutoScroll = () => {
    window.clearInterval(carouselTimerId);
    carouselTimerId = null;
  };

  // Manual prev/next button navigation; resets the 3s timer on click
  const stepCarousel = (delta) => {
    syncCurrentSlide();
    scrollToSlide(currentSlide + delta);
    startCarouselAutoScroll();
  };

  if (overviewPrevBtn) {
    overviewPrevBtn.addEventListener("click", () => stepCarousel(-1));
  }
  if (overviewNextBtn) {
    overviewNextBtn.addEventListener("click", () => stepCarousel(1));
  }

  // Pause auto-scroll while user interacts with the carousel, then resume
  overviewCarousel.addEventListener("mouseenter", stopCarouselAutoScroll);
  overviewCarousel.addEventListener("mouseleave", startCarouselAutoScroll);
  overviewCarousel.addEventListener("touchstart", stopCarouselAutoScroll, { passive: true });
  overviewCarousel.addEventListener("touchend", startCarouselAutoScroll, { passive: true });
  overviewCarousel.addEventListener("focusin", stopCarouselAutoScroll);
  overviewCarousel.addEventListener("focusout", startCarouselAutoScroll);

  startCarouselAutoScroll();
}

// ###### CTA / START A PROJECT ########
// Placeholder redirect behavior for the "Start a Project" contact button
const ctaContactBtn = document.getElementById("ctaContactBtn");
if (ctaContactBtn) {
  ctaContactBtn.addEventListener("click", (event) => {
    event.preventDefault();
    // TODO: Replace empty string with the destination contact page or mailto URL (e.g. "contact.html" or "mailto:hello@studio.com")
    const redirectUrl = "";
    if (redirectUrl) {
      window.location.href = redirectUrl;
    }
  });
}
