/* Marka Lab · protótipo de motion */
const reduz = matchMedia('(prefers-reduced-motion: reduce)').matches;
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const fmtInt = n => Math.round(n).toLocaleString('pt-BR');

/* ---------- HERO: bolinha cai, quica na tela, explode e revela a marca ---------- */
(() => {
  const hero = $('.hero'), cv = $('#palco'), ctx = cv.getContext('2d');
  let W, H, dpr, ball, parts = [], fase, quiques, t0, raf, ondas = [];
  function tamanho() {
    dpr = Math.min(devicePixelRatio || 1, 2);
    W = hero.clientWidth; H = hero.clientHeight;
    cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  function alvo() { const r = $('.hero-m').getBoundingClientRect(), h = hero.getBoundingClientRect(); return { x: r.left + r.width / 2 - h.left, y: r.top + r.height / 2 - h.top }; }
  function inicia() {
    cancelAnimationFrame(raf); hero.classList.remove('revelou'); parts = []; ondas = [];
    const R = Math.max(22, Math.min(W, H) * 0.045);
    ball = { x: W * 0.18, y: -R * 2, vx: W * 0.32, vy: 0, r: R, sx: 1, sy: 1 };
    fase = 'cai'; quiques = 0; t0 = performance.now(); let ult = t0;
    const loop = now => { const dt = Math.min(0.033, (now - ult) / 1000); ult = now; passo(dt, now); desenha(); raf = requestAnimationFrame(loop); };
    raf = requestAnimationFrame(loop);
  }
  function tremer(f) { hero.animate([{ transform: `translate(0,${f}px)` }, { transform: `translate(0,${-f * 0.5}px)` }, { transform: 'none' }], { duration: 260, easing: 'ease-out' }); }
  function passo(dt, now) {
    if (fase === 'cai') {
      const chao = H * 0.86, g = H * 3.2;
      ball.vy += g * dt; ball.x += ball.vx * dt; ball.y += ball.vy * dt;
      if (ball.x > W - ball.r) { ball.x = W - ball.r; ball.vx *= -0.8; }
      if (ball.x < ball.r) { ball.x = ball.r; ball.vx *= -0.8; }
      if (ball.y > chao - ball.r && ball.vy > 0) {
        ball.y = chao - ball.r; ball.vy *= -0.72; quiques++;
        ball.sx = 1.35; ball.sy = 0.65; tremer(10 - quiques * 2);
        ondas.push({ x: ball.x, y: chao, r: ball.r, a: 1 });
        for (let i = 0; i < 10; i++) parts.push(faisca(ball.x, chao, -Math.PI * Math.random(), 0.6));
      }
      if (quiques >= 3 && ball.vy < 0 && ball.vy > -H * 0.6) { fase = 'sobe'; ball.de = { x: ball.x, y: ball.y }; ball.t = 0; }
    } else if (fase === 'sobe') {
      ball.t += dt / 0.55; const k = Math.min(1, ball.t), e = 1 - Math.pow(1 - k, 3), a = alvo();
      ball.x = ball.de.x + (a.x - ball.de.x) * e; ball.y = ball.de.y + (a.y - ball.de.y) * e;
      ball.sx = ball.sy = 1 + e * 0.5 + Math.sin(k * 40) * 0.04 * k;
      if (k >= 1) explode();
    }
    ball.sx += (1 - ball.sx) * 0.18; if (fase === 'cai') ball.sy += (1 - ball.sy) * 0.18;
    parts.forEach(p => { p.vy += p.g * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.vx *= 0.985; p.vy *= 0.985; p.vida -= dt * p.dec; });
    parts = parts.filter(p => p.vida > 0);
    ondas.forEach(o => { o.r += 260 * dt; o.a -= dt * 1.6; }); ondas = ondas.filter(o => o.a > 0);
  }
  function faisca(x, y, ang, forca = 1) {
    const v = (200 + Math.random() * 520) * forca, cores = ['#25F4EE', '#FE2C55', '#E9EEF2', '#9FB4C2'];
    return { x, y, vx: Math.cos(ang) * v, vy: Math.sin(ang) * v, g: 420, vida: 1, dec: 0.6 + Math.random() * 0.8, r: 1.5 + Math.random() * 3.5, c: cores[Math.random() * 4 | 0] };
  }
  function explode() {
    fase = 'fim'; const { x, y } = ball;
    for (let i = 0; i < 160; i++) parts.push(faisca(x, y, Math.random() * Math.PI * 2, 1.2));
    ondas.push({ x, y, r: ball.r, a: 1 }, { x, y, r: ball.r * 0.4, a: 0.8 });
    tremer(14); hero.classList.add('revelou');
    setTimeout(() => { if (fase === 'fim' && !parts.length) cancelAnimationFrame(raf); }, 4000);
  }
  function desenha() {
    ctx.clearRect(0, 0, W, H);
    ondas.forEach(o => { ctx.strokeStyle = `rgba(207,227,238,${o.a * 0.6})`; ctx.lineWidth = 2; ctx.beginPath(); ctx.ellipse(o.x, o.y, o.r * 1.6, o.r * (fase === 'fim' ? 1.6 : 0.35), 0, 0, 7); ctx.stroke(); });
    parts.forEach(p => { ctx.globalAlpha = Math.max(0, p.vida); ctx.fillStyle = p.c; ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 7); ctx.fill(); });
    ctx.globalAlpha = 1;
    if (fase !== 'fim') {
      const { x, y, r, sx, sy } = ball;
      ctx.save(); ctx.translate(x, y); ctx.scale(sx, sy);
      // sombra "glitch" estilo vídeo curto: ciano e rosa deslocados
      ctx.globalCompositeOperation = 'lighter';
      ctx.fillStyle = '#25F4EE'; ctx.beginPath(); ctx.arc(-r * 0.12, -r * 0.08, r, 0, 7); ctx.fill();
      ctx.fillStyle = '#FE2C55'; ctx.beginPath(); ctx.arc(r * 0.12, r * 0.08, r, 0, 7); ctx.fill();
      ctx.globalCompositeOperation = 'source-over';
      const g = ctx.createRadialGradient(-r * 0.35, -r * 0.35, r * 0.1, 0, 0, r);
      g.addColorStop(0, '#2B3036'); g.addColorStop(1, '#07080A');
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, r * 0.92, 0, 7); ctx.fill();
      ctx.fillStyle = '#ffffffcc'; ctx.beginPath(); ctx.arc(-r * 0.38, -r * 0.4, r * 0.13, 0, 7); ctx.fill();
      ctx.restore();
      if (fase === 'cai') { ctx.fillStyle = 'rgba(0,0,0,.35)'; ctx.beginPath(); ctx.ellipse(x, H * 0.86, r * (0.5 + (y / (H * 0.86)) * 0.6), r * 0.15, 0, 0, 7); ctx.fill(); }
    }
  }
  tamanho(); addEventListener('resize', tamanho);
  if (reduz) { hero.classList.add('revelou'); return; }
  const go = () => { tamanho(); inicia(); };
  setTimeout(go, 200);
  // garantia: se a animação não rodar (aba em segundo plano), a marca aparece mesmo assim
  setTimeout(() => hero.classList.add('revelou'), 6000);
  $('#replay').addEventListener('click', go);
  cv.addEventListener('click', go);
})();

