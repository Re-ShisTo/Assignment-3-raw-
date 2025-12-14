// Primary DOM elements
const navContainer = document.getElementById("nav-container");
const footerContainer = document.getElementById("footer-container");
const currentPage = window.location.pathname.split("/").pop() || "index.html";

// for page navigation
const navItems = [
  { name: "Home", path: "index.html" },
  { name: "About me", path: "index.html#about-top", isHash: true },
  { name: "Projects", path: "project.html" },
  { name: "Contact", path: "contact.html" },
];

// for rendering navigation in pages
function renderNavigation() {
  if (!navContainer) {
    console.error("nav-container not found in DOM");
    return;
  }
  //for the about section
  const isActive = (item) => {
    if (item.isHash) {
      return (
        currentPage === "index.html" && window.location.hash === "#about-top"
      );
    }
    return currentPage === item.path;
  };

  const navHTML = `
        <div class="flex-box nav" id="top">
            <picture class="logo" onclick="window.location.href='index.html'">
                <source srcset="assets/S-logo.png" media="(max-width: 768px)">
                <img src="assets/S-logo-black.png" alt="S Logo">
            </picture>
            <div class="nav-list flex-box">
                <ul class="flex-box on-menu">
                    ${navItems
                      .map(
                        (item) => `
                        <li>
                            <a href="${item.path}" class="nav-link ${
                          isActive(item) ? "active" : ""
                        }">
                                ${item.name}
                            </a>
                        </li>
                    `
                      )
                      .join("")}
                </ul>
                <button class="btn" id="downloadCvBtn">Download CV</button>
                <div class="menu-bars on-menuBar" id="menuBars">
                    <div class="bar bar1"></div>
                    <div class="bar bar2"></div>
                    <div class="bar bar3"></div>
                </div>
            </div>
        </div>
    `;
  // I know innerHTML is not a good practice but due to short time i had to
  // use it and besides this is a static website and no user is imlicated here
  // so it should be fine.
  navContainer.innerHTML = navHTML;

  // sets mobile menu
  setupMobileMenu();
}

// Mobile Menu Setup
function setupMobileMenu() {
  navContainer.addEventListener("click", function (event) {
    // Checks if the clicked element is the menu bars or inside it
    if (event.target.closest("#menuBars") || event.target.id === "menuBars") {
      const navMenu = navContainer.querySelector(".on-menu");
      const menuBars = navContainer.querySelector("#menuBars");

      if (navMenu && menuBars) {
        navMenu.classList.toggle("open");
        menuBars.classList.toggle("cross");
      }
    }
  });

  // Close menu on window resize
  window.addEventListener("resize", function () {
    const navMenu = navContainer.querySelector(".on-menu");
    const menuBars = navContainer.querySelector("#menuBars");

    if (
      window.innerWidth > 1280 &&
      navMenu &&
      navMenu.classList.contains("open")
    ) {
      navMenu.classList.remove("open");
      if (menuBars) menuBars.classList.remove("cross");
    }
  });
}

// for rendering Footer in pages
function renderFooter() {
  if (!footerContainer) return;

  const footerHTML = `
        <div class="footer">
            <div class="top-footer">
                <div class="footer-title">
                    <div class="s-logo">
                        <img src="assets/S-logo.png" alt="S Logo">
                    </div>
                    <h1>Shista Chakma</h1>
                </div>
                <div class="mid-footer">
                    <a href="#top" class="go-up">
                        <i class="fa-solid fa-angles-up"></i>
                        <p>BACK TO TOP</p>
                    </a>
                    <div class="find-me">
                        <a href="https://www.facebook.com/Re.ShisTo/" target="_blank">
                            <i class="fa-brands fa-square-facebook"></i>
                        </a>
                        <a href="https://www.linkedin.com/in/shista-chakma-764574210" target="_blank">
                            <i class="fa-brands fa-linkedin"></i>
                        </a>
                        <a href="#">
                            <i class="fa-brands fa-instagram"></i>
                        </a>
                        <a href="mailto:shistachakma24@gmail.com" target="_blank">
                            <i class="fa-regular fa-envelope"></i>
                        </a>
                    </div>
                </div>
                <div class="footer-pages">
                    <p>PAGES</p>
                    <ul>
                        <li><a href="index.html#about-top">About me</a></li>
                        <li><a href="project.html">Projects</a></li>
                        <li><a href="contact.html">Contact</a></li>
                    </ul>
                </div>
            </div>
            <div class="down-footer">
                <p>© 2025 Shista Chakma All Rights Reserved.</p>
            </div>
        </div>
    `;

  footerContainer.innerHTML = footerHTML;
}

// to ready the page
function initializePage() {
  // Initialize skills animation on home page
  if (currentPage === "index.html") {
    setTimeout(initializeSkillsAnimation, 100);
  }

  // Initializes contact form
  const contactForm = document.getElementById("contactForm");
  if (contactForm) {
    initializeContactForm();
  }

  // To start downloading cv
  const downloadBtn = document.getElementById("downloadCvBtn");
  if (downloadBtn) {
    downloadBtn.addEventListener("click", function (e) {
      e.preventDefault();
      alert("Anonymous did not provide their CV");
    });
  }
}

// Skills Animation
function initializeSkillsAnimation() {
  const skillsContainer = document.getElementById("skillsContainer");
  const learningContainer = document.getElementById("learningContainer");

  // Intersection Observer for triggering skill animations
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const skillElements = entry.target.querySelectorAll(".fill");
          skillElements.forEach((fill) => {
            fill.classList.add("active");
          });
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.5 }
  );

  // Observe both containers
  if (skillsContainer) observer.observe(skillsContainer);
  if (learningContainer) observer.observe(learningContainer);
}

// Contact Form Function
function initializeContactForm() {
  const contactForm = document.getElementById("contactForm");

  contactForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const sendIcon = this.querySelector(".fa-paper-plane");

    if (sendIcon) {
      // Triggers animation
      sendIcon.classList.add("animate");
      setTimeout(() => {
        sendIcon.classList.remove("animate");
      }, 1000);
    }

    // Collects form data
    const formData = new FormData(this);
    const data = {
      name: formData.get("Name"),
      email: formData.get("Email"),
      number: formData.get("Number"),
      message: formData.get("Message"),
    };

    console.log("Form Data:", data);

    // Reset form
    this.reset();
  });
}

// Navigation helper functions
function handleHashNavigation(hash) {
  if (!hash || hash === "#") return;

  const targetId = hash.substring(1);
  const targetElement = document.getElementById(targetId);

  if (targetElement) {
    if (currentPage !== "index.html" && hash === "#about-top") {
      window.location.href = "index.html" + hash;
      return;
    }

    // For smoooth scroll
    targetElement.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }
}

document.addEventListener("DOMContentLoaded", function () {
  // Render navigation and footer
  renderNavigation();
  renderFooter();

  // Initialize page-specific functionality
  initializePage();

  // Handle hash navigation
  if (window.location.hash) {
    handleHashNavigation(window.location.hash);
  }
});
