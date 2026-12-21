const token=document.querySelector("#token"),json=document.querySelector("#json"),status=document.querySelector("#status");
const seed=[
{id:"eltruenoz",name:"ELTRUENOZ",tagline:"Ryze Fenix · Streams y contenido",avatar:"/assets/eltruenoz-logo.webp",platforms:{Twitch:"https://www.twitch.tv/eltruenoz/",Instagram:"https://www.instagram.com/ELTRUENOZ/"}},
{id:"temibl3",name:"TEMIBL3",tagline:"Gaming, TikTok y YouTube",avatar:"/assets/temibl3-user.webp",platforms:{Twitch:"https://www.twitch.tv/temibl3/",TikTok:"https://www.tiktok.com/@temi8855",YouTube:"https://www.youtube.com/@tem1bl3"}},
{id:"rojo166",name:"ROJO166",tagline:"Redes y directos",avatar:"/assets/rojo166-user.webp",platforms:{Twitch:"https://twitch.tv/Rojo166",Kick:"https://kick.com/Rojo166",Redes:"https://linkfly.to/RedesRed166"}},
{id:"yamucita",name:"YAMUCITA",tagline:"Streams y comunidad",avatar:"/assets/yamucita-user.webp",platforms:{Twitch:"https://twitch.tv/yamucita",Esponsor:"https://esponsor.com/yamucita"}}
];
function setStatus(t){status.textContent=t}
function auth(){return {"Authorization":"Bearer "+token.value.trim(),"Content-Type":"application/json"}}
async function load(){if(!token.value.trim()){setStatus("Introduce el token primero.");return}try{const r=await fetch("/api/creators",{headers:auth()});if(!r.ok)throw Error("No se pudo cargar. Revisa el token y la configuración KV.");const d=await r.json();json.value=JSON.stringify(d.creators||seed,null,2);sessionStorage.setItem("rf_admin_token",token.value.trim());setStatus("Lista cargada correctamente.")}catch(e){setStatus(e.message)}}
document.querySelector("#add").onclick=()=>{try{const current=json.value.trim()?JSON.parse(json.value):[];if(!Array.isArray(current))throw Error("El JSON debe ser un arreglo.");current.push({id:"nuevo-creador",name:"NUEVO CREADOR",tagline:"Streams y contenido",avatar:"/assets/default-creator.svg",platforms:{Twitch:"https://www.twitch.tv/tu-canal"}});json.value=JSON.stringify(current,null,2);setStatus("Plantilla añadida. Cambia el id, nombre, logo y enlaces antes de guardar.")}catch(e){setStatus("Error: "+e.message)}};
document.querySelector("#connect").onclick=load;
document.querySelector("#reload").onclick=load;
document.querySelector("#sample").onclick=()=>{json.value=JSON.stringify(seed,null,2);setStatus("Ejemplo cargado. Guarda para publicarlo.")};
document.querySelector("#save").onclick=async()=>{try{const creators=JSON.parse(json.value);if(!Array.isArray(creators))throw Error("El JSON debe ser un arreglo.");for(const c of creators){if(!c.id||!c.name||!c.platforms||typeof c.platforms!=="object")throw Error("Cada creador necesita id, name y platforms.");for(const u of Object.values(c.platforms)){const x=new URL(u);if(!["http:","https:"].includes(x.protocol))throw Error("Solo se aceptan enlaces HTTP/HTTPS.")}}const r=await fetch("/api/creators",{method:"PUT",headers:auth(),body:JSON.stringify({creators})});const d=await r.json();if(!r.ok)throw Error(d.error||"No se pudo guardar.");setStatus("¡Guardado! La página principal ya puede mostrar los cambios.")}catch(e){setStatus("Error: "+e.message)}};
token.value=sessionStorage.getItem("rf_admin_token")||"";
