const CONTACTO = window.ELEVATUMARCA_CONTACTO || {};
const toast = document.querySelector("#aviso-toast");
let toastTemporizador;

function mostrarAviso(mensaje) {
  toast.textContent = mensaje;
  toast.classList.add("visible");
  window.clearTimeout(toastTemporizador);
  toastTemporizador = window.setTimeout(() => toast.classList.remove("visible"), 3800);
}

const menuBoton = document.querySelector(".menu-alternar");
const navegacion = document.querySelector("#navegacion");
menuBoton.addEventListener("click", () => {
  const abierto = menuBoton.getAttribute("aria-expanded") === "true";
  menuBoton.setAttribute("aria-expanded", String(!abierto));
  navegacion.classList.toggle("abierta", !abierto);
});
navegacion.querySelectorAll("a").forEach((enlace) => {
  enlace.addEventListener("click", () => {
    menuBoton.setAttribute("aria-expanded", "false");
    navegacion.classList.remove("abierta");
  });
});

function obtenerNumeroWhatsapp(configuracion) {
  if (typeof configuracion !== "string") return "";
  const valor = configuracion.trim();
  if (/^\d{8,15}$/.test(valor)) return valor;

  try {
    const url = new URL(valor);
    if (url.protocol !== "https:" || !["wa.me", "www.whatsapp.com", "api.whatsapp.com"].includes(url.hostname)) return "";
    const numero = url.searchParams.get("phone") || url.pathname.match(/\/(\d{8,15})\/?$/)?.[1] || "";
    return /^\d{8,15}$/.test(numero) ? numero : "";
  } catch {
    return "";
  }
}

const numeroWhatsapp = obtenerNumeroWhatsapp(CONTACTO.whatsapp);
document.querySelectorAll("[data-whatsapp]").forEach((enlace) => {
  if (!numeroWhatsapp) {
    enlace.addEventListener("click", (evento) => {
      evento.preventDefault();
      mostrarAviso("Configurá un número internacional de WhatsApp en contact-config.js para habilitar este canal.");
    });
    return;
  }

  const mensaje = enlace.dataset.waMessage || "Hola, quisiera consultar por los servicios de ElevatuMarca.";
  enlace.href = `https://wa.me/${numeroWhatsapp}?text=${encodeURIComponent(mensaje)}`;
  enlace.target = "_blank";
  enlace.rel = "noopener noreferrer";
});

let urlInstagram;
try {
  const url = new URL(CONTACTO.instagram);
  if (url.protocol === "https:" && ["instagram.com", "www.instagram.com"].includes(url.hostname)) {
    urlInstagram = url.href;
  }
} catch {
  // Una configuración ausente o inválida deja el enlace deshabilitado.
}

document.querySelectorAll("[data-instagram]").forEach((enlace) => {
  if (!urlInstagram) {
    enlace.addEventListener("click", (evento) => {
      evento.preventDefault();
      mostrarAviso("Configurá un enlace de Instagram válido en contact-config.js.");
    });
    return;
  }
  enlace.href = urlInstagram;
  enlace.target = "_blank";
  enlace.rel = "noopener noreferrer";
});

document.querySelector("#anio").textContent = new Date().getFullYear();
