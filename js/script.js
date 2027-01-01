
// 1. Mobile navigation

const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", function () {
    const isOpen = navLinks.classList.toggle("open");

    menuToggle.setAttribute("aria-expanded", isOpen);
    menuToggle.setAttribute(
      "aria-label",
      isOpen ? "Close navigation menu" : "Open navigation menu"
    );

    menuToggle.textContent = isOpen ? "✕" : "☰";
  });

  const navigationItems = navLinks.querySelectorAll("a");

  navigationItems.forEach(function (link) {
    link.addEventListener("click", function () {
      navLinks.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Open navigation menu");
      menuToggle.textContent = "☰";
    });
  });
}

// 2. Current year

const yearElement = document.getElementById("year");

if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}

// 3. Homepage demo form

const quoteForm = document.getElementById("quote-form");

if (quoteForm) {
  const formMessage = document.getElementById("form-message");

  quoteForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const customerName = document
      .getElementById("name")
      .value.trim();

    formMessage.textContent =
      `Thank you, ${customerName}! This is a demo. No enquiry was sent.`;

    quoteForm.reset();
  });
}

// 4. Contact page demo form

const contactForm = document.getElementById("contact-form");

if (contactForm) {
  const contactStatus = document.getElementById("contact-status");

  contactForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const customerName = document
      .getElementById("contact-name")
      .value.trim();

    const selectedService = document
      .getElementById("contact-service")
      .value;

    contactStatus.textContent =
      `Thank you, ${customerName}. Your ${selectedService} enquiry has been validated for this demonstration. No information was sent or stored.`;

    contactStatus.style.color = "#16834a";

    contactForm.reset();
  });
}
