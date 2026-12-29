{
  const mensajes = document.getElementById("mensajes"), bandeja = document.getElementById("bandeja");
  const RESPUESTAS = { gato: "luna", huevo: "gato", pan: "luna", fantasma: "estrella", cactus: "cactus", luna: "aji", estrella: "gato", aji: "huevo" };
  let suena = null, respuesta = 0;

  const poner = (boton, lado) => {
    const s = boton.querySelector("svg").cloneNode(true);
    s.setAttribute("class", lado);
    s.removeAttribute("aria-hidden");
    s.setAttribute("role", "img");
    s.setAttribute("aria-label", boton.getAttribute("aria-label").replace("Mandar el sticker", "Sticker:"));
    mensajes.append(s);
    while (mensajes.children.length > 6) mensajes.firstElementChild.remove();
  };
  bandeja.addEventListener("click", (e) => {
    const boton = e.target.closest("button");
    if (!boton) return;
    suena?.pause();
    suena = new Audio(`sonidos/${boton.dataset.son}.m4a`);
    suena.play().catch(() => {});
    poner(boton, "mio");
    clearTimeout(respuesta);
    respuesta = setTimeout(() => poner(bandeja.querySelector(`[data-s=${RESPUESTAS[boton.dataset.s]}]`), "suyo"), 1100);
  });

  // El enlace ya apunta al último release; esto solo añade la versión, la fecha y el tamaño.
  fetch("https://api.github.com/repos/JansenDev/funny-stickers-web/releases/latest")
    .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
    .then((r) => {
      const dia = new Date(r.published_at).toLocaleDateString("es", { day: "numeric", month: "long", year: "numeric" });
      const apk = r.assets.find((a) => a.name === "FunnyStickers.apk");
      const peso = apk ? ` ${Math.ceil(apk.size / 1048576)} MB.` : "";
      document.getElementById("version").textContent = `Versión ${r.tag_name.replace(/^v/, "")}, del ${dia}.${peso} Gratis. Para Android 10 o posterior.`;
    })
    .catch(() => {});
}
