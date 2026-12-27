const menu = document.querySelector(".menu");
const btn = document.querySelector(".menu__hamburger");

function setMenuOpen(open) {
  menu.classList.toggle("is-open", open);
  btn.setAttribute("aria-expanded", String(open));
}

btn.addEventListener("click", (e) => {
  e.stopPropagation();
  setMenuOpen(!menu.classList.contains("is-open"));
});

document.addEventListener("click", (e) => {
  // Stay open while switching language, so the change is visible.
  if (e.target.closest(".menu__mobileLang")) return;
  setMenuOpen(false);
});

document.addEventListener("keydown", (e) => {
  if (e.key !== "Escape" || !menu.classList.contains("is-open")) return;
  setMenuOpen(false);
  btn.focus();
});