/* ---------- topo some ao rolar para baixo ---------- */
(() => { let y0 = 0; addEventListener('scroll', () => { const y = scrollY; $('.topo').classList.toggle('esconde', y > y0 && y > 200); y0 = y; }, { passive: true }); })();

/* ---------- menu do celular ---------- */
(() => {
  const topo = $('.topo'), btn = $('.menu-btn');
  const abre = sim => {
    topo.classList.toggle('aberto', sim);
    btn.setAttribute('aria-expanded', sim);
    btn.setAttribute('aria-label', sim ? 'Fechar menu' : 'Abrir menu');
  };
  const aberto = () => topo.classList.contains('aberto');
  btn.addEventListener('click', () => abre(!aberto()));
  topo.addEventListener('click', e => { if (e.target.closest('a')) abre(false); });
  addEventListener('click', e => { if (aberto() && !e.target.closest('.topo nav, .menu-btn')) abre(false); });
  addEventListener('keydown', e => { if (e.key === 'Escape' && aberto()) { abre(false); btn.focus(); } });
  matchMedia('(min-width:901px)').addEventListener('change', e => { if (e.matches) abre(false); });
})();

/* ---------- revela ao rolar ---------- */
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('ok'); io.unobserve(e.target); e.target.dispatchEvent(new Event('visivel')); } }), { threshold: 0.2 });
$$('.revela').forEach(el => io.observe(el));

