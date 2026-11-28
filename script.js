// ==========================================================================
// Mobile-First Wireframe Scripts
// Handles mobile menu toggling and scroll-driven navbar compact/expand state.
// ==========================================================================

const menuToggle = document.getElementById("menuToggle");
const primaryNav = document.getElementById("primaryNav");
const siteHeader = document.querySelector(".site-header");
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
