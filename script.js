// IMPORTANT: Add your email address below before publishing.
// Optional: add your WhatsApp number in international format without + or spaces.
// Example Pakistan format: 923001234567
const CONTACT_EMAIL = "missmicrolab@gmail.com";
const WHATSAPP_NUMBER = "03144237767";

document.getElementById("year").textContent = new Date().getFullYear();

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

document.querySelectorAll(".request-link").forEach(link => {
  link.addEventListener("click", () => {
    const project = link.dataset.project || "";
    const message = document.getElementById("message");
    if (project) message.value = `I'm interested in: ${project}. Please share the details and quotation.`;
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
  if (WHATSAPP_NUMBER) {
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(body)}`;
    window.open(url, "_blank", "noopener");
  } else if (CONTACT_EMAIL && !CONTACT_EMAIL.includes("YOUR_EMAIL")) {
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("MicroTech Engineering Lab enquiry")}&body=${encodeURIComponent(body)}`;
  } else {
    alert("Please add your email address or WhatsApp number in script.js before using the enquiry form.");
  }
});