/* ---------- brilho que segue o mouse nos cards ---------- */
$$('.card').forEach(c => c.addEventListener('pointermove', e => { const r = c.getBoundingClientRect(); c.style.setProperty('--mx', e.clientX - r.left + 'px'); c.style.setProperty('--my', e.clientY - r.top + 'px'); }));

/* ---------- números vivos nos cards ---------- */
setInterval(() => {
  $$('.card.ok .num').forEach(el => {
    let v = parseFloat(el.dataset.v ?? el.dataset.base); const st = parseFloat(el.dataset.step);
    if (Math.random() < 0.6) v += st * (0.5 + Math.random());
    if (el.classList.contains('money')) v = Math.max(0.68, v); if (el.classList.contains('x')) v = Math.min(13.8, v);
    el.dataset.v = v;
    el.textContent = el.classList.contains('money') ? 'R$ ' + v.toFixed(2).replace('.', ',') : el.classList.contains('x') ? v.toFixed(1).replace('.', ',') + 'x' : fmtInt(v);
  });
}, 1400);

/* ---------- WhatsApp com IA (conversa em loop) ---------- */
(() => {
  const box = $('#zap'); if (!box) return;
  const roteiro = [
    ['cli', 'Oi! Vocês abrem sábado?'],
    ['ia', 'Oi! 😊 Abrimos sim, das 9h às 14h. Quer que eu reserve um horário?'],
    ['cli', 'Quero, às 10h'],
    ['ia', 'Prontinho! Reservado sábado às 10h ✅ Te mando um lembrete na sexta.'],
    ['cli', 'Tem desconto no Pix?'],
    ['ia', 'Tem 5% no Pix 💸 Posso te enviar o catálogo?'],
  ];
  let i = 0;
  const add = (quem, txt) => {
    const m = document.createElement('div'); m.className = 'msg ' + quem;
    m.innerHTML = (quem === 'ia' ? '<small>ASSISTENTE IA</small>' : '') + txt; box.appendChild(m);
    while (box.children.length > 4) box.firstElementChild.remove();
  };
  const prox = () => {
    const [quem, txt] = roteiro[i % roteiro.length]; i++;
    if (quem === 'ia') {
      const d = document.createElement('div'); d.className = 'digitando'; d.innerHTML = '<i></i><i></i><i></i>'; box.appendChild(d);
      while (box.children.length > 4) box.firstElementChild.remove();
      setTimeout(() => { d.remove(); add(quem, txt); setTimeout(prox, 1600); }, 1100);
    } else { add(quem, txt); setTimeout(prox, 900); }
  };
  box.closest('.card').addEventListener('visivel', prox, { once: true });
})();

