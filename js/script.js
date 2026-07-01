document.addEventListener('DOMContentLoaded', () => {
  const loadMoreBtn = document.getElementById('loadMoreBtn');
  const hiddenItems = document.querySelectorAll('.gallery-item.hidden');

  loadMoreBtn.addEventListener('click', () => {
    if (hiddenItems.length === 0) return;

    // Mostrar de a 4 imágenes ocultas
    let count = 0;
    for (let item of hiddenItems) {
      if (count >= 4) break;
      item.classList.remove('hidden');
      count++;
    }

    // Si no quedan ocultas, ocultar botón
    if (document.querySelectorAll('.gallery-item.hidden').length === 0) {
      loadMoreBtn.style.display = 'none';
    }
  });
});

//-------------------------------

document.addEventListener('DOMContentLoaded', () => {
  const buttons = document.querySelectorAll('.location-btn');
  const image = document.getElementById('locationImage');

  buttons.forEach(btn => {
    btn.addEventListener('click', () => {
      // Cambiar imagen
      const src = btn.getAttribute('data-img-src');
      image.src = src;

      // Actualizar botón activo
      buttons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
    });
  });

  // Inicial: activa el primer botón
  if (buttons.length > 0) {
    buttons[0].classList.add('active');
  }
});
