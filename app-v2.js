/* Marka Lab · v2: fundadores, prévia de site, logo caindo em pedaços */

/* ---------- "Ler mais" dos fundadores ---------- */
(() => {
  const bios = {
    gabriel: { nome: 'Gabriel J.', foto: 'assets/fundador-1.webp',
      texto: 'Profissional de conteúdo digital, YouTube e Inteligência Artificial. Uno criatividade e tecnologia para desenvolver projetos e soluções digitais.' },
    joeverton: { nome: 'Joeverton R.', foto: 'assets/fundador-2.webp',
      texto: 'Comecei com design gráfico e passei a dominar avaliação de qualidade para IA, tráfego pago e e-commerce ao longo da minha trajetória. Uso essa experiência para criar soluções que unem criatividade, tecnologia e estratégia. Meu propósito é ajudar sua marca a crescer com mais eficiência e resultados reais.' },
  };
  const dlg = document.getElementById('bio');
  document.querySelectorAll('.ler-mais').forEach(b => b.addEventListener('click', () => {
    const d = bios[b.dataset.bio];
    document.getElementById('bioNome').textContent = d.nome;
    document.getElementById('bioTexto').textContent = d.texto;
    const f = document.getElementById('bioFoto'); f.src = d.foto; f.alt = d.nome;
    dlg.showModal();
  }));
  dlg.querySelector('.bio-fechar').addEventListener('click', () => dlg.close());
  dlg.querySelector('.bio-cta').addEventListener('click', () => dlg.close());
  dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); });
})();

/* ---------- prévia ao vivo do site do cliente (carrega só quando aparece) ---------- */
(() => {
  const ajusta = () => document.querySelectorAll('.m-vp').forEach(vp => {
    const fr = vp.querySelector('iframe'); if (!fr) return;
    fr.style.transform = `scale(${vp.clientWidth / parseFloat(getComputedStyle(fr).width)})`;
  });
  const caso = document.getElementById('case2');
  new IntersectionObserver((es, o) => es.forEach(e => {
    if (!e.isIntersecting) return;
    caso.querySelectorAll('iframe[data-src]').forEach(f => { f.src = f.dataset.src; f.removeAttribute('data-src'); });
    ajusta(); o.disconnect();
  }), { rootMargin: '400px' }).observe(caso);
  addEventListener('resize', ajusta); ajusta();
})();

/* ---------- logo se desprende da home, cai em pedaços e remonta no fim ---------- */
(() => {
  const hero = document.querySelector('.hero'), heroM = document.querySelector('.hero-m'), alvo = document.getElementById('ctaAlvo');
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) { alvo.classList.add('estatico'); return; }
  // posição de cada peça dentro do símbolo (frações do logo-m.png 309x228)
  const P = [
    { src: 'm-peca-0.png', x: 0, y: 0, w: .4693, h: .5965, dx: -.36, dy: .18, rot: -150 },
    { src: 'm-peca-1.png', x: 0, y: .3465, w: .2006, h: .6535, dx: -.42, dy: .34, rot: 210 },
    { src: 'm-peca-2.png', x: .3657, y: 0, w: .6343, h: .7675, dx: .34, dy: .1, rot: 130 },
    { src: 'm-peca-3.png', x: .8026, y: .3465, w: .1974, h: .6535, dx: .43, dy: .3, rot: -220 },
  ];
  const camada = document.createElement('div'); camada.className = 'm-queda'; document.body.appendChild(camada);
  const imgs = P.map(p => { const i = new Image(); i.src = 'assets/' + p.src; i.alt = ''; camada.appendChild(i); return i; });
  let pronto = false, timer;
  // só solta a logo depois que a abertura terminou de revelar o M
  let estava = hero.classList.contains('revelou');
  new MutationObserver(() => {
    const agora = hero.classList.contains('revelou');
    if (agora === estava) return;            // ignora a troca da classe "solto"
    estava = agora; clearTimeout(timer);
    if (agora) timer = setTimeout(() => { pronto = true; pedir(); }, 1300);
    else { pronto = false; hero.classList.remove('solto'); camada.classList.remove('on'); }
  }).observe(hero, { attributes: true, attributeFilter: ['class'] });
  if (hero.classList.contains('revelou')) timer = setTimeout(() => { pronto = true; pedir(); }, 1300);

  const lerp = (a, b, t) => a + (b - a) * t;
  const ease = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  let raf = 0;
  function pedir() { if (!raf) raf = requestAnimationFrame(quadro); }
  function quadro() {
    raf = 0;
    if (!pronto) return;
    const W = innerWidth, H = innerHeight;
    const a = alvo.getBoundingClientRect();
    const fim = a.top + scrollY - H / 2 + a.height / 2;          // rolagem em que o alvo fica no meio da tela
    const t = Math.min(1, Math.max(0, scrollY / Math.max(1, fim)));
    if (t <= 0) { hero.classList.remove('solto'); camada.classList.remove('on'); return; }
    hero.classList.add('solto'); camada.classList.add('on');
    const s = heroM.getBoundingClientRect();
    const k = ease(t), arco = Math.sin(Math.PI * t);
    // queda rápida no começo (gravidade) e "flutuando" no meio
    const queda = Math.min(1, t / .14);
    const bw = lerp(s.width, a.width, k), bh = bw * 228 / 309;
    const bx = lerp(s.left, a.left, k), by = lerp(s.top, a.top, k);
    P.forEach((p, i) => {
      const espalha = Math.pow(arco, .7);
      const x = bx + p.x * bw + p.dx * W * espalha;
      const y = by + p.y * bh + (p.dy * H + queda * queda * H * .18) * espalha;
      const r = p.rot * arco + Math.sin(t * 9 + i) * 8 * arco;
      const op = 1 - .72 * Math.min(1, arco * 2.2);
      const el = imgs[i];
      el.style.width = p.w * bw + 'px';
      el.style.transform = `translate(${x}px,${y}px) rotate(${r}deg)`;
      el.style.opacity = op;
    });
  }
  addEventListener('scroll', pedir, { passive: true });
  addEventListener('resize', pedir);
})();
