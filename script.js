
"use strict";

/* ===== GOOGLE APPS SCRIPT CONFIGURATION ===== */
const GOOGLE_SCRIPT_URL = "";

/* ===== MOBILE NAVIGATION ===== */
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", () => {
  navLinks.classList.toggle("show");
});

document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("show");
  });
});

/* ===== DARK / LIGHT THEME ===== */
const themeBtn = document.getElementById("themeBtn");

function applyTheme(theme) {
  document.body.classList.toggle("dark", theme === "dark");
  themeBtn.textContent = theme === "dark" ? "☀️" : "🌙";
}

const savedTheme = localStorage.getItem("portfolio_theme") || "light";
applyTheme(savedTheme);

themeBtn.addEventListener("click", () => {
  const newTheme = document.body.classList.contains("dark")
    ? "light"
    : "dark";

  localStorage.setItem("portfolio_theme", newTheme);
  applyTheme(newTheme);
});

/* ===== CONTACT FORM ===== */
const contactForm = document.getElementById("contactForm");
const submitBtn = document.getElementById("submitBtn");
const formStatus = document.getElementById("formStatus");

contactForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  if (!contactForm.reportValidity()) return;

  if (!GOOGLE_SCRIPT_URL) {
    formStatus.textContent =
      "Contact form setup is pending. Please try again later.";
    return;
  }

  const formData = new FormData(contactForm);

  const data = {
    name: String(formData.get("name")).trim(),
    email: String(formData.get("email")).trim(),
    message: String(formData.get("message")).trim()
  };

  if (!data.name || !data.email || !data.message) {
    formStatus.textContent = "Please fill in all fields.";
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
      "Request sent. Please note that delivery could not be verified.";

    contactForm.reset();

  } catch (error) {
    formStatus.textContent =
      "Unable to send your message. Please try again manually.";
  } finally {
    submitBtn.disabled = false;
    submitBtn.textContent = "Send Message";
  }
});

