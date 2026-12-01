/* Marka Lab · v3: workflow de branding e rodapé animado */

/* ---------- Branding: esboço -> grid -> vetor -> paleta, alternando Marka Lab e Lupatini ---------- */
(() => {
  const box = document.getElementById('brand2'); if (!box) return;
  const marcas = [
    { el: box.querySelector('.b-m'), nome: 'Marka Lab', cores: ['#0B0D10', '#9FB4C2', '#E9EEF2', '#3DFFB0'] },
    { el: box.querySelector('.b-lu'), nome: 'Lupatini', cores: ['#9BC7BE', '#E37949', '#FAB41F', '#F8E1B5'] },
  ];
  const nome = document.getElementById('bNome'), bolas = [...document.querySelectorAll('#bPaleta i')];
  const reduz = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let m = 0, passo = 0, rodando = false;
  function mostraMarca() {
    marcas.forEach((x, i) => x.el.classList.toggle('ativo', i === m));
    const at = marcas[m]; nome.textContent = at.nome;
    bolas.forEach((b, i) => b.style.setProperty('--c', at.cores[i]));
    at.el.classList.remove('desenha'); void at.el.offsetWidth; at.el.classList.add('desenha');
  }
  function tique() {
    box.dataset.passo = passo;
    if (passo === 0) mostraMarca();
    passo++;
    if (passo > 3) { passo = 0; m = (m + 1) % marcas.length; setTimeout(tique, 2600); }
    else setTimeout(tique, 1300);
  }
  if (reduz) { box.dataset.passo = 3; mostraMarca(); return; }
  box.dataset.passo = 0; mostraMarca();
  new IntersectionObserver((es, o) => es.forEach(e => { if (e.isIntersecting && !rodando) { rodando = true; tique(); o.disconnect(); } }), { threshold: .3 }).observe(box);
})();

/* ---------- Rodapé: "Marka" anda para a direita e o "Lab" rola até sumir atrás do texto ---------- */
(() => {
  const rod = document.getElementById('rodape'); if (!rod) return;
  const pista = rod.querySelector('.rod-pista'), logo = rod.querySelector('.rod-logo'), lab = rod.querySelector('.rod-lab');
  function mede() {
    const pw = pista.clientWidth, lw = logo.offsetWidth, labw = lab.offsetWidth;
    const d1 = Math.max(0, (pw - lw) * 0.55);                 // a logo inteira anda até pouco mais da metade
    const d2 = pw - d1 - lw + labw * 1.6;                     // o Lab segue rolando até passar para trás do texto
    const giro = Math.max(360, Math.round(d2 / (Math.PI * lab.offsetHeight)) * 360); // gira como uma roda e termina em pé
    rod.style.setProperty('--d1', d1 + 'px');
    rod.style.setProperty('--d2', d2 + 'px');
    rod.style.setProperty('--giro', giro + 'deg');
  }
  addEventListener('resize', mede);
  [...rod.querySelectorAll('img')].forEach(i => i.complete ? 0 : i.addEventListener('load', mede));
  mede();
})();
