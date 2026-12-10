/* ---------- portfólio em carrossel: passa sozinho, com setas e bolinhas ---------- */
(() => {
  const trilho = document.querySelector('.cs-grade');
  // sem o CSS do carrossel (cache antigo), deixa a grade como estava
  if (!trilho || getComputedStyle(trilho).flexWrap !== 'nowrap') return;
  const cards = [...trilho.querySelectorAll('.cs')];
  cards.forEach(c => c.classList.add('ok'));
  const ctrl = document.createElement('div');
  ctrl.className = 'cs-ctrl';
  ctrl.innerHTML = '<button type="button" class="cs-seta" aria-label="Case anterior">←</button><div class="cs-pontos"></div><button type="button" class="cs-seta" aria-label="Próximo case">→</button>';
  trilho.after(ctrl);
  const [ant, prox] = ctrl.querySelectorAll('.cs-seta');
  const pontos = ctrl.querySelector('.cs-pontos');
  const passo = () => cards[1] ? cards[1].offsetLeft - cards[0].offsetLeft : trilho.clientWidth;
  const fim = () => trilho.scrollLeft + trilho.clientWidth >= trilho.scrollWidth - 8;
  const atual = () => Math.round(trilho.scrollLeft / passo());
  const vai = i => trilho.scrollTo({ left: i * passo(), behavior: 'smooth' });
  const por = () => Math.max(1, Math.round(trilho.clientWidth / passo()));
  const total = () => cards.length - por() + 1;
  const montaPontos = () => {
    pontos.innerHTML = '';
    for (let i = 0; i < total(); i++) {
      const b = document.createElement('button');
      b.type = 'button'; b.setAttribute('aria-label', `Ir para o case ${i + 1}`);
      b.addEventListener('click', () => { vai(i); pausa(); });
      pontos.append(b);
    }
    marca();
  };
  const marca = () => [...pontos.children].forEach((b, i) => b.classList.toggle('on', i === Math.min(atual(), total() - 1)));
  const segue = () => fim() ? vai(0) : vai(atual() + 1);
  ant.addEventListener('click', () => { atual() <= 0 ? vai(total() - 1) : vai(atual() - 1); pausa(); });
  prox.addEventListener('click', () => { segue(); pausa(); });
  trilho.addEventListener('scroll', () => requestAnimationFrame(marca), { passive: true });
  addEventListener('resize', montaPontos);
  montaPontos();

  // passa sozinho; para quando a pessoa mexe, passa o mouse ou a seção sai da tela
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  let timer = null, visivel = false, segura = false, espera = 0;
  const pausa = () => { espera = Date.now() + 9000; };
  const liga = () => { clearInterval(timer); timer = setInterval(() => { if (visivel && !segura && Date.now() > espera && !document.hidden) segue(); }, 4500); };
  new IntersectionObserver(es => { visivel = es[0].isIntersecting; }, { threshold: .4 }).observe(trilho);
  trilho.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') segura = true; });
  trilho.addEventListener('pointerleave', () => { segura = false; });
  trilho.addEventListener('focusin', () => { segura = true; });
  trilho.addEventListener('focusout', () => { segura = false; });
  trilho.addEventListener('touchstart', pausa, { passive: true });
  trilho.addEventListener('wheel', e => { if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) pausa(); }, { passive: true });
  liga();
})();
