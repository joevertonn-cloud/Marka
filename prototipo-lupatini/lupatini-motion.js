/* Lupatini Beachwear — camada de motion (protótipo)
   Chapéu de palha voando, gotas escorrendo, varal de biquínis com vento. JS puro, sem bibliotecas. */
(function () {
  "use strict";
  var CDN = "https://dcdn-us.mitiendanube.com/stores/004/578/397/products/";
  var URL = "https://lupatinibeachwear.com.br/produtos/";
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var touch = window.matchMedia("(hover: none)").matches;

  function p(name, price, old, a, b, slug) { return { name: name, price: price, old: old, a: CDN + a + "-640-0.webp", b: CDN + b + "-640-0.webp", href: URL + slug + "/" }; }

  var VARAL = [
    p("Biquíni Bojo Torcido Poá", "R$ 169,90", "R$ 185,00", "3-f41a86ab4beceb289e17913260248352", "2-7701dda0d2ac8e12c517913260248010", "biquini-bojo-torcido-com-regulagem-poa-blue-rosa-lupatini-beachwear-1dnbt"),
    p("Biquíni Noronha Cortininha", "R$ 89,90", "R$ 125,90", "noronha-5527e199f85893ab5017702408720965", "img_4601-e953d6d1078451bca317702400589692", "biquini-noronha"),
    "deco-top",
    p("Biquíni Bronze", "R$ 129,90", "R$ 149,00", "marrom-frente-c55c3b7e170a8f1a1617905453879273", "marrom-costas-405fed7a647ad3564717905453872332", "biquini-bronze-mxudu"),
    p("Biquíni Ripple", "R$ 199,00", "R$ 249,00", "2-2-76da837bdc6f7e2e7117906564095938", "3-2-81affacaa3c1d9c50a17906564096038", "biquini-ripple"),
    "deco-bottom",
    p("Biquíni Axé Cortininha", "R$ 139,30", "R$ 199,90", "axe3-ff8d9527af87ee6b3e17703028616346", "axe4-e6db0d9c1565a082e717703028616704", "biquini-axe-1c7rg"),
    p("Biquíni Tomara que Caia Onça", "R$ 127,00", "R$ 210,00", "onca2-dc656d3f9fce2f89b817723049272625", "onca1-38a18bdd358a9e354d17723049273745", "biquini-onca-bzw5z")
  ];
  var GRID = [
    p("Biquíni Bordado Assimétrico", "R$ 399,00", "R$ 499,00", "1-8-0866aed563c8be203917907204896961", "2-6-c76bce2aa893120a8617907204896471", "biquini-bordado-assimetrico"),
    p("Biquíni Trançado Viva", "R$ 347,00", "", "1-21-87dae2752b045de9da17913143015553", "2-16-46e4d63427addba9d617913143013060", "biquini-trancado-viva-com-detalhe-flor-banhado-a-ouro-lupatini-beachwear-x7666"),
    p("Maiô Saara", "R$ 259,00", "R$ 359,00", "use-a-d091ff5b0ebaa4363c17904332447380", "costas-preto-maio-eecb084437b2744ef717904332445258", "maio-saara-4xqem"),
    p("Biquíni Fivela Ouro Villato", "R$ 299,00", "R$ 399,00", "oficial-verde-34f856ec5ce2a85cba17906076418252", "foto-original-referencia-1-851676af5deb29a9d917906079310230", "biquini-fivela-ouro-lc7f5"),
    p("Biquíni Ariel com Aro e Corrente", "R$ 99,00", "R$ 199,90", "ariel1-0f658b184a4445e17c17684022401623", "ariel2-a718d7eb1d1f9e00fb17684022401029", "biquini-ariel-a2lc8"),
    p("Maiô Água Estampa Coqueiro", "R$ 115,00", "R$ 189,90", "agua2-11798bdbd953afcd3517703036399250", "agua1-b079fa54ff30b7206817703036395003", "maio-agua"),
    p("Biquíni Medine Safari", "R$ 175,00", "R$ 249,90", "img_2494-40f1771004f09b669c17669186727854", "img_2497-b4973e3d643bab631917669186726770", "biquini-medine-safari-ez5sa"),
    p("Biquíni Retrô Maresia", "R$ 169,90", "R$ 189,00", "maresia5-61c531ec74e08cce9517703022817515", "maresia4-ade413e8df5a87880417703022817869", "biquini-maresia")
  ];

  function off(it) {
    if (!it.old) return "";
    var n = function (s) { return parseFloat(s.replace(/[^\d,]/g, "").replace(",", ".")); };
    return Math.round((1 - n(it.price) / n(it.old)) * 100) + "% OFF";
  }

  /* ---------- peças decorativas do varal (SVG) ---------- */
  function polka(id, base, dot) {
    return '<pattern id="' + id + '" width="12" height="12" patternUnits="userSpaceOnUse"><rect width="12" height="12" fill="' + base + '"/><circle cx="3" cy="3" r="2.2" fill="' + dot + '"/><circle cx="9" cy="9" r="2.2" fill="' + dot + '"/></pattern>';
  }
  var DECO = {
    "deco-top": '<svg class="lm-deco" viewBox="0 0 120 120"><defs>' + polka("pk1", "#E37949", "#F8E1B5") + '</defs>' +
      '<path d="M6,10 Q60,2 114,10" stroke="#1E2423" stroke-width="2" fill="none"/>' +
      '<path d="M22,12 C30,40 18,72 10,92 C26,98 48,96 56,86 C54,60 44,30 22,12Z" fill="url(#pk1)"/>' +
      '<path d="M98,12 C90,40 102,72 110,92 C94,98 72,96 64,86 C66,60 76,30 98,12Z" fill="url(#pk1)"/>' +
      '<path d="M56,86 Q60,80 64,86" stroke="#FAB41F" stroke-width="3" fill="none"/>' +
      '<path d="M10,92 Q2,104 6,116 M110,92 Q118,104 114,116" stroke="#1E2423" stroke-width="1.6" fill="none"/></svg>',
    "deco-bottom": '<svg class="lm-deco" viewBox="0 0 120 120"><defs>' + polka("pk2", "#9BC7BE", "#FCF6EA") + '</defs>' +
      '<path d="M8,12 L112,12 C104,40 80,58 66,96 L54,96 C40,58 16,40 8,12Z" fill="url(#pk2)"/>' +
      '<path d="M8,12 L112,12" stroke="#FAB41F" stroke-width="3"/>' +
      '<path d="M8,12 q-6,20 2,36 M112,12 q6,20 -2,36" stroke="#1E2423" stroke-width="1.6" fill="none"/></svg>'
  };

  /* ---------- monta varal ---------- */
  var varal = document.getElementById("lmVaral");
  var pegs = [];
  if (varal) {
    VARAL.forEach(function (it, i) {
      var peg = document.createElement("div");
      peg.className = "lm-peg";
      var inner;
      if (typeof it === "string") {
        inner = DECO[it];
      } else {
        var o = off(it);
        inner = '<a class="lm-card" href="' + it.href + '">' +
          '<div class="lm-card__img">' + (o ? '<span class="lm-tag">' + o + "</span>" : "") +
          '<img src="' + it.a + '" alt="' + it.name + '" loading="lazy"><img src="' + it.b + '" alt="" loading="lazy"></div>' +
          '<p class="lm-card__name">' + it.name + "</p>" +
          '<p class="lm-card__price">' + it.price + (it.old ? "<s>" + it.old + "</s>" : "") + "</p></a>";
      }
      peg.innerHTML = '<div class="lm-swing"><span class="lm-pin"></span>' + inner + "</div>";
      varal.appendChild(peg);
      pegs.push({ el: peg, sw: peg.firstChild, a: 0, v: 0, phase: i * 1.7, deco: typeof it === "string", x: 0, lastDrip: 0 });
    });
  }

  /* ---------- monta grid ---------- */
  var grid = document.getElementById("lmGrid");
  if (grid) {
    grid.innerHTML = GRID.map(function (it, i) {
      var o = off(it);
      return '<a class="lm-prod" href="' + it.href + '" data-reveal style="--d:' + (i % 4) * 0.08 + 's">' +
        '<div class="lm-prod__img">' + (o ? '<span class="lm-tag">' + o + "</span>" : "") +
        '<img src="' + it.a + '" alt="' + it.name + '" loading="lazy"><img src="' + it.b + '" alt="" loading="lazy">' +
        '<span class="lm-prod__add">Ver detalhes</span></div>' +
        '<p class="lm-prod__name">' + it.name + "</p>" +
        '<p class="lm-prod__price">' + it.price + (it.old ? "<s>" + it.old + "</s>" : "") + "</p></a>";
    }).join("");
  }

  /* ---------- título que sobe palavra por palavra ---------- */
  var n = 0;
  function split(node) {
    Array.prototype.slice.call(node.childNodes).forEach(function (c) {
      if (c.nodeType === 3) {
        var frag = document.createDocumentFragment();
        c.textContent.split(/(\s+)/).forEach(function (w) {
          if (!w) return;
          if (/^\s+$/.test(w)) { frag.appendChild(document.createTextNode(" ")); return; }
          var line = document.createElement("span"); line.className = "lm-line";
          var ch = document.createElement("span"); ch.className = "lm-ch"; ch.textContent = w;
          ch.style.transitionDelay = (0.25 + n++ * 0.09) + "s";
          line.appendChild(ch); frag.appendChild(line);
        });
        node.replaceChild(frag, c);
      } else if (c.nodeType === 1 && c.tagName !== "BR") split(c);
    });
  }
  document.querySelectorAll("[data-split]").forEach(function (el) { split(el); requestAnimationFrame(function () { setTimeout(function () { el.classList.add("is-in"); }, 60); }); });

  /* ---------- aparecer ao rolar ---------- */
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); } });
  }, { threshold: 0.12, rootMargin: "0px 0px -5% 0px" });
  document.querySelectorAll("[data-reveal]").forEach(function (el) {
    if (!el.style.getPropertyValue("--d")) {
      var sib = Array.prototype.filter.call(el.parentNode.children, function (s) { return s.hasAttribute("data-reveal"); });
      el.style.setProperty("--d", sib.indexOf(el) * 0.1 + "s");
    }
    io.observe(el);
  });

  /* ---------- header ---------- */
  var header = document.getElementById("lmHeader");
  var lastY = 0;

  /* ---------- parallax ---------- */
  var plx = Array.prototype.slice.call(document.querySelectorAll("[data-parallax]"));

  /* ---------- gotas escorrendo (canvas) ---------- */
  function Rain(canvas, opts) {
    this.c = canvas; this.ctx = canvas.getContext("2d"); this.d = []; this.t = [];
    this.max = opts.max; this.rate = opts.rate; this.visible = false;
    var self = this;
    this.resize = function () {
      var r = canvas.getBoundingClientRect(), dpr = Math.min(window.devicePixelRatio || 1, 2);
      self.dpr = dpr; canvas.width = r.width * dpr; canvas.height = r.height * dpr; self.w = canvas.width; self.h = canvas.height;
    };
    this.resize();
    new IntersectionObserver(function (es) { self.visible = es[0].isIntersecting; }).observe(canvas);
    for (var i = 0; i < this.max * 0.5; i++) this.spawn(true);
  }
  Rain.prototype.spawn = function (pre) {
    var k = this.dpr;
    this.d.push({ x: Math.random() * this.w, y: Math.random() * this.h * (pre ? 1 : 0.85), r: (1.2 + Math.random() * 2.6) * k,
      g: (0.004 + Math.random() * 0.018) * k, max: (4 + Math.random() * 4) * k, s: false, vy: 0, seed: Math.random() * 10, ly: 0 });
  };
  Rain.prototype.drop = function (ctx, x, y, r, ry, a) {
    ctx.globalAlpha = a;
    var g = ctx.createRadialGradient(x - r * 0.35, y - ry * 0.35, r * 0.1, x, y, Math.max(r, ry));
    g.addColorStop(0, "rgba(255,255,255,.55)"); g.addColorStop(0.45, "rgba(255,255,255,.12)"); g.addColorStop(1, "rgba(30,60,70,.28)");
    ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(x, y, r, ry, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "rgba(255,255,255,.9)"; ctx.beginPath(); ctx.arc(x - r * 0.3, y - ry * 0.4, Math.max(0.6, r * 0.22), 0, Math.PI * 2); ctx.fill();
  };
  Rain.prototype.step = function () {
    if (!this.visible) return;
    var ctx = this.ctx, k = this.dpr, i, d;
    if (this.d.length < this.max && Math.random() < this.rate) this.spawn(false);
    ctx.clearRect(0, 0, this.w, this.h);
    for (i = this.t.length - 1; i >= 0; i--) { d = this.t[i]; d.life -= 0.006; if (d.life <= 0) { this.t.splice(i, 1); continue; } this.drop(ctx, d.x, d.y, d.r, d.r, d.life); }
    for (i = this.d.length - 1; i >= 0; i--) {
      d = this.d[i];
      if (!d.s) { d.r += d.g * 0.3; if (d.r > d.max) { d.s = true; d.ly = d.y; } this.drop(ctx, d.x, d.y, d.r, d.r, 0.9); continue; }
      d.vy = Math.min(d.vy + 0.06 * k, (1.8 + d.r * 0.18) * k);
      d.y += d.vy; d.x += Math.sin(d.y * 0.04 / k + d.seed) * 0.35 * k;
      if (d.y - d.ly > 10 * k) { d.ly = d.y; d.r *= 0.992; this.t.push({ x: d.x + (Math.random() - 0.5) * k, y: d.y - d.r, r: d.r * (0.25 + Math.random() * 0.15), life: 1 }); }
      for (var j = this.d.length - 1; j >= 0; j--) { var o = this.d[j]; if (o !== d && !o.s && Math.abs(o.x - d.x) < d.r + o.r && Math.abs(o.y - d.y) < d.r + o.r) { d.r = Math.min(d.r + o.r * 0.25, 10 * k); this.d.splice(j, 1); if (j < i) i--; } }
      if (d.y > this.h + 20) { this.d.splice(i, 1); continue; }
      this.drop(ctx, d.x, d.y, d.r * 0.9, d.r * 1.25, 0.95);
    }
    ctx.globalAlpha = 1;
  };
  var rains = [];
  if (!reduce) document.querySelectorAll("canvas[data-rain]").forEach(function (c) {
    var pool = c.getAttribute("data-rain") === "pool";
    rains.push(new Rain(c, { max: pool ? 40 : 30, rate: pool ? 0.25 : 0.2 }));
  });


  /* ---------- picolé derretendo (foto do topo) ---------- */
  function Melt(canvas, img, arch) {
    this.c = canvas; this.ctx = canvas.getContext("2d"); this.img = img; this.arch = arch;
    this.fall = []; this.pud = []; this.spl = []; this.visible = true;
    // pontos da borda de baixo do picolé, em pixels da foto original (1024x1357)
    var CHOC = ["#4A2519", "#7E4A36"], PINK = ["#F2BDC4", "#D98E9A"];
    this.src = [[434, 471, CHOC], [470, 474, CHOC], [503, 471, CHOC], [534, 466, CHOC], [566, 458, PINK], [592, 446, PINK]].map(function (q) {
      return { ix: q[0], iy: q[1], col: q[2], len: 0, r: 0, wait: Math.random() * 120, grow: 0 };
    });
    var self = this;
    this.resize = function () {
      var r = canvas.getBoundingClientRect(), dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = r.width * dpr; canvas.height = r.height * dpr; self.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    this.resize();
    new IntersectionObserver(function (es) { self.visible = es[0].isIntersecting; }).observe(canvas);
  }
  Melt.prototype.map = function () {
    // converte pixel da foto para pixel do canvas (object-fit: cover; object-position: 50% 20%)
    var r = this.img.getBoundingClientRect(), c = this.c.getBoundingClientRect();
    var s = Math.max(r.width / 1024, r.height / 1357);
    return { s: s, ox: r.left - c.left + (r.width - 1024 * s) * 0.5, oy: r.top - c.top + (r.height - 1357 * s) * 0.2,
      floor: this.arch.getBoundingClientRect().bottom - c.top + 16 };
  };
  Melt.prototype.blob = function (x, y, rx, ry, col, a) {
    var ctx = this.ctx; ctx.globalAlpha = a;
    ctx.fillStyle = col[0]; ctx.beginPath(); ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "rgba(255,255,255,.45)"; ctx.beginPath(); ctx.ellipse(x - rx * 0.35, y - ry * 0.35, rx * 0.28, ry * 0.22, -0.5, 0, Math.PI * 2); ctx.fill();
  };
  Melt.prototype.step = function (dt) {
    if (!this.visible) return;
    var ctx = this.ctx, m = this.map(), k = Math.max(0.6, Math.min(1.3, m.s * 1024 / 480)), self = this;
    ctx.clearRect(0, 0, this.c.width, this.c.height); ctx.globalAlpha = 1;

    // poças no "chão" embaixo da foto
    this.pud.forEach(function (p) {
      p.age += dt; if (p.rx < p.max) p.rx += 0.25 * dt;
      if (p.age > 900) p.a -= 0.004 * dt;
      ctx.globalAlpha = p.a * 0.25; ctx.fillStyle = "#3a1d12"; ctx.beginPath(); ctx.ellipse(p.x + 2, p.y + 3, p.rx, p.rx * 0.3, 0, 0, Math.PI * 2); ctx.fill();
      self.blob(p.x, p.y, p.rx, p.rx * 0.3, p.col, p.a);
    });
    this.pud = this.pud.filter(function (p) { return p.a > 0; });

    // gotas penduradas na borda do picolé
    this.src.forEach(function (d) {
      var sx = m.ox + d.ix * m.s, sy = m.oy + d.iy * m.s;
      if (d.wait > 0) { d.wait -= dt; d.len = Math.max(0, d.len - 0.4 * dt); }
      else {
        if (!d.grow) { d.grow = 0.05 + Math.random() * 0.09; d.max = (14 + Math.random() * 16) * k; d.rr = (2.6 + Math.random() * 2) * k; }
        d.len += d.grow * dt * (1 + d.len * 0.05); d.r = Math.min(d.rr, 1.2 * k + d.len * 0.25);
        if (d.len > d.max) {
          self.fall.push({ x: sx, y: sy + d.len, r: d.r, vy: 0.6, col: d.col });
          d.len *= 0.35; d.grow = 0; d.wait = 30 + Math.random() * 160;
        }
      }
      var len = d.len, r = Math.max(d.r, 1.2 * k), w = r * 0.85;
      if (len < 1) return;
      ctx.globalAlpha = 1; ctx.fillStyle = d.col[0];
      ctx.beginPath(); ctx.moveTo(sx - w * 1.4, sy - 1);
      ctx.quadraticCurveTo(sx - w * 0.35, sy + len * 0.55, sx - r, sy + len);
      ctx.arc(sx, sy + len, r, Math.PI, 0, true);
      ctx.quadraticCurveTo(sx + w * 0.35, sy + len * 0.55, sx + w * 1.4, sy - 1);
      ctx.closePath(); ctx.fill();
      ctx.fillStyle = "rgba(255,255,255,.4)"; ctx.beginPath(); ctx.ellipse(sx - r * 0.35, sy + len - r * 0.2, r * 0.25, r * 0.4, 0, 0, Math.PI * 2); ctx.fill();
    });

    // gotas caindo
    for (var i = this.fall.length - 1; i >= 0; i--) {
      var f = this.fall[i];
      f.vy += 0.32 * dt; f.y += f.vy * dt;
      if (f.y >= m.floor) {
        this.fall.splice(i, 1);
        var near = null;
        this.pud.forEach(function (p) { if (p.col === f.col && Math.abs(p.x - f.x) < 34 * k && p.a > 0.6) near = p; });
        if (near) { near.max = Math.min(near.max + f.r * 1.3, 48 * k); near.age = 0; }
        else this.pud.push({ x: f.x, y: m.floor + (Math.random() - 0.5) * 4, rx: f.r, max: f.r * 3.2, col: f.col, a: 1, age: 0 });
        for (var j = 0; j < 5; j++) this.spl.push({ x: f.x, y: m.floor - 1, vx: (Math.random() - 0.5) * 3.2, vy: -1.5 - Math.random() * 2.5, r: (0.8 + Math.random() * 1.2) * k, col: f.col });
        continue;
      }
      this.blob(f.x, f.y, f.r * 0.9, f.r * (1 + Math.min(f.vy * 0.06, 0.9)), f.col, 1);
    }

    // respingos
    for (i = this.spl.length - 1; i >= 0; i--) {
      var s2 = this.spl[i]; s2.vy += 0.3 * dt; s2.x += s2.vx * dt; s2.y += s2.vy * dt;
      if (s2.y > m.floor + 2) { this.spl.splice(i, 1); continue; }
      ctx.globalAlpha = 1; ctx.fillStyle = s2.col[0]; ctx.beginPath(); ctx.arc(s2.x, s2.y, s2.r, 0, Math.PI * 2); ctx.fill();
    }
    ctx.globalAlpha = 1;
  };
  var meltC = document.getElementById("lmMelt"), meltImg = document.getElementById("lmPicoleImg");
  var melt = (!reduce && meltC && meltImg) ? new Melt(meltC, meltImg, meltImg.parentNode) : null;

  /* ---------- chapéu de palha ---------- */
  var hat = document.getElementById("lmHat");
  var PATH = [[0.74, 0.24], [0.14, 0.44], [0.84, 0.5], [0.12, 0.3], [0.8, 0.6], [0.16, 0.5], [0.8, 0.62]];
  var H = { x: window.innerWidth + 200, y: -220, vx: 0, vy: 0, rot: 0, spin: 0, drag: false, free: 0, px: 0, py: 0, moved: 0 };
  function cr(p0, p1, p2, p3, t) { var t2 = t * t, t3 = t2 * t; return 0.5 * (2 * p1 + (-p0 + p2) * t + (2 * p0 - 5 * p1 + 4 * p2 - p3) * t2 + (-p0 + 3 * p1 - 3 * p2 + p3) * t3); }
  function pathAt(pr) {
    var seg = PATH.length - 1, f = Math.min(Math.max(pr, 0), 0.9999) * seg, i = Math.floor(f), t = f - i;
    var a = PATH[Math.max(i - 1, 0)], b = PATH[i], c = PATH[i + 1], d = PATH[Math.min(i + 2, seg)];
    return [cr(a[0], b[0], c[0], d[0], t), cr(a[1], b[1], c[1], d[1], t)];
  }
  if (hat && !reduce) {
    if (touch) hat.style.pointerEvents = "none";
    hat.addEventListener("pointerdown", function (e) { H.drag = true; H.moved = 0; H.px = e.clientX; H.py = e.clientY; hat.setPointerCapture(e.pointerId); hat.style.cursor = "grabbing"; });
    hat.addEventListener("pointermove", function (e) {
      if (!H.drag) return;
      H.vx = e.clientX - H.px; H.vy = e.clientY - H.py; H.moved += Math.abs(H.vx) + Math.abs(H.vy);
      H.x += H.vx; H.y += H.vy; H.px = e.clientX; H.py = e.clientY;
    });
    hat.addEventListener("pointerup", function () {
      H.drag = false; hat.style.cursor = "";
      if (H.moved < 6) { H.spin += 360; H.vy = -14; H.vx = (Math.random() - 0.5) * 10; }
      H.free = 1;
    });
  } else if (hat) hat.style.display = "none";

  /* ---------- varal: layout + física ---------- */
  var ropes = varal ? varal.querySelectorAll(".lm-rope path") : [];
  var V = { w: 0, x0: 0, x2: 0, y0: 46, sag: 80 };
  function layoutVaral() {
    if (!varal) return;
    var mob = window.innerWidth < 900, gap = mob ? 172 : 176;
    var wt = pegs.map(function (pg) { return pg.deco ? 0.62 : 1; });
    var tot = wt.reduce(function (a, b) { return a + b; }, 0);
    V.w = Math.max(varal.parentNode.clientWidth, tot * gap + 40);
    varal.style.width = V.w + "px";
    V.x0 = 10; V.x2 = V.w - 10; V.sag = Math.min(130, V.w * 0.06);
    var acc = 0;
    pegs.forEach(function (pg, i) { pg.t = (acc + wt[i] / 2) / tot; acc += wt[i]; pg.x = V.x0 + (V.x2 - V.x0) * pg.t; });
  }
  function ropeY(t, sag) { var cy = V.y0 + sag * 2; return (1 - t) * (1 - t) * V.y0 + 2 * (1 - t) * t * cy + t * t * V.y0; }
  var pointer = { x: -9999, y: -9999, vx: 0 };
  if (varal) {
    varal.addEventListener("pointermove", function (e) {
      var r = varal.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
      pointer.vx = pointer.x > -9000 ? x - pointer.x : 0; pointer.x = x; pointer.y = y;
      pegs.forEach(function (pg) {
        var dx = x - pg.x;
        if (Math.abs(dx) < 110 && y > 20 && y < 420) pg.v += pointer.vx * (pg.deco ? 1.6 : 0.9);
      });
    });
    varal.addEventListener("pointerleave", function () { pointer.x = -9999; });
  }
  function drip(pg) {
    var host = pg.sw.querySelector(".lm-card,.lm-deco"); if (!host) return;
    var dEl = document.createElement("span"); dEl.className = "lm-drip go";
    dEl.style.left = (20 + Math.random() * 60) + "%";
    (pg.deco ? pg.sw : host).appendChild(dEl);
    if (pg.deco) { dEl.style.top = "100px"; dEl.style.left = (-20 + Math.random() * 40) + "px"; }
    setTimeout(function () { dEl.remove(); }, 1700);
  }

  /* ---------- loop principal ---------- */
  var scrollV = 0, prevScroll = window.scrollY, last = performance.now();
  function frame(now) {
    var dt = Math.min((now - last) / 16.67, 3); last = now;
    var t = now / 1000, sy = window.scrollY, vw = window.innerWidth, vh = window.innerHeight;
    scrollV += ((sy - prevScroll) - scrollV) * 0.2; prevScroll = sy;

    if (header) {
      header.classList.toggle("is-scrolled", sy > 40);
      header.classList.toggle("is-hidden", sy > 500 && sy > lastY + 2);
      if (sy < lastY - 2 || sy < 500) header.classList.remove("is-hidden");
      lastY = sy;
    }

    if (!reduce) plx.forEach(function (el) {
      var r = el.getBoundingClientRect(); if (r.bottom < -200 || r.top > vh + 200) return;
      var f = parseFloat(el.getAttribute("data-parallax"));
      el.style.transform = "translate3d(0," + ((r.top + r.height / 2 - vh / 2) * -f).toFixed(1) + "px,0)";
    });

    rains.forEach(function (r) { r.step(); });
    if (melt) melt.step(dt);

    // chapéu
    if (hat && !reduce) {
      var maxS = document.documentElement.scrollHeight - vh, pr = maxS > 0 ? sy / maxS : 0;
      var pt = pathAt(pr), hw = hat.offsetWidth;
      var tx = pt[0] * vw - hw / 2 + Math.sin(t * 0.9) * 28 + Math.sin(t * 2.3) * 8;
      var ty = pt[1] * vh - hw * 0.3 + Math.sin(t * 1.3) * 16 - scrollV * 0.6;
      var ox = H.x, oy = H.y;
      if (!H.drag) {
        if (H.free > 0) {
          H.x += H.vx * dt; H.y += H.vy * dt; H.vx *= 0.94; H.vy = H.vy * 0.94 + 0.5 * dt;
          H.free -= 0.012 * dt;
          var w = 1 - Math.max(H.free, 0); H.x += (tx - H.x) * 0.05 * w * dt; H.y += (ty - H.y) * 0.05 * w * dt;
        } else { H.x += (tx - H.x) * 0.045 * dt; H.y += (ty - H.y) * 0.045 * dt; }
      }
      var vx = H.x - ox;
      H.rot += ((Math.max(-38, Math.min(38, vx * 1.4)) + Math.sin(t * 1.1) * 9) - H.rot) * 0.1;
      H.spin *= 0.94;
      var tilt = Math.sin(t * 1.6) * 22 + Math.max(-30, Math.min(30, scrollV * 1.2));
      hat.style.transform = "translate3d(" + H.x.toFixed(1) + "px," + H.y.toFixed(1) + "px,0) rotate(" + (H.rot + H.spin).toFixed(1) + "deg) perspective(400px) rotateX(" + tilt.toFixed(1) + "deg)";
    }

    // varal
    if (varal && pegs.length) {
      var gust = 0.55 + 0.45 * Math.sin(t * 0.37) * Math.sin(t * 0.83 + 1);
      var windAmp = reduce ? 0 : 3 + gust * 4 + Math.min(Math.abs(scrollV) * 0.6, 12);
      var sag = V.sag + Math.sin(t * 0.8) * 4;
      var dPath = "M" + V.x0 + "," + V.y0 + " Q" + (V.x0 + V.x2) / 2 + "," + (V.y0 + sag * 2) + " " + V.x2 + "," + V.y0;
      for (var ri = 0; ri < ropes.length; ri++) ropes[ri].setAttribute("d", dPath);
      pegs.forEach(function (pg) {
        var y = ropeY(pg.t, sag);
        var slope = (ropeY(pg.t + 0.001, sag) - y) / ((V.x2 - V.x0) * 0.001);
        var target = (reduce ? 0 : gust * 4) + Math.sin(t * 1.4 + pg.phase) * windAmp;
        pg.v += (target - pg.a) * 0.035 * dt; pg.v *= Math.pow(0.94, dt); pg.a += pg.v * dt;
        pg.a = Math.max(-40, Math.min(40, pg.a));
        pg.el.style.transform = "translate3d(" + pg.x.toFixed(1) + "px," + y.toFixed(1) + "px,0)";
        pg.sw.style.transform = "rotate(" + (pg.a + Math.atan(slope) * 20).toFixed(2) + "deg)";
        if (!reduce && (Math.abs(pg.v) > 1.6 || Math.random() < 0.0025) && now - pg.lastDrip > 700) { pg.lastDrip = now; drip(pg); }
      });
    }
    requestAnimationFrame(frame);
  }

  window.addEventListener("resize", function () { layoutVaral(); rains.forEach(function (r) { r.resize(); }); if (melt) melt.resize(); });
  layoutVaral();
  requestAnimationFrame(frame);
})();
