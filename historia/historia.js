/* Don Fernando · historia de vida (prototipo). Los textos nunca se ocultan con el scroll:
   cada bloque aparece una sola vez y se queda. */
(function () {
  "use strict";
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  // ---- Antes / después de la secundaria ----
  const ba = $("#ba");
  if (ba) {
    const r = $(".ba-range", ba);
    const set = () => ba.style.setProperty("--x", r.value + "%");
    r.addEventListener("input", set); set();
  }

  // ---- Índice del camino: marca el capítulo en pantalla ----
  const links = $$(".road a");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (e.isIntersecting) links.forEach((a) => a.classList.toggle("on", a.getAttribute("href") === "#" + e.target.id));
    }), { rootMargin: "-45% 0px -50% 0px" });
    ["raices", "estudio", "trabajo", "servicio", "causas", "familia"].forEach((id) => io.observe(document.getElementById(id)));
  }

  if (typeof gsap === "undefined" || typeof ScrollTrigger === "undefined") return;
  gsap.registerPlugin(ScrollTrigger);

  gsap.to(".progress span", { scaleX: 1, ease: "none", scrollTrigger: { start: 0, end: "max", scrub: .3 } });

  // ---- Contadores (una vez) ----
  const fmt = new Intl.NumberFormat("es-MX");
  $$("[data-count]").forEach((el) => {
    const to = +el.dataset.count;
    ScrollTrigger.create({ trigger: el, start: "top 92%", once: true, onEnter: () => {
      const o = { v: 0 };
      gsap.to(o, { v: to, duration: reduce ? 0 : 1.6, ease: "power3.out", onUpdate: () => (el.textContent = fmt.format(Math.round(o.v))) });
    }});
  });

  if (reduce) return;

  // ---- Portada ----
  gsap.from(".sig-a, .sig-b", { y: 40, opacity: 0, duration: 1, stagger: .12, ease: "power3.out" });
  gsap.from(".hero-arc li", { x: -24, opacity: 0, duration: .8, stagger: .15, delay: .5, ease: "power3.out" });
  gsap.from(".hero-man", { y: 60, opacity: 0, duration: 1.3, delay: .2, ease: "power3.out" });

  // ---- Entradas (una vez; nada se vuelve a ocultar) ----
  const enter = (sel, vars) => $$(sel).forEach((el) =>
    gsap.from(el, Object.assign({ y: 40, opacity: 0, duration: .9, ease: "power3.out",
      scrollTrigger: { trigger: el, start: "top 90%", once: true } }, vars)));
  enter(".ch .kicker, .ch h2, .ch .copy p, .ch .lead, .quote");
  enter(".a1", { rotation: -14, y: 90 }); enter(".a2", { rotation: 14, y: 90 }); enter(".a3", { y: 110 });
  enter(".stop", { y: 60 });
  enter(".step", { x: -60, y: 0 });
  enter(".facts li", { x: 40, y: 0 });
  enter(".stack2 > *, .ph.wide, .wide-photo, .ba2 .photo, .nums3 p, .mosaic > *, .fam-lead p, .biz h3, .biz li, .sec-acto .photo", { y: 50 });
  enter(".close-quote, .close .sig-big, .close .btn");

  // ---- Ruta de estudio: la línea se dibuja al bajar (solo la línea, no el texto) ----
  const path = $(".route-line path");
  if (path) gsap.fromTo(path, { strokeDashoffset: 1000 }, { strokeDashoffset: 0, ease: "none",
    scrollTrigger: { trigger: ".route", start: "top 80%", end: "bottom 60%", scrub: .5 } });

  addEventListener("load", () => ScrollTrigger.refresh());
})();
