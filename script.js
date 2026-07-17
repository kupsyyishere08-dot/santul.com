const header = document.querySelector(".site-header");
const menuButton = document.querySelector(".menu-button");
const menuClose = document.querySelector(".menu-close");
const mobileMenu = document.querySelector(".mobile-menu");
const navLinks = document.querySelectorAll(".site-nav a");
const toast = document.querySelector(".toast");
const reveals = document.querySelectorAll(".reveal");
const mapInfo = document.querySelector(".map-info");

const setHeaderState = () => {
  header.classList.toggle("scrolled", window.scrollY > 80);
};

const openMenu = () => {
  mobileMenu.classList.add("open");
  mobileMenu.setAttribute("aria-hidden", "false");
  menuButton.setAttribute("aria-expanded", "true");
  document.body.classList.add("menu-open");
};

const closeMenu = () => {
  mobileMenu.classList.remove("open");
  mobileMenu.setAttribute("aria-hidden", "true");
  menuButton.setAttribute("aria-expanded", "false");
  document.body.classList.remove("menu-open");
};

const showToast = (message) => {
  toast.textContent = message;
  toast.classList.add("visible");
  window.setTimeout(() => toast.classList.remove("visible"), 3600);
};

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    navLinks.forEach((link) => {
      link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`);
    });
  });
}, { rootMargin: "-40% 0px -50% 0px" });

window.addEventListener("scroll", setHeaderState);
setHeaderState();

menuButton.addEventListener("click", openMenu);
menuClose.addEventListener("click", closeMenu);

mobileMenu.addEventListener("click", (event) => {
  if (event.target.matches("a")) closeMenu();
});

reveals.forEach((element) => revealObserver.observe(element));
document.querySelectorAll("main section[id]").forEach((section) => sectionObserver.observe(section));

document.querySelectorAll("form").forEach((form) => {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    showToast(form.classList.contains("partner-form")
      ? "Thank you. Your hotel partnership enquiry is ready to send once email routing is connected."
      : "Thank you. Your subscription request is ready to send once newsletter tools are connected.");
    form.reset();
  });
});

document.querySelectorAll(".map-shape button").forEach((pin) => {
  pin.addEventListener("mouseenter", () => {
    mapInfo.textContent = pin.dataset.info;
  });
  pin.addEventListener("focus", () => {
    mapInfo.textContent = pin.dataset.info;
  });
  pin.addEventListener("click", () => {
    mapInfo.textContent = pin.dataset.info;
  });
});
