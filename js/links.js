const LINKS = {
  resume: "https://drive.google.com/file/d/1N863TNae1NaxL2g8Z9nLJVodGqNj6OyM/view?usp=drive_link",
  portfolio: "/portfolio.html",
  home: "/",
  about: "/#about",
  contact: "/contact.html",
  github: "https://github.com/weez97",
  linkedin: "https://www.linkedin.com/in/luispineda597",
  email: "mailto:luis.alonso97@outlook.com",
  discord: "https://discordapp.com/users/354459054807973891",
};

document.querySelectorAll("[data-link]").forEach(el => {
  const key = el.dataset.link;
  if (LINKS[key]) {
    el.href = LINKS[key];
  }
});