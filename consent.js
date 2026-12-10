/* ---------- aviso de cookies + pixel da Meta e tag do Google ----------
   Para ligar os anúncios, preencha os IDs abaixo e publique.
   Enquanto os dois estiverem vazios, nenhum aviso aparece e nada é carregado.
   As ferramentas só carregam depois que a pessoa clica em "Aceitar". */
(() => {
  const META_PIXEL_ID = '';      // ex.: '123456789012345'  (Gerenciador de Eventos da Meta)
  const GOOGLE_TAG_ID = '';      // ex.: 'G-XXXXXXX' ou 'AW-XXXXXXX' (Google Analytics / Google Ads)
  if (!META_PIXEL_ID && !GOOGLE_TAG_ID) return;

  const CHAVE = 'marka-cookies';
  const carrega = () => {
    if (META_PIXEL_ID && !window.fbq) {
      const f = window.fbq = function () { f.callMethod ? f.callMethod.apply(f, arguments) : f.queue.push(arguments); };
      window._fbq = f; f.push = f; f.loaded = true; f.version = '2.0'; f.queue = [];
      const s = document.createElement('script'); s.async = true; s.src = 'https://connect.facebook.net/en_US/fbevents.js'; document.head.append(s);
      fbq('init', META_PIXEL_ID); fbq('track', 'PageView');
      // conta um "Contato" quando a pessoa clica em qualquer botão de WhatsApp
      addEventListener('click', e => { if (e.target.closest('a[href*="wa.me"]')) fbq('track', 'Contact'); });
    }
    if (GOOGLE_TAG_ID && !window.gtag) {
      window.dataLayer = window.dataLayer || [];
      window.gtag = function () { dataLayer.push(arguments); };
      gtag('js', new Date()); gtag('config', GOOGLE_TAG_ID);
      const s = document.createElement('script'); s.async = true; s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GOOGLE_TAG_ID; document.head.append(s);
      addEventListener('click', e => { if (e.target.closest('a[href*="wa.me"]')) gtag('event', 'contato_whatsapp'); });
    }
  };

  const aviso = document.createElement('div');
  aviso.className = 'cookies'; aviso.setAttribute('role', 'dialog'); aviso.setAttribute('aria-label', 'Aviso de cookies');
  aviso.innerHTML = '<p>Usamos cookies do Meta e do Google para medir nossos anúncios, só se você aceitar. <a href="/privacidade/">Saiba mais</a></p><div><button type="button" class="btn btn-linha btn-sm" data-c="nao">Recusar</button><button type="button" class="btn btn-sm" data-c="sim">Aceitar</button></div>';
  aviso.addEventListener('click', e => {
    const b = e.target.closest('button[data-c]'); if (!b) return;
    localStorage.setItem(CHAVE, b.dataset.c); aviso.remove();
    if (b.dataset.c === 'sim') carrega(); else location.reload();
  });
  const abre = () => { if (!aviso.isConnected) document.body.append(aviso); };

  // link "Cookies" no rodapé para mudar a escolha
  const rod = document.querySelector('.info ul:last-of-type, .doc-rod');
  if (rod) {
    const a = document.createElement('a'); a.href = '#'; a.textContent = 'Cookies';
    a.addEventListener('click', e => { e.preventDefault(); abre(); });
    if (rod.tagName === 'UL') { const li = document.createElement('li'); li.append(a); rod.append(li); } else rod.append(a);
  }

  const escolha = localStorage.getItem(CHAVE);
  if (escolha === 'sim') carrega(); else if (!escolha) abre();
})();
