// Maria Pires — ML Engineer portfolio (VHS menu theme)

// 1. Halftone pixel icons — '.' empty, 1/2/3 = small/medium/large dot
const ICONS = {
  forecast: ["..............","...........33.","..........3...",".......3.3....","......3.3.....","..3..3........",".3.33.........","3.............","22222222222222",".1.1.1.1.1.1.1"],
  rank: ["..............",".3............",".3.3..........",".3.3.3........",".3.3.3.3......",".3.3.3.3.2....",".3.3.3.3.2.2..",".3.3.3.3.2.2.1",".3.3.3.3.2.2.1","11111111111111"],
  cluster: [".33...........","3332......1...",".33.....1.11..",".......1111...","..........1...","...2..........","..222.....33..",".22222...3333.","..222.....33..",".............."],
  detect: ["3333333.......","3.....3.......","3.222.3.......","3.222.3.......","3333333.......",".......3333333",".......3.....3",".......3.111.3",".......3.111.3",".......3333333"],
  pipe: ["333....333....","3.3333.3.3333.","333..3.333..3.",".....3......3.","...333.....333","...3.3.....3.3","...333.....333","..............","22222222222222",".............."],
  hike: ["..............",".........1....","........232...",".......33333..","...2..3333333.","..333333333333",".3333333333333","33333333333333","22222222222222","11111111111111"],
  yarn: ["....223322....","..2333333332..",".233122133332.",".331223312333.","3312233122333.","3122331223331.",".223312233122.",".233122331232.","..2331223312..","....223322...3"],
  chat: [".333333333333.","3............3","3.2.2222.2...3","3............3","3.222.2222.2.3","3............3",".333333333333.","...33.........","..3...........",".............."],
  plus: [".....3333.....",".....3333.....",".....3333.....",".333333333333.",".333333333333.",".333333333333.",".....3333.....",".....3333.....",".....3333.....",".............."]
};

document.querySelectorAll('.pix[data-icon]').forEach((el) => {
  const rows = ICONS[el.dataset.icon];
  if (!rows) return;
  el.style.setProperty('--cols', rows[0].length);
  el.setAttribute('aria-hidden', 'true');
  const frag = document.createDocumentFragment();
  rows.join('').split('').forEach((ch) => {
    const s = document.createElement('span');
    if (ch !== '.') { s.className = 'd' + ch; s.appendChild(document.createElement('i')); }
    frag.appendChild(s);
  });
  el.appendChild(frag);
});

// 2. Menu: highlight the section on screen (like the selected item in a VCR menu)
const links = [...document.querySelectorAll('nav.menu a')];
const byId = Object.fromEntries(links.map((a) => [a.getAttribute('href').slice(1), a]));
const select = (id) => links.forEach((a) => {
  const on = a === byId[id];
  a.classList.toggle('inv', on);
  if (on) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
});
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => { if (e.isIntersecting) select(e.target.id); });
  }, { rootMargin: '-40% 0px -55% 0px' });
  Object.keys(byId).forEach((id) => { const s = document.getElementById(id); if (s) io.observe(s); });
}
links.forEach((a) => a.addEventListener('click', () => select(a.getAttribute('href').slice(1))));

// 3. Side quest tapes
const tabs = [...document.querySelectorAll('[role="tab"]')];
tabs.forEach((tab) => tab.addEventListener('click', () => {
  tabs.forEach((t) => {
    const on = t === tab;
    t.setAttribute('aria-selected', on);
    document.getElementById(t.getAttribute('aria-controls')).hidden = !on;
  });
}));

// 4. OSD clock (Swiss time)
const clock = document.getElementById('clock');
const tick = () => {
  clock.textContent = new Date().toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', timeZone: 'Europe/Zurich' });
};
tick();
setInterval(tick, 30000);

// 5. Footer year
document.getElementById('year').textContent = new Date().getFullYear();
