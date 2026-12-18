
"use strict";

/*
  Dhivya Dharshini Portfolio
  Mobile Navigation
  Dark / Light Theme
  Contact Form
*/

/* Add your deployed Google Apps Script Web App URL here */
const GOOGLE_SCRIPT_URL = "";

/* MOBILE NAVIGATION */

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

if (menuBtn && navLinks) {

  menuBtn.addEventListener("click", () => {

    const isOpen = navLinks.classList.toggle("show");

    menuBtn.setAttribute(
      "aria-expanded",
      String(isOpen)
    );

  });

  document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", () => {

      navLinks.classList.remove("show");

      menuBtn.setAttribute(
        "aria-expanded",
        "false"
      );

    });

  });

}


/* DARK / LIGHT THEME */

const themeBtn = document.getElementById("themeBtn");

function applyTheme(theme) {

  document.body.classList.toggle(
    "light",
    theme === "light"
  );

  if (themeBtn) {

    themeBtn.textContent =
      theme === "light" ? "☾" : "☼";

  }

}

let savedTheme = "dark";

try {

  savedTheme =
    localStorage.getItem("portfolio_theme") || "dark";

} catch (error) {

  savedTheme = "dark";

}

applyTheme(savedTheme);

if (themeBtn) {

  themeBtn.addEventListener("click", () => {

    const nextTheme =
      document.body.classList.contains("light")
        ? "dark"
        : "light";

    try {

      localStorage.setItem(
        "portfolio_theme",
        nextTheme
      );

    } catch (error) {

      // Theme still works even if localStorage is unavailable.

    }

    applyTheme(nextTheme);

  });

}


/* CONTACT FORM */

const contactForm =
  document.getElementById("contactForm");

const submitBtn =
  document.getElementById("submitBtn");

const formStatus =
  document.getElementById("formStatus");


if (contactForm && submitBtn && formStatus) {

  contactForm.addEventListener("submit", async event => {

    event.preventDefault();

    if (!contactForm.reportValidity()) {
      return;
    }

    if (!GOOGLE_SCRIPT_URL) {

      formStatus.textContent =
        "Contact form is not connected yet. Please add your Google Apps Script Web App URL in script.js.";

      return;

    }

    const formData = new FormData(contactForm);

    const data = {

      name: String(
        formData.get("name") || ""
      ).trim(),

      email: String(
        formData.get("email") || ""
      ).trim(),

      message: String(
        formData.get("message") || ""
      ).trim()

    };


    if (
      !data.name ||
      !data.email ||
      !data.message
    ) {

      formStatus.textContent =
        "Please fill in all fields.";

      return;

    }


    submitBtn.disabled = true;

    submitBtn.textContent = "Sending...";

    formStatus.textContent = "";


    try {

      await fetch(GOOGLE_SCRIPT_URL, {

        method: "POST",

        mode: "no-cors",

        headers: {
          "Content-Type": "text/plain;charset=utf-8"
        },

        body: JSON.stringify(data)

      });

      formStatus.textContent =
        "Message submitted. Please verify delivery in your connected form destination.";

      contactForm.reset();


    } catch (error) {

      formStatus.textContent =
        "Unable to send your message. Please try again later.";

    } finally {

      submitBtn.disabled = false;

      submitBtn.innerHTML =
        'Send Message <span>↗</span>';

    }

  });

}
