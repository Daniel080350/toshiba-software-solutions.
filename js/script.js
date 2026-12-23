// Toshiba Software Solutions | Chiemela Daniel
const WA = "2347052699841";
const $ = (s, r = document) => r.querySelector(s);
const naira = n => "\u20A6" + n.toLocaleString("en-NG");

// Grid light follows the cursor; tiles glow where the cursor is
addEventListener("pointermove", e => {
  document.documentElement.style.setProperty("--mx", e.clientX + "px");
  document.documentElement.style.setProperty("--my", e.clientY + "px");
  const t = e.target.closest?.(".t");
  if (t) { const r = t.getBoundingClientRect(); t.style.setProperty("--x", e.clientX - r.left + "px"); t.style.setProperty("--y", e.clientY - r.top + "px"); }
}, { passive: true });

// Live Lagos time
const clock = $("#clock");
const fmt = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: "Africa/Lagos" });
const tick = () => { clock.textContent = fmt.format(new Date()); };
tick(); setInterval(tick, 20000);

// Mobile menu
const burger = $(".burger"), nav = $("nav");
burger.addEventListener("click", () => { const o = nav.classList.toggle("open"); burger.setAttribute("aria-expanded", o); });
nav.addEventListener("click", e => { if (e.target.closest("a")) { nav.classList.remove("open"); burger.setAttribute("aria-expanded", "false"); } });

// Price estimator (starting prices, in naira)
const PRICES = {
  "Website": [["Landing page", 80000], ["Portfolio website", 100000], ["Business website", 150000], ["Online store", 350000]],
  "Web application": [["Admin dashboard", 300000], ["Simple web app", 350000], ["Booking system", 450000], ["Business management system", 500000], ["Full-stack website", 600000]],
  "Mobile app": [["Basic mobile app", 500000], ["Business mobile app", 750000], ["E-commerce mobile app", 1000000]],
  "Java program": [["Scoped Java program", 350000]]
};
const groups = $("#groups"), items = $("#items"), amt = $("#amt"), what = $("#what2"), send = $("#send");
let group = null;
const pick = (box, btn) => { box.querySelectorAll("button").forEach(b => b.setAttribute("aria-pressed", b === btn)); };
function showItems() {
  items.innerHTML = "";
  PRICES[group].forEach(([name, price]) => {
    const b = document.createElement("button"); b.type = "button"; b.textContent = name; b.setAttribute("aria-pressed", "false");
    b.onclick = () => {
      pick(items, b); amt.textContent = naira(price) + "+";
      what.textContent = name + ". Starting price, before extras and third-party costs.";
      send.href = `https://wa.me/${WA}?text=` + encodeURIComponent(`Hello, I'm interested in a ${name.toLowerCase()} (${group.toLowerCase()}). Your starting price shows ${naira(price)}. Can we talk about my project?`);
    };
    items.appendChild(b);
  });
}
Object.keys(PRICES).forEach(g => {
  const b = document.createElement("button"); b.type = "button"; b.textContent = g; b.setAttribute("aria-pressed", "false");
  b.onclick = () => { group = g; pick(groups, b); showItems(); amt.textContent = "\u20A60"; what.textContent = "Now choose the option that fits best."; };
  groups.appendChild(b);
});

// Contact form opens a pre-filled WhatsApp message
$("#contactForm").addEventListener("submit", e => {
  e.preventDefault();
  const f = new FormData(e.currentTarget);
  const body = `Hello Toshiba Software Solutions,\n\nMy name is ${f.get("name")}.\nEmail: ${f.get("email")}\nService: ${f.get("service")}\n\nProject details:\n${f.get("message")}`;
  const url = `https://wa.me/${WA}?text=${encodeURIComponent(body)}`;
  if (!window.open(url, "_blank", "noopener,noreferrer")) location.href = url;
});

$("#year").textContent = new Date().getFullYear();


// Light / dark theme switcher.
// Light mode uses a warm butter-paper palette, never plain white.
const themeToggle = $("#themeToggle");
const savedTheme = localStorage.getItem("chiemela-portfolio-theme");
const applyTheme = theme => {
  document.documentElement.dataset.theme = theme;
  const dark = theme === "dark";
  themeToggle.setAttribute("aria-label", dark ? "Switch to light mode" : "Switch to dark mode");
  themeToggle.querySelector(".theme-icon").textContent = dark ? "☀" : "☾";
  themeToggle.querySelector(".theme-label").textContent = dark ? "Light mode" : "Dark mode";
};
applyTheme(savedTheme === "dark" ? "dark" : "light");
themeToggle.addEventListener("click", () => {
  const nextTheme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  applyTheme(nextTheme);
  localStorage.setItem("chiemela-portfolio-theme", nextTheme);
});
