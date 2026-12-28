const abrir = document.getElementById('abrir');

function menu(aberto) {
  document.body.classList.toggle('aberto', aberto);
  abrir.setAttribute('aria-expanded', aberto);
}

abrir.addEventListener('click', () => menu(true));
document.getElementById('fundo').addEventListener('click', () => menu(false));
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') menu(false); });
