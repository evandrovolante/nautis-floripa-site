/* Nautis Floripa — site. Navegação por hash (#/...), sem framework e sem etapa de build.
 * Conteúdo: js/data.js · Contatos e links: js/config.js · Ícones do app: js/icons.js */
(() => {
'use strict';
const C = window.NAUTIS_CONFIG, D = window.NAUTIS_DATA;
I.chat = sv('<path d="M20.5 11.6a8.4 8.4 0 0 1-12.4 7.4L3.5 20.5l1.6-4.4a8.4 8.4 0 1 1 15.4-4.5z"/><path d="M8.5 10.5h7M8.5 13.5h4.5"/>');
I.grid = sv('<rect x="3.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="13.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="3.5" y="13.5" width="7" height="7" rx="1.5"/><rect x="13.5" y="13.5" width="7" height="7" rx="1.5"/>');

/* ---------- utilidades ---------- */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
const norm = s => String(s ?? '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
const icon = (n, cls = '') => (I[n] || I.pin).replace('<svg', `<svg class="ic ${cls}"`);
const plural = (n, a, b) => `${n} ${n === 1 ? a : b}`;
const foto = (k, sm) => k ? `assets/fotos/${sm ? 'sm/' : ''}${k}.jpg` : '';
const img = (k, alt = '', sm = true, cls = '', eager = false) => k
  ? `<img class="${cls}" src="${foto(k, sm)}" alt="${esc(alt)}" ${eager ? '' : 'loading="lazy"'} decoding="async">`
  : `<span class="img-ph ${cls}">${icon('image')}</span>`;

/* ---------- dados ---------- */
const TYPES = {
  lugar:       {col: 'lugares',      nome: 'Lugar',             plural: 'Lugares',            icone: 'pin',    lista: 'lugares'},
  experiencia: {col: 'experiencias', nome: 'Experiência',       plural: 'Experiências',       icone: 'sail',   lista: 'experiencias'},
  roteiro:     {col: 'roteiros',     nome: 'Roteiro',           plural: 'Roteiros',           icone: 'route',  lista: 'roteiros'},
  embarque:    {col: 'embarques',    nome: 'Ponto de embarque', plural: 'Pontos de embarque', icone: 'anchor', lista: 'embarques'},
};
const ORDER = ['lugar', 'experiencia', 'roteiro', 'embarque'];
const idx = {};
for (const t of ORDER) idx[t] = new Map(D[TYPES[t].col].map(x => [x.id, x]));
const REG = new Map(D.regioes.map(r => [r.id, r]));
const INT = new Map(D.interesses.map(i => [i.id, i]));
const OPS = new Map((D.operadores || []).map(o => [o.id, o]));
const get = (t, id) => idx[t] && idx[t].get(id);
const regionsOf = (t, x) => t === 'experiencia' ? (x.regioes || []) : [x.regiao].filter(Boolean);
const interestsOf = x => x.interesses || [];
const regionName = id => (REG.get(id) || {}).nome || '';
function coordsOf(t, x) {
  if (x.lat != null && x.lng != null && x.lat !== '') return {lat: +x.lat, lng: +x.lng};
  const p = t === 'experiencia' ? get('lugar', (x.lugares || [])[0]) : t === 'roteiro' ? get('lugar', ((x.paradas || [])[0] || {}).lugar) : null;
  return p && p.lat != null ? {lat: +p.lat, lng: +p.lng} : null;
}
function placesOf(t, x) { // lugares ligados ao item (para destacar no mapa)
  if (t === 'lugar') return [x.id];
  if (t === 'experiencia') return x.lugares || [];
  if (t === 'roteiro') return [...new Set((x.paradas || []).map(p => p.lugar))];
  if (t === 'embarque') return x.destinos || [];
  return [];
}
function itemsWhere(fn) {
  const out = {};
  for (const t of ORDER) out[t] = D[TYPES[t].col].filter(x => fn(t, x));
  return out;
}
const total = g => ORDER.reduce((n, t) => n + g[t].length, 0);
const metaLine = (t, x) => {
  const regs = regionsOf(t, x).map(regionName).filter(Boolean);
  const bits = [];
  if (t === 'embarque') bits.push(x.tipo);
  bits.push(regs.length > 2 ? `${regs.length} regiões` : regs.join(' · '));
  if (t === 'roteiro' && x.duracao) bits.push(x.duracao);
  if (t === 'experiencia' && x.duracao) bits.push(x.duracao);
  if (t === 'lugar' && x.dificuldade && x.interesses.includes('trilhas')) bits.push(x.dificuldade);
  return bits.filter(Boolean).join(' · ');
};
const summaryOf = (t, x) => x.resumo || x.observacoes || x.horario || '';

/* ---------- mapa: projeção da latitude/longitude sobre o mapa ilustrado do app ---------- */
const MAP = {w: 560, h: 868, b: [-48.78, -48.30, -27.22, -27.88], full: [135, 195, 390, 640]};
const project = c => c ? {x: (c.lng - MAP.b[0]) / (MAP.b[1] - MAP.b[0]) * MAP.w, y: (MAP.b[2] - c.lat) / (MAP.b[2] - MAP.b[3]) * MAP.h} : null;
const ptsOf = s => s.split(' ').map(p => p.split(',').map(Number));
function viewFor(regionId) {
  if (!regionId || !REG.get(regionId)) return MAP.full;
  const pts = ptsOf(REG.get(regionId).mapa.area);
  let x0 = Math.min(...pts.map(p => p[0])), x1 = Math.max(...pts.map(p => p[0]));
  let y0 = Math.min(...pts.map(p => p[1])), y1 = Math.max(...pts.map(p => p[1]));
  // inclui os pontos da região que ficam fora do contorno (ilhas, trapiches)
  const g = itemsWhere((t, x) => (t === 'lugar' || t === 'embarque') && regionsOf(t, x).includes(regionId));
  for (const t of ['lugar', 'embarque']) for (const x of g[t]) {
    const p = project(coordsOf(t, x)); if (!p) continue;
    x0 = Math.min(x0, p.x); x1 = Math.max(x1, p.x); y0 = Math.min(y0, p.y); y1 = Math.max(y1, p.y);
  }
  const pad = 34; x0 -= pad; x1 += pad; y0 -= pad; y1 += pad;
  let w = x1 - x0, h = y1 - y0; const ar = MAP.full[2] / MAP.full[3];
  if (w / h < ar) { const nw = h * ar; x0 -= (nw - w) / 2; w = nw; } else { const nh = w / ar; y0 -= (nh - h) / 2; h = nh; }
  return [x0, y0, w, h].map(v => Math.round(v));
}
function viewForPins(pins) {
  const ps = pins.map(p => project(coordsOf(p.t, p.x))).filter(Boolean);
  if (ps.length < 2) return MAP.full;
  let x0 = Math.min(...ps.map(p => p.x)), x1 = Math.max(...ps.map(p => p.x)), y0 = Math.min(...ps.map(p => p.y)), y1 = Math.max(...ps.map(p => p.y));
  const pad = 45; x0 -= pad; x1 += pad; y0 -= pad; y1 += pad;
  let w = x1 - x0, h = y1 - y0; const ar = MAP.full[2] / MAP.full[3];
  if (w / h < ar) { const nw = h * ar; x0 -= (nw - w) / 2; w = nw; } else { const nh = w / ar; y0 -= (nh - h) / 2; h = nh; }
  if (w >= MAP.full[2]) return MAP.full;
  return [x0, y0, w, h].map(v => Math.round(v));
}
/* opts: {mode, region, pins:[{t,x,active}], clickRegions, view} */
function mapSvg(opts) {
  const vb = opts.view || MAP.full, k = vb[2] / MAP.full[2];
  const regs = D.regioes.map(r => {
    const on = r.id === opts.region;
    const w = (r.curto.length * 8.4 + 40);
    return `<g class="rz${on ? ' on' : ''}${opts.region && !on ? ' off' : ''}" data-region="${r.id}" tabindex="0" role="button" aria-pressed="${on}" aria-label="${esc(r.nome)}">
      <polygon points="${r.mapa.area}"/>
      ${opts.labels === false ? '' : `<g class="pill" transform="translate(${r.mapa.x} ${r.mapa.y}) scale(${Math.max(k, .55)}) translate(${-w / 2} -15)"><rect width="${w}" height="30" rx="15"/><circle cx="16" cy="15" r="5"/><text x="28" y="20">${esc(r.curto)}</text></g>`}
    </g>`;
  }).join('');
  const pins = (opts.pins || []).map(p => {
    const c = project(coordsOf(p.t, p.x)); if (!c) return '';
    const s = Math.max(k, .5);
    return `<g class="pin t-${p.t}${p.active ? ' on' : ''}" data-key="${p.t}:${p.x.id}" transform="translate(${c.x.toFixed(1)} ${c.y.toFixed(1)}) scale(${s.toFixed(2)})" tabindex="0" role="button" aria-label="${esc(TYPES[p.t].nome + ': ' + p.x.nome)}">
      <circle class="halo" r="17"/><circle r="11"/>${icon(p.t === 'embarque' ? 'boat' : 'pin').replace('<svg', '<svg x="-6.5" y="-6.5" width="13" height="13"')}</g>`;
  }).join('');
  return `<svg class="map-svg" viewBox="${vb.join(' ')}" preserveAspectRatio="xMidYMid meet" role="group" aria-label="${esc(opts.label || 'Mapa de Florianópolis')}">
    <image href="assets/map-tall.svg" x="0" y="0" width="${MAP.w}" height="${MAP.h}"/>${regs}<g class="pins">${pins}</g></svg>`;
}

/* ---------- favoritos (só neste navegador) ---------- */
const FKEY = 'nautis-site-favoritos';
let favs = [];
try { favs = JSON.parse(localStorage.getItem(FKEY) || '[]'); } catch { favs = []; }
const isFav = key => favs.includes(key);
function toggleFav(key) {
  favs = isFav(key) ? favs.filter(k => k !== key) : [...favs, key];
  try { localStorage.setItem(FKEY, JSON.stringify(favs)); } catch {}
  updateFavCount();
  return isFav(key);
}
function updateFavCount() {
  const valid = favs.filter(k => { const [t, id] = k.split(':'); return get(t, id); });
  const el = $('#favCount'); el.hidden = !valid.length; el.textContent = valid.length;
}
const favBtn = (t, x, cls = '') => `<button class="fav-btn ${cls}" data-fav="${t}:${x.id}" aria-pressed="${isFav(t + ':' + x.id)}" aria-label="${isFav(t + ':' + x.id) ? 'Remover dos favoritos' : 'Salvar nos favoritos'}: ${esc(x.nome)}">${icon('heart')}</button>`;

/* ---------- contato ---------- */
function waUrl(t, x) {
  const num = (x && x.contato) || C.whatsapp;
  const ART = {lugar: 'o lugar', experiencia: 'a experiência', roteiro: 'o roteiro', embarque: 'o ponto de embarque'};
  const tpl = !x ? C.mensagens.geral : (t === 'regiao' || t === 'interesse') ? C.mensagens[t] : C.mensagens.item;
  const msg = tpl.replace('{tipo}', ART[t] || '').replace('{nome}', x ? x.nome : '');
  return `https://wa.me/${num}?text=${encodeURIComponent(msg)}`;
}
const waBtn = (t, x, label = 'Consultar disponibilidade', cls = 'btn wa') => `<a class="${cls}" href="${waUrl(t, x)}" target="_blank" rel="noopener">${icon('chat')}<span>${label}</span></a>`;
const appBtn = (label = 'Abrir no app', cls = 'btn ghost') => `<a class="${cls}" href="${C.appUrl}" target="_blank" rel="noopener">${icon('nav')}<span>${label}</span></a>`;
const isCommercial = t => t === 'experiencia' || t === 'roteiro' || t === 'embarque';

/* ---------- cards ---------- */
function pickPhoto(x, used) {
  const fs = x.fotos || [];
  const k = fs.find(f => !used || !used.has(f)) || fs[0];
  if (used && k) used.add(k);
  return k;
}
function card(t, x, used, opts = {}) {
  const key = `${t}:${x.id}`, href = `#/${t}/${x.id}`;
  const pl = placesOf(t, x).join(' ');
  return `<article class="card t-${t}" data-key="${key}" data-places="${esc(pl)}">
    <div class="card-media">${img(pickPhoto(x, used), '')}<span class="tag">${icon(TYPES[t].icone)}${TYPES[t].nome}</span>${favBtn(t, x, 'on-photo')}</div>
    <div class="card-body">
      <h3><a class="stretch" href="${href}">${esc(x.nome)}</a></h3>
      <p class="meta">${esc(metaLine(t, x))}</p>
      ${opts.compact ? '' : `<p class="sum">${esc(summaryOf(t, x))}</p>`}
      <div class="card-foot">
        <span class="more">Ver detalhes ${icon('chev')}</span>
        ${isCommercial(t) && !opts.compact ? `<a class="mini-wa" href="${waUrl(t, x)}" target="_blank" rel="noopener" aria-label="Consultar disponibilidade de ${esc(x.nome)} no WhatsApp">${icon('chat')}Consultar</a>` : ''}
      </div>
    </div>
  </article>`;
}
const grid = (items, used, opts = {}) => `<div class="cards ${opts.cls || ''}">${items.map(([t, x]) => card(t, x, used, opts)).join('')}</div>`;
const flat = g => ORDER.flatMap(t => g[t].map(x => [t, x]));

/* ---------- blocos comuns ---------- */
const crumbs = list => `<nav class="crumbs" aria-label="Você está em"><ol>${list.map(([label, href], i) => `<li>${href && i < list.length - 1 ? `<a href="${href}">${esc(label)}</a>` : `<span aria-current="page">${esc(label)}</span>`}</li>`).join('')}</ol></nav>`;
const backBtn = fallback => `<button class="back" data-back="${fallback}">${icon('back')}Voltar</button>`;
const empty = (title, text, action = '') => `<div class="empty">${icon('search')}<h3>${esc(title)}</h3><p>${esc(text)}</p>${action}</div>`;
const sectionHead = (eyebrow, title, text = '', link = '') => `<div class="section-head"><div>${eyebrow ? `<span class="eyebrow">${eyebrow}</span>` : ''}<h2>${title}</h2>${text ? `<p>${text}</p>` : ''}</div>${link}</div>`;

/* =====================================================================
   PÁGINAS
   ===================================================================== */
const V = {};

/* ---------- início ---------- */
V.home = () => {
  const used = new Set(['hero-manha', 'a-campeche']);
  const exp = D.experiencias.slice(0, 8).map(x => ['experiencia', x]);
  const rot = D.roteiros.slice(0, 3).map(x => ['roteiro', x]);
  const regChips = D.regioes.map(r => `<a class="chip light" href="#/explorar/regiao/${r.id}">${esc(r.nome)}</a>`).join('');
  const intChips = D.interesses.slice(0, 6).map(i => `<a class="chip light" href="#/explorar/interesse/${i.id}">${icon(i.icone)}${esc(i.curto)}</a>`).join('');
  return {
    title: 'Nautis Floripa — Florianópolis pelo mar', nav: 'inicio',
    html: `
<section class="hero" id="inicio"><div class="wrap hero-inner">
  <div class="hero-copy">
    <span class="eyebrow">FLORIANÓPOLIS VISTA DO MAR</span>
    <h1>O melhor de Floripa começa <em>na água.</em></h1>
    <p>Descubra ilhas, praias, passeios e pontos de embarque pelo caminho que faz sentido para você. Escolha uma região da ilha ou siga o que você gosta de fazer.</p>
    <div class="hero-buttons">
      <a class="button primary" href="#/explorar/regiao">${icon('mapI')}Explorar por região</a>
      <a class="button aqua" href="#/explorar/interesse">${icon('mask')}Explorar por interesse</a>
    </div>
    <form class="hero-search" role="search" data-search>
      ${icon('search')}<label class="sr" for="heroQ">Buscar no site</label>
      <input id="heroQ" name="q" type="search" placeholder="Busque praias, ilhas, passeios..." autocomplete="off">
      <button type="submit">Buscar</button>
    </form>
    <p class="hero-caption">Nautis Floripa · by Navega HUB · <a data-app href="${C.appUrl}" target="_blank" rel="noopener">Abrir o app</a></p>
  </div>
  <div class="phone-stage" aria-hidden="false">
    <div class="hero-photo">${img('hero-manha', 'Praia da Galheta, em Florianópolis, com costão, areia e mar', false, '', true)}<span>Floripa pelo mar <b>·</b> descubra mais</span></div>
    <div class="phone" role="img" aria-label="Prévia do aplicativo Nautis Floripa no celular">
      <div class="phone-preview phone-preview-reference">
        <div class="phone-head"><div class="phone-brand"><img src="assets/marca/logo-mark.png" alt=""><span>NAUTIS<small>F L O R I P A</small></span></div><div class="phone-head-actions">${icon('bell')}${icon('user')}</div></div>
        <div class="phone-hero">${img('a-campeche', '', true, '', true)}<div class="phone-hero-copy"><strong>Explore Floripa<br>pelo mar.</strong></div></div>
        <div class="phone-content">
          <div class="phone-choices"><div class="phone-choice blue">${icon('mapI')}<strong>Explorar por região</strong><b>›</b></div><div class="phone-choice aqua">${icon('mask')}<strong>Explorar por interesse</strong><b>›</b></div></div>
          <div class="phone-map-card"><div class="phone-map-title"><strong>Mapa de Floripa</strong><span>›</span></div><p>Descubra o que existe em cada região.</p><img src="assets/map-tall.svg" alt=""></div>
        </div>
      </div>
    </div>
    <a class="phone-note" data-app href="${C.appUrl}" target="_blank" rel="noopener">Conheça o app Nautis Floripa</a>
  </div>
</div></section>

<section class="section wrap start-section" id="comecar">
  <div class="start-heading"><span class="eyebrow">DESCUBRA DO SEU JEITO</span><h2>Por onde vamos começar?</h2><p>Escolha uma região da ilha ou descubra Floripa pelo que você gosta de fazer. Você pode trocar de caminho a qualquer momento.</p></div>
  <div class="start-grid">
    <div class="start-card region-start">
      <a class="stretch" href="#/explorar/regiao" aria-label="Explorar por região"></a>
      <span class="start-icon">${icon('mapI')}</span>
      <div><h3>Explorar por região</h3><p>Norte, Leste, Sul e Baía Norte. Veja no mapa os lugares, roteiros, experiências e pontos de embarque de cada parte da ilha.</p></div>
      <div class="start-chips">${regChips}</div>
    </div>
    <div class="start-card interest-start">
      <a class="stretch" href="#/explorar/interesse" aria-label="Explorar por interesse"></a>
      <span class="start-icon">${icon('mask')}</span>
      <div><h3>Explorar por interesse</h3><p>Praias e ilhas, passeios, mergulho, trilhas, pôr do sol e mais. Escolha o que quer viver e veja onde acontece.</p></div>
      <div class="start-chips">${intChips}<a class="chip light" href="#/explorar/interesse">+${D.interesses.length - 6}</a></div>
    </div>
  </div>
</section>

<section class="section soft"><div class="wrap">
  ${sectionHead('EXPERIÊNCIAS NO MAR', 'O que fazer na água', 'Passeios de barco, mergulho, esportes e o pôr do sol visto do mar. Fale com o Nautis para consultar disponibilidade.', `<a class="button outline" href="#/experiencias">Ver todas as experiências</a>`)}
  ${grid(exp, used, {cls: 'cols-4 home-exp', compact: true})}
</div></section>

<section class="section map-section"><div class="wrap map-layout">
  <div class="map-copy">
    <span class="eyebrow">MAPA DE FLORIANÓPOLIS</span>
    <h2>Explore a ilha de ponta a ponta.</h2>
    <p>Toque numa região para ver o que fazer por lá: praias, ilhas, trilhas, roteiros e os trapiches de onde saem os passeios.</p>
    <div class="region-list">${D.regioes.map(r => {
      const g = itemsWhere((t, x) => regionsOf(t, x).includes(r.id));
      return `<a class="region-row" href="#/explorar/regiao/${r.id}">${img(r.foto, '', true)}<span><strong>${esc(r.nome)}</strong><small>${esc(r.resumo)}</small><em>${plural(g.lugar.length, 'lugar', 'lugares')} · ${plural(g.embarque.length, 'ponto de embarque', 'pontos de embarque')}</em></span>${icon('chev')}</a>`;
    }).join('')}</div>
  </div>
  <div class="map-frame home-map" data-home-map>${mapSvg({label: 'Mapa das regiões de Florianópolis'})}</div>
</div></section>

<section class="section"><div class="wrap">
  ${sectionHead('ROTEIROS PRONTOS', 'Um dia inteiro planejado', 'Sequências de paradas testadas para aproveitar o mar, a comida e as paisagens da ilha.', `<a class="button outline" href="#/roteiros">Ver todos os roteiros</a>`)}
  ${grid(rot, used, {cls: 'cols-3'})}
</div></section>

<section class="section soft"><div class="wrap">
  ${sectionHead('PONTOS DE EMBARQUE', 'De onde saem os barcos', 'Trapiches e praias de onde partem escunas, travessias e barcos de linha.', `<a class="button outline" href="#/embarques">Ver pontos de embarque</a>`)}
  <div class="emb-list">${D.embarques.map(e => `<a class="emb-row" href="#/embarque/${e.id}"><span class="emb-ic">${icon('anchor')}</span><span><strong>${esc(e.nome)}</strong><small>${esc(regionName(e.regiao))} · ${esc(e.horario)}</small></span>${icon('chev')}</a>`).join('')}</div>
</div></section>

<section class="section app-section"><div class="wrap download-layout">
  <div><span class="eyebrow">NAUTIS NO SEU CELULAR</span><h2>Leve Floripa com você.</h2>
    <p>No app você vê as condições do mar, os avisos de segurança e as praias indicadas para o dia, além do mapa e dos seus favoritos.</p>
    <ul class="app-points"><li>${icon('wave')}Condições do mar por região</li><li>${icon('warn')}Avisos de segurança</li><li>${icon('sun')}Praias do dia, conforme vento e chuva</li></ul>
  </div>
  <div class="download-actions">
    <figure class="qr"><img src="assets/qr-app.svg" alt="QR code para abrir o app Nautis Floripa no celular" width="150" height="150"><figcaption>Aponte a câmera do celular para abrir o app</figcaption></figure>
    <div class="dl-btns">${appBtn('Abrir o app', 'button dark')}<p>Depois, no menu do navegador, toque em <strong>Adicionar à tela inicial</strong> para instalar o app no celular.</p></div>
  </div>
</div></section>

<section class="cta-band"><div class="wrap cta-inner">
  <div><h2>Quer ajuda para montar seu dia no mar?</h2><p>Conte o que você procura e a equipe Nautis responde pelo WhatsApp.</p></div>
  ${waBtn(null, null, 'Falar no WhatsApp', 'button wa-big')}
</div></section>`,
  };
};

/* ---------- explorar ---------- */
V.explorar = (mode, sel, q) => {
  if (mode !== 'regiao' && mode !== 'interesse') return V.notFound();
  const isReg = mode === 'regiao';
  const S = isReg ? REG.get(sel) : INT.get(sel);
  if (sel && !S) return V.notFound();
  const regionF = isReg ? sel : (REG.get(q.regiao) ? q.regiao : '');
  const tipo = TYPES[q.tipo] ? q.tipo : '';
  const g = itemsWhere((t, x) => (!regionF || regionsOf(t, x).includes(regionF)) && (isReg || !sel || interestsOf(x).includes(sel)));
  const has = !!S;
  const used = new Set();
  const modeUrl = (m, s, extra = {}) => {
    const qs = new URLSearchParams(Object.entries(extra).filter(([, v]) => v)).toString();
    return `#/explorar/${m}${s ? '/' + s : ''}${qs ? '?' + qs : ''}`;
  };
  // trocar de modo sem perder o contexto
  const toRegion = modeUrl('regiao', isReg ? sel : regionF);
  const toInterest = modeUrl('interesse', isReg ? '' : sel, {regiao: isReg ? sel : regionF});

  const selector = isReg
    ? D.regioes.map(r => { const n = total(itemsWhere((t, x) => regionsOf(t, x).includes(r.id))); return `<a class="sel-chip${r.id === sel ? ' on' : ''}" href="${modeUrl('regiao', r.id)}" aria-current="${r.id === sel}">${icon('pin')}${esc(r.nome)}<b>${n}</b></a>`; }).join('')
    : D.interesses.map(i => { const n = total(itemsWhere((t, x) => interestsOf(x).includes(i.id) && (!regionF || regionsOf(t, x).includes(regionF)))); return `<a class="sel-chip${i.id === sel ? ' on' : ''}${n ? '' : ' zero'}" href="${modeUrl('interesse', i.id, {regiao: regionF})}" aria-current="${i.id === sel}">${icon(i.icone)}${esc(i.curto)}<b>${n}</b></a>`; }).join('');
  const regionFilter = isReg ? '' : `<div class="sub-filter" role="group" aria-label="Filtrar por região"><span>Região:</span><a class="mini-chip${!regionF ? ' on' : ''}" href="${modeUrl('interesse', sel)}">Toda a ilha</a>${D.regioes.map(r => `<a class="mini-chip${r.id === regionF ? ' on' : ''}" href="${modeUrl('interesse', sel, {regiao: r.id})}">${esc(r.curto)}</a>`).join('')}</div>`;

  // pinos: lugares e pontos de embarque (têm localização)
  const pinsFrom = has || regionF ? g : itemsWhere((t, x) => isReg ? false : true);
  const pins = (isReg && !has) ? [] : ['lugar', 'embarque'].flatMap(t => pinsFrom[t].map(x => ({t, x})));
  const view = regionF ? viewFor(regionF) : (!isReg && has ? viewForPins(pins) : MAP.full);
  const map = mapSvg({region: regionF, pins, view, labels: isReg, label: isReg ? 'Mapa: escolha uma região' : 'Mapa com os pontos do interesse escolhido'});

  let results;
  if (!has && isReg) {
    results = `<div class="pick-intro"><h2>Escolha uma região</h2><p>Toque numa região no mapa ou num dos cartões abaixo para ver lugares, experiências, roteiros e pontos de embarque.</p></div>
    <div class="pick-grid">${D.regioes.map(r => { const gg = itemsWhere((t, x) => regionsOf(t, x).includes(r.id)); return `<a class="pick-card" href="${modeUrl('regiao', r.id)}" data-region-hover="${r.id}">${img(r.foto, '', true)}<span class="pick-copy"><strong>${esc(r.nome)}</strong><small>${esc(r.resumo)}</small><em>${plural(gg.lugar.length, 'lugar', 'lugares')} · ${plural(gg.experiencia.length, 'experiência', 'experiências')} · ${plural(gg.roteiro.length, 'roteiro', 'roteiros')}</em></span></a>`; }).join('')}</div>`;
  } else if (!has && !isReg) {
    results = `<div class="pick-intro"><h2>O que você quer viver no mar?</h2><p>Escolha um interesse para ver no mapa onde ele acontece e as opções ao lado.${regionF ? ` Mostrando só ${esc(regionName(regionF))}.` : ''}</p></div>
    <div class="pick-grid ints">${D.interesses.map(i => { const n = total(itemsWhere((t, x) => interestsOf(x).includes(i.id) && (!regionF || regionsOf(t, x).includes(regionF)))); return `<a class="pick-card int" href="${modeUrl('interesse', i.id, {regiao: regionF})}">${img(i.foto, '', true)}<span class="pick-ic">${icon(i.icone)}</span><span class="pick-copy"><strong>${esc(i.nome)}</strong><small>${esc(i.descricao)}</small><em>${plural(n, 'opção', 'opções')}</em></span></a>`; }).join('')}</div>`;
  } else {
    const types = ORDER.filter(t => g[t].length);
    const shown = tipo && g[tipo].length ? [tipo] : types;
    const tabs = `<div class="type-tabs" role="tablist" aria-label="Tipo de conteúdo">
      <a role="tab" class="${!tipo ? 'on' : ''}" aria-selected="${!tipo}" href="${modeUrl(mode, sel, {regiao: isReg ? '' : regionF})}">Tudo <b>${total(g)}</b></a>
      ${types.map(t => `<a role="tab" class="${tipo === t ? 'on' : ''}" aria-selected="${tipo === t}" href="${modeUrl(mode, sel, {regiao: isReg ? '' : regionF, tipo: t})}">${TYPES[t].plural} <b>${g[t].length}</b></a>`).join('')}</div>`;
    if (S.foto) used.add(S.foto);
    const subject = isReg ? S.nome : (regionF ? `${S.nome} · ${regionName(regionF)}` : S.nome);
    results = `<div class="sel-summary">
        <div class="sel-photo">${img(S.foto, '', true)}</div>
        <div class="sel-copy"><span class="eyebrow">${isReg ? 'REGIÃO' : 'INTERESSE'}</span><h2>${esc(subject)}</h2><p>${esc(S.descricao)}</p>
        <div class="sel-actions">${waBtn(isReg ? 'regiao' : 'interesse', {nome: isReg ? S.nome : (regionF ? `${S.nome} ${(/^Baía/.test(regionName(regionF)) ? 'na ' : 'no ') + regionName(regionF)}` : S.nome)}, isReg ? 'Pedir dicas desta região' : 'Pedir indicação no WhatsApp', 'btn wa')}${appBtn('Abrir o app')}</div></div>
      </div>
      ${!isReg && sel === 'aulas' ? `<a class="hab-banner" href="#/habilitacao">${icon('anchor')}<span><strong>Quer pilotar lancha ou jet ski?</strong><small>Veja como tirar a habilitação náutica (Arrais-Amador ou Motonauta) em Florianópolis.</small></span>${icon('chev')}</a>` : ''}
      ${types.length ? tabs : ''}
      ${types.length ? shown.map(t => `<section class="res-group" aria-label="${TYPES[t].plural}"><h3 class="res-title">${icon(TYPES[t].icone)}${TYPES[t].plural} <small>${g[t].length}</small></h3>${grid(g[t].map(x => [t, x]), used, {cls: 'cols-2'})}</section>`).join('')
        : empty('Nada por aqui ainda', 'Não encontramos opções com essa combinação. Tente outra região ou interesse.', `<a class="btn ghost" href="${modeUrl(mode, sel)}">Limpar filtro</a>`)}`;
  }

  const title = has ? S.nome : (isReg ? 'Explorar por região' : 'Explorar por interesse');
  return {
    title: `${title} — Nautis Floripa`, nav: mode, keepScroll: true,
    html: `
<section class="explore-hero ${isReg ? 'is-regiao' : 'is-interesse'}"><div class="wrap">
  ${crumbs([['Início', '#/'], [isReg ? 'Explorar por região' : 'Explorar por interesse', modeUrl(mode, '')], ...(has ? [[S.nome]] : [])])}
  <div class="eh-row">
    <div><span class="eyebrow">${icon(isReg ? 'mapI' : 'mask')}${isReg ? 'EXPLORAR POR REGIÃO' : 'EXPLORAR POR INTERESSE'}</span>
      <h1>${esc(title)}</h1>
      <p>${has ? esc(S.resumo || S.descricao) : isReg ? 'Escolha uma parte da ilha no mapa e veja, ao lado, o que fazer por lá.' : 'Escolha o que você gosta de fazer e veja no mapa onde acontece.'}</p></div>
    <div class="mode-switch" role="group" aria-label="Modo de exploração">
      <a href="${toRegion}" class="${isReg ? 'on' : ''}" aria-current="${isReg}">${icon('mapI')}Por região</a>
      <a href="${toInterest}" class="${!isReg ? 'on' : ''}" aria-current="${!isReg}">${icon('mask')}Por interesse</a>
    </div>
  </div>
  <div class="selector" role="group" aria-label="${isReg ? 'Regiões' : 'Interesses'}">${selector}</div>
  ${regionFilter}
</div></section>
<section class="wrap explore-body">
  <aside class="map-panel" aria-label="Mapa">
    <div class="map-box" data-explore-map data-mode="${mode}" data-sel="${sel || ''}" data-regf="${regionF || ''}">${map}<div class="map-pop" hidden></div></div>
    <div class="map-legend">${isReg && !has ? `<span>${icon('pin')}Toque numa região</span>` : `<span><i class="lg lugar"></i>Lugares</span><span><i class="lg embarque"></i>Pontos de embarque</span>`}${regionF ? `<a href="${isReg ? modeUrl('regiao', '') : modeUrl('interesse', sel)}">Ver a ilha toda</a>` : ''}</div>
  </aside>
  <div class="results" id="results">${results}</div>
</section>`,
  };
};

/* ---------- detalhes ---------- */
V.detail = (t, id) => {
  const x = get(t, id);
  if (!x) return V.notFound();
  const T = TYPES[t];
  const regs = regionsOf(t, x).map(r => REG.get(r)).filter(Boolean);
  const ints = interestsOf(x).map(i => INT.get(i)).filter(Boolean);
  const c = coordsOf(t, x);
  const photos = x.fotos || [];
  const info = [];
  const add = (ic, label, val) => { if (val) info.push(`<div class="info"><span class="info-ic">${icon(ic)}</span><div><dt>${label}</dt><dd>${esc(val)}</dd></div></div>`); };
  let extra = '';
  if (t === 'lugar') {
    add('nav', 'Como chegar', x.acesso); add('clock', 'Tempo sugerido', x.duracao); add('level', 'Dificuldade', x.dificuldade);
    add('cal', 'Melhor época', x.melhorEpoca); add('shield', 'Cuidados', x.cuidados);
    const B = {propria: ['Própria para banho', 'good'], parcial: ['Parcialmente própria', 'warn'], impropria: ['Imprópria para banho', 'bad'], sem: ['Sem monitoramento', 'neutral']};
    const b = B[(x.balneabilidade || {}).status];
    if (b) extra += `<div class="bal ${b[1]}">${icon('drop')}<div><strong>Balneabilidade: ${b[0]}</strong><span>${esc(x.balneabilidade.obs || '')} ${D.balneabilidadeData && x.balneabilidade.status !== 'sem' ? `Relatório do IMA-SC de ${esc(D.balneabilidadeData)}: a situação muda toda semana, confira o boletim atual antes de entrar na água.` : 'Confira o boletim atual do IMA-SC antes de entrar na água.'}</span></div></div>`;
  }
  if (t === 'experiencia') {
    add('clock', 'Duração', x.duracao); add('level', 'Nível', x.nivel); add('people', 'Para quem', x.publico); add('cal', 'Melhor época', x.melhorEpoca);
    if (x.comoFunciona && x.comoFunciona.length) extra += `<h2 class="h-sec">Como funciona</h2><ol class="steps">${x.comoFunciona.map(s => `<li>${esc(s)}</li>`).join('')}</ol>`;
    if (x.oQueLevar) extra += `<h2 class="h-sec">O que levar</h2><p>${esc(x.oQueLevar)}</p>`;
    if (x.seguranca) extra += `<div class="bal neutral">${icon('vest')}<div><strong>Segurança</strong><span>${esc(x.seguranca)}</span></div></div>`;
  }
  if (t === 'roteiro') {
    add('clock', 'Duração', x.duracao); add('level', 'Nível', x.nivel); add('sun', 'Período', {dia: 'Dia inteiro', manha: 'Manhã', tarde: 'Tarde', noite: 'Noite'}[x.periodo] || x.periodo);
    extra += `<h2 class="h-sec">Paradas do roteiro</h2><ol class="stops">${x.paradas.map((p, i) => { const L = get('lugar', p.lugar); return `<li><span class="stop-n">${i + 1}</span><div><a href="#/lugar/${p.lugar}">${esc(L ? L.nome : p.lugar)}</a><p>${esc(p.nota)}</p></div></li>`; }).join('')}</ol>`;
  }
  if (t === 'embarque') {
    add('anchor', 'Tipo', x.tipo); add('clock', 'Saídas', x.horario); add('info', 'Observações', x.observacoes);
  }
  // parceiros ligados ao item + escolas náuticas que dão aula desta experiência
  const isSchool = o => /escola/i.test(o.tipo || '');
  const parceiros = [...new Set([...(x.parceiros || []).map(p => OPS.get(p)),
    ...(t === 'experiencia' ? (D.operadores || []).filter(o => isSchool(o) && (o.atividades || []).includes(x.id)) : [])])].filter(Boolean);
  const onlySchools = parceiros.length && parceiros.every(isSchool);
  const partnersHtml = parceiros.length ? `<h2 class="h-sec">${onlySchools ? 'Escolas parceiras' : 'Operadores parceiros'}</h2>${onlySchools ? '<p class="sum-note">Escolas com Cadastur que dão aula desta atividade. Fale direto com a escola.</p>' : ''}<div class="partners">${parceiros.map(o => `<div class="partner"><strong>${esc(o.nome)}</strong><small>${esc(o.tipo || '')}${o.cadastur ? ' · Cadastur ' + esc(o.cadastur) : ''}${o.cursos ? '<br>' + esc(o.cursos) : ''}</small>${o.whatsapp ? `<a class="btn wa small" target="_blank" rel="noopener" href="https://wa.me/${o.whatsapp}?text=${encodeURIComponent(C.mensagens.item.replace('{tipo}', isSchool(o) ? 'a aula de' : '').replace('{nome}', x.nome))}">${icon('chat')}WhatsApp</a>` : ''}</div>`).join('')}</div>` : '';

  // relacionados, sem repetir itens
  const seen = new Set([`${t}:${x.id}`]);
  const take = (tt, list, n = 4) => list.filter(y => y && !seen.has(`${tt}:${y.id}`)).slice(0, n).map(y => (seen.add(`${tt}:${y.id}`), [tt, y]));
  const myPlaces = placesOf(t, x);
  const groups = [];
  if (t === 'lugar') {
    groups.push(['Experiências aqui', take('experiencia', D.experiencias.filter(e => (e.lugares || []).includes(x.id)))]);
    groups.push(['Onde embarcar', take('embarque', D.embarques.filter(e => (e.destinos || []).includes(x.id)))]);
    groups.push(['Roteiros que passam aqui', take('roteiro', D.roteiros.filter(r => r.paradas.some(p => p.lugar === x.id)))]);
    groups.push([`Mais em ${regionName(x.regiao)}`, take('lugar', D.lugares.filter(l => l.regiao === x.regiao && l.interesses.some(i => x.interesses.includes(i))))]);
  } else if (t === 'experiencia') {
    groups.push(['Onde acontece', take('lugar', myPlaces.map(p => get('lugar', p)), 6)]);
    groups.push(['Pontos de embarque', take('embarque', (x.embarques || []).map(e => get('embarque', e)))]);
    groups.push(['Roteiros relacionados', take('roteiro', D.roteiros.filter(r => r.paradas.some(p => myPlaces.includes(p.lugar))), 3)]);
    groups.push(['Outras experiências', take('experiencia', D.experiencias.filter(e => e.interesses.some(i => x.interesses.includes(i))))]);
  } else if (t === 'roteiro') {
    groups.push(['Experiências pelo caminho', take('experiencia', D.experiencias.filter(e => (e.lugares || []).some(p => myPlaces.includes(p))))]);
    groups.push(['Onde embarcar', take('embarque', D.embarques.filter(e => e.destinos.some(d => myPlaces.includes(d)) || e.regiao === x.regiao), 3)]);
    groups.push(['Outros roteiros', take('roteiro', D.roteiros.filter(r => r.regiao === x.regiao).concat(D.roteiros), 3)]);
  } else if (t === 'embarque') {
    groups.push(['Destinos a partir daqui', take('lugar', myPlaces.map(p => get('lugar', p)), 6)]);
    groups.push(['Experiências que saem daqui', take('experiencia', D.experiencias.filter(e => (e.embarques || []).includes(x.id)))]);
    groups.push(['Outros pontos de embarque', take('embarque', D.embarques.filter(e => e.id !== x.id), 5)]);
  }
  const used = new Set(photos.slice(0, 1));
  const related = groups.filter(([, l]) => l.length).map(([title, l]) => `<section class="rel"><h2 class="h-sec">${esc(title)}</h2>${grid(l, used, {cls: 'cols-4', compact: true})}</section>`).join('');

  const gmaps = c ? `https://www.google.com/maps/search/?api=1&query=${c.lat},${c.lng}` : '';
  const ctaTitle = isCommercial(t) ? (t === 'embarque' ? 'Vai sair daqui?' : interestsOf(x).includes('aulas') ? 'Quer fazer uma aula?' : 'Quer fazer este passeio?') : 'Vai visitar?';
  const ctaText = isCommercial(t)
    ? 'Fale com a equipe Nautis pelo WhatsApp para consultar disponibilidade, horários e opções. A mensagem já vai com o nome deste item.'
    : 'Tire dúvidas pelo WhatsApp ou abra o app para ver as condições do mar e os avisos do dia.';
  const back = t === 'lugar' || t === 'embarque' ? `#/explorar/regiao/${x.regiao}` : `#/${T.lista}`;
  const pin = c ? mapSvg({region: regs.length === 1 ? regs[0].id : '', view: viewFor(regs.length === 1 ? regs[0].id : ''), pins: [{t: t === 'embarque' ? 'embarque' : 'lugar', x: {id: x.id, nome: x.nome, lat: c.lat, lng: c.lng}, active: true}], labels: false, label: 'Localização no mapa'}) : '';

  return {
    title: `${x.nome} — Nautis Floripa`, nav: t === 'roteiro' ? 'roteiros' : t === 'experiencia' ? 'experiencias' : '',
    html: `
<div class="detail-top wrap">
  <div class="detail-nav">${backBtn(back)}${crumbs([['Início', '#/'], [T.plural, `#/${T.lista}`], [x.nome]])}</div>
  <header class="detail-head">
    <div>
      <span class="tag solid">${icon(T.icone)}${T.nome}</span>
      <h1>${esc(x.nome)}</h1>
      <p class="lead">${esc(x.resumo || '')}</p>
      <div class="chips">${regs.map(r => `<a class="chip" href="#/explorar/regiao/${r.id}">${icon('pin')}${esc(r.nome)}</a>`).join('')}${ints.map(i => `<a class="chip" href="#/explorar/interesse/${i.id}">${icon(i.icone)}${esc(i.curto)}</a>`).join('')}</div>
    </div>
    <div class="head-actions">${favBtn(t, x, 'labeled')}<button class="icon-btn" data-share aria-label="Compartilhar">${icon('share')}</button></div>
  </header>
  <div class="gallery${photos.length > 1 ? ' multi' : ''}">
    <figure class="g-main">${img(photos[0], x.nome, false, '', true)}${photos[0] && D.creditos[photos[0]] ? `<figcaption>Foto: ${esc(D.creditos[photos[0]])}</figcaption>` : ''}</figure>
    ${photos.length > 1 ? `<div class="g-thumbs">${photos.slice(0, 4).map((p, i) => `<button class="g-th${i === 0 ? ' on' : ''}" data-photo="${p}" aria-label="Ver foto ${i + 1} de ${Math.min(photos.length, 4)}">${img(p, '', true)}</button>`).join('')}</div>` : ''}
  </div>
</div>
<div class="wrap detail-layout">
  <article class="detail-main">
    ${x.descricao ? `<h2 class="h-sec">Sobre</h2><p class="desc">${esc(x.descricao)}</p>` : ''}
    ${info.length ? `<dl class="info-grid">${info.join('')}</dl>` : ''}
    ${extra}
    ${partnersHtml}
  </article>
  <aside class="detail-aside">
    <div class="cta-card">
      <h2>${ctaTitle}</h2>
      <p>${ctaText}</p>
      ${isCommercial(t) ? `<p class="avail">${icon('info')}Consulte disponibilidade</p>` : ''}
      ${waBtn(t, x, isCommercial(t) ? 'Consultar no WhatsApp' : 'Tirar dúvidas no WhatsApp', 'btn wa block')}
      ${appBtn('Abrir no app Nautis', 'btn ghost block')}
      ${gmaps ? `<a class="btn ghost block" href="${gmaps}" target="_blank" rel="noopener">${icon('nav')}<span>Como chegar (Google Maps)</span></a>` : ''}
    </div>
    ${pin ? `<div class="mini-map"><div class="map-box small">${pin}</div><p>${icon('pin')}${esc(regs.map(r => r.nome).join(' · '))}</p></div>` : ''}
  </aside>
</div>
${related ? `<div class="wrap related">${related}</div>` : ''}`,
  };
};

/* ---------- listas ---------- */
V.list = (t, q) => {
  const T = TYPES[t];
  const r = REG.get(q.regiao) ? q.regiao : '', i = INT.get(q.interesse) ? q.interesse : '', term = q.q || '';
  const nt = norm(term);
  const all = D[T.col];
  const ints = D.interesses.filter(it => all.some(x => interestsOf(x).includes(it.id)));
  const list = all.filter(x => (!r || regionsOf(t, x).includes(r)) && (!i || interestsOf(x).includes(i)) && (!nt || norm(x.nome + ' ' + summaryOf(t, x) + ' ' + (x.descricao || '')).includes(nt)));
  const url = (o) => { const p = new URLSearchParams(Object.entries({regiao: r, interesse: i, q: term, ...o}).filter(([, v]) => v)).toString(); return `#/${T.lista}${p ? '?' + p : ''}`; };
  const intro = {
    lugar: 'Praias, ilhas, trilhas, mirantes, fortalezas e vilas à beira-mar em toda a ilha.',
    experiencia: 'Passeios de barco, mergulho, esportes na água e outras formas de viver o mar de Floripa.',
    roteiro: 'Dias planejados com paradas, dicas e o melhor de cada região.',
    embarque: 'Trapiches e praias de onde saem escunas, travessias, barcos de linha e lanchas.',
  }[t];
  return {
    title: `${T.plural} — Nautis Floripa`, nav: T.lista, keepScroll: true,
    html: `
<section class="page-hero"><div class="wrap">
  ${crumbs([['Início', '#/'], [T.plural]])}
  <h1>${T.plural}</h1><p>${intro}</p>
</div></section>
<section class="wrap list-page">
  <div class="filters">
    <form class="filter-search" data-list-search="${t}" role="search">${icon('search')}<label class="sr" for="lq">Filtrar ${T.plural.toLowerCase()}</label><input id="lq" name="q" type="search" value="${esc(term)}" placeholder="Filtrar por nome" data-live-filter></form>
    <div class="sub-filter" role="group" aria-label="Região"><span>Região:</span><a class="mini-chip${!r ? ' on' : ''}" href="${url({regiao: ''})}">Todas</a>${D.regioes.map(x => `<a class="mini-chip${x.id === r ? ' on' : ''}" href="${url({regiao: x.id})}">${esc(x.curto)}</a>`).join('')}</div>
    ${ints.length > 1 ? `<div class="sub-filter" role="group" aria-label="Interesse"><span>Interesse:</span><a class="mini-chip${!i ? ' on' : ''}" href="${url({interesse: ''})}">Todos</a>${ints.map(x => `<a class="mini-chip${x.id === i ? ' on' : ''}" href="${url({interesse: x.id})}">${esc(x.curto)}</a>`).join('')}</div>` : ''}
  </div>
  <p class="count" aria-live="polite" data-count data-one="${T.nome.toLowerCase()}" data-many="${T.plural.toLowerCase()}">${plural(list.length, T.nome.toLowerCase(), T.plural.toLowerCase())}</p>
  ${list.length ? grid(list.map(x => [t, x]), new Set(), {cls: 'cols-3'}) : empty('Nenhum resultado', 'Tente remover algum filtro.', `<a class="btn ghost" href="#/${T.lista}">Limpar filtros</a>`)}
</section>`,
  };
};

/* ---------- busca ---------- */
function search(term) {
  const nt = norm(term).trim(); if (!nt) return null;
  const words = nt.split(/\s+/);
  const res = {};
  for (const t of ORDER) {
    res[t] = D[TYPES[t].col].map(x => {
      const name = norm(x.nome);
      const hay = norm([x.nome, summaryOf(t, x), x.descricao, regionsOf(t, x).map(regionName).join(' '), interestsOf(x).map(i => (INT.get(i) || {}).nome).join(' '), x.tipo].join(' '));
      if (!words.every(w => hay.includes(w))) return null;
      return [words.every(w => name.includes(w)) ? 0 : 1, x];
    }).filter(Boolean).sort((a, b) => a[0] - b[0]).map(a => a[1]);
  }
  res.regioes = D.regioes.filter(r => words.every(w => norm(r.nome + ' ' + r.resumo).includes(w)));
  res.interesses = D.interesses.filter(i => words.every(w => norm(i.nome + ' ' + i.descricao).includes(w)));
  return res;
}
V.busca = q => {
  const term = q.q || '';
  const res = search(term);
  const n = res ? total(res) + res.regioes.length + res.interesses.length : 0;
  const sugg = ['Campeche', 'mergulho', 'pôr do sol', 'trilha', 'escuna', 'ostras', 'Lagoa'];
  let body;
  if (!res) body = `<div class="sugg"><p>Sugestões:</p>${sugg.map(s => `<a class="chip" href="#/busca?q=${encodeURIComponent(s)}">${esc(s)}</a>`).join('')}</div>`;
  else if (!n) body = empty(`Nada encontrado para “${term}”`, 'Confira a grafia ou tente uma palavra mais simples, como “praia”, “barco” ou o nome de um bairro.', `<a class="btn wa" href="${waUrl(null, null)}" target="_blank" rel="noopener">${icon('chat')}<span>Perguntar no WhatsApp</span></a>`);
  else {
    const used = new Set();
    body = `<p class="count">${plural(n, 'resultado', 'resultados')} para “${esc(term)}”</p>
    ${res.regioes.length || res.interesses.length ? `<div class="chips quick">${res.regioes.map(r => `<a class="chip" href="#/explorar/regiao/${r.id}">${icon('mapI')}Região: ${esc(r.nome)}</a>`).join('')}${res.interesses.map(i => `<a class="chip" href="#/explorar/interesse/${i.id}">${icon(i.icone)}Interesse: ${esc(i.nome)}</a>`).join('')}</div>` : ''}
    ${ORDER.filter(t => res[t].length).map(t => `<section class="res-group"><h2 class="res-title">${icon(TYPES[t].icone)}${TYPES[t].plural} <small>${res[t].length}</small></h2>${grid(res[t].map(x => [t, x]), used, {cls: 'cols-3'})}</section>`).join('')}`;
  }
  return {
    title: `${term ? term + ' — ' : ''}Busca — Nautis Floripa`, nav: 'busca',
    html: `<section class="page-hero"><div class="wrap">${crumbs([['Início', '#/'], ['Busca']])}<h1>Buscar</h1>
      <form class="big-search" role="search" data-search>${icon('search')}<label class="sr" for="bq">Buscar no site</label><input id="bq" name="q" type="search" value="${esc(term)}" placeholder="Praias, ilhas, passeios, bairros..." autocomplete="off"><button type="submit">Buscar</button></form></div></section>
      <section class="wrap list-page">${body}</section>`,
    focus: !term ? '#bq' : null,
  };
};

/* ---------- favoritos ---------- */
V.favoritos = () => {
  const items = favs.map(k => { const [t, id] = k.split(':'); const x = get(t, id); return x ? [t, x] : null; }).filter(Boolean);
  const body = items.length
    ? ORDER.filter(t => items.some(([tt]) => tt === t)).map(t => `<section class="res-group"><h2 class="res-title">${icon(TYPES[t].icone)}${TYPES[t].plural}</h2>${grid(items.filter(([tt]) => tt === t), new Set(), {cls: 'cols-3'})}</section>`).join('')
      + `<div class="fav-share">${icon('chat')}<p>Quer ajuda com os lugares que você salvou?</p><a class="btn wa" target="_blank" rel="noopener" href="https://wa.me/${C.whatsapp}?text=${encodeURIComponent('Olá! Vim pelo site do Nautis Floripa. Salvei estes itens e quero ajuda para planejar: ' + items.map(([t, x]) => x.nome).join(', ') + '.')}">${icon('chat')}<span>Enviar lista no WhatsApp</span></a></div>`
    : empty('Você ainda não salvou nada', 'Toque no coração dos lugares, experiências e roteiros para guardar aqui. Os favoritos ficam só neste navegador.', `<a class="btn primary" href="#/explorar/regiao">Começar a explorar</a>`);
  return {title: 'Favoritos — Nautis Floripa', nav: 'favoritos', html: `<section class="page-hero"><div class="wrap">${crumbs([['Início', '#/'], ['Favoritos']])}<h1>Favoritos</h1><p>Seus lugares e passeios salvos neste navegador. Sem cadastro.</p></div></section><section class="wrap list-page">${body}</section>`};
};

/* ---------- ajuda ---------- */
const FAQ = [
  ['O site vende ou reserva passeios?', 'Não. O site e o app ajudam a descobrir lugares, experiências, roteiros e pontos de embarque. Para saber de disponibilidade, horários e valores, fale com a equipe Nautis pelo WhatsApp. Quando houver operadores parceiros cadastrados, eles aparecem na página de cada experiência.'],
  ['Por que não aparecem preços?', 'Valores e horários mudam com a temporada, o tamanho do grupo e as condições do mar. Por isso mostramos “Consulte disponibilidade” e respondemos pelo WhatsApp com informações atualizadas.'],
  ['Preciso criar uma conta?', 'Não. Os favoritos ficam salvos neste navegador. Se limpar os dados do navegador, eles são apagados.'],
  ['Qual a diferença entre o site e o app?', 'O site ajuda a planejar: explorar por região ou interesse e conhecer cada lugar. O app acompanha você no dia, com condições do mar, avisos de segurança, praias indicadas para o dia e mapa no celular.'],
  ['As informações de balneabilidade são oficiais?', 'Elas vêm dos relatórios do IMA-SC e podem mudar a cada semana. Antes de entrar na água, confira o relatório mais recente no site do IMA-SC.'],
  ['Preciso de habilitação para alugar uma lancha?', 'Não, se a lancha vier com marinheiro: quem conduz é ele. Para pilotar você mesmo uma lancha ou um jet ski é preciso a Carteira de Habilitação de Amador (Arrais-Amador ou Motonauta). A página Habilitação náutica explica como tirar em Florianópolis.'],
  ['Tenho uma empresa de passeios. Como aparecer no Nautis?', 'Fale com a equipe pelo WhatsApp. Cadastramos apenas operadores confirmados, com dados reais.'],
];
V.ajuda = () => ({
  title: 'Ajuda e segurança — Nautis Floripa', nav: 'ajuda',
  html: `<section class="page-hero"><div class="wrap">${crumbs([['Início', '#/'], ['Ajuda']])}<h1>Ajuda e segurança</h1><p>Como usar o site, perguntas frequentes e os contatos de emergência no mar.</p></div></section>
  <section class="wrap help">
    <div class="how">
      <div><span class="how-n" aria-hidden="true">1</span>${icon('mapI')}<h3>Escolha o caminho</h3><p>Explore por região da ilha ou pelo que você gosta de fazer. Dá para trocar de modo a qualquer momento.</p></div>
      <div><span class="how-n" aria-hidden="true">2</span>${icon('pin')}<h3>Veja no mapa</h3><p>Toque nos pontos do mapa ou nos cartões para ver lugares, roteiros e onde embarcar.</p></div>
      <div><span class="how-n" aria-hidden="true">3</span>${icon('chat')}<h3>Fale com o Nautis</h3><p>Pelo WhatsApp a mensagem já vai com o nome do passeio ou lugar que você escolheu.</p></div>
    </div>
    <div class="help-cols">
      <div><h2 class="h-sec">Perguntas frequentes</h2>${FAQ.map(([qq, a], i) => `<details class="faq"${i === 0 ? ' open' : ''}><summary>${esc(qq)}${icon('down')}</summary><p>${esc(a)}</p></details>`).join('')}</div>
      <aside>
        <div class="sos"><h2>${icon('warn')}Emergência no mar</h2><ul>${D.emergencia.map(e => `<li><a href="tel:${e.n}"><b>${esc(e.n)}</b><span><strong>${esc(e.t)}</strong><small>${esc(e.s)}</small></span></a></li>`).join('')}</ul></div>
        <div class="tips"><h3>${icon('shield')}Antes de sair para o mar</h3><ul><li>Confira as condições do mar e os avisos no app.</li><li>Use colete salva-vidas em embarcações.</li><li>Escolha embarcações e condutores habilitados pela Capitania dos Portos.</li><li>Avise alguém sobre o seu roteiro e horário de volta.</li></ul></div>
        <div class="cta-card"><h2>Ainda com dúvida?</h2>${waBtn(null, null, 'Falar no WhatsApp', 'btn wa block')}</div>
      </aside>
    </div>
  </section>`,
});

/* ---------- sobre ---------- */
V.sobre = () => ({
  title: 'Sobre o Nautis — Nautis Floripa', nav: 'sobre',
  html: `<section class="page-hero"><div class="wrap">${crumbs([['Início', '#/'], ['Sobre o Nautis']])}<h1>Sobre o Nautis Floripa</h1><p>Um guia para descobrir Florianópolis a partir do mar.</p></div></section>
  <section class="wrap about">
    <div class="about-main">
      <p class="lead">O Nautis Floripa reúne, num só lugar, as praias, ilhas, trilhas, roteiros, experiências e pontos de embarque da Ilha de Santa Catarina, organizados por região e por interesse.</p>
      <p>A ideia é simples: ajudar quem visita e quem mora em Floripa a escolher o próximo dia no mar com informação clara, fotos reais e atenção à segurança. No site você planeja; no app você acompanha as condições do mar, os avisos e as praias indicadas para o dia.</p>
      <div class="stats">
        <div><b>${D.lugares.length}</b><span>lugares</span></div><div><b>${D.experiencias.length}</b><span>experiências</span></div><div><b>${D.roteiros.length}</b><span>roteiros</span></div><div><b>${D.embarques.length}</b><span>pontos de embarque</span></div>
      </div>
      <h2 class="h-sec">Navega HUB</h2>
      <p>O Nautis Floripa faz parte da Navega HUB, empresa de tecnologia para o turismo náutico.</p>
      <div class="row-btns">${waBtn(null, null, 'Falar com o Nautis', 'btn wa')}${appBtn('Abrir o app', 'btn ghost')}<a class="btn ghost" href="${C.navegaHubUrl}" target="_blank" rel="noopener">${icon('globe')}<span>Navega HUB</span></a></div>
      <h2 class="h-sec">Fotografias</h2>
      <p>As fotos são de autores que publicaram suas imagens com licença livre no Wikimedia Commons. Os créditos estão no rodapé de todas as páginas.</p>
    </div>
    <figure class="about-photo">${img('rot-volta', 'Barcos na Baía Norte de Florianópolis', false)}</figure>
  </section>`,
});


/* ---------- habilitação náutica ---------- */
const HAB_FONTE = 'https://www.marinha.mil.br/cpsc/node/324';
const HAB_ESCOLAS = 'https://www.marinha.mil.br/cpsc/node/335';
const HAB_CAT = [
  ['MTA', 'Motonauta', 'Para pilotar jet ski (moto aquática).', 'Aulas práticas em escola cadastrada + prova escrita'],
  ['ARA', 'Arrais-Amador', 'Lancha e barco a motor em baías, lagoas e perto da costa (navegação interior). É a primeira habilitação de quem começa.', 'Aulas práticas em escola cadastrada + prova escrita'],
  ['VLA', 'Veleiro', 'Barco a vela sem motor, em navegação interior.', 'Requisitos na NORMAM-211'],
  ['MSA', 'Mestre-Amador', 'Navegação costeira, em mar aberto.', 'Ter Arrais-Amador + prova escrita'],
  ['CPA', 'Capitão-Amador', 'Navegação oceânica, sem limite de distância.', 'Ter Mestre-Amador + prova escrita'],
];
V.habilitacao = () => {
  const escolas = (D.operadores || []).filter(o => /escola/i.test(o.tipo || '') && (o.habilitacao || []).length);
  const waHab = `https://wa.me/${C.whatsapp}?text=${encodeURIComponent('Olá! Vim pelo site do Nautis Floripa e quero indicação de escola náutica para tirar a habilitação (Arrais-Amador ou Motonauta) em Florianópolis.')}`;
  return {
    title: 'Habilitação náutica em Florianópolis — Nautis Floripa', nav: '',
    html: `<section class="page-hero"><div class="wrap">${crumbs([['Início', '#/'], ['Aulas com instrutor', '#/explorar/interesse/aulas'], ['Habilitação náutica']])}<h1>Habilitação náutica (CHA)</h1>
      <p>Para pilotar você mesmo uma lancha, um veleiro ou um jet ski é preciso ter a Carteira de Habilitação de Amador, emitida pela Marinha. Nos passeios e nas lanchas com marinheiro, quem conduz é o profissional e você não precisa de habilitação.</p></div></section>
    <section class="wrap help">
      <h2 class="h-sec">Qual habilitação você precisa</h2>
      <div class="hab-grid">${HAB_CAT.map(([sig, nome, txt, req]) => `<div class="hab"><span class="hab-sig">${sig}</span><h3>${nome}</h3><p>${txt}</p><small>${req}</small></div>`).join('')}</div>
      <p class="sum-note">Idade mínima de 18 anos para Motonauta, Arrais, Mestre e Capitão-Amador. Quem tem Arrais, Mestre ou Capitão precisa também da categoria Motonauta para pilotar jet ski.</p>
      <div class="help-cols">
        <div>
          <h2 class="h-sec">Como tirar Arrais-Amador ou Motonauta em Florianópolis</h2>
          <ol class="stops hab-steps">
            <li><span class="stop-n">1</span><div><b>Faça as aulas práticas numa escola náutica cadastrada na Capitania</b><p>A escola emite o Atestado de Treinamento, obrigatório para a prova. O mínimo é de 6 horas de prática para Arrais-Amador e 3 horas para Motonauta.</p></div></li>
            <li><span class="stop-n">2</span><div><b>Estude para a prova escrita</b><p>Cai na prova: luzes de navegação e regras de manobra, balizamento e sinais de perigo. O programa completo está na NORMAM-211.</p></div></li>
            <li><span class="stop-n">3</span><div><b>Pague a taxa (GRU) e agende pela internet</b><p>Na Capitania dos Portos de Santa Catarina, o atendimento é só com agendamento. Leve documento de identidade, CPF, o requerimento, o comprovante da taxa e o Atestado de Treinamento.</p></div></li>
            <li><span class="stop-n">4</span><div><b>Faça a prova na Capitania</b><p>A prova é escrita. Com a aprovação, a Capitania emite a sua Carteira de Habilitação de Amador (CHA).</p></div></li>
          </ol>
          <h2 class="h-sec">Escolas náuticas</h2>
          ${escolas.length ? `<div class="partners">${escolas.map(o => `<div class="partner"><strong>${esc(o.nome)}</strong><small>${esc((o.habilitacao || []).join(', '))}${o.cursos ? ' · ' + esc(o.cursos) : ''}</small>${o.whatsapp ? `<a class="btn wa small" target="_blank" rel="noopener" href="https://wa.me/${o.whatsapp}?text=${encodeURIComponent('Olá! Vim pelo site do Nautis Floripa e quero informações sobre o curso de habilitação náutica.')}">${icon('chat')}WhatsApp</a>` : ''}</div>`).join('')}</div>` : ''}
          <p>Só valem as aulas de escolas cadastradas na Capitania. A lista oficial das escolas da Grande Florianópolis, com contato e validade do cadastro, está no site da Marinha.</p>
          <div class="row-btns"><a class="btn ghost" href="${HAB_ESCOLAS}" target="_blank" rel="noopener">${icon('globe')}<span>Escolas cadastradas na Capitania</span></a><a class="btn ghost" href="${HAB_FONTE}" target="_blank" rel="noopener">${icon('info')}<span>Passo a passo oficial</span></a></div>
        </div>
        <aside>
          <div class="cta-card"><h2>Quer indicação de escola?</h2><p>Conte qual habilitação você quer e o Nautis indica escolas cadastradas em Florianópolis.</p><a class="btn wa block" href="${waHab}" target="_blank" rel="noopener">${icon('chat')}<span>Pedir indicação no WhatsApp</span></a></div>
          <div class="tips"><h3>${icon('anchor')}Capitania dos Portos de SC</h3><ul><li>Rua 14 de Julho, 440, Estreito, Florianópolis (lado continental, entre as pontes Hercílio Luz e Colombo Salles).</li><li>Atendimento só com agendamento pela internet.</li><li>Regras: NORMAM-211 e NORMAM-212 da Marinha.</li></ul></div>
          <p class="sum-note">Informações conferidas em dezembro de 2026 no site da Marinha. Taxas e documentos podem mudar: confirme na Capitania antes de agendar.</p>
        </aside>
      </div>
    </section>`,
  };
};

V.notFound = () => ({
  title: 'Página não encontrada — Nautis Floripa',
  html: `<section class="wrap nf">${icon('compass')}<h1>Essa página não existe</h1><p>O endereço pode ter mudado. Volte para o início ou busque o que você procura.</p><div class="row-btns"><a class="btn primary" href="#/">Ir para o início</a><a class="btn ghost" href="#/busca">Buscar</a></div></section>`,
});

/* =====================================================================
   ROTEADOR
   ===================================================================== */
let lastBase = '', curN = 0, maxN = 0, cameBack = false;
const scrollPos = {};
const jump = y => window.scrollTo({top: y, left: 0, behavior: 'instant'});
const st = () => (history.state && typeof history.state.n === 'number') ? history.state.n : null;
try { if (st() == null) history.replaceState({n: 0}, ''); else maxN = curN = st(); } catch {}
let sT;
addEventListener('scroll', () => { clearTimeout(sT); sT = setTimeout(() => { scrollPos[curN] = scrollY; }, 120); }, {passive: true});
function parse() {
  const h = decodeURIComponent((location.hash || '#/').slice(1));
  const [path, qs] = h.split('?');
  const parts = path.split('/').filter(Boolean);
  const q = Object.fromEntries(new URLSearchParams(qs || ''));
  return {parts, q, path};
}
function route() {
  const {parts, q} = parse();
  const [a, b, c] = parts;
  let v;
  if (!a) v = V.home();
  else if (a === 'explorar') v = V.explorar(b || 'regiao', c, q);
  else if (a === 'regiao') v = V.explorar('regiao', b, q);
  else if (a === 'interesse') v = V.explorar('interesse', b, q);
  else if (TYPES[a] && b) v = V.detail(a, b);
  else if (Object.values(TYPES).some(T => T.lista === a)) v = V.list(Object.keys(TYPES).find(k => TYPES[k].lista === a), q);
  else if (a === 'busca') v = V.busca(q);
  else if (a === 'favoritos') v = V.favoritos();
  else if (a === 'ajuda') v = V.ajuda();
  else if (a === 'habilitacao') v = V.habilitacao();
  else if (a === 'sobre') v = V.sobre();
  else v = V.notFound();
  const base = a === 'explorar' || a === 'regiao' || a === 'interesse' ? 'explorar' : (a || '') + (TYPES[a] ? '/' + b : '');
  const keep = v.keepScroll && base === lastBase;
  const y = scrollY;
  const view = $('#view');
  view.innerHTML = v.html;
  document.title = v.title;
  $$('[data-nav]').forEach(el => el.classList.toggle('active', el.dataset.nav === v.nav));
  $$('[data-nav]').forEach(el => el.dataset.nav === v.nav ? el.setAttribute('aria-current', 'page') : el.removeAttribute('aria-current'));
  closeMenu();
  hydrate(view);
  if (cameBack && scrollPos[curN] != null) { const yy = scrollPos[curN]; jump(yy); requestAnimationFrame(() => jump(yy)); }
  else if (keep) jump(y);
  else { jump(0); if (lastBase) view.focus({preventScroll: true}); }
  cameBack = false;
  if (v.focus) $(v.focus)?.focus();
  lastBase = base;
}
window.addEventListener('hashchange', () => {
  const n = st();
  if (n != null) { cameBack = true; curN = n; }          // voltar/avançar do navegador
  else { curN = ++maxN; try { history.replaceState({n: curN}, ''); } catch {} }
  route();
});

/* ---------- interações ---------- */
function hydrate(root) {
  $$('[data-icon]', document).forEach(el => { if (!el.firstChild) el.innerHTML = icon(el.dataset.icon); });
  $$('.selector,.sub-filter,.type-tabs', root).forEach(row => { const on = $('.on', row); if (on && row.scrollWidth > row.clientWidth) row.scrollLeft = on.offsetLeft - 16; });
  const box = $('[data-explore-map]', root);
  if (box) setupExploreMap(box);
  const home = $('[data-home-map]', root);
  if (home) {
    home.addEventListener('click', e => { const rz = e.target.closest('[data-region]'); if (rz) location.hash = `#/explorar/regiao/${rz.dataset.region}`; });
    home.addEventListener('keydown', e => { const rz = e.target.closest('[data-region]'); if (rz && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); location.hash = `#/explorar/regiao/${rz.dataset.region}`; } });
  }
  $$('.mini-map [tabindex], .mini-map [role="button"]', root).forEach(el => { el.removeAttribute('tabindex'); el.removeAttribute('role'); el.removeAttribute('aria-pressed'); });
}
function setupExploreMap(box) {
  const {mode, sel, regf} = box.dataset;
  const pop = $('.map-pop', box);
  const results = $('#results');
  const goRegion = id => {
    if (mode === 'regiao') location.hash = `#/explorar/regiao/${id}`;
    else location.hash = `#/explorar/interesse${sel ? '/' + sel : ''}${id === regf ? '' : '?regiao=' + id}`;
  };
  const activate = key => {
    $$('.pin.on', box).forEach(p => p.classList.remove('on'));
    $$('.card.is-active', results).forEach(c => c.classList.remove('is-active'));
    if (!key) { pop.hidden = true; return; }
    const pin = $(`.pin[data-key="${key}"]`, box);
    const [t, id] = key.split(':'); const x = get(t, id);
    if (!pin || !x) return;
    pin.classList.add('on'); pin.parentNode.appendChild(pin);
    const cardEl = $(`.card[data-key="${key}"]`, results);
    if (cardEl) cardEl.classList.add('is-active');
    pop.innerHTML = `<button class="pop-x" aria-label="Fechar">${icon('x')}</button>${img((x.fotos || [])[0], '', true)}<div><small>${TYPES[t].nome}</small><strong>${esc(x.nome)}</strong><a href="#/${t}/${x.id}">Ver detalhes ${icon('chev')}</a>${cardEl ? `<button class="pop-list" data-goto="${key}">Ver na lista</button>` : ''}</div>`;
    pop.hidden = false;
    const br = box.getBoundingClientRect(), pr = pin.getBoundingClientRect();
    const px = pr.left + pr.width / 2 - br.left, py = pr.top - br.top;
    const w = pop.offsetWidth, h = pop.offsetHeight;
    pop.style.left = Math.min(Math.max(8, px - w / 2), br.width - w - 8) + 'px';
    pop.style.top = (py - h - 10 < 8 ? py + pr.height + 10 : py - h - 10) + 'px';
  };
  box.addEventListener('click', e => {
    if (e.target.closest('.pop-x')) { activate(null); return; }
    const go = e.target.closest('[data-goto]');
    if (go) { const c = $(`.card[data-key="${go.dataset.goto}"]`, results); if (c) { c.scrollIntoView({behavior: 'smooth', block: 'center'}); c.querySelector('a.stretch')?.focus({preventScroll: true}); } return; }
    const pin = e.target.closest('.pin');
    if (pin) { activate(pin.dataset.key); return; }
    const rz = e.target.closest('[data-region]');
    if (rz) goRegion(rz.dataset.region);
  });
  box.addEventListener('keydown', e => {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    const pin = e.target.closest('.pin'), rz = e.target.closest('[data-region]');
    if (pin) { e.preventDefault(); activate(pin.dataset.key); } else if (rz) { e.preventDefault(); goRegion(rz.dataset.region); }
  });
  // passar o mouse num cartão destaca no mapa os lugares ligados a ele
  const hl = (card, on) => {
    $$('.pin.hl', box).forEach(p => p.classList.remove('hl'));
    if (!on || !card) return;
    const [t, id] = card.dataset.key.split(':');
    const keys = t === 'embarque' ? [card.dataset.key] : (card.dataset.places || '').split(' ').filter(Boolean).map(p => 'lugar:' + p);
    keys.forEach(k => { const p = $(`.pin[data-key="${k}"]`, box); if (p) { p.classList.add('hl'); p.parentNode.appendChild(p); } });
  };
  results.addEventListener('mouseover', e => hl(e.target.closest('.card'), true));
  results.addEventListener('mouseleave', () => hl(null, false));
  results.addEventListener('focusin', e => hl(e.target.closest('.card'), true));
  $$('[data-region-hover]', results).forEach(a => {
    a.addEventListener('mouseenter', () => $(`.rz[data-region="${a.dataset.regionHover}"]`, box)?.classList.add('hover'));
    a.addEventListener('mouseleave', () => $(`.rz[data-region="${a.dataset.regionHover}"]`, box)?.classList.remove('hover'));
  });
}

document.addEventListener('click', e => {
  const f = e.target.closest('[data-fav]');
  if (f) {
    e.preventDefault(); e.stopPropagation();
    const on = toggleFav(f.dataset.fav);
    $$(`[data-fav="${f.dataset.fav}"]`).forEach(b => { b.setAttribute('aria-pressed', on); b.setAttribute('aria-label', (on ? 'Remover dos favoritos' : 'Salvar nos favoritos') + b.getAttribute('aria-label').replace(/^[^:]*/, '')); });
    toast(on ? 'Salvo nos favoritos' : 'Removido dos favoritos');
    if (parse().parts[0] === 'favoritos') route();
    return;
  }
  const b = e.target.closest('[data-back]');
  if (b) { if (curN > 0) history.back(); else location.hash = b.dataset.back; return; }
  const sk = e.target.closest('.skip');
  if (sk) { e.preventDefault(); const v = $('#view'); v.focus(); v.scrollIntoView(); return; }
  const th = e.target.closest('[data-photo]');
  if (th) {
    const fig = $('.g-main'); const k = th.dataset.photo;
    fig.innerHTML = `${img(k, $('.detail-head h1')?.textContent || '', false, '', true)}${D.creditos[k] ? `<figcaption>Foto: ${esc(D.creditos[k])}</figcaption>` : ''}`;
    $$('.g-th').forEach(x => x.classList.toggle('on', x === th));
    return;
  }
  if (e.target.closest('[data-share]')) {
    const data = {title: document.title, url: location.href};
    if (navigator.share) navigator.share(data).catch(() => {});
    else navigator.clipboard?.writeText(location.href).then(() => toast('Link copiado'), () => toast('Copie o endereço na barra do navegador'));
  }
});
document.addEventListener('submit', e => {
  const s = e.target.closest('[data-search]');
  if (s) { e.preventDefault(); const v = s.q.value.trim(); location.hash = `#/busca${v ? '?q=' + encodeURIComponent(v) : ''}`; return; }
  const l = e.target.closest('[data-list-search]');
  if (l) {
    e.preventDefault();
    const {q} = parse(); q.q = l.q.value.trim();
    const p = new URLSearchParams(Object.entries(q).filter(([k, v]) => v && k !== '_keep')).toString();
    location.hash = `#/${TYPES[l.dataset.listSearch].lista}${p ? '?' + p : ''}`;
  }
});
let tt;
function toast(msg) { const t = $('#toast'); t.textContent = msg; t.classList.add('show'); clearTimeout(tt); tt = setTimeout(() => t.classList.remove('show'), 1800); }

/* menu no celular */
const menuBtn = $('#menuBtn');
function closeMenu() { document.body.classList.remove('menu-open'); menuBtn.setAttribute('aria-expanded', 'false'); menuBtn.setAttribute('aria-label', 'Abrir menu'); }
menuBtn.addEventListener('click', () => {
  const open = !document.body.classList.contains('menu-open');
  document.body.classList.toggle('menu-open', open);
  menuBtn.setAttribute('aria-expanded', open); menuBtn.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
});
document.addEventListener('keydown', e => { if (e.key === 'Escape') { closeMenu(); const p = $('.map-pop'); if (p) p.hidden = true; } });
document.addEventListener('click', e => { if (document.body.classList.contains('menu-open') && !e.target.closest('#mainNav,#menuBtn')) closeMenu(); });
addEventListener('resize', () => { const p = $('.map-pop'); if (p && !p.hidden) { p.hidden = true; $$('.pin.on').forEach(x => x.classList.remove('on')); } });
document.addEventListener('error', e => { if (e.target.tagName === 'IMG') e.target.classList.add('img-fail'); }, true);
document.addEventListener('input', e => {
  const f = e.target.closest('[data-live-filter]'); if (!f) return;
  const nt = norm(f.value).trim(); let n = 0;
  $$('#view .cards .card').forEach(c => { const ok = !nt || norm(c.textContent).includes(nt); c.hidden = !ok; if (ok) n++; });
  const cEl = $('[data-count]'); if (cEl) cEl.textContent = plural(n, cEl.dataset.one, cEl.dataset.many);
});

/* links fixos do cabeçalho e rodapé */
$$('[data-app]').forEach(a => a.href = C.appUrl);
$$('[data-wa]').forEach(a => a.href = waUrl(null, null));
$$('[data-wa-label]').forEach(a => a.textContent = C.whatsappExibicao);
$$('[data-hub]').forEach(a => a.href = C.navegaHubUrl);
$('#year').textContent = new Date().getFullYear();
$('#credits').innerHTML = Object.entries(D.creditos).map(([k, v]) => `<span>${esc(k)}: ${esc(v)}</span>`).join(' · ') + ' · Mapa: © colaboradores do OpenStreetMap.';
updateFavCount();
route();
})();