/* ---------- PAINEL tipo gerenciador ---------- */
(() => {
  // Números de novembro do cliente de referência (moda praia), coerentes entre si (ticket médio ~R$ 69):
  // Total R$ 16.000 em 233 vendas = loja virtual 93 pedidos (R$ 6.400) + WhatsApp 140 vendas (R$ 9.600, 60%).
  // Anúncios R$ 900 = Meta 640 (120 vendas, R$ 8.240) + Google Shopping 180 (18, R$ 1.240) + TikTok 80 (18, R$ 1.240).
  // O restante (R$ 5.280) veio do orgânico: Instagram, Google Meu Negócio e clientes que voltaram.
  const dados = {
    meta: { k: [['Investimento no mês', 640, 'R$ '], ['Conversas', 800], ['Vendas', 120], ['Retorno', 12.9, '', 'x']],
      r: [['Faturamento', 8240, 'R$ '], ['Vendas', 120], ['Taxa de conversão', 15, '', '%']],
      camp: [['Conversas · Black Friday', 'R$ 0,75/conv.', '520 conv.'], ['Catálogo · Biquínis', 'R$ 0,85/conv.', '190 conv.'], ['Remarketing · Carrinho', 'R$ 0,95/conv.', '90 conv.']], bf: true },
    google: { k: [['Investimento no mês', 180, 'R$ '], ['Cliques', 450], ['Vendas', 18], ['Retorno', 6.9, '', 'x']],
      r: [['Faturamento', 1240, 'R$ '], ['Vendas', 18], ['Taxa de conversão', 4, '', '%']],
      camp: [['Shopping · Biquínis', 'R$ 0,38/clique', '11 vendas'], ['Shopping · Maiôs', 'R$ 0,42/clique', '5 vendas'], ['Shopping · Saídas de praia', 'R$ 0,45/clique', '2 vendas']] },
    tiktok: { k: [['Investimento no mês', 80, 'R$ '], ['Visualizações', 19000], ['Cliques', 500], ['Retorno', 15.5, '', 'x']],
      r: [['Faturamento', 1240, 'R$ '], ['Vendas', 18], ['Taxa de conversão', 3.6, '', '%']],
      camp: [['Vídeo · Provador', 'R$ 0,16/clique', '10 vendas'], ['Spark Ads · Cliente', 'R$ 0,15/clique', '5 vendas'], ['Vídeo · Black Friday', 'R$ 0,17/clique', '3 vendas']], bf: true },
    gmn: { k: [['Visualizações do perfil', 2860], ['Pesquisas', 1540], ['Cliques no site', 118], ['Avaliação', 4.9, '', '★']],
      r: [['Pedidos de rota', 74], ['Ligações', 38], ['Mensagens', 26]],
      camp: [['Pesquisa "moda praia Uberlândia"', '54%', '830'], ['Pesquisa pelo nome da loja', '31%', '480'], ['Busca no mapa', '15%', '230']] },
    zap: { k: [['Conversas no mês', 1200], ['Vindas dos anúncios', 800], ['Links de pagamento', 260], ['Vendas fechadas', 140]],
      r: [['Faturamento', 9600, 'R$ '], ['Vendas', 140], ['Taxa de conversão', 11.7, '', '%']],
      camp: [['Resposta automática com catálogo', '< 2 min', '1.200 conv.'], ['Link de pagamento', '260 enviados', '128 pagos'], ['Recuperação de carrinho', '60 lembretes', '12 vendas']], bf: true },
    insta: { k: [['Seguidores', 4470], ['Alcance no mês', 52000], ['Salvamentos', 640], ['Engajamento', 4.6, '', '%']],
      r: [['Novos seguidores', 1000, '+'], ['Seguidores que compraram', 14], ['Compartilhamentos', 410]],
      camp: [['Reels · Provador Black Friday', '21 mil alc.', '+310 seg.'], ['Carrossel · Como escolher o biquíni', '260 salv.', '+180 seg.'], ['Stories · Caixinha de dúvidas', '96 respostas', '12 vendas']] },
  };
  const tela = $('#painel .tela'); let aba = 'meta', auto, iniciou = false;
  function conta(el, fim, pre = '', suf = '') {
    const dec = fim % 1 !== 0, t0 = performance.now(), dur = reduz ? 1 : 1300;
    const f = now => { const k = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - k, 3), v = fim * e;
      el.textContent = pre + (dec ? v.toFixed(1).replace('.', ',') : fmtInt(v)) + suf; if (k < 1) requestAnimationFrame(f); };
    requestAnimationFrame(f);
  }
  function grafico(bf) {
    const n = 30, pts = [], vs = [];
    for (let i = 0; i < n; i++) {                       // um ponto por dia do mês
      let v = 6 + i * 0.9 + Math.random() * 4;          // cresce aos poucos
      if (bf && i >= 23) v += (i - 22) * 9 + Math.random() * 6;   // semana da Black Friday
      vs.push(v);
    }
    const lo = Math.min(...vs), hi = Math.max(...vs);
    vs.forEach((x, i) => pts.push([i * 600 / (n - 1), 160 - ((x - lo) / (hi - lo || 1)) * 135]));
    let d = 'M' + pts[0].join(' ');
    for (let i = 1; i < n; i++) { const [x0, y0] = pts[i - 1], [x1, y1] = pts[i], cx = (x0 + x1) / 2; d += ` C${cx} ${y0} ${cx} ${y1} ${x1} ${y1}`; }
    const L = $('#grafLinha'), A = $('#grafArea');
    L.setAttribute('d', d); A.setAttribute('d', d + ' L600 180 L0 180 Z');
    const len = L.getTotalLength(); L.style.transition = 'none'; L.style.strokeDasharray = len; L.style.strokeDashoffset = len;
    A.style.transition = 'none'; A.style.opacity = 0;
    requestAnimationFrame(() => requestAnimationFrame(() => { L.style.transition = 'stroke-dashoffset 1.6s cubic-bezier(.22,1,.36,1)'; L.style.strokeDashoffset = 0; A.style.transition = 'opacity 1.2s .5s'; A.style.opacity = 1; }));
  }
  function mostra(nome) {
    aba = nome; const d = dados[nome];
    $$('.tela-menu button').forEach(b => b.classList.toggle('ativo', b.dataset.aba === nome));
    d.k.forEach(([rot, val, pre = '', suf = ''], i) => { $('#k' + (i + 1) + 'n').textContent = rot; conta($('#k' + (i + 1)), val, pre, suf); });
    grafico(d.bf);
    d.r.forEach(([rot, val, pre = '', suf = ''], i) => { $('#r' + (i + 1) + 'n').textContent = rot; conta($('#r' + (i + 1)), val, pre, suf); });
    $('#campanhas').innerHTML = d.camp.map((c, i) => `<div class="camp" style="animation-delay:${i * 0.12}s"><i class="tog"></i><span>${c[0]}</span><span>${c[1]}</span><span>${c[2]}</span></div>`).join('');
  }
  $$('.tela-menu button').forEach(b => b.addEventListener('click', () => { clearInterval(auto); mostra(b.dataset.aba); }));
  tela.addEventListener('visivel', () => {
    if (iniciou) return; iniciou = true; mostra('meta');
    const ordem = Object.keys(dados);
    auto = setInterval(() => mostra(ordem[(ordem.indexOf(aba) + 1) % ordem.length]), 5200);
  });
})();

/* ---------- CASE: R$ 2 mil -> R$ 16 mil ---------- */
(() => {
  const c = $('#case');
  c.addEventListener('visivel', () => {
    const t0 = performance.now(), dur = reduz ? 1 : 2200;
    const f = now => { const k = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - k, 3), v = 2 + 14 * e;
      $('#caseNum').textContent = 'R$ ' + Math.round(v) + ' mil'; $('#caseX').textContent = Math.max(1, Math.round(v / 2)) + 'x';
      if (k < 1) requestAnimationFrame(f); };
    requestAnimationFrame(f);
  });
})();
