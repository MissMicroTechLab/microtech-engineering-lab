// Contact details used by the enquiry form.
// WhatsApp number must be in international format, digits only (Pakistan example: 923001234567).
// A local number starting with 0 (e.g. 03144237767) is converted automatically.
const CONTACT_EMAIL = "missmicrolab@gmail.com";
const WHATSAPP_NUMBER = "03144237767";

function waNumber(raw) {
  const digits = String(raw || "").replace(/\D/g, "");
  return digits.startsWith("0") ? "92" + digits.slice(1) : digits;
}

document.getElementById("year").textContent = new Date().getFullYear();

/* ---------- mobile navigation ---------- */
const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");
menuToggle.addEventListener("click", () => {
  const open = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(open));
});
mainNav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  mainNav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
}));

/* ---------- project filters ---------- */
document.querySelectorAll(".filter").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".filter").forEach(item => item.classList.remove("active"));
    button.classList.add("active");
    const filter = button.dataset.filter;
    document.querySelectorAll(".project-card").forEach(card => {
      card.classList.toggle("hidden", filter !== "all" && card.dataset.category !== filter);
    });
  });
});

/* ---------- pre-fill the enquiry form ---------- */
document.querySelectorAll(".request-link").forEach(link => {
  link.addEventListener("click", () => {
    const project = link.dataset.project || "";
    if (project) document.getElementById("message").value = `I'm interested in: ${project}. Please share the details and the cost.`;
  });
});
document.querySelectorAll("[data-service]").forEach(link => {
  link.addEventListener("click", () => {
    document.getElementById("service").value = link.dataset.service;
  });
});

document.getElementById("enquiryForm").addEventListener("submit", event => {
  event.preventDefault();
  const name = document.getElementById("name").value.trim();
  const service = document.getElementById("service").value;
  const message = document.getElementById("message").value.trim();
  const body = `Name: ${name}\nService: ${service}\nDetails: ${message || "Not provided"}`;
  const number = waNumber(WHATSAPP_NUMBER);
  if (number) {
    window.open(`https://wa.me/${number}?text=${encodeURIComponent(body)}`, "_blank", "noopener");
  } else if (CONTACT_EMAIL) {
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("MicroTech Engineering Lab enquiry")}&body=${encodeURIComponent(body)}`;
  }
});

/* ---------- lightbox (gallery and design samples) ---------- */
const lb = document.getElementById("lightbox");
const lbImg = document.getElementById("lbImg");
const lbCap = document.getElementById("lbCap");
let group = [];
let current = 0;

function showShot(i) {
  current = (i + group.length) % group.length;
  const el = group[current];
  const img = el.querySelector("img");
  const cap = el.querySelector("figcaption");
  const title = el.dataset.title || (cap ? cap.querySelector("b").textContent : "");
  const tag = el.dataset.tag || (cap ? cap.querySelector("span").textContent : "");
  lbImg.src = img.src;
  lbImg.alt = img.alt;
  lbCap.innerHTML = "<b></b> · " + tag;
  lbCap.querySelector("b").textContent = title;
}
function openLb(el) {
  group = [...el.closest("[data-lbgroup]").querySelectorAll(".shot, .zoom")];
  showShot(group.indexOf(el));
  lb.classList.add("open");
  document.body.style.overflow = "hidden";
}
function closeLb() { lb.classList.remove("open"); document.body.style.overflow = ""; }

document.querySelectorAll(".shot, .zoom").forEach(el => el.addEventListener("click", () => openLb(el)));
document.getElementById("lbClose").addEventListener("click", closeLb);
document.getElementById("lbPrev").addEventListener("click", () => showShot(current - 1));
document.getElementById("lbNext").addEventListener("click", () => showShot(current + 1));
lb.addEventListener("click", e => { if (e.target === lb) closeLb(); });
document.addEventListener("keydown", e => {
  if (!lb.classList.contains("open")) return;
  if (e.key === "Escape") closeLb();
  if (e.key === "ArrowLeft") showShot(current - 1);
  if (e.key === "ArrowRight") showShot(current + 1);
});

/* ---------- reveal on scroll ---------- */
const revealEls = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add("in"); io.unobserve(entry.target); }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
  revealEls.forEach(el => io.observe(el));
} else {
  revealEls.forEach(el => el.classList.add("in"));
}
