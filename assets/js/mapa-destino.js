// Mapa de ubicación de cada destino (OpenStreetMap, sin servicios de terceros más allá de los mosaicos).
(function () {
  const caja = document.getElementById('mapa-destino');
  if (!caja || typeof L === 'undefined') return;
  const pos = [Number(caja.dataset.lat), Number(caja.dataset.lng)];
  const mapa = L.map(caja, { scrollWheelZoom: false }).setView(pos, 15);

  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; colaboradores de OpenStreetMap',
    maxZoom: 18,
  }).addTo(mapa);

  const icono = L.divIcon({
    className: 'marcador',
    html: `<span class="pin pin--${caja.dataset.tema}">${caja.dataset.n}</span>`,
    iconSize: [28, 28],
    iconAnchor: [14, 14],
  });
  L.marker(pos, { icon: icono, title: caja.dataset.titulo, alt: caja.dataset.titulo }).addTo(mapa);
  mapa.on('focus', () => mapa.scrollWheelZoom.enable());
  mapa.on('blur', () => mapa.scrollWheelZoom.disable());
})();
