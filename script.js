
"use strict";

// Google Apps Script Web App URL
// Keep empty for local demo mode.
const GOOGLE_SCRIPT_URL = "";

const STORAGE_KEY = "portfolio_responses";

const $ = (selector, root = document) =>
  root.querySelector(selector);

const $$ = (selector, root = document) =>
  [...root.querySelectorAll(selector]);

// ==============================
// THEME
// ==============================

const root = document.documentElement;

try {
  root.dataset.theme =
    localStorage.getItem("theme") ||
    (matchMedia("(prefers-color-scheme: light)").matches
      ? "light"
      : "dark");
} catch {
  root.dataset.theme = "dark";
}

$("#themeBtn").addEventListener("click", () => {
  root.dataset.theme =
    root.dataset.theme === "dark" ? "light" : "dark";

  try {
    localStorage.setItem("theme", root.dataset.theme);
  } catch {}
});

// ==============================
// MOBILE NAVIGATION
// ==============================

const menuBtn = $("#menuBtn");
const navLinks = $("#navLinks");

menuBtn.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");

  menuBtn.setAttribute("aria-expanded", String(isOpen));
});

$$("#navLinks a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuBtn.setAttribute("aria-expanded", "false");
  });
});

// ==============================
// ACTIVE NAVIGATION
// ==============================

const navMap = {};

$$("#navLinks a").forEach(link => {
  navMap[link.getAttribute("href").slice(1)] = link;
});

if ("IntersectionObserver" in window) {

  const sectionObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting && navMap[entry.target.id]) {

        $$("#navLinks a").forEach(link =>
          link.classList.remove("active")
        );

        navMap[entry.target.id].classList.add("active");
      }
    });
  }, {
    rootMargin: "-45% 0px -50% 0px"
  });

  $$("main section[id]").forEach(section => {
    sectionObserver.observe(section);
  });

  // Reveal animations

  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
        revealObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1
  });

  $$(".sec .card, .sec h2").forEach(element => {
    element.classList.add("reveal");
    revealObserver.observe(element);
  });

} else {

  $$(".sec .card, .sec h2").forEach(element => {
    element.classList.add("show");
  });

}

// ==============================
// SCROLL TO TOP
// ==============================

const topBtn = $("#topBtn");

window.addEventListener("scroll", () => {
  topBtn.hidden = window.scrollY < 400;
}, {
  passive: true
});

topBtn.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
});

// ==============================
// FOOTER YEAR
// ==============================

$("#year").textContent = new Date().getFullYear();

// ==============================
// TOAST NOTIFICATION
// ==============================

function toast(message, type = "ok") {

  const element = document.createElement("div");

  element.className = "toast " + type;
  element.textContent = message;

  $("#toasts").appendChild(element);

  window.setTimeout(() => {
    element.remove();
  }, 4500);
}

// ==============================
// CONTACT FORM
// ==============================

const form = $("#contactForm");
const sendBtn = $("#sendBtn");

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

// Form error handling

function setError(id, message) {

  const errorElement = $(`[data-for="${id}"]`);
  const inputElement = $("#" + id);

  errorElement.textContent = message;

  inputElement.classList.toggle("bad", Boolean(message));

  inputElement.setAttribute(
    "aria-invalid",
    String(Boolean(message))
  );
}

// Form validation

function validateForm() {

  const values = {
    name: $("#cName").value.trim(),
    email: $("#cEmail").value.trim(),
    subject: $("#cSubject").value.trim(),
    message: $("#cMessage").value.trim()
  };

  let valid = true;

  const fields = [
    ["cName", values.name, "Enter your name."],
    ["cEmail", values.email, "Enter your email address."],
    ["cSubject", values.subject, "Enter a subject."],
    ["cMessage", values.message, "Enter a message."]
  ];

  fields.forEach(([id, value, error]) => {

    setError(id, value ? "" : error);

    if (!value) {
      valid = false;
    }

  });

  if (values.email && !emailPattern.test(values.email)) {

    setError("cEmail", "Enter a valid email address.");
    valid = false;

  }

  if (
    values.name.length > 80 ||
    values.email.length > 120 ||
    values.subject.length > 120 ||
    values.message.length > 2000
  ) {

    toast("Please shorten the form fields and try again.", "bad");
    valid = false;

  }

  return valid ? values : null;
}

// Button loading state

function setBusy(isBusy) {

  sendBtn.disabled = isBusy;

  $(".spinner", sendBtn).hidden = !isBusy;

  $(".lbl", sendBtn).textContent =
    isBusy ? "Sending..." : "Send message";

}

// ==============================
// LOCAL DEMO STORAGE
// ==============================

function saveLocalMessage(message) {

  try {

    const existing = JSON.parse(
      localStorage.getItem(STORAGE_KEY) || "[]"
    );

    const messages = Array.isArray(existing) ? existing : [];

    messages.push(message);

    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(messages)
    );

    return true;

  } catch (error) {

    return false;

  }

}

// ==============================
// CONTACT FORM SUBMISSION
// ==============================

form.addEventListener("submit", async event => {

  event.preventDefault();

  const values = validateForm();

  if (!values) return;

  const payload = {
    ...values,
    timestamp: new Date().toISOString()
  };

  setBusy(true);

  try {

    // Local demo mode

    if (!GOOGLE_SCRIPT_URL.trim()) {

      const saved = saveLocalMessage(payload);

      if (saved) {

        toast(
          "Demo mode: Saved only in this browser. Not sent to owner."
        );

        form.reset();

      } else {

        toast(
          "Could not save message in this browser.",
          "bad"
        );

      }

      return;
    }

    // Send exactly once.
    // No automatic retry or duplicate submission.

    await fetch(GOOGLE_SCRIPT_URL, {

      method: "POST",

      mode: "no-cors",

      headers: {
        "Content-Type": "text/plain;charset=utf-8"
      },

      body: JSON.stringify(payload)

    });

    toast(
      "Request sent. Check the private Google Sheet to verify delivery."
    );

    form.reset();

  } catch (error) {

    toast(
      "Could not send the message. Delivery is not confirmed.",
      "bad"
    );

  } finally {

    setBusy(false);

  }

});
