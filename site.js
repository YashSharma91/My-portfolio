const menu = document.querySelector('.menu');
const navigation = document.querySelector('#navigation');

menu.hidden = false;
function closeMenu() {
  menu.setAttribute('aria-expanded', 'false');
  navigation.classList.remove('open');
}
menu.addEventListener('click', () => {
  const open = menu.getAttribute('aria-expanded') === 'true';
  menu.setAttribute('aria-expanded', String(!open));
  navigation.classList.toggle('open', !open);
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    closeMenu();
    menu.focus();
  }
});

const pointerEffects = window.matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');

document.querySelectorAll('.orbit, .project').forEach((surface) => {
  let frame = 0;

  function reset() {
    cancelAnimationFrame(frame);
    surface.style.removeProperty('--pan-x');
    surface.style.removeProperty('--pan-y');
    surface.style.removeProperty('--glow-x');
    surface.style.removeProperty('--glow-y');
    surface.classList.remove('pointer-active');
  }

  surface.addEventListener('pointermove', (event) => {
    if (!pointerEffects.matches || event.pointerType !== 'mouse') return;
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(() => {
      const bounds = surface.getBoundingClientRect();
      const x = (event.clientX - bounds.left) / bounds.width;
      const y = (event.clientY - bounds.top) / bounds.height;
      surface.style.setProperty('--pan-x', `${(x - 0.5) * 13}px`);
      surface.style.setProperty('--pan-y', `${(y - 0.5) * 13}px`);
      surface.style.setProperty('--glow-x', `${x * 100}%`);
      surface.style.setProperty('--glow-y', `${y * 100}%`);
      surface.classList.add('pointer-active');
    });
  });

  surface.addEventListener('pointerleave', reset);
  pointerEffects.addEventListener('change', reset);
});
