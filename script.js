(() => {
  const config = window.ROJO166_CONFIG || {};
  const host = window.location.hostname || "localhost";
  document.querySelectorAll("iframe[data-twitch]").forEach((frame) => {
    const channel = frame.dataset.twitch;
    const parent = host === "127.0.0.1" ? "127.0.0.1" : host;
    frame.src = `https://player.twitch.tv/?channel=${encodeURIComponent(channel)}&parent=${encodeURIComponent(parent)}&autoplay=false&muted=true`;
  });
  document.getElementById("year").textContent = new Date().getFullYear();
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".nav");
  toggle?.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(open));
  });
  nav?.querySelectorAll("a").forEach(a => a.addEventListener("click", () => {
    nav.classList.remove("open");
    toggle?.setAttribute("aria-expanded", "false");
  }));
  // Optional video embeds: set a full YouTube or TikTok video URL in site-config.js.
  if (config.youtubeVideoUrl) {
    const tile = document.querySelector(".youtube-tile");
    if (tile) tile.href = config.youtubeVideoUrl;
  }
})();