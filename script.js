// ── DOM refs ────────────────────────────────────────────────────────────────
const navToggle = document.querySelector(".nav-toggle");
const navMenu = document.querySelector(".nav-menu");
const navLinks = document.querySelectorAll(".nav-link");
const sections = document.querySelectorAll("main section[id]");
const revealElements = document.querySelectorAll(".reveal");
const contactForm = document.querySelector(".contact-form");
const formNote = document.getElementById("form-note");
const yearElement = document.getElementById("year");
const dashboardButtons = document.querySelectorAll("[data-dashboard-target]");
const dashboardTitle = document.getElementById("dashboard-title");
const dashboardDescription = document.getElementById("dashboard-description");
const dashboardTools = document.getElementById("dashboard-tools");
const dashboardPlatform = document.getElementById("dashboard-platform");
const dashboardFrame = document.getElementById("dashboard-frame");
const dashboardPlaceholder = document.getElementById("dashboard-placeholder");
const dashboardOpenLink = document.getElementById("dashboard-open-link");
const dashboardFrameShell = document.querySelector(".dashboard-frame-shell");

// ── Project data  ────────────────────────────────────────────────────────────
// Add as many images as needed to each project's `images` array.
const dashboardData = {
  "upi-transactions": {
    title: "UPI Transactions Analysis",
    platform: "Tableau Dashboard",
    description:
      "Built interactive dashboards to analyze transaction trends, volume, and user behavior.",
    tools: "Tools: Tableau",
    images: ["images/upi_1.png", "images/upi_2.png", "images/upi_3.png"],
    embedUrl: "",
    openUrl: "#",
  },
  "student-depression": {
    title: "Student Depression Analysis",
    platform: "Tableau Dashboard",
    description:
      "Analyzed student mental health data to identify key factors affecting depression.",
    tools: "Tools: SQL + Tableau",
    images: ["images/StudentCountAnalysis.png"],
    embedUrl: "",
    openUrl: "#",
  },
  "ecommerce-analysis": {
    title: "E-Commerce Analysis",
    platform: "Power BI Dashboard",
    description:
      "Analyzed sales, customer behavior, and product performance with reporting-focused dashboards.",
    tools: "Tools: SQL + Python + Matplotlib + Power BI",
    images: ["images/store.png"],
    embedUrl: "",
    openUrl: "#",
  },
  "industry-data-project": {
    title: "Industry Data Project",
    platform: "Power BI Dashboard",
    description:
      "End-to-end data analysis project including data cleaning, visualization, and reporting.",
    tools: "Tools: SQL + Python + Matplotlib + Power BI",
    images: ["images/industry project dashboard.png"],
    embedUrl: "",
    openUrl: "#",
  },
  "insurance-analysis": {
    title: "Insurance Data Analysis",
    platform: "SQL Server + Power BI",
    description: "Loaded 10,000+ insurance records into SQL Server, ran policy & claim queries in SSMS, then built a Power BI report with DAX calculations, data profiling, and Row Level Security.",
    tools: "Tools: SQL Server + SSMS + Power BI",
    images: [
      "images/insurance.png",
    ],
    embedUrl: "",
    openUrl: "#",
  },
  "voter-behavior": {
    title: "Voter Behavior Analysis",
    platform: "Python + SQL Dashboard",
    description: "Explored voting patterns using data cleaning, analysis, and visualization to uncover key behavioral trends across demographics.",
    tools: "Tools: Python + SQL",
    images: [
      "images/voter_behaviour.png",
      "images/voter_behaviour_2.png",
    ],
    embedUrl: "",
    openUrl: "#",
  },
};

// ── Year ─────────────────────────────────────────────────────────────────────
if (yearElement) yearElement.textContent = new Date().getFullYear();

// ── Lightbox ─────────────────────────────────────────────────────────────────
const lightbox = document.createElement("div");
lightbox.id = "lightbox-overlay";
lightbox.innerHTML = `
  <button id="lightbox-close" aria-label="Close image">&times;</button>
  <img id="lightbox-img" src="" alt="Dashboard preview" />
`;
document.body.appendChild(lightbox);

const lightboxImg = document.getElementById("lightbox-img");

lightbox.addEventListener("click", (e) => {
  if (e.target === lightbox || e.target.id === "lightbox-close") {
    lightbox.classList.remove("open");
  }
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") lightbox.classList.remove("open");
});

const openLightbox = (src, alt) => {
  lightboxImg.src = src;
  lightboxImg.alt = alt;
  lightbox.classList.add("open");
};

// ── Carousel elements (injected into frame shell) ────────────────────────────
const dashboardPreviewImg = document.createElement("img");
dashboardPreviewImg.id = "dashboard-preview-img";
dashboardPreviewImg.className = "dashboard-preview-img";
dashboardPreviewImg.alt = "Dashboard screenshot";
dashboardPreviewImg.title = "Click to enlarge";

const carouselControls = document.createElement("div");
carouselControls.className = "carousel-controls";
carouselControls.innerHTML = `
  <button class="carousel-btn" id="carousel-prev" aria-label="Previous image">&#8592;</button>
  <div class="carousel-dots" id="carousel-dots"></div>
  <button class="carousel-btn" id="carousel-next" aria-label="Next image">&#8594;</button>
`;

if (dashboardFrameShell) {
  dashboardFrameShell.appendChild(dashboardPreviewImg);
  dashboardFrameShell.appendChild(carouselControls);
}

const carouselDotsEl = document.getElementById("carousel-dots");
const carouselPrev = document.getElementById("carousel-prev");
const carouselNext = document.getElementById("carousel-next");

