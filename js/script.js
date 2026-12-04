"use strict";

/* ---------- Edit these values for the real clinic ---------- */
const CONFIG = {
  clinicName: "Pearl Dental Care",
  whatsappNumber: "0000000000",      // digits only, with country code, e.g. 923001234567
  phoneNumber: "0000000000",         // digits only, with country code
  phoneDisplay: "[Clinic phone]",
  address: "[Clinic address]",
  hours: "[Clinic hours]",
  mapsQuery: "",                     // e.g. clinic name and city; blank hides the map link
  defaultMessage: "Hello, I would like to book a dental appointment. Please share your available timings.",
  testimonials: []                   // real reviews only: { quote, name, treatment }
};

const isPlaceholder = (n) => !n || /^0+$/.test(n);
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const waUrl = (msg) => `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(msg)}`;

/* ---------- Toast (error and info state) ---------- */
let toastTimer;
function toast(message) {
  const t = $("#toast");
  t.textContent = message;
  t.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => (t.hidden = true), 6000);
}

/* ---------- Config text, phone, map ---------- */
function applyConfig() {
  $$("[data-conf=name]").forEach((el) => (el.textContent = CONFIG.clinicName));
  $$("[data-conf=address]").forEach((el) => (el.textContent = CONFIG.address));
  $$("[data-conf=hours]").forEach((el) => (el.textContent = CONFIG.hours));
  $$("[data-conf=phone]").forEach((el) => (el.textContent = CONFIG.phoneDisplay));
  $$("[data-tel]").forEach((a) => {
    if (!isPlaceholder(CONFIG.phoneNumber)) a.href = `tel:+${CONFIG.phoneNumber}`;
    a.addEventListener("click", (e) => {
      if (isPlaceholder(CONFIG.phoneNumber)) {
        e.preventDefault();
        toast("The clinic phone number is not set yet. Add it in js/script.js (CONFIG.phoneNumber).");
      }
    });
  });
  const map = $("[data-map]");
  if (map) {
    if (CONFIG.mapsQuery) map.href = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(CONFIG.mapsQuery)}`;
    else map.hidden = true;
  }
  $("#year").textContent = new Date().getFullYear();
}

/* ---------- WhatsApp links with treatment-specific messages ---------- */
function messageFor(el) {
  const treatment = el.dataset.waTreatment;
  if (!treatment) return CONFIG.defaultMessage;
  return `Hello, I would like to ask about ${treatment} and book an appointment. Please share your available timings.`;
}
function initWhatsApp() {
  $$("[data-wa]").forEach((a) => {
    if (!isPlaceholder(CONFIG.whatsappNumber)) {
      a.href = waUrl(messageFor(a));
      a.target = "_blank";
      a.rel = "noopener";
    }
    a.addEventListener("click", (e) => {
      if (isPlaceholder(CONFIG.whatsappNumber)) {
        e.preventDefault();
        toast("The WhatsApp number is not set yet. Add it in js/script.js (CONFIG.whatsappNumber).");
      }
    });
  });
}

/* ---------- Mobile menu ---------- */
function initMenu() {
  const btn = $(".menu-btn"), nav = $("#nav");
  const set = (open) => { nav.classList.toggle("open", open); btn.setAttribute("aria-expanded", String(open)); };
  btn.addEventListener("click", () => set(!nav.classList.contains("open")));
  nav.addEventListener("click", (e) => { if (e.target.closest("a")) set(false); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && nav.classList.contains("open")) { set(false); btn.focus(); } });
}

/* ---------- Reviews: render real ones or show the empty state ---------- */
function renderReviews() {
  const box = $("#review-list");
  box.textContent = "";
  if (!CONFIG.testimonials.length) {
    const p = document.createElement("div");
    p.className = "state";
    p.innerHTML = "<p>Patient reviews will appear here once patients agree to share them. We only publish real reviews with permission.</p>";
    const a = document.createElement("a");
    a.className = "btn btn-outline";
    a.href = "#appointment";
    a.textContent = "Book your first visit";
    a.dataset.wa = "";
    a.dataset.waSource = "Reviews";
    p.appendChild(a);
    box.appendChild(p);
    return;
  }
  CONFIG.testimonials.forEach((t) => {
    const q = document.createElement("blockquote");
    q.className = "quote";
    const body = document.createElement("p"); body.textContent = t.quote;
    const c = document.createElement("cite"); c.textContent = `${t.name}, ${t.treatment}`;
    q.append(body, c);
    box.appendChild(q);
  });
}

/* ---------- Before and after slider ---------- */
function initCompare() {
  const frame = $("#ba"), range = $("#ba-range");
  const update = () => {
    frame.style.setProperty("--pos", range.value + "%");
    range.setAttribute("aria-valuetext", `${range.value} percent before`);
  };
  range.addEventListener("input", update);
}

/* ---------- Appointment form ---------- */
function initForm() {
  const form = $("#appointment-form"), status = $("#f-status"), btn = $("#f-submit");
  const date = $("#f-date");
  date.min = new Date().toISOString().slice(0, 10);

  const rules = {
    name: (v) => (v.trim().length < 2 ? "Enter your full name." : ""),
    phone: (v) => (/^[+\d][\d\s()-]{6,18}$/.test(v.trim()) ? "" : "Enter a phone number with 7 to 15 digits."),
    treatment: (v) => (v ? "" : "Choose a treatment, or pick \"Not sure\".")
  };
  const ids = { name: "f-name", phone: "f-phone", treatment: "f-treat" };

  function validate() {
    let first = null;
    Object.keys(rules).forEach((k) => {
      const input = document.getElementById(ids[k]);
      const err = document.getElementById("e-" + ids[k].slice(2));
      const msg = rules[k](input.value);
      err.textContent = msg; err.hidden = !msg;
      input.setAttribute("aria-invalid", String(Boolean(msg)));
      if (msg && !first) first = input;
    });
    return first;
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    status.textContent = "";
    const bad = validate();
    if (bad) { status.textContent = "Please fix the highlighted fields."; bad.focus(); return; }

    const d = new FormData(form);
    const lines = [CONFIG.defaultMessage.split(". ")[0] + ".",
      `Name: ${d.get("name").trim()}`, `Phone: ${d.get("phone").trim()}`, `Treatment: ${d.get("treatment")}`];
    if (d.get("date")) lines.push(`Preferred date: ${d.get("date")}`);
    if (d.get("time")) lines.push(`Preferred time: ${d.get("time")}`);
    if (d.get("note").trim()) lines.push(`Notes: ${d.get("note").trim()}`);
    lines.push("Please share your available timings.");
    const url = waUrl(lines.join("\n"));

    if (isPlaceholder(CONFIG.whatsappNumber)) {
      status.textContent = "Form is valid, but the clinic WhatsApp number is not set yet. Add it in js/script.js (CONFIG.whatsappNumber).";
      return;
    }
    btn.disabled = true; btn.textContent = "Opening WhatsApp...";
    const w = window.open(url, "_blank", "noopener");
    setTimeout(() => {
      btn.disabled = false; btn.textContent = "Send details on WhatsApp";
      status.textContent = "";
      const a = document.createElement("a");
      a.href = url; a.target = "_blank"; a.rel = "noopener"; a.textContent = "open WhatsApp";
      status.append(w ? "WhatsApp should be open with your message ready. If not, " : "Your browser blocked the new tab. ", a, ".");
    }, 900);
  });
  form.addEventListener("input", (e) => {
    if (e.target.getAttribute("aria-invalid") === "true") { e.target.setAttribute("aria-invalid", "false"); const er = document.getElementById("e-" + e.target.id.slice(2)); if (er) er.hidden = true; }
  });
}

/* ---------- Gentle reveal on scroll ---------- */
function initReveal() {
  const items = $$(".reveal");
  if (!("IntersectionObserver" in window) || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  document.documentElement.classList.add("js");
  const io = new IntersectionObserver((entries) => entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } }), { threshold: 0.12 });
  items.forEach((el) => io.observe(el));
}

document.addEventListener("DOMContentLoaded", () => {
  applyConfig(); renderReviews(); initWhatsApp(); initMenu(); initCompare(); initForm(); initReveal();
});
