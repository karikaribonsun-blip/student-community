// 1. Saved theme
const root = document.documentElement;
const savedTheme = localStorage.getItem("theme");
if (savedTheme) root.setAttribute("data-theme", savedTheme);
document.getElementById("theme-toggle").addEventListener("click", () => {
  const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
  root.setAttribute("data-theme", next);
  localStorage.setItem("theme", next);
});

// 2. Mobile menu toggle
const toggle = document.getElementById("menu-toggle");
const list = document.getElementById("nav-list");
toggle.addEventListener("click", () => {
  toggle.setAttribute("aria-expanded", list.classList.toggle("open"));
});

// 3. Event filter (events page)
const filters = document.querySelectorAll(".filters button");
filters.forEach(btn => btn.addEventListener("click", () => {
  filters.forEach(b => b.setAttribute("aria-pressed", b === btn));
  document.querySelectorAll(".event").forEach(ev => {
    ev.hidden = btn.dataset.cat !== "all" && ev.dataset.cat !== btn.dataset.cat;
  });
}));

// 4. Join form: live counter + validation (join page)
const form = document.getElementById("join-form");
if (form) {
  const msg = form.elements.why, count = document.getElementById("count");
  msg.addEventListener("input", () => { count.textContent = 200 - msg.value.length; });

  form.addEventListener("submit", e => {
    e.preventDefault();
    const interests = form.querySelectorAll('input[name="interest"]:checked').length;
    const checks = {
      name: form.elements.name.value.trim().length >= 2 || "Enter your full name.",
      email: /^\S+@\S+\.\S+$/.test(form.elements.email.value) || "Enter a valid email address.",
      year: form.elements.year.value !== "" || "Choose your year of study.",
      interest: interests > 0 || "Pick at least one interest.",
      agree: form.elements.agree.checked || "Please accept the community rules."
    };
    let ok = true;
    for (const [id, result] of Object.entries(checks)) {
      document.getElementById(id + "-error").textContent = result === true ? "" : result;
      if (result !== true) ok = false;
    }
    if (ok) {
      form.reset();
      count.textContent = 200;
      document.getElementById("success").hidden = false;
    }
  });
}
