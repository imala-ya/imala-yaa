document.getElementById("year").textContent = new Date().getFullYear();
const nav=document.getElementById("nav"),hamb=document.querySelector(".hamb");
hamb.addEventListener("click",()=>nav.classList.toggle("open"));
nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>nav.classList.remove("open")));
const data=window.CREATOR_DATA;
let active="eltruenoz",kind="live";
const $=id=>document.getElementById(id);
const tabs=[...document.querySelectorAll(".media-tab")];
function clearPlayer(){ $("player-frame").innerHTML=""; $("player-frame").hidden=true; $("media-preview").hidden=false; }
function linkFor(k){return data[active].links.find(x=>x.label.toLowerCase()===k)?.url || data[active].links[0].url;}
function embedUrl(k,url){
  if(!url)return "";
  // YouTube video/Shorts links can be embedded as a standard YouTube player.
  if(k==="shorts"||url.includes("youtube.com/watch")||url.includes("youtu.be/")||url.includes("youtube.com/shorts/")){
    let id="";
    try{const u=new URL(url);if(u.hostname.includes("youtu.be"))id=u.pathname.slice(1);else if(u.pathname.includes("/shorts/"))id=u.pathname.split("/shorts/")[1].split("/")[0];else id=u.searchParams.get("v")||"";}catch(e){}
    return id?`https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}`:"";
  }
  // TikTok and Instagram official embeds are driven by the exact public post URL.
  if(k==="tiktok" && url.includes("tiktok.com"))return url;
  if(k==="instagram" && url.includes("instagram.com"))return url.replace(/\/?$/,"/")+"embed";
  // Twitch clips can be embedded using their slug URL.
  if(k==="clips" && url.includes("clips.twitch.tv/")){
    const slug=url.split("clips.twitch.tv/")[1].split(/[?/#]/)[0];
    return `https://clips.twitch.tv/embed?clip=${encodeURIComponent(slug)}&parent=${encodeURIComponent(location.hostname)}`;
  }
  return "";
}
function setCreator(id){
 active=id;const c=data[id];$("active-name").textContent=c.name;$("profile-title").textContent=c.name;$("profile-avatar").textContent=c.initials;$("profile-desc").textContent=c.description;
 $("profile-links").innerHTML=c.links.map(x=>`<a href="${x.url}" target="_blank" rel="noopener">${x.label} ↗</a>`).join("");
 document.querySelectorAll(".switch").forEach(b=>b.classList.toggle("active",b.dataset.switch===id));
 renderKind(kind);
}
function renderKind(k){
 kind=k;tabs.forEach(t=>t.classList.toggle("selected",t.dataset.kind===k));clearPlayer();
 const c=data[active],names={live:"TWITCH",clips:"CLIPS",tiktok:"TIKTOK",shorts:"YOUTUBE SHORTS",instagram:"INSTAGRAM REELS"};
 const titles={live:`DIRECTO DE ${c.name}`,clips:`CLIPS DE ${c.name}`,tiktok:`TIKTOK DE ${c.name}`,shorts:`SHORTS DE ${c.name}`,instagram:`REELS DE ${c.name}`};
 const desc={live:"Reproductor de Twitch integrado. Si el canal está en vivo, aparecerá aquí.",clips:"Añade una URL pública de un clip para mostrar aquí su reproductor.",tiktok:"Añade el enlace de un TikTok público para mostrar su vista previa y reproductor.",shorts:"Añade el enlace de un YouTube Short para reproducirlo aquí.",instagram:"Añade el enlace de un Reel o publicación pública de Instagram para incrustarlo aquí."};
 $("preview-brand").textContent=names[k];$("preview-title").textContent=titles[k];$("preview-desc").textContent=desc[k];
 const url=k==="live"?linkFor("twitch"):c[k]||"";
 $("preview-link").href=url||linkFor(k==="shorts"?"youtube":k==="tiktok"?"tiktok":k==="instagram"?"instagram":"twitch");
 $("preview-link").textContent=k==="live"?"ABRIR EN TWITCH ↗":"ABRIR PERFIL / PUBLICACIÓN ↗";
 $("media-status").textContent=k==="live"?"Reproductor de Twitch":(c[k]?"Publicación configurada":"Esperando URL de publicación");
 if(k==="live"){
   const parent=location.hostname||"localhost";
   showFrame(`https://player.twitch.tv/?channel=${encodeURIComponent(c.twitch)}&parent=${encodeURIComponent(parent)}&muted=true`);
   $("media-status").textContent="Reproductor de Twitch · requiere dominio HTTPS publicado";
 } else if(c[k]){
   const emb=embedUrl(k,c[k]);
   if(emb && (k==="shorts"||k==="clips")) showFrame(emb);
   else if(k==="tiktok"||k==="instagram"){
     $("media-help").innerHTML=`Enlace guardado. Si la plataforma bloquea el iframe, abre la publicación original: <a href="${c[k]}" target="_blank" rel="noopener">ver publicación ↗</a>.`;
     $("preview-link").href=c[k];
   } else showFrame(emb||c[k]);
 } else {
   $("media-help").innerHTML=`Para activar este reproductor, pega la URL exacta de un clip, TikTok, Short o Reel público en <code>creators.js</code>, en el campo <code>${k}</code> de ${c.name}. Los enlaces de perfil no bastan para insertar una publicación específica.`;
 }
}
function showFrame(src){
 $("media-preview").hidden=true;$("player-frame").hidden=false;
 const iframe=document.createElement("iframe");iframe.src=src;iframe.title="Reproductor "+data[active].name;iframe.allow="autoplay; encrypted-media; picture-in-picture; fullscreen";iframe.allowFullscreen=true;iframe.loading="lazy";$("player-frame").appendChild(iframe);
}
document.querySelectorAll(".open-creator").forEach(b=>b.addEventListener("click",()=>{setCreator(b.dataset.open);$("creator-space").scrollIntoView({behavior:"smooth"});}));
document.querySelectorAll(".switch").forEach(b=>b.addEventListener("click",()=>setCreator(b.dataset.switch)));
tabs.forEach(t=>t.addEventListener("click",()=>renderKind(t.dataset.kind)));
setCreator("eltruenoz");
