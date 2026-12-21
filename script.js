document.getElementById("year").textContent = new Date().getFullYear();
const menu = document.querySelector(".menu-toggle");
const nav = document.getElementById("nav");
menu.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menu.setAttribute("aria-expanded", String(open));
});
nav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => {
  nav.classList.remove("open"); menu.setAttribute("aria-expanded", "false");
}));
// Twitch exige que el dominio donde se aloja la web esté en el parámetro parent.
const parent = location.hostname || "localhost";
document.querySelectorAll("[data-twitch]").forEach(frame => {
  const channel = frame.dataset.twitch;
  frame.src = `https://player.twitch.tv/?channel=${encodeURIComponent(channel)}&parent=${encodeURIComponent(parent)}&muted=true`;
});
