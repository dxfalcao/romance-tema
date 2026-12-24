/* Romance Enxovais · script do tema Ipanema (Nuvemshop). Carregado pelo selo do rodape. */
(function () {
  var doc0 = document.documentElement;
 if (window.__romInit) return;
 window.__romInit = true;
  doc0.classList.add('rom-js');

 var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
 var doc = doc0;

 /* 1 · estado de rolagem do cabeçalho */
 var ticking = false;
 function onScroll() {
  if (ticking) return;
  ticking = true;
  window.requestAnimationFrame(function () {
   doc.classList.toggle('rom-scrolled', window.pageYOffset > 24);
   ticking = false;
  });
 }
 window.addEventListener('scroll', onScroll, { passive: true });
 onScroll();

 /* 2 · revelar ao rolar */
 var revelou = false;
 function reveal() {
  if (revelou) return;
  if (reduce || !('IntersectionObserver' in window)) return;
  var alvos = document.querySelectorAll(
   '.ns-section .heading-block, .section-featured-categories a,' +
   '.section-banners .media, .section-hero h1, .section-hero h2, .section-hero p,' +
   '.section-faq .accordion-item, .rom-manifesto, .rom-facts, .rom-lojas'
  );
  if (!alvos.length) return;
  revelou = true;

  var io = new IntersectionObserver(function (entradas) {
   entradas.forEach(function (e) {
    if (!e.isIntersecting) return;
    e.target.classList.add('rom-in');
    io.unobserve(e.target);
   });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });

  var grupo = null, i = 0;
  alvos.forEach(function (el) {
   if (el.classList.contains('rom-in')) return;
   var pai = el.parentNode;
   if (pai !== grupo) { grupo = pai; i = 0; }
   el.classList.add('rom-rv');
   el.style.transitionDelay = Math.min(i, 6) * 70 + 'ms';
   i++;
   io.observe(el);
  });
 }

 /* 3 · selo de origem na página de produto */
 var SELO_TITULO = 'escolhido por quem vive de enxoval desde 1994';
 var SELO_TEXTO  = 'Trabalhamos direto com os \u003Cb>fabricantes mais tradicionais\u003C/b> de cama, mesa e banho do país, e cada peça do catálogo passa pela curadoria da Romance Enxovais. Dúvida de medida, gramatura ou composição? Fale com a gente no WhatsApp — são \u003Cb>mais de 30 anos\u003C/b> de balcão, e a gente conhece de perto cada peça que está aqui.';
 /* oferta de frete: entra como faixa no topo do */
 var SELO_FRETE  = '';

 /* o simbolo grande, como string: entra no selo */
 var ESTRELA = '\u003Ci class="rom-star rom-star-lg" aria-hidden="true">\u003C/i>';

 function selo() {
  if (document.querySelector('.rom-origem')) return;
  if (!/\/produtos?\//.test(location.pathname)) return;

  var ancora =
   document.querySelector('.product-shipping-wrapper') ||
   document.querySelector('.product-payments-link') ||
   document.querySelector('.product-quantity-control') ||
   document.querySelector('.product-price') ||
   document.querySelector('.product-name');
  if (!ancora || !ancora.parentNode) return;

  var caixa = document.createElement('div');
  caixa.className = 'rom-origem';
  caixa.innerHTML =
   (SELO_FRETE ? '\u003Cp class="rom-origem-frete">' + SELO_FRETE + '\u003C/p>' : '') +
   ESTRELA +
   '\u003Cdiv>\u003Cp class="rom-origem-title">' + SELO_TITULO + '\u003C/p>' +
   '\u003Cp class="rom-origem-text">' + SELO_TEXTO + '\u003C/p>\u003C/div>';

  ancora.parentNode.insertBefore(caixa, ancora.nextSibling);
  doc.classList.add('rom-pdp');
 }

 /* 3.1 · lupa da tabela de medidas */
 function romLupa() {
  var desc = document.querySelector('.js-product-description');
  if (!desc || desc.getAttribute('data-rom-lupa')) return;
  var fotos = desc.querySelectorAll('img');
  if (!fotos.length) return;
  desc.setAttribute('data-rom-lupa', '1');

  var tela = document.createElement('div');
  tela.className = 'rom-lupa';
  tela.innerHTML = '\u003Cdiv class="rom-lupa-in">\u003Cimg alt="">\u003C/div>' +
   '\u003Cbutton type="button" class="rom-lupa-x">fechar ×\u003C/button>';
  document.body.appendChild(tela);
  var rola = tela.querySelector('.rom-lupa-in');
  var grande = tela.querySelector('img');
  var travaO = '', travaP = '';

  /* A lupa abre no DOBRO da largura da tela, lim */
  function medir() {
   if (!grande.naturalWidth) return;
   grande.style.width = Math.min(grande.naturalWidth, window.innerWidth * 2) + 'px';
   grande.style.height = 'auto';
  }
  grande.addEventListener('load', medir);
  window.addEventListener('resize', medir);

  /* Travar a pagina atras: sem isso, arrastar a  */
  function abrir(foto) {
   grande.src = foto.currentSrc || foto.src;
   grande.alt = foto.alt || '';
   var barra = window.innerWidth - doc.clientWidth;
   travaO = doc.style.overflow;
   travaP = doc.style.paddingRight;
   doc.style.overflow = 'hidden';
   if (barra > 0) doc.style.paddingRight = barra + 'px';
   tela.classList.add('on');
   medir();
   rola.scrollTop = 0;
   rola.scrollLeft = 0;
  }

  function fechar() {
   tela.classList.remove('on');
   doc.style.overflow = travaO;
   doc.style.paddingRight = travaP;
  }

  /* O fechar so pode acontecer em gesto DELIBERA */
  var px = 0, py = 0;
  tela.addEventListener('pointerdown', function (e) {
   px = e.clientX; py = e.clientY;
  });
  tela.addEventListener('pointerup', function (e) {
   if (Math.abs(e.clientX - px) > 10) return;
   if (Math.abs(e.clientY - py) > 10) return;
   if (e.target === grande) return;
   fechar();
  });
  document.addEventListener('keydown', function (e) {
   if (e.key === 'Escape') fechar();
  });

  /* forEach e nao um for: o validador do campo d */
  Array.prototype.forEach.call(fotos, function (foto) {
   foto.setAttribute('title', 'clique para ampliar');
   foto.addEventListener('click', function () { abrir(foto); });
  });
 }

 /* 4 · arrumar o bloco de selos dentro do rodap */
 function rodape() {
  var selos = document.querySelector('.rom-seals');
  if (!selos || selos.getAttribute('data-rom-ok')) return;
  var rod = document.querySelector('footer.section-footer') ||
       document.querySelector('#ns-section-footer');
  if (!rod) return;

  var conteudo = rod.querySelector('.footer-content');
  var faixa = selos.querySelector('.rom-band');
  var assinatura = selos.querySelector('.rom-signature');
  var legal = rod.querySelector('.footer-legal-container') ||
        rod.querySelector('.footer-secondary-info');

  if (conteudo && conteudo.firstChild) conteudo.insertBefore(selos, conteudo.firstChild);
  if (faixa) rod.insertBefore(faixa, rod.firstChild);
  if (assinatura && legal) legal.appendChild(assinatura);

  selos.setAttribute('data-rom-ok', '1');
 }

 /* 8 · codigo desta marca, vindo do EXTRA_JS */
 /* O LOGOTIPO no slot do manifesto, no lugar do */
 function romLogo() {
  var m = document.querySelector('.rom-manifesto-mark');
  if (!m || m.getAttribute('data-rom-logo')) return;
  m.setAttribute('data-rom-logo', '1');
  var o = document.querySelector('#ns-block-logo img.logo-img') ||
      document.querySelector('#logo img');
  if (!o) return;
  var i = document.createElement('img');
  i.src = o.currentSrc || o.src;
  var ss = o.getAttribute('srcset');
  if (ss) { i.srcset = ss; i.sizes = '190px'; }
  i.alt = o.alt || 'Romance Enxovais';
  i.decoding = 'async';
  m.innerHTML = '';
  m.appendChild(i);
  m.className += ' rom-mark-logo';
 }

 /* 9 · GALERIA POR COR (modelo Casa Bergan): os botoes de cor viram miniaturas de foto e a
    galeria mostra so as fotos da cor escolhida + as fotos gerais do produto.
    Agrupamento pela ORDEM das fotos: as fotos antes da 1a foto de variacao sao gerais; cada foto
    pertence a ultima variacao que apareceu antes dela (ex.: gerais, Azul 1-2-3, Bege 1-2-3...).
    So entra em produtos cujo grupo "Cor"/"Estampa" tem foto em TODAS as opcoes.
    Sem o sinal de menor no codigo: o validador do campo recusa. */
 function romGaleriaCor() {
  var box = document.querySelector('.js-product-detail[data-variants]');
  if (!box || box.getAttribute('data-rom-galeria')) return;
  var mainEl = box.querySelector('.js-product-slider');
  var thEl = box.querySelector('.js-product-slider-thumbs');
  if (!mainEl) return;
  /* o carrossel do tema pode ainda nao estar montado: tenta de novo (ate ~5s) */
  if (!mainEl.swiper) { romGaleriaCor.t = (romGaleriaCor.t || 0) + 1; if (romGaleriaCor.t !== 10) setTimeout(romGaleriaCor, 500); return; }
  var vs;
  try { vs = JSON.parse(box.getAttribute('data-variants')); } catch (e) { return; }
  var grupos = box.querySelectorAll('.js-product-variants-group');
  var gi = -1;
  [].forEach.call(grupos, function (g, i) {
   var l = g.querySelector('.form-label:not(.d-none)') || g.querySelector('.form-label');
   if (gi === -1 && l && /^\s*(cor|estampa)/i.test(l.textContent)) gi = i;
  });
  if (gi === -1) return;
  var opt = 'option' + gi;
  var fotoDe = {};
  vs.forEach(function (v) { if (v.image && v[opt] != null && !fotoDe[v[opt]]) fotoDe[v[opt]] = { id: String(v.image), url: v.image_url || '' }; });
  var botoes = grupos[gi].querySelectorAll('.js-variant-button');
  var completo = botoes.length > 1;
  [].forEach.call(botoes, function (b) { if (!fotoDe[b.getAttribute('data-option')]) completo = false; });
  if (!completo) return;

  var slides = [].slice.call(mainEl.querySelectorAll('.js-product-slide'));
  var thumbs = thEl ? [].slice.call(thEl.querySelectorAll('.swiper-slide')) : [];
  var dono = {};
  Object.keys(fotoDe).forEach(function (val) { dono[fotoDe[val].id] = val; });
  /* cada opcao precisa de foto PROPRIA (ex.: agua perfumada com todas as fragrancias na mesma foto fica com texto) */
  if (Object.keys(dono).length !== botoes.length) return;
  var gerais = [], porCor = {}, corAtual = null;
  var video = [];
  slides.forEach(function (s, k) {
   var id = s.getAttribute('data-image');
   var item = { s: s, t: thumbs[k] || null };
   /* o slide do video nao e' foto de cor nenhuma: fica sempre no fim da galeria */
   if (s.classList.contains('js-product-video-slide') || !id) { video.push(item); return; }
   if (dono[id]) corAtual = dono[id];
   if (corAtual) (porCor[corAtual] = porCor[corAtual] || []).push(item); else gerais.push(item);
  });
  gerais = gerais.concat(video);
  box.setAttribute('data-rom-galeria', '1');
  box.classList.add('rom-galeria-cor');

  /* botoes com foto */
  [].forEach.call(botoes, function (b) {
   var val = b.getAttribute('data-option'), f = fotoDe[val];
   var c = b.querySelector('.btn-variant-content');
   if (!c || !f.url) return;
   var im = document.createElement('img');
   im.src = (f.url.indexOf('//') === 0 ? 'https:' : '') + f.url.replace(/-\d+-\d+\.(webp|jpe?g|png)/, '-240-0.$1');
   im.alt = val; im.loading = 'lazy';
   c.innerHTML = ''; c.removeAttribute('style'); c.appendChild(im);
   b.classList.remove('btn-variant-color'); b.classList.add('rom-sw-foto');
  });

  var ms = mainEl.swiper, ts = thEl && thEl.swiper;
  function carregar(el) {
   if (!el) return;
   [].forEach.call(el.querySelectorAll('img[data-srcset], img[data-src]'), function (i) {
    if (i.getAttribute('data-srcset')) i.setAttribute('srcset', i.getAttribute('data-srcset'));
    if (i.getAttribute('data-src')) i.setAttribute('src', i.getAttribute('data-src'));
    i.classList.add('swiper-lazy-loaded'); i.classList.remove('swiper-lazy');
   });
  }
  function marcar(k) {
   if (!thEl) return;
   [].forEach.call(thEl.querySelectorAll('.js-product-thumb'), function (a, j) { a.classList.toggle('selected', j === k); });
  }
  function mostrar(cor) {
   var itens = (porCor[cor] || []).concat(gerais);
   ms.removeAllSlides();
   ms.appendSlide(itens.map(function (i) { return i.s; }));
   if (ts) {
    ts.removeAllSlides();
    ts.appendSlide(itens.filter(function (i) { return i.t; }).map(function (i) { return i.t; }));
    ts.update(); ts.slideTo(0, 0);
   }
   ms.update(); ms.slideTo(0, 0);
   carregar(mainEl); carregar(thEl);
   [].forEach.call(thEl ? thEl.querySelectorAll('.js-product-thumb') : [], function (a, j) { a.setAttribute('data-thumb-loop', j); });
   marcar(0);
  }
  /* clique na miniatura: navega dentro da galeria filtrada (o do tema usaria a posicao antiga) */
  if (thEl) thEl.addEventListener('click', function (e) {
   var a = e.target.closest && e.target.closest('.js-product-thumb');
   if (!a) return;
   e.preventDefault(); e.stopPropagation();
   var k = [].indexOf.call(thEl.querySelectorAll('.js-product-thumb'), a);
   ms.slideTo(k); marcar(k);
  }, true);
  ms.on('slideChange', function () { marcar(ms.activeIndex); });
  /* troca de cor: depois do tema reagir, remonta a galeria da cor escolhida */
  function aplicar() {
   setTimeout(function () {
    var b = grupos[gi].querySelector('.js-variant-button.selected');
    if (b) mostrar(b.getAttribute('data-option'));
   }, 80);
  }
  grupos[gi].addEventListener('click', function (e) { if (e.target.closest && e.target.closest('.js-variant-button')) aplicar(); });
  var sel = grupos[gi].querySelector('select');
  if (sel) sel.addEventListener('change', aplicar);
  aplicar();
 }

 /* 10 · MINIATURAS DE COR NO CARD (modelo Casa Bergan): troca a bolinha "+N" do card por uma
    fileira com a foto de cada cor. Mouse em cima (ou toque, no celular) troca a foto do card;
    tirar o mouse volta a original. So entra se cada cor tiver foto PROPRIA. Roda tambem nos
    cards que chegam depois (rolagem infinita, vitrines). Sem o sinal de menor no codigo. */
 function romCardsCor() {
  function tam(url, t) { return (url.indexOf('//') === 0 ? 'https:' : '') + url.replace(/-\d+-\d+\.(webp|jpe?g|png)/, '-' + t + (t === 1024 ? '-1024' : '-0') + '.$1'); }
  function processa(card) {
   if (card.getAttribute('data-rom-cards')) return;
   card.setAttribute('data-rom-cards', '1');
   var vs;
   try { vs = JSON.parse(card.getAttribute('data-variants') || '[]'); } catch (e) { return; }
   var cont = card.querySelector('.product-item-colors-container');
   var bloco = cont && cont.querySelector('.product-item-colors-variation');
   if (!bloco || !vs.length) return;
   var opt = 'option' + (bloco.getAttribute('data-option') || '0');
   var cores = [], fotoDe = {}, temEstoque = {}, fotos = {};
   vs.forEach(function (v) {
    var val = v[opt]; if (val == null) return;
    if (!(val in fotoDe)) { cores.push(val); fotoDe[val] = v.image_url || ''; }
    if (v.available) temEstoque[val] = true;
    if (v.image) fotos[v.image] = 1;
   });
   if (cores.length === 0 || cores.length === 1 || !cores.every(function (c) { return fotoDe[c]; })) return;
   if (Object.keys(fotos).length !== cores.length) return;
   var img = card.querySelector('.product-item-image-featured');
   if (!img) return;
   var orig = { src: img.getAttribute('src'), srcset: img.getAttribute('srcset') };
   function trocar(url) {
    img.setAttribute('srcset', [240, 320, 480, 640, 1024].map(function (t) { return tam(url, t) + ' ' + t + 'w'; }).join(', '));
    img.setAttribute('src', tam(url, 480));
    card.classList.add('rom-card-trocou');
   }
   function voltar() {
    if (orig.srcset) img.setAttribute('srcset', orig.srcset);
    if (orig.src) img.setAttribute('src', orig.src);
    card.classList.remove('rom-card-trocou');
    [].forEach.call(fila.children, function (s) { s.classList.remove('ativa'); });
   }
   var fila = document.createElement('div');
   fila.className = 'rom-card-cores';
   cores.forEach(function (c) {
    var s = document.createElement('span');
    s.className = 'rom-card-cor' + (temEstoque[c] ? '' : ' esgotada');
    s.title = c;
    var i = document.createElement('img');
    i.src = tam(fotoDe[c], 100); i.alt = c; i.loading = 'lazy';
    s.appendChild(i);
    s.addEventListener('mouseenter', function () { trocar(fotoDe[c]); });
    s.addEventListener('click', function (e) {
     if (window.matchMedia && window.matchMedia('(hover: none)').matches) {
      e.preventDefault(); e.stopPropagation();
      [].forEach.call(fila.children, function (x) { x.classList.toggle('ativa', x === s); });
      trocar(fotoDe[c]);
     }
    });
    fila.appendChild(s);
   });
   fila.addEventListener('mouseleave', voltar);
   cont.innerHTML = '';
   cont.appendChild(fila);
   card.classList.add('rom-card-com-cores');
  }
  function varrer() { [].forEach.call(document.querySelectorAll('.js-item-product[data-variants]'), processa); }
  varrer();
  if (!window.__romCardsObs) {
   var espera;
   window.__romCardsObs = new MutationObserver(function () { clearTimeout(espera); espera = setTimeout(varrer, 300); });
   window.__romCardsObs.observe(document.body, { childList: true, subtree: true });
  }
 }

 /* 11 · COMPLETE O CONJUNTO: a secao "para comprar com esse produto" (produtos complementares)
    era um carrossel de 4 por vez; com poucos itens eles ficavam pequenos e sobrava espaco.
    De 1 a 4 itens, desliga o carrossel e a secao vira grade na largura toda (1-2 itens: cards
    deitados, foto a esquerda). 5 ou mais: mantem o carrossel. O visual fica no tema.css. */
 function romConjunto() {
  var sec = document.getElementById('ns-section-complementary_products');
  if (!sec || sec.getAttribute('data-rom-conj')) return;
  var cont = sec.querySelector('.js-recommendations-swiper') || sec.querySelector('.swiper-container');
  var n = cont ? cont.querySelectorAll('.js-item-product').length : 0;
  romConjunto.t = (romConjunto.t || 0) + 1;
  if (!cont || !n || !cont.swiper) { if (romConjunto.t !== 20) setTimeout(romConjunto, 500); return; }
  sec.setAttribute('data-rom-conj', '1');
  if (n > 4) return;
  cont.swiper.destroy(true, true);
  sec.classList.add('rom-conjunto', 'rom-conjunto-' + n);
 }

 /* 12 · LEVE JUNTO: produtos complementares escolhidos por regra (mesma linha e tamanho, protetor de
    colchao/travesseiro, fronha para lencol...), gerados no Pedidos (scripts/complementares) e publicados
    em leve-junto/<id>.json neste repositorio. Pagina de produto: preenche a secao "para comprar com esse
    produto" quando o painel nao tem complementares cadastrados. Painel do carrinho: ate 3 sugestoes para
    os itens que estao nele. Sem arquivo para o produto = nada aparece. */
 var LJ_BASE = 'https://dxfalcao.github.io/romance-tema/leve-junto/';
 var ljCache = {}, ljHandles = null;
 function ljEsc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
 function ljBuscar(id) {
  if (!id) return Promise.resolve(null);
  if (!ljCache[id]) {
   ljCache[id] = fetch(LJ_BASE + id + '.json').then(function (r) { return r.ok ? r.json() : null; }).catch(function () { return null; });
  }
  return ljCache[id];
 }
 function ljMedir(acao, origem, c) {   // GA4: evento leve_junto (acao: ver | clique) + select_item/view_item_list
  try {
   var g = window.gtag || function () { (window.dataLayer = window.dataLayer || []).push(arguments); };
   var itens = (c.length ? c : [c]).map(function (x) { return { item_id: String(x.id), item_name: x.n, item_list_name: 'Leve junto · ' + origem }; });
   g('event', 'leve_junto', { acao: acao, origem: origem, item_id: itens[0].item_id, item_name: itens[0].item_name, itens: itens.length });
   g('event', acao === 'clique' ? 'select_item' : 'view_item_list', { item_list_id: 'leve_junto_' + origem, item_list_name: 'Leve junto · ' + origem, items: itens });
  } catch (e) {}
 }
 function ljClique(e) {
  var a = e.target.closest ? e.target.closest('.rom-lj-card') : null;
  if (!a || !a.getAttribute('data-lj')) return;
  var d = a.getAttribute('data-lj').split('|');
  var add = e.target.closest('.rom-lj-add');
  if (add) { e.preventDefault(); e.stopPropagation(); ljAdicionar(add); }
  ljMedir(add ? 'adicionar' : 'clique', d[0], { id: d[1], n: d[2] });
 }
 function ljCard(c, origem) {
  var foto = c.f.indexOf('//') === 0 ? 'https:' + c.f : c.f;
  var marca = ljEsc((origem || 'produto') + '|' + c.id + '|' + c.n);
  // c.v = id da unica variante: da' para adicionar direto. Com cor ou tamanho, a pessoa escolhe na pagina do produto.
  var cta = c.v
   ? '<button type="button" class="rom-lj-add" data-lj-add="' + ljEsc(c.id + '|' + c.v + '|' + c.n + '|' + (c.p || '') + '|' + foto) + '">adicionar ao carrinho</button>'
   : '<a class="rom-lj-cta" href="' + ljEsc(c.u) + '">escolher cor ou tamanho</a>';
  return '<div class="rom-lj-card" data-lj="' + marca + '">' +
   '<a class="rom-lj-link" href="' + ljEsc(c.u) + '">' +
   '<span class="rom-lj-foto"><img src="' + ljEsc(foto) + '" alt="" loading="lazy" width="480" height="480"></span>' +
   '<span class="rom-lj-info"><span class="rom-lj-nome">' + ljEsc(c.n) + '</span>' +
   (c.p ? '<span class="rom-lj-preco">' + ljEsc(c.p) + '</span>' : '') + '</span></a>' +
   '<span class="rom-lj-acao">' + cta + '</span></div>';
 }
 /* adicionar direto: monta um formulario igual ao da ficha e aciona o botao, para o proprio tema
    fazer o ajax, atualizar o carrinho e mostrar o aviso "adicionado". */
 function ljAdicionar(btn) {
  var d = btn.getAttribute('data-lj-add').split('|');
  var box = document.getElementById('rom-lj-form');
  if (!box) {
   box = document.createElement('div');
   box.id = 'rom-lj-form';
   box.className = 'js-product-container';
   box.style.display = 'none';
   document.body.appendChild(box);
  }
  box.setAttribute('data-add-to-cart-text', 'Adicionado ao carrinho!');
  box.innerHTML = '<form class="js-product-form" method="post" action="/comprar/">' +
   '<input type="hidden" name="add_to_cart" value="' + ljEsc(d[0]) + '">' +
   '<input type="hidden" name="variant_id" value="' + ljEsc(d[1]) + '">' +
   '<input type="hidden" name="quantity" value="1" class="js-quantity-input">' +
   '<span class="js-product-name">' + ljEsc(d[2]) + '</span><span class="js-price-display">' + ljEsc(d[3]) + '</span>' +
   '<img class="js-product-slide-img" alt="" srcset="' + ljEsc(d[4]) + ' 480w" src="' + ljEsc(d[4]) + '">' +
   '<input type="submit" class="js-addtocart" value="Comprar" data-adding-text="Adicionando..." data-no-stock-text="Não há mais estoque deste produto." data-editable-ajax-cart="false">' +
   '</form>';
  btn.classList.add('rom-lj-add-ok');
  btn.textContent = 'adicionado';
  setTimeout(function () { btn.classList.remove('rom-lj-add-ok'); btn.textContent = 'adicionar ao carrinho'; }, 4000);
  box.querySelector('.js-addtocart').click();
 }
 function ljProduto() {
  var sec = document.getElementById('ns-section-complementary_products');
  if (!sec || sec.getAttribute('data-rom-lj')) return;
  if (sec.querySelector('.js-product-recommendations, .js-item-product')) return; // o painel ja tem complementares nativos
  var inp = document.querySelector('#product_form input[name="add_to_cart"]');
  var id = inp ? inp.value : (window.LS && LS.product && LS.product.id);
  if (!id) return;
  sec.setAttribute('data-rom-lj', '1');
  ljBuscar(id).then(function (lista) {
   if (!lista || !lista.length) return;
   var div = document.createElement('div');
   div.className = 'rom-lj rom-lj-' + lista.length;
   div.innerHTML = '<div class="rom-lj-cabeca"><p class="rom-kicker">leve junto</p>' +
    '<h2 class="rom-lj-titulo">Combina com este produto</h2></div>' +
    '<div class="rom-lj-grid">' + lista.map(function (c) { return ljCard(c, 'produto'); }).join('') + '</div>';
   sec.appendChild(div);
   ljMedir('ver', 'produto', lista);
  });
 }
 function ljIdsDoCarrinho(lista) {
  var ids = [];
  function add(id) { id = Number(id); if (id && ids.indexOf(id) < 0) ids.push(id); }
  try { (window.LS && LS.cart && LS.cart.items || []).forEach(function (it) { add(it.product_id || (it.product && it.product.id)); }); } catch (e) {}
  if (ids.length) return Promise.resolve(ids);
  var handles = [];
  [].forEach.call(lista.querySelectorAll('a[href*="/produtos/"]'), function (a) {
   var m = a.getAttribute('href').match(/\/produtos\/([^\/?#]+)/);
   if (m && handles.indexOf(m[1]) < 0) handles.push(m[1]);
  });
  if (!handles.length) return Promise.resolve([]);
  if (!ljHandles) ljHandles = fetch(LJ_BASE + 'handles.json').then(function (r) { return r.ok ? r.json() : {}; }).catch(function () { return {}; });
  return ljHandles.then(function (mapa) { handles.forEach(function (h) { add(mapa[h]); }); return ids; });
 }
 function ljCarrinho() {
  var modal = document.getElementById('modal-cart');
  var lista = modal && modal.querySelector('.js-ajax-cart-list');
  if (!lista) return;
  ljIdsDoCarrinho(lista).then(function (ids) {
   var chave = ids.join(',');
   if (modal.getAttribute('data-rom-lj') === chave) return;
   modal.setAttribute('data-rom-lj', chave);
   var caixa = modal.querySelector('.rom-lj-cart');
   if (!ids.length) { if (caixa) caixa.remove(); return; }
   Promise.all(ids.slice(0, 6).map(ljBuscar)).then(function (listas) {
    var vistos = {}, cards = [];
    ids.forEach(function (i) { vistos[i] = 1; });
    for (var k = 0; k < 3 && cards.length < 3; k++) {           // rodizio: 1a sugestao de cada item, depois a 2a...
     listas.forEach(function (l) {
      var c = l && l[k];
      if (c && !vistos[c.id] && cards.length < 3) { vistos[c.id] = 1; cards.push(c); }
     });
    }
    if (!cards.length) { if (caixa) caixa.remove(); return; }
    if (!caixa) {
     caixa = document.createElement('div');
     caixa.className = 'rom-lj-cart';
     lista.parentNode.insertBefore(caixa, lista.nextSibling);
    }
    caixa.innerHTML = '<p class="rom-lj-cart-titulo">Leve junto</p>' + cards.map(function (c) { return ljCard(c, 'carrinho'); }).join('');
    ljMedir('ver', 'carrinho', cards);
   });
  });
 }
 var ljUltimo = null;                 // ultimo produto enviado ao carrinho (formulario da ficha ou da compra rapida)
 function ljAviso() {
  var cx = document.querySelector('.js-notification-cart');
  var not = cx && cx.querySelector('.notification');
  if (!not) return;
  var visivel = cx.style.display !== 'none' && !cx.classList.contains('notification-hidden');
  var caixa = not.querySelector('.rom-lj-aviso');
  if (!visivel) { if (caixa) caixa.remove(); cx.removeAttribute('data-rom-lj'); return; }
  if (!ljUltimo || cx.getAttribute('data-rom-lj') === String(ljUltimo)) return;
  cx.setAttribute('data-rom-lj', String(ljUltimo));
  var id = ljUltimo;
  ljBuscar(id).then(function (lista) {
   if (!lista || !lista.length || cx.getAttribute('data-rom-lj') !== String(id)) return;
   var noCarrinho = {};
   try { (LS.cart.items || []).forEach(function (it) { noCarrinho[it.product_id || (it.product && it.product.id)] = 1; }); } catch (e) {}
   var cards = lista.filter(function (c) { return !noCarrinho[c.id]; }).slice(0, 2);
   if (!cards.length) return;
   caixa = not.querySelector('.rom-lj-aviso');
   if (!caixa) { caixa = document.createElement('div'); caixa.className = 'rom-lj-cart rom-lj-aviso'; not.appendChild(caixa); }
   caixa.innerHTML = '<p class="rom-lj-cart-titulo">Leve junto</p>' + cards.map(function (c) { return ljCard(c, 'aviso'); }).join('');
   ljMedir('ver', 'aviso', cards);
  });
 }
 function romLeveJunto() {
  ljProduto();
  ljCarrinho();
  ljAviso();
  if (romLeveJunto.ok) return;
  romLeveJunto.ok = true;
  var t;
  function depois() { clearTimeout(t); t = setTimeout(ljCarrinho, 350); }
  ['cart.updated', 'cart.loaded', 'cart.item.added', 'cart.item.removed'].forEach(function (ev) {
   window.addEventListener(ev, depois); document.addEventListener(ev, depois);
  });
  var lista = document.querySelector('#modal-cart .js-ajax-cart-list');
  if (lista && window.MutationObserver) new MutationObserver(depois).observe(lista, { childList: true, subtree: true });
  function ljLembrar(e) {               // o tema adiciona por ajax; o formulario (ficha ou compra rapida) diz qual produto foi
   var f = e.target && e.target.closest ? e.target.closest('.js-product-form') : null;
   var inp = f && f.querySelector('input[name="add_to_cart"]');
   if (inp && inp.value) ljUltimo = Number(inp.value);
  }
  document.addEventListener('submit', ljLembrar, true);
  document.addEventListener('click', function (e) { ljLembrar(e); ljClique(e); }, true);
  var cx = document.querySelector('.js-notification-cart');
  if (cx && window.MutationObserver) new MutationObserver(ljAviso).observe(cx, { attributes: true, attributeFilter: ['class', 'style'] });
 }

 /* NOSSAS LOJAS: injeta os cartoes das 2 lojas fisicas antes da assinatura do rodape
    e um JSON-LD (schema.org) dizendo ao Google que o site pertence a operacao com 2 lojas. */
 function romLojas() {
  // a rodape() move a assinatura p/ a area legal; os cartoes entram no fim do .rom-seals, apos a faixa de vantagens
  var alvo = document.querySelector('.rom-seals');
  if (!alvo || document.querySelector('.rom-lojas')) return;
  var LOJAS = [
   { nome: 'Brás — a matriz, desde 1994', rua: 'Rua Oriente, 386 · Brás', cid: 'São Paulo/SP · CEP 03016-000',
     hor: ['Segunda a sexta · 8h às 17h', 'Sábado · 8h às 15h30'],
     tel: '(11) 2693-1297', telHref: '+551126931297', wa: '5511998492004', waFmt: '(11) 99849-2004',
     maps: 'Romance Enxovais, Rua Oriente, 386 - Brás, São Paulo - SP, 03016-000' },
   { nome: 'Moema', rua: 'Avenida Bem-te-vi, 111 · Moema', cid: 'São Paulo/SP · CEP 04524-030',
     hor: ['Segunda a sábado · 10h às 19h'],
     tel: '(11) 5093-8791', telHref: '+551150938791', wa: '5511991123511', waFmt: '(11) 99112-3511',
     maps: 'Romance Enxovais, Avenida Bem-te-vi, 111 - Moema, São Paulo - SP, 04524-030' }
  ];
  var div = document.createElement('div');
  div.className = 'rom-lojas';
  var h = '<p class="rom-kicker">nossas lojas · endereços e horários</p><div class="rom-lojas-grid">';
  LOJAS.forEach(function (L) {
   h += '<div class="rom-loja"><b>' + L.nome + '</b>' +
    '<p>' + L.rua + '<br>' + L.cid + '</p>' +
    L.hor.map(function (x) { return '<p class="rom-loja-hor">' + x + '</p>'; }).join('') +
    '<div class="rom-loja-acoes">' +
    '<a href="https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(L.maps) + '" target="_blank" rel="noopener">como chegar</a>' +
    '<a href="tel:' + L.telHref + '">' + L.tel + '</a>' +
    '<a href="https://wa.me/' + L.wa + '" target="_blank" rel="noopener">WhatsApp ' + L.waFmt + '</a>' +
    '</div></div>';
  });
  div.innerHTML = h + '</div>';
  alvo.appendChild(div);

  var ld = {
   '@context': 'https://schema.org',
   '@graph': [
    { '@type': 'Organization', '@id': 'https://www.romanceenxovais.com.br/#org', name: 'Romance Enxovais',
      legalName: 'Romance Enxovais Cama Mesa e Banho Ltda', url: 'https://www.romanceenxovais.com.br/',
      foundingDate: '1994', email: 'contato@romanceenxovais.com.br', telephone: '+5511998492004' },
    { '@type': 'HomeGoodsStore', name: 'Romance Enxovais - Brás', branchOf: { '@id': 'https://www.romanceenxovais.com.br/#org' },
      url: 'https://www.romanceenxovais.com.br/', telephone: '+551126931297',
      address: { '@type': 'PostalAddress', streetAddress: 'Rua Oriente, 386', addressLocality: 'São Paulo', addressRegion: 'SP', postalCode: '03016-000', addressCountry: 'BR' },
      openingHoursSpecification: [
       { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '08:00', closes: '17:00' },
       { '@type': 'OpeningHoursSpecification', dayOfWeek: 'Saturday', opens: '08:00', closes: '15:30' }
      ] },
    { '@type': 'HomeGoodsStore', name: 'Romance Enxovais - Moema', branchOf: { '@id': 'https://www.romanceenxovais.com.br/#org' },
      url: 'https://www.romanceenxovais.com.br/', telephone: '+551150938791',
      address: { '@type': 'PostalAddress', streetAddress: 'Avenida Bem-te-vi, 111', addressLocality: 'São Paulo', addressRegion: 'SP', postalCode: '04524-030', addressCountry: 'BR' },
      openingHoursSpecification: [
       { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'], opens: '10:00', closes: '19:00' }
      ] }
   ]
  };
  var s = document.createElement('script');
  s.type = 'application/ld+json';
  s.text = JSON.stringify(ld);
  document.head.appendChild(s);
 }

 /* DESCONTO A VISTA: troca "com Boleto" por "no Pix" (mesmo desconto; Pix vende mais).
    Reaplica quando a Nuvemshop reescreve o rotulo (troca de variacao, rolagem infinita, compra rapida). */
 function romPix() {
  function trocar() {
   [].forEach.call(document.querySelectorAll('.payment-discount-price-product-container'), function (c) {
    var nome = c.querySelector('.js-payment-discount-name-product');
    if (!nome) return;
    var com = nome.previousElementSibling;
    if (/boleto/i.test(nome.textContent)) nome.textContent = 'Pix';
    if (com && !com.className && /^\s*com\s*$/i.test(com.textContent)) com.textContent = 'no';
    nome.setAttribute('data-rom-pix', '1');
    if (com && !com.className) com.setAttribute('data-rom-pix', '1');
   });
  }
  trocar();
  if (romPix.obs) return;
  var espera = null;
  romPix.obs = new MutationObserver(function () { clearTimeout(espera); espera = setTimeout(trocar, 60); });
  romPix.obs.observe(document.body, { childList: true, subtree: true, characterData: true });
 }

 function romExtra() {
  romLogo();
  romGaleriaCor();
  romCardsCor();
  romConjunto();
 }

 function iniciar() {
  try { rodape(); } catch (e) {}
  try { romLojas(); } catch (e) {}
  try { romPix(); } catch (e) {}
  try { romLeveJunto(); } catch (e) {}
  try { selo(); } catch (e) {}
  try { romLupa(); } catch (e) {}
  try { reveal(); } catch (e) {}

  try { if (typeof romExtra === 'function') romExtra(); } catch (e) {}

 }

 if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', iniciar);
 } else {
  iniciar();
 }
 window.setTimeout(iniciar, 1400);
})();
