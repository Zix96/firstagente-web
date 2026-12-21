// Anima la charla de ejemplo del inicio: los mensajes aparecen de a uno,
// con "escribiendo…" antes de cada respuesta del bot, y la charla se repite.
// Si la persona pidió menos movimiento en su sistema, la charla queda quieta.
(function () {
  var charla = document.querySelector(".charla");
  var estado = document.querySelector(".barra small");
  if (!charla || !estado) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  var mensajes = charla.querySelectorAll(".msj");
  var textoEstado = estado.textContent;
  var esperar = function (ms) { return new Promise(function (listo) { setTimeout(listo, ms); }); };

  charla.classList.add("animada");

  async function reproducir() {
    for (;;) {
      await esperar(900);
      for (var i = 0; i < mensajes.length; i++) {
        var msj = mensajes[i];
        if (msj.classList.contains("bot")) {
          estado.textContent = "escribiendo…";
          await esperar(1300);
          estado.textContent = textoEstado;
        } else {
          await esperar(1100);
        }
        msj.classList.add("visible");
      }
      await esperar(4500);
      charla.classList.add("saliendo");
      await esperar(700);
      for (var j = 0; j < mensajes.length; j++) mensajes[j].classList.remove("visible");
      charla.classList.remove("saliendo");
    }
  }
  reproducir();
})();
