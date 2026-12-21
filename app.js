const seedCreators = [
 {id:"eltruenoz",name:"ELTRUENOZ",tagline:"Ryze Fenix · Streams y contenido",avatar:"/assets/eltruenoz-logo.webp",platforms:{Twitch:"https://www.twitch.tv/eltruenoz/",Instagram:"https://www.instagram.com/ELTRUENOZ/"}},
 {id:"temibl3",name:"TEMIBL3",tagline:"Gaming, TikTok y YouTube",avatar:"/assets/temibl3-user.webp",platforms:{Twitch:"https://www.twitch.tv/temibl3/",TikTok:"https://www.tiktok.com/@temi8855",YouTube:"https://www.youtube.com/@tem1bl3"}},
 {id:"rojo166",name:"ROJO166",tagline:"Redes y directos",avatar:"/assets/rojo166-user.webp",platforms:{Twitch:"https://twitch.tv/Rojo166",Kick:"https://kick.com/Rojo166",Redes:"https://linkfly.to/RedesRed166"}},
 {id:"yamucita",name:"YAMUCITA",tagline:"Streams y comunidad",avatar:"/assets/yamucita-user.webp",platforms:{Twitch:"https://twitch.tv/yamucita",Esponsor:"https://esponsor.com/yamucita"}}
];
const grid=document.querySelector("#creator-grid");
document.querySelector("#year").textContent=new Date().getFullYear();
const labelFor={Twitch:"TWITCH",YouTube:"YOUTUBE",TikTok:"TIKTOK",Instagram:"INSTAGRAM",Kick:"KICK",Redes:"REDES",Esponsor:"ESPONSOR"};
function twitchChannel(url){try{const u=new URL(url);if(!u.hostname.includes("twitch.tv"))return null;return u.pathname.split("/").filter(Boolean)[0]||null}catch{return null}}
function makePreview(c,platform){
 const url=c.platforms?.[platform]||"";
 if(platform==="Twitch"){const ch=twitchChannel(url);if(!ch)return null;return `https://player.twitch.tv/?channel=${encodeURIComponent(ch)}&parent=${encodeURIComponent(location.hostname)}&muted=true`}
 if(platform==="Kick"){try{const ch=new URL(url).pathname.split("/").filter(Boolean).pop();return ch?`https://player.kick.com/${encodeURIComponent(ch)}`:null}catch{return null}}
 if(platform==="YouTube"&&c.embed?.YouTube)return c.embed.YouTube;
 if(platform==="TikTok"&&c.embed?.TikTok)return c.embed.TikTok;
 if(platform==="Instagram"&&c.embed?.Instagram)return c.embed.Instagram;
 return null;
}
function safeUrl(value){try{const u=new URL(value);return ["https:","http:"].includes(u.protocol)?u.href:"#"}catch{return "#"}}
function renderCreators(creators){
 grid.innerHTML="";
 document.querySelector("#creator-count").textContent=String(creators.length).padStart(2,"0");
 if(!creators.length){grid.innerHTML='<div class="loading">PRONTO LLEGARÁN NUEVOS CREADORES.</div>';return}
 creators.forEach((c,i)=>{
  const platforms=Object.keys(c.platforms||{});const first=platforms[0];
  const card=document.createElement("article");card.className="creator-card";
  const info=document.createElement("div");info.className="creator-info";
  const left=document.createElement("div");left.className="creator-title";const avatar=document.createElement("img");avatar.className="creator-avatar";avatar.src=c.avatar||"/assets/default-creator.svg";avatar.alt=`Logo de ${c.name||"creador"}`;avatar.onerror=()=>{avatar.src="/assets/default-creator.svg"};const titleBox=document.createElement("div");const h=document.createElement("h3");h.textContent=c.name||"CREADOR";const p=document.createElement("p");p.textContent=c.tagline||"Creador de contenido";titleBox.append(h,p);left.append(avatar,titleBox);
  const badge=document.createElement("span");badge.className="creator-badge";badge.textContent="CREATOR 0"+(i+1);info.append(left,badge);
  const player=document.createElement("div");player.className="player-wrap";
  const tabs=document.createElement("div");tabs.className="platform-tabs";
  const links=document.createElement("div");links.className="creator-links";
  function show(platform){
   player.innerHTML="";const embed=makePreview(c,platform);
   if(embed){const frame=document.createElement("iframe");frame.src=embed;frame.title=`Vista previa ${c.name} en ${platform}`;frame.allow="autoplay; fullscreen; picture-in-picture";frame.allowFullscreen=true;player.append(frame)}
   else{const box=document.createElement("div");box.className="player-placeholder";const inner=document.createElement("div");const strong=document.createElement("strong");strong.textContent=`VISTA PREVIA · ${platform.toUpperCase()}`;const span=document.createElement("span");span.textContent=platform==="TikTok"||platform==="Instagram"||platform==="Esponsor"||platform==="Redes"||platform==="YouTube"?"Abre el perfil o canal oficial desde el botón inferior. Esta plataforma no permite insertar un reproductor genérico de perfil de forma fiable.":"El reproductor aparecerá cuando el canal tenga una emisión disponible.";const go=document.createElement("a");go.className="preview-open";go.href=safeUrl(url);go.target="_blank";go.rel="noopener";go.textContent="ABRIR CONTENIDO ↗";inner.append(strong,span,go);box.append(inner);player.append(box)}
   [...tabs.children].forEach(b=>b.classList.toggle("active",b.dataset.platform===platform));
  }
  platforms.forEach(platform=>{const b=document.createElement("button");b.type="button";b.dataset.platform=platform;b.textContent=labelFor[platform]||platform.toUpperCase();b.addEventListener("click",()=>show(platform));tabs.append(b);
   const a=document.createElement("a");a.href=safeUrl(c.platforms[platform]);a.target="_blank";a.rel="noopener";a.textContent=(labelFor[platform]||platform.toUpperCase())+" ↗";links.append(a);
  });
  card.append(info,player,tabs,links);grid.append(card);if(first)show(first);
 });
}
async function loadCreators(){
 try{const r=await fetch("/api/creators",{headers:{Accept:"application/json"}});if(!r.ok)throw Error("API");const data=await r.json();renderCreators(Array.isArray(data.creators)?data.creators:seedCreators)}
 catch{renderCreators(seedCreators)}
}
loadCreators();
