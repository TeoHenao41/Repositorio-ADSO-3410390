/* ========== MENÚ HAMBURGUESA ========== */
console.log("main.js cargado");
const mburger = document.getElementById('mburger');
const sidebar = document.getElementById('sidebar');
const overlay = document.getElementById('overlay');

function toggleMenu() {
  mburger.classList.toggle('active');
  sidebar.classList.toggle('open');
  overlay.classList.toggle('show');
}

function closeMenu() {
  mburger.classList.remove('active');
  sidebar.classList.remove('open');
  overlay.classList.remove('show');
}

mburger.addEventListener('click', toggleMenu);
overlay.addEventListener('click', closeMenu);

// Cierra el menú al tocar un link
sidebar.querySelectorAll('a').forEach(function (link) {
  link.addEventListener('click', closeMenu);
});

// Si la pantalla vuelve a ser grande, deja todo limpio
window.addEventListener('resize', function () {
  if (window.innerWidth > 1100) closeMenu();
});

/* ========== SLIDER CON FLECHAS ========== */
document.querySelectorAll('.slider').forEach(function (slider) {
  const track = slider.querySelector('.slider-track');
  const prev = slider.querySelector('.prev');
  const next = slider.querySelector('.next');

  prev.addEventListener('click', function () {
    track.scrollBy({ left: -track.clientWidth, behavior: 'smooth' });
  });

  next.addEventListener('click', function () {
    track.scrollBy({ left: track.clientWidth, behavior: 'smooth' });
  });
});