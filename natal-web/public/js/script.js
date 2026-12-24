const $ = (s) => document.querySelector(s);
const kado = $('#kado'), layarKado = $('#layar-kado'), layarRuang = $('#layar-ruang');

for (let i = 0; i < 50; i++) {
  const s = document.createElement('i');
  s.className = 'salju';
  s.style.left = Math.random() * 100 + 'vw';
  s.style.animationDuration = 5 + Math.random() * 7 + 's';
  s.style.animationDelay = -Math.random() * 10 + 's';
  $('#salju').appendChild(s);
}

function ledakan() {
  const r = kado.getBoundingClientRect();
  for (let i = 0; i < 30; i++) {
    const k = document.createElement('i');
    k.className = 'kilau';
    k.style.left = r.left + r.width / 2 + 'px';
    k.style.top = r.top + r.height / 2 + 'px';
    k.style.background = ['#ffcc33', '#e8384f', '#4fb3ff', '#fff'][i % 4];
    k.style.setProperty('--x', (Math.random() - 0.5) * 400 + 'px');
    k.style.setProperty('--y', (Math.random() - 0.7) * 400 + 'px');
    document.body.appendChild(k);
    setTimeout(() => k.remove(), 900);
  }
}

kado.addEventListener('click', () => {
  if (kado.classList.contains('buka')) return;
  kado.classList.add('buka');
  ledakan();
  setTimeout(() => {
    layarKado.hidden = true;
    layarRuang.hidden = false;
    $('h2').focus();
  }, 1300);
});

$('#ulang').addEventListener('click', () => {
  kado.classList.remove('buka');
  layarRuang.hidden = true;
  layarKado.hidden = false;
  kado.focus();
});
