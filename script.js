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

const dashboardData = {
  "upi-transactions": {
    title: "UPI Transactions Analysis",
    platform: "Tableau Dashboard",
    description:
      "Built interactive dashboards to analyze transaction trends, volume, and user behavior.",
    tools: "Tools: Tableau",
    embedUrl: "",
    openUrl: "#",
  },
  "student-depression": {
    title: "Student Depression Analysis",
    platform: "Tableau Dashboard",
    description:
      "Analyzed student mental health data to identify key factors affecting depression.",
    tools: "Tools: SQL + Tableau",
    embedUrl: "",
    openUrl: "#",
  },
  "ecommerce-analysis": {
    title: "E-Commerce Analysis",
    platform: "Power BI Dashboard",
    description:
      "Analyzed sales, customer behavior, and product performance with reporting-focused dashboards.",
    tools: "Tools: SQL + Python + Matplotlib + Power BI",
    embedUrl: "",
    openUrl: "#",
  },
  "industry-data-project": {
    title: "Industry Data Project",
    platform: "Power BI Dashboard",
    description:
      "End-to-end data analysis project including data cleaning, visualization, and reporting.",
    tools: "Tools: SQL + Python + Matplotlib + Power BI",
    embedUrl: "",
    openUrl: "#",
  },
};

if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}

const updateDashboardShowcase = (dashboardKey) => {
  const dashboard = dashboardData[dashboardKey];

  if (
    !dashboard ||
    !dashboardTitle ||
    !dashboardDescription ||
    !dashboardTools ||
    !dashboardPlatform ||
    !dashboardFrame ||
    !dashboardPlaceholder ||
    !dashboardOpenLink
  ) {
    return;
  }

  dashboardTitle.textContent = dashboard.title;
  dashboardDescription.textContent = dashboard.description;
  dashboardTools.textContent = dashboard.tools;
  dashboardPlatform.textContent = dashboard.platform;
  dashboardOpenLink.href = dashboard.openUrl || "#";

  const hasLiveDashboard =
    Boolean(dashboard.embedUrl) && dashboard.embedUrl.trim() !== "";

  if (hasLiveDashboard) {
    dashboardFrame.src = dashboard.embedUrl;
    dashboardFrame.classList.add("visible");
    dashboardPlaceholder.classList.add("hidden");
  } else {
    dashboardFrame.removeAttribute("src");
    dashboardFrame.classList.remove("visible");
    dashboardPlaceholder.classList.remove("hidden");
    dashboardPlaceholder.innerHTML =
      'Add the public embed URL for <code>' +
      dashboard.title +
      "</code> in <code>script.js</code> to display the live dashboard here.";
  }
};

if (navToggle && navMenu) {
  navToggle.addEventListener("click", () => {
    const isOpen = navMenu.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });
}

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    if (navMenu) {
      navMenu.classList.remove("open");
    }

    if (navToggle) {
      navToggle.setAttribute("aria-expanded", "false");
    }
  });
});

dashboardButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const dashboardKey = button.dataset.dashboardTarget;
    updateDashboardShowcase(dashboardKey);
  });
});

const setActiveLink = () => {
  const scrollPosition = window.scrollY + 140;

  sections.forEach((section) => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.offsetHeight;
    const sectionId = section.getAttribute("id");
    const currentLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);

    if (!currentLink) {
      return;
    }

    const isActive =
      scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight;

    currentLink.classList.toggle("active", isActive);
  });
};

const revealObserver = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.15,
  }
);

revealElements.forEach((element) => revealObserver.observe(element));

window.addEventListener("scroll", setActiveLink);
window.addEventListener("load", setActiveLink);

if (contactForm && formNote) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    formNote.textContent =
      "Thank you for reaching out. This demo form is ready to be connected to an email or backend service.";
    contactForm.reset();
  });
}
