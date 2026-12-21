(() => {
  const cfg = window.SITE_CONFIG || { creators: [], clips: [] };
  const $ = (s) => document.querySelector(s);
  const esc = (s) => String(s || "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const safeUrl = (url) => {
    try { const u = new URL(url); return ["https:","http:"].includes(u.protocol) ? u.href : "#"; }
    catch { return "#"; }
  };
  const parent = location.hostname || "localhost";
  const creatorGrid = $("#creator-grid");
  creatorGrid.innerHTML = (cfg.creators || []).map(c => `
    <article class="creator-card">
      <div class="creator-top">
        <img class="creator-avatar" src="${esc(c.avatar || "assets/ryze-fenix-logo.jpg")}" alt="Logo ${esc(c.name)}" onerror="this.src='assets/ryze-fenix-logo.jpg'">
        <div><div class="creator-tag">${esc(c.tag || "CREADOR")}</div><h3 class="creator-name">${esc(c.name)}</h3><p class="creator-bio">${esc(c.bio || "")}</p></div>
      </div>
      <div class="socials">${(c.socials || []).map(s => `<a class="social-link" href="${esc(safeUrl(s.url))}" target="_blank" rel="noopener">${esc(s.label)} ↗</a>`).join("")}</div>
      <div class="creator-live"><span>CREATOR PROFILE · ${esc(c.id)}</span><a href="${esc(safeUrl((c.socials || [])[0]?.url || "#"))}" target="_blank" rel="noopener">VISITAR CANAL ↗</a></div>
    </article>`).join("");

  const liveCreators = (cfg.creators || []).filter(c => c.twitch);
  $("#live-grid").innerHTML = liveCreators.map(c => `
    <article class="live-card">
      <div class="live-card-head"><b>${esc(c.name)}</b><span>● TWITCH PLAYER</span></div>
      <div class="player-wrap"><iframe src="https://player.twitch.tv/?channel=${encodeURIComponent(c.twitch)}&parent=${encodeURIComponent(parent)}&muted=true" allowfullscreen="true" scrolling="no" title="Directo de ${esc(c.name)}"></iframe></div>
    </article>`).join("") || `<div class="player-placeholder">Aún no hay canales configurados.</div>`;

  $("#clip-grid").innerHTML = (cfg.clips || []).map(c => {
    let embed = "";
    if (c.embedUrl) {
      const u = safeUrl(c.embedUrl);
      embed = `<iframe src="${esc(u)}" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen loading="lazy" title="${esc(c.title)}"></iframe>`;
    } else {
      embed = `<div class="clip-placeholder"><b>${esc(c.platform)}</b><span>VISTA PREVIA DISPONIBLE AL AÑADIR UN VIDEO</span></div>`;
    }
    return `<article class="clip-card"><div class="clip-frame">${embed}</div><h3>${esc(c.title)}</h3><p>Abre el perfil o configura un enlace de video individual para mostrarlo aquí.</p><a class="clip-link" href="${esc(safeUrl(c.url))}" target="_blank" rel="noopener">ABRIR PLATAFORMA ↗</a></article>`;
  }).join("");

  $("#year").textContent = new Date().getFullYear();
  const toggle = $(".menu-toggle"), nav = $(".nav");
  toggle?.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(open));
  });
  nav?.querySelectorAll("a").forEach(a => a.addEventListener("click", () => nav.classList.remove("open")));
})();