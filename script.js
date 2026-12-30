/* ===== Configuración ===== */
var WA_NUMBER = '525560741559'; // WhatsApp: 52 (México) + 5560741559
var WA_TEXT = 'Hola, quiero mi assessment gratuito de seguridad Microsoft';

(function () {
  /* WhatsApp: todos los enlaces con data-wa */
  var wa = 'https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(WA_TEXT);
  document.querySelectorAll('[data-wa]').forEach(function (a) {
    a.href = wa;
    /* LinkedIn: conversión al hacer clic en WhatsApp */
    a.addEventListener('click', function () {
      try { window.lintrk && window.lintrk('track', { conversion_id: 31338780 }); } catch (e) {}
    });
  });

  /* Animación de la pantalla: "Security" → "OK" escribiéndose */
  var typed = document.getElementById('typed');
  var scene = document.getElementById('pc');
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var words = ['Security', 'OK'];

  if (reduce) {
    typed.textContent = 'Security';
    scene.pauseAnimations && scene.pauseAnimations();
  } else if (typed && scene) {
    var w = 0, i = 0, deleting = false;
    (function tick() {
      var word = words[w];
      if (!deleting) {
        i++;
        typed.textContent = word.slice(0, i);
        if (i === word.length) {
          scene.classList.toggle('is-ok', word === 'OK');
          deleting = true;
          return setTimeout(tick, word === 'OK' ? 2600 : 1700);
        }
        return setTimeout(tick, 130);
      }
      scene.classList.remove('is-ok');
      i--;
      typed.textContent = word.slice(0, i);
      if (i === 0) { deleting = false; w = (w + 1) % words.length; return setTimeout(tick, 350); }
      setTimeout(tick, 70);
    })();
  }
})();
