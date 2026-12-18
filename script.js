document.addEventListener("DOMContentLoaded", () => {
  // 1. Mobile Navigation Toggle
  const hamburger = document.getElementById("hamburger");
  const navLinks = document.getElementById("nav-links");
  const hamburgerIcon = hamburger ? hamburger.querySelector("i") : null;

  function closeMenu() {
    if (!navLinks || !hamburger) return;
    navLinks.classList.remove("active");
    hamburger.setAttribute("aria-expanded", "false");
    if (hamburgerIcon) {
      hamburgerIcon.classList.remove("fa-xmark");
      hamburgerIcon.classList.add("fa-bars");
    }
  }

  if (hamburger && navLinks) {
    hamburger.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("active");
      hamburger.setAttribute("aria-expanded", String(isOpen));
      if (hamburgerIcon) {
        hamburgerIcon.classList.toggle("fa-bars", !isOpen);
        hamburgerIcon.classList.toggle("fa-xmark", isOpen);
      }
    });

    // Close menu when a link or CTA inside it is clicked
    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeMenu);
    });

    // Close menu on Escape key
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && navLinks.classList.contains("active")) {
        closeMenu();
      }
    });
  }

  // 2. Contact Form Validation
  const contactForm = document.getElementById("contact-form");
  const formStatus = document.getElementById("form-status");

  const fields = {
    name: {
      input: document.getElementById("name"),
      error: document.getElementById("name-error"),
      validate: (value) =>
        value.trim().length >= 2 ? "" : "Please enter your name (at least 2 characters)."
    },
    phone: {
      input: document.getElementById("phone"),
      error: document.getElementById("phone-error"),
      validate: (value) => {
        const digits = value.replace(/\D/g, "");
        return digits.length >= 7 ? "" : "Please enter a valid phone number.";
      }
    },
    email: {
      input: document.getElementById("email"),
      error: document.getElementById("email-error"),
      validate: (value) => {
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailPattern.test(value.trim()) ? "" : "Please enter a valid email address.";
      }
    },
    message: {
      input: document.getElementById("message"),
      error: document.getElementById("message-error"),
      validate: (value) =>
        value.trim().length >= 10
          ? ""
          : "Please enter a brief message (at least 10 characters)."
    }
  };

  function validateField(field) {
    if (!field.input || !field.error) return true;
    const errorMessage = field.validate(field.input.value);
    field.error.textContent = errorMessage;
    field.input.classList.toggle("input-error", Boolean(errorMessage));
    return !errorMessage;
  }

  // Clear field errors on input
  Object.values(fields).forEach((field) => {
    if (field.input) {
      field.input.addEventListener("input", () => {
        if (field.input.classList.contains("input-error")) {
          validateField(field);
        }
      });
    }
  });

  if (contactForm) {
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();

      let isFormValid = true;
      Object.values(fields).forEach((field) => {
        if (!validateField(field)) {
          isFormValid = false;
        }
      });

      if (!isFormValid) {
        if (formStatus) {
          formStatus.textContent = "Please fix the highlighted fields above.";
          formStatus.className = "form-status error";
        }
        return;
      }

      const customerName = fields.name.input.value.trim();
      if (formStatus) {
        formStatus.textContent = `Thank you, ${customerName}! Your message has been received. We will get back to you shortly.`;
        formStatus.className = "form-status success";
      }

      contactForm.reset();
    });
  }

  // 3. Footer Current Year
  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
});
