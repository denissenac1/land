const preloadGif = new Image(); preloadGif.src = 'imagens/logo.gif';
let index = 0;

function mudarSlide(direcao) {
  const slides = document.getElementById('slides');
  const total = slides.children.length;
  index = (index + direcao + total) % total;
  slides.style.transform = `translateX(-${index * 100}%)`;
}

const btnMenuSaloon = document.getElementById('btnMenuSaloon');
const menuSaloon = document.getElementById('menuSaloon');
const fecharMenuSaloon = document.getElementById('fecharMenuSaloon');

function alternarMenuSaloon(forcarEstado) {
  if (!menuSaloon || !btnMenuSaloon) return;
  const abrir = typeof forcarEstado === 'boolean'
    ? forcarEstado
    : !menuSaloon.classList.contains('aberto');

  menuSaloon.classList.toggle('aberto', abrir);
  btnMenuSaloon.setAttribute('aria-expanded', String(abrir));
}

btnMenuSaloon?.addEventListener('click', (evento) => {
  evento.stopPropagation();
  alternarMenuSaloon();
});

fecharMenuSaloon?.addEventListener('click', () => alternarMenuSaloon(false));

menuSaloon?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => alternarMenuSaloon(false));
});

document.addEventListener('click', (evento) => {
  if (
    menuSaloon?.classList.contains('aberto') &&
    !menuSaloon.contains(evento.target) &&
    !btnMenuSaloon?.contains(evento.target)
  ) {
    alternarMenuSaloon(false);
  }
});

document.addEventListener('keydown', (evento) => {
  if (evento.key === 'Escape') {
    alternarMenuSaloon(false);
  }
});

const logoBoi = document.getElementById('log1');

logoBoi?.addEventListener('click', () => {
  logoBoi.classList.remove('animar-boi');
  void logoBoi.offsetWidth; // Reinicia a animação toda vez que clicar
  logoBoi.classList.add('animar-boi');
});

logoBoi?.addEventListener('animationend', () => {
  logoBoi.classList.remove('animar-boi');
});
const footLogo = document.getElementById('footlogo');
const DURACAO_GIF_MS = 3000; // Ajuste para a duração exata do seu GIF em ms
let timerVoltarTopo = null;

footLogo?.addEventListener('click', () => {
  clearTimeout(timerVoltarTopo);

  // Reinicia o GIF caso o usuário clique novamente antes de terminar
  footLogo.classList.remove('tocando-gif');
  void footLogo.offsetWidth;
  footLogo.classList.add('tocando-gif');

  timerVoltarTopo = setTimeout(() => {
    footLogo.classList.remove('tocando-gif');
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  }, DURACAO_GIF_MS);
});