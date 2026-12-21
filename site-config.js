/*
  CONFIGURACIÓN DE CONTENIDO
  Para añadir creadores, copia un objeto dentro de creators.
  Twitch: el reproductor usa automáticamente el dominio donde publiques la web.
  TikTok: para insertar un video, pega la URL individual en clips[].embedUrl.
  YouTube: para un reproductor, utiliza una URL de video o playlist /embed/ID.
*/
window.SITE_CONFIG = {
  mainLink: "https://linkfly.to/RedesRed166",
  creators: [
    {
      id: "eltruenoz",
      name: "ELTRUENOZ",
      tag: "CREADOR DESTACADO",
      bio: "Encuentra sus directos y novedades en sus plataformas oficiales.",
      avatar: "assets/ryze-fenix-logo.jpg",
      socials: [
        { label: "TWITCH", url: "https://www.twitch.tv/eltruenoz/about" },
        { label: "INSTAGRAM", url: "https://www.instagram.com/ELTRUENOZ" }
      ],
      twitch: "eltruenoz"
    },
    {
      id: "temibl3",
      name: "TEMIBL3",
      tag: "STREAMER · VIDEO CREATOR",
      bio: "Directos, clips y videos. Sigue sus canales oficiales.",
      avatar: "",
      socials: [
        { label: "TWITCH", url: "https://www.twitch.tv/temibl3/" },
        { label: "TIKTOK", url: "https://www.tiktok.com/@temi8855" },
        { label: "YOUTUBE", url: "https://www.youtube.com/@tem1bl3" }
      ],
      twitch: "temibl3"
    }
  ],
  clips: [
    { title: "ELTRUENOZ · INSTAGRAM", platform: "REELS", url: "https://www.instagram.com/ELTRUENOZ", embedUrl: "" },
    { title: "TEMIBL3 · TIKTOK", platform: "TIKTOK", url: "https://www.tiktok.com/@temi8855", embedUrl: "" },
    { title: "TEMIBL3 · YOUTUBE", platform: "SHORTS", url: "https://www.youtube.com/@tem1bl3", embedUrl: "" }
  ]
};