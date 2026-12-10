/* ══════════════════════════════════════════════
 * LOS 400 ERRORES · ENTRADAS
 * Los botones de compra apuntan a "#entradas": este script abre la ventana con las tres
 * entradas, cada una con su link de pago de Mercado Pago.
 * Para cambiar precios o links, edita la lista ENTRADAS.
 * ══════════════════════════════════════════════ */
(function () {
  var ENTRADAS = [
    { tipo: 'funcion', nombre: 'Una función',      dura: '2 horas',       precio: 2990, link: 'https://mpago.la/2cPVAzT', nota: 'Precio de estreno · hasta el 31 de enero', hasta: '2027-02-01T00:00:00-03:00' },
    { tipo: '48h',     nombre: '48 horas conmigo', dura: '2 días',        precio: 4990, link: 'https://mpago.la/1c8t72o', destacada: true },
    { tipo: 'siempre', nombre: 'Quedarme contigo', dura: 'Para siempre',  precio: 7990, link: 'https://mpago.la/1xoEBnX' }
  ];

  // Fin del precio de estreno: desde el 1 de febrero la función desaparece sola
  // y los "desde $2.990" de la web pasan a "desde $4.990". (Desactiva también su link en Mercado Pago.)
  ENTRADAS = ENTRADAS.filter(function (e) { return !e.hasta || Date.now() < Date.parse(e.hasta); });
  if (ENTRADAS[0].precio !== 2990) {
    var precioMin = '$' + String(ENTRADAS[0].precio).replace(/\B(?=(\d{3})+$)/, '.');
    var cambiar = function () {
      var w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT), n;
      while ((n = w.nextNode())) if (n.nodeValue.indexOf('$2.990') > -1) n.nodeValue = n.nodeValue.split('$2.990').join(precioMin);
    };
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', cambiar); else cambiar();
  }

  var css = '' +
    '#entradas-ov{position:fixed;inset:0;z-index:9000;background:rgba(0,0,0,.88);display:flex;align-items:center;justify-content:center;padding:16px;overflow-y:auto;font-family:"Share Tech Mono",monospace;color:#F5F0E8}' +
    '#entradas-ov[hidden]{display:none}' +
    '.en-caja{width:100%;max-width:980px;background:#000;border:1px solid #2a2a2a;padding:clamp(1.6rem,4vw,2.8rem);position:relative;margin:auto}' +
    '.en-cerrar{position:absolute;top:.8rem;right:1rem;background:none;border:none;color:#F5F0E8;opacity:.6;font-family:inherit;font-size:.72rem;letter-spacing:.14em;cursor:pointer}' +
    '.en-cerrar:hover{opacity:1}' +
    '.en-eyebrow{font-size:.7rem;letter-spacing:.3em;text-transform:uppercase;color:#FFEC00}' +
    '.en-titulo{font-family:"Bebas Neue",sans-serif;font-weight:400;font-size:clamp(2.4rem,6vw,4rem);line-height:.9;text-transform:uppercase;margin:.6rem 0 1.6rem}' +
    '.en-grid{display:grid;grid-template-columns:repeat(' + ENTRADAS.length + ',1fr);gap:1rem}' +
    '.en-op{position:relative;border:1px solid #333;padding:1.6rem 1.2rem 1.3rem;display:flex;flex-direction:column;gap:.5rem}' +
    '.en-op.dest{border:2px solid #FFEC00}' +
    '.en-sello{position:absolute;top:-.7rem;left:1rem;background:#FFEC00;color:#000;font-size:.6rem;letter-spacing:.22em;text-transform:uppercase;padding:.2rem .6rem}' +
    '.en-nombre{font-family:"Bebas Neue",sans-serif;font-size:clamp(1.6rem,2.6vw,2.1rem);line-height:1;letter-spacing:.02em}' +
    '.en-dura{font-size:.72rem;letter-spacing:.2em;text-transform:uppercase;opacity:.65}' +
    '.en-precio{font-family:"Bebas Neue",sans-serif;font-size:clamp(2.6rem,4.6vw,3.4rem);line-height:1;color:#FFEC00;margin:.4rem 0 .6rem}' +
    '.en-nota{display:block;font-family:"Share Tech Mono",monospace;font-size:.6rem;letter-spacing:.2em;text-transform:uppercase;color:#C93F63;margin-top:.35rem}' +
    '.en-btn{display:block;text-align:center;font-family:"Bebas Neue",sans-serif;font-size:1.25rem;letter-spacing:.08em;text-decoration:none;background:#F5F0E8;color:#000;padding:.65rem 1rem;margin-top:auto}' +
    '.en-op.dest .en-btn{background:#FFEC00;box-shadow:5px 5px 0 #C93F63}' +
    '.en-btn:hover{background:#00FF41}' +
    '.en-pie{margin-top:1.6rem;font-size:.74rem;line-height:1.8;opacity:.75}' +
    '.en-pie strong{color:#C93F63;font-weight:400}' +
    '@media(max-width:720px){.en-grid{grid-template-columns:1fr}.en-op.dest{order:-1}.en-caja{padding-top:2.8rem}}';

  function precio(n) { return '$' + String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.'); }
  function track(ev, p) { window.dataLayer = window.dataLayer || []; window.dataLayer.push(Object.assign({ event: ev }, p || {})); }

  var ov, desde = '';
  function crear() {
    var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
    ov = document.createElement('div'); ov.id = 'entradas-ov'; ov.hidden = true;
    ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-modal', 'true'); ov.setAttribute('aria-label', 'Elige tu entrada');
    ov.innerHTML = '<div class="en-caja">' +
      '<button class="en-cerrar" type="button" aria-label="Cerrar">✕ CERRAR</button>' +
      '<p class="en-eyebrow">LOS 400 ERRORES · 77 minutos</p>' +
      '<h2 class="en-titulo">Elige tu entrada.</h2>' +
      '<div class="en-grid">' + ENTRADAS.map(function (e) {
        return '<div class="en-op' + (e.destacada ? ' dest' : '') + '">' +
          (e.destacada ? '<span class="en-sello">La recomendada</span>' : '') +
          '<span class="en-nombre">' + e.nombre + '</span>' +
          '<span class="en-dura">' + e.dura + '</span>' +
          '<span class="en-precio">' + precio(e.precio) + (e.nota ? '<small class="en-nota">' + e.nota + '</small>' : '') + '</span>' +
          '<a class="en-btn" href="' + e.link + '" target="_blank" rel="noopener" data-entrada="' + e.tipo + '" data-valor="' + e.precio + '">&#9654;&#xFE0E; Pagar</a>' +
          '</div>';
      }).join('') + '</div>' +
      '<p class="en-pie">Pagas en pesos con Mercado Pago: tarjeta de débito, crédito o tu cuenta. Tu llave llega a tu correo al minuto, y con ella entras a la sala. El tiempo corre desde que abres la sala, no desde que pagas.<br>' +
      'Si encuentras una película igual, <strong>te devolvemos tu dinero.</strong> Y si por algo no puedes verla, también.</p>' +
      '</div>';
    document.body.appendChild(ov);
    ov.addEventListener('click', function (e) {
      if (e.target === ov || e.target.closest('.en-cerrar')) { cerrar(); return; }
      var b = e.target.closest('[data-entrada]');
      if (b) {
        var v = Number(b.dataset.valor);
        track('entrada_elegida', { tipo: b.dataset.entrada, valor: v, desde: desde });
        try { fbq('track', 'InitiateCheckout', { value: v, currency: 'CLP', content_name: b.dataset.entrada }); } catch (_) {}
      }
    });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !ov.hidden) cerrar(); });
  }
  function abrir(origen) {
    if (!ov) crear();
    desde = origen || '';
    ov.hidden = false; document.body.style.overflow = 'hidden';
    track('entradas_abrir', { desde: desde });
  }
  function cerrar() { ov.hidden = true; document.body.style.overflow = ''; if (location.hash === '#entradas') history.replaceState(null, '', location.pathname + location.search); }

  document.addEventListener('click', function (e) {
    var a = e.target.closest('a[href$="#entradas"]');
    if (!a) return;
    e.preventDefault();
    abrir(a.dataset.cta || 'link');
  });
  window.abrirEntradas = abrir;
  if (location.hash === '#entradas') {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { abrir('url'); });
    else abrir('url');
  }
})();