// Carousel state
let carouselImages = [];
let carouselIndex = 0;

const showCarouselImage = (index) => {
  carouselIndex = index;
  const src = encodeURI(carouselImages[index]);
  dashboardPreviewImg.src = src;
  dashboardPreviewImg.onclick = () =>
    openLightbox(src, dashboardPreviewImg.alt);

  // Keep "Open Full Dashboard" in sync with the visible slide
  if (dashboardOpenLink && (!dashboardOpenLink.dataset.externalUrl || dashboardOpenLink.dataset.externalUrl === "#")) {
    dashboardOpenLink.href = src;
    dashboardOpenLink.target = "_blank";
    dashboardOpenLink.rel = "noopener noreferrer";
  }

  // Update dots
  const dots = carouselDotsEl.querySelectorAll(".carousel-dot");
  dots.forEach((d, i) => d.classList.toggle("active", i === index));
};

const buildDots = (count) => {
  carouselDotsEl.innerHTML = "";
  for (let i = 0; i < count; i++) {
    const dot = document.createElement("button");
    dot.className = "carousel-dot" + (i === 0 ? " active" : "");
    dot.setAttribute("aria-label", `Go to image ${i + 1}`);
    dot.addEventListener("click", () => showCarouselImage(i));
    carouselDotsEl.appendChild(dot);
  }
};

if (carouselPrev) {
  carouselPrev.addEventListener("click", () => {
    const prev =
      (carouselIndex - 1 + carouselImages.length) % carouselImages.length;
    showCarouselImage(prev);
  });
}
if (carouselNext) {
  carouselNext.addEventListener("click", () => {
    const next = (carouselIndex + 1) % carouselImages.length;
    showCarouselImage(next);
  });
}

// ── Dashboard showcase updater ────────────────────────────────────────────────
const updateDashboardShowcase = (dashboardKey) => {
  const dashboard = dashboardData[dashboardKey];
  if (!dashboard) return;

  // Update text content
  dashboardTitle.textContent = dashboard.title;
  dashboardDescription.textContent = dashboard.description;
  dashboardTools.textContent = dashboard.tools;
  dashboardPlatform.textContent = dashboard.platform;
  // Store the external URL so carousel sync knows whether to override it
  const externalUrl = dashboard.openUrl && dashboard.openUrl !== "#" ? dashboard.openUrl : "";
  dashboardOpenLink.dataset.externalUrl = externalUrl || "#";
  dashboardOpenLink.href = externalUrl || "#";
  dashboardOpenLink.target = externalUrl ? "_blank" : "_self";
  dashboardOpenLink.rel = externalUrl ? "noopener noreferrer" : "";

  const hasLiveDashboard =
    Boolean(dashboard.embedUrl) && dashboard.embedUrl.trim() !== "";
  const hasImages =
    Array.isArray(dashboard.images) && dashboard.images.length > 0;

  // Reset all states
  dashboardFrame.removeAttribute("src");
  dashboardFrame.classList.remove("visible");
  dashboardPreviewImg.classList.remove("visible");
  dashboardPreviewImg.removeAttribute("src");
  dashboardPlaceholder.classList.remove("hidden");
  carouselControls.classList.remove("visible");

  if (hasLiveDashboard) {
    dashboardFrame.src = dashboard.embedUrl;
    dashboardFrame.classList.add("visible");
    dashboardPlaceholder.classList.add("hidden");
  } else if (hasImages) {
    carouselImages = dashboard.images;
    carouselIndex = 0;
    dashboardPreviewImg.alt = dashboard.title + " dashboard screenshot";
    dashboardPreviewImg.classList.add("visible");
    dashboardPlaceholder.classList.add("hidden");
    buildDots(carouselImages.length);
    showCarouselImage(0);

    // Only show controls if more than 1 image
    if (carouselImages.length > 1) {
      carouselControls.classList.add("visible");
    }
  } else {
    dashboardPlaceholder.innerHTML = `Add screenshot images to the <code>images[]</code> array for <code>${dashboard.title}</code> in <code>script.js</code>.`;
  }
};

// ── Navbar ───────────────────────────────────────────────────────────────────
if (navToggle && navMenu) {
  navToggle.addEventListener("click", () => {
    const isOpen = navMenu.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });
}

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    if (navMenu) navMenu.classList.remove("open");
    if (navToggle) navToggle.setAttribute("aria-expanded", "false");
  });
});

// ── Dashboard buttons ────────────────────────────────────────────────────────
dashboardButtons.forEach((button) => {
  button.addEventListener("click", () => {
    updateDashboardShowcase(button.dataset.dashboardTarget);
  });
});

// ── Active nav link on scroll ────────────────────────────────────────────────
const setActiveLink = () => {
  const scrollPosition = window.scrollY + 140;
  sections.forEach((section) => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.offsetHeight;
    const sectionId = section.getAttribute("id");
    const currentLink = document.querySelector(
      `.nav-link[href="#${sectionId}"]`
    );
    if (!currentLink) return;
    const isActive =
      scrollPosition >= sectionTop &&
      scrollPosition < sectionTop + sectionHeight;
    currentLink.classList.toggle("active", isActive);
  });
};

// ── Reveal on scroll ─────────────────────────────────────────────────────────
const revealObserver = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 }
);
revealElements.forEach((el) => revealObserver.observe(el));

window.addEventListener("scroll", setActiveLink);
window.addEventListener("load", setActiveLink);

// ── Contact form ──────────────────────────────────────────────────────────────
if (contactForm && formNote) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    formNote.textContent =
      "Thank you for reaching out. This demo form is ready to be connected to an email or backend service.";
    contactForm.reset();
  });
}
