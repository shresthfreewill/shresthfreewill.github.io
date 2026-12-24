// Phone menu
const menu = document.getElementById('menu');
const nav = document.getElementById('nav');
document.documentElement.classList.add('js');
menu.hidden = false;
function setMenu(open) {
  nav.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', open);
  menu.textContent = open ? 'Close' : 'Menu';
}
menu.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
nav.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && nav.classList.contains('open')) { setMenu(false); menu.focus(); }
});

// Draft notes. Safe to leave after launch: it does nothing once the draft bar is gone.
const notes = document.getElementById('notes');
if (notes) notes.addEventListener('click', () => {
  const hidden = document.body.classList.toggle('clean');
  notes.textContent = hidden ? 'Show notes' : 'Hide notes';
  notes.setAttribute('aria-pressed', hidden);
});
