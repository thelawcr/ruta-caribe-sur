// Rutas sugeridas: muestra los días que el visitante elige (1, 2 o 3).
(function () {
  const botones = [...document.querySelectorAll('#dias [data-dias]')];
  const jornadas = [...document.querySelectorAll('.jornada')];
  if (!botones.length) return;

  function mostrar(dias) {
    jornadas.forEach((j) => { j.hidden = Number(j.dataset.dia) > dias; });
    botones.forEach((b) => b.setAttribute('aria-pressed', String(Number(b.dataset.dias) === dias)));
  }

  botones.forEach((b) => b.addEventListener('click', () => mostrar(Number(b.dataset.dias))));
  mostrar(botones.length);
})();
