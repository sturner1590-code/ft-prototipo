/* Video y mosaico de la transformación · Secundaria Fortunato Gutiérrez Cruz
   Las rutas de las fotos salen de data-base en <section class="tx">. */
(function () {
  var root = document.querySelector('.tx');
  if (!root) return;
  var base = root.getAttribute('data-base') || '../img/secundaria/';
  var src = function (f) { return base + encodeURIComponent(f); };
  var ease = function (x) { return x <= 0 ? 0 : x >= 1 ? 1 : x * x * (3 - 2 * x); };
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Opción A · escenas del video ---------- */
  var SCENES = [
    { k: '1950', t: 'Así nació la secundaria', a: 'secundaria-1950.webp', sepia: true },
    { k: 'Con los años', t: 'Una escuela llena de generaciones', a: 'sec-antigua.webp' },
    { k: 'El tiempo pasó', t: 'Muros deslavados y pisos agrietados', a: 'IMG_7521.webp' },
    { k: 'Fachada', t: 'El edificio histórico recupera su color', a: 'sec-antes-4.webp', b: 'Secundaria despues.webp' },
    { k: 'Corredores', t: 'Pintura, columnas y pisos nuevos', a: 'IMG_7517.webp', b: 'IMG_7519.webp' },
    { k: 'Pasillos', t: 'Ventanas, puertas y piso pulido', a: 'sec-antes-7.webp', b: 'IMG_7523.webp' },
    { k: 'Salones', t: 'Pizarrones, bancas e iluminación', a: 'sec-antes-9.webp', b: 'IMG_7522 (1).webp' },
    { k: 'Aulas', t: 'Equipo nuevo para aprender', a: 'sec-antes-8.webp', b: 'sec-despues-5.webp' },
    { k: 'Gracias a', t: 'Fernando Turner Dávila', a: 'sec-con-niños.webp' },
    { k: 'Inauguración', t: 'Exalumnos de vuelta en su escuela', a: 'sec-despues-con administrativos.webp' },
    { k: 'Comunidad', t: 'Recorriendo los pasillos renovados', a: 'sec-despues-conadministrativos3.webp' },
    { k: 'Hoy', t: 'Música y clases en espacios dignos', a: 'sec-despues-grupomusical.webp' },
    { k: 'Secundaria Fortunato Gutiérrez Cruz', t: 'Lista para las próximas generaciones', a: 'Secundaria despues.webp' }
  ];
  var DUR = 4500;

  var player = root.querySelector('.tx-player');
  if (player) {
    var imgA = player.querySelector('.tx-a'), imgB = player.querySelector('.tx-b');
    var line = player.querySelector('.tx-line'), cap = player.querySelector('.tx-cap');
    var capK = cap.querySelector('small'), capT = cap.querySelector('strong');
    var tagA = player.querySelector('.tx-tag-a'), tagB = player.querySelector('.tx-tag-b');
    var barsBox = player.querySelector('.tx-bars'), playBtn = root.querySelector('.tx-play');
    var i = 0, t = 0, playing = !reduced, visible = false, last = 0;

    SCENES.forEach(function (s) { [s.a, s.b].forEach(function (f) { if (f) new Image().src = src(f); }); });

    var fills = SCENES.map(function (s, k) {
      var b = document.createElement('button');
      b.type = 'button';
      b.setAttribute('aria-label', 'Ir a: ' + s.t);
      b.innerHTML = '<span><i></i></span>';
      b.addEventListener('click', function () { show(k); t = reduced ? 1 : 0; draw(); });
      barsBox.appendChild(b);
      return b.querySelector('i');
    });

    function show(k) {
      i = k; var s = SCENES[i];
      imgA.src = src(s.a); imgA.alt = s.t;
      imgA.style.filter = s.sepia ? 'sepia(.35) contrast(1.05)' : s.b ? 'saturate(.65)' : '';
      if (s.b) { imgB.src = src(s.b); imgB.alt = s.t + ' (después)'; imgB.hidden = false; }
      else { imgB.hidden = true; }
      capK.textContent = s.k; capT.textContent = s.t;
    }

    function draw() {
      var s = SCENES[i];
      var w = s.b ? ease((t - 0.3) / 0.4) * 100 : 0;
      var z = 'scale(' + (1 + 0.08 * t).toFixed(3) + ')';
      imgA.style.transform = z; imgB.style.transform = z;
      imgB.style.clipPath = 'inset(0 ' + (100 - w).toFixed(1) + '% 0 0)';
      line.style.left = w.toFixed(1) + '%';
      line.style.opacity = s.b && w > 0 && w < 100 ? 1 : 0;
      tagA.style.opacity = s.b && w < 60 ? 1 : 0;
      tagB.style.opacity = s.b && w >= 60 ? 1 : 0;
      var f = reduced ? 1 : Math.min(1, t * 5, (1 - t) * 8);
      cap.style.opacity = f; cap.style.transform = 'translateY(' + ((1 - f) * 12).toFixed(1) + 'px)';
      fills.forEach(function (el, k) { el.style.width = (k < i ? 100 : k === i ? t * 100 : 0) + '%'; });
    }

    function loop(now) {
      if (playing && visible) {
        t += (now - (last || now)) / DUR;
        if (t >= 1) { t = 0; show((i + 1) % SCENES.length); }
        draw();
      }
      last = now;
      requestAnimationFrame(loop);
    }

    playBtn.addEventListener('click', function () {
      playing = !playing;
      playBtn.textContent = playing ? 'Pausar' : 'Reproducir';
    });
    playBtn.textContent = playing ? 'Pausar' : 'Reproducir';

    new IntersectionObserver(function (en) { visible = en[0].isIntersecting; }, { threshold: 0.3 }).observe(player);

    show(0); t = reduced ? 1 : 0; draw();
    requestAnimationFrame(loop);
  }

  /* ---------- Opción B · mosaico vivo ---------- */
  var tiles = [].slice.call(root.querySelectorAll('.tx-tile'));
  tiles.forEach(function (fig) {
    fig.querySelector('.tx-a').src = src(fig.getAttribute('data-a'));
    fig.querySelector('.tx-b').src = src(fig.getAttribute('data-b'));
  });
  if (tiles.length && !reduced) {
    var gridVisible = false, start = 0, CYC = 3000;
    new IntersectionObserver(function (en) { gridVisible = en[0].isIntersecting; }, { threshold: 0.2 })
      .observe(root.querySelector('.tx-grid'));
    (function tick(now) {
      if (!start) start = now;
      if (gridVisible) {
        tiles.forEach(function (fig, k) {
          var ph = ((now - start - k * 900) % (CYC * 2) + CYC * 2) % (CYC * 2);
          var p = ph < CYC ? ease((ph - 500) / 1200) : 1 - ease((ph - CYC - 500) / 1200);
          fig.querySelector('.tx-b').style.clipPath = 'inset(0 ' + (100 - p * 100).toFixed(1) + '% 0 0)';
        });
      }
      requestAnimationFrame(tick);
    })(0);
  }
})();
