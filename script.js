const navToggle = document.querySelector(".nav-toggle");
const siteNav = document.querySelector(".site-nav");
const modal = document.querySelector("[data-modal]");
const modalBody = document.querySelector("[data-modal-body]");
const modalClose = document.querySelector(".modal-close");
const revealGroups = [
  ".reviews-priority .section-head",
  ".rating-score",
  ".review-card",
  ".trust .section-head",
  ".trust-grid article",
  ".doctor-portrait",
  ".doctor-copy",
  ".treatments .section-head",
  ".treatment-grid article",
  ".gallery .section-head",
  ".media-tile",
  ".videos .section-head",
  ".video-card",
  ".testimonials .section-head",
  "blockquote",
  ".faq .section-head",
  "details",
  ".contact > div"
];

function prepareScrollReveals() {
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersReducedMotion) {
    return;
  }

  const revealItems = [];
  revealGroups.forEach((selector) => {
    document.querySelectorAll(selector).forEach((element, index) => {
      element.classList.add("reveal");
      if (element.matches(".doctor-portrait")) {
        element.classList.add("reveal-left");
      }
      if (element.matches(".doctor-copy")) {
        element.classList.add("reveal-right");
      }
      if (element.matches(".rating-score, .media-tile, .video-card")) {
        element.classList.add("reveal-scale");
      }
      element.style.setProperty("--reveal-delay", `${Math.min(index * 90, 360)}ms`);
      revealItems.push(element);
    });
  });

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.14,
      rootMargin: "0px 0px -8% 0px"
    }
  );

  revealItems.forEach((item) => observer.observe(item));
}

document.querySelectorAll("img[data-fallback]").forEach((img) => {
  img.addEventListener(
    "error",
    () => {
      img.src = img.dataset.fallback;
    },
    { once: true }
  );
});

navToggle?.addEventListener("click", () => {
  const isOpen = siteNav.classList.toggle("open");
  navToggle.setAttribute("aria-expanded", String(isOpen));
});

siteNav?.addEventListener("click", (event) => {
  if (event.target.matches("a")) {
    siteNav.classList.remove("open");
    navToggle?.setAttribute("aria-expanded", "false");
  }
});

function openModal(content) {
  modalBody.replaceChildren(content);
  modal.hidden = false;
  document.body.style.overflow = "hidden";
}

function closeModal() {
  modal.hidden = true;
  modalBody.replaceChildren();
  document.body.style.overflow = "";
}

document.querySelectorAll("[data-gallery] .media-tile").forEach((tile) => {
  tile.addEventListener("click", () => {
    const img = document.createElement("img");
    img.src = tile.dataset.full;
    img.alt = tile.dataset.title || "Clinic photo";
    img.onerror = () => {
      img.src = "assets/clinic-hero.png";
    };
    openModal(img);
  });
});

document.querySelectorAll(".video-card").forEach((card) => {
  card.addEventListener("click", () => {
    const video = document.createElement("video");
    video.src = card.dataset.video;
    video.controls = true;
    video.autoplay = true;
    video.playsInline = true;
    video.preload = "metadata";
    video.textContent = "Your browser does not support video playback.";
    openModal(video);
  });
});

modalClose?.addEventListener("click", closeModal);

modal?.addEventListener("click", (event) => {
  if (event.target === modal) {
    closeModal();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !modal.hidden) {
    closeModal();
  }
});

prepareScrollReveals();
