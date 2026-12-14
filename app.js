/* Milano Padel Club · Brand Digital v3. Motor: GSAP + ScrollTrigger + Lenis. Conceito: as teclas. */
{
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const root = document.documentElement;
let storedRM = null; try { storedRM = localStorage.getItem('milano-rm'); } catch (e) {}
const RM = storedRM === '1' || (storedRM !== '0' && matchMedia('(prefers-reduced-motion: reduce)').matches);
const LOWQ = matchMedia('(orientation: landscape) and (max-height: 520px)');
const NOPIN = RM || LOWQ.matches; // sem altura para cenas fixas: tudo em fluxo normal
const FINE = matchMedia('(hover: hover) and (pointer: fine)').matches;
const isMob = () => innerWidth < 700;
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
if (RM) root.classList.add('no-motion');
if (NOPIN) root.classList.add('no-pin');
LOWQ.addEventListener('change', () => location.reload());
gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.config({ ignoreMobileResize: true });
const ARTIFACT = 'https://claude.ai/artifact/UsDbV8Sm6T3xw7w4N95bsF';

/* ---------- dados da marca ---------- */
const C = { dk: '#034600', mint: '#9CFFAC', blue: '#0B23FF', coral: '#FE3466', paper: '#F0EFEA', white: '#FFFFFF', black: '#000000' };
const TONE = { dk: '#036802', mint: '#30CD4C', blue: '#0E35FF', coral: '#FF4982' }; // tons das listras nas páginas
const NAME = { dk: 'Verde escuro', mint: 'Verde claro', blue: 'Azul', coral: 'Rosa', white: 'Branco', black: 'Preto' };
const MANUAL = { dk: ['#00491E', '3537 C'], mint: ['#BDE9C9', '2253 C'], blue: ['#003BAC', '6356 C'], coral: ['#E2665C', '4057 C'], black: ['#000000', ''], white: ['#FFFFFF', ''] };
const APPROVED = new Set(['dk/mint', 'mint/dk', 'blue/mint', 'mint/blue', 'coral/dk', 'white/black']); // fundo/logo, como na apresentação
const LK = { w: 1742, h: 566, x: 87, top: 7, base: 355, pcTop: 477, pcBot: 564 };
const F = { cap: '"Old Money", Imbue, serif', scr: '"Old Money Script", "Pinyon Script", cursive', txt: '"The Foriene Serif", Gupter, serif', sans: 'Optima, Belleza, sans-serif' };
const IMGS = {"esbocos":[1920,1080,960,480],"grade-lapis":[1800,711,960,480],"grade-vetor":[1800,711,960,480],"moodboard-1":[1920,1080,960,480],"moodboard-2":[1920,1080,960,480],"foto-rede":[1800,1012,960,480],"foto-pessoas":[1920,1080,960,480],"foto-bandeira":[1920,1080,960,480],"foto-raquete-drinks":[1200,1350,960,480],"foto-cardapio":[1200,1350,960,480],"foto-livro":[1200,1350,960,480],"foto-grama":[1200,1350,960,480],"foto-cores":[1200,1350,960,480],"foto-guarda-sol":[1198,720,960,480],"selos":[1920,1080,960,480],"kv-encontre":[1920,1080,960,480],"kv-casa":[1920,1080,960,480],"kv-meu-lugar":[900,1328,480],"kv-aqui-dentro":[1200,1350,960,480],"kv-outra-conversa":[1200,1350,960,480],"kv-continua":[1200,1350,960,480],"cartaz-todo-jogo":[779,1089,480],"cartaz-raquetes":[782,1089,480],"cartaz-falta-um":[779,1089,480],"cartaz-rede":[608,1080,480],"cartaz-deu-match":[860,1080,480],"cartaz-continua":[1080,770,480],"cartaz-ponto":[864,1080,480],"post-insieme":[518,693],"post-benvenuti":[514,689],"post-alem":[700,788,480],"post-match":[700,788,480],"post-icone":[700,788,480],"post-gradiente":[517,689]};
const PHRASES = [
  ['', 'Encontre os', 'Seus.', ''], ['', 'Meu', 'Lugar.', ''], ['', 'Tem jogo que dura a', 'Vida', 'inteira.'], ['', 'Todo jogo é em', 'Casa.', ''],
  ['Lá fora, São Paulo.', 'Aqui dentro,', 'Milano.', ''], ['Aqui dentro é', 'Outra', 'Conversa.', ''], ['Começa na quadra.', 'Continua na', 'Vida.', ''],
  ['', 'Deu', 'Match.', ''], ['Quadra 2, agora.', 'Falta', 'Um.', ''], ['', 'Rede de', 'Relacionamento.', ''], ['', 'Ponto de', 'Encontro.', ''],
  ['', 'Além do', 'Jogo.', ''], ['Ninguém aqui está sozinho.', '', 'Insieme.', '']];
const phraseTxt = p => [p[1], p[2], p[3]].filter(Boolean).join(' ');
/* paletas de peça: fundo, caixa alta, script, listras */
const PAL = {
  dk: { bg: C.dk, cap: C.mint, scr: C.coral, key: C.mint, n: 'Verde escuro' },
  mint: { bg: C.mint, cap: C.dk, scr: C.coral, key: C.dk, n: 'Verde claro' },
  blue: { bg: C.blue, cap: C.mint, scr: C.coral, key: C.mint, n: 'Azul' },
  coral: { bg: C.coral, cap: C.dk, scr: C.dk, key: C.dk, n: 'Rosa' }};

/* ---------- utilitários ---------- */
const store = { get: (k, d) => { try { const v = JSON.parse(localStorage.getItem('milano-' + k)); return v ?? d; } catch (e) { return d; } }, set: (k, v) => { try { localStorage.setItem('milano-' + k, JSON.stringify(v)); } catch (e) {} }, del: k => { try { localStorage.removeItem('milano-' + k); } catch (e) {} } };
const toastEl = $('#toast'); let toastT;
const toast = m => { toastEl.textContent = m; toastEl.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => toastEl.classList.remove('on'), 2400); };
const tap = () => { try { navigator.vibrate && navigator.vibrate(10); } catch (e) {} };
/* confirmação no próprio botão: as teclas sobem e o rótulo vira ✓ */
const done = (btn, txt = 'Copiado ✓') => { if (!btn) return; const sp = btn.querySelector(':scope > span') || btn; const old = btn.dataset.old || sp.textContent; btn.dataset.old = old; sp.textContent = txt; btn.classList.add('done'); clearTimeout(btn._t); btn._t = setTimeout(() => { sp.textContent = old; btn.classList.remove('done'); }, 1300); };
const copy = async (txt, msg = 'Copiado.', btn) => {
  let ok = false;
  try { await navigator.clipboard.writeText(txt); ok = true; }
  catch (e) { const t = document.createElement('textarea'); t.value = txt; t.style.cssText = 'position:fixed;opacity:0'; document.body.append(t); t.select(); try { ok = document.execCommand('copy'); } catch (er) {} t.remove(); }
  toast(ok ? msg : 'Não deu para copiar aqui. Selecione o texto e copie.'); if (ok) { done(btn); tap(); }
};
const lum = hex => { const v = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16) / 255).map(c => c <= .03928 ? c / 12.92 : ((c + .055) / 1.055) ** 2.4); return .2126 * v[0] + .7152 * v[1] + .0722 * v[2]; };
const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((m, n) => n - m); return (x + .05) / (y + .05); };
const fmtR = r => r.toFixed(1).replace('.', ',');
const rgb = hex => [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16)).join(', ');
const norm = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
/* larguras das teclas: listras que aceleram */
const keyW = (n, a = 1.6, min = .08) => Array.from({ length: n }, (_, i) => min + (1 - min) * (1 - i / (n - 1 || 1)) ** a);
const keysHTML = (n, a, min, rev) => { const w = keyW(n, a, min); return [0, 1].map(r => `<div>${(r ^ rev ? [...w].reverse() : w).map(f => `<i style="flex:${f.toFixed(3)} 0 0;margin-right:${((1 - f) * 1.4).toFixed(2)}%"></i>`).join('')}</div>`).join(''); };
/* imagem responsiva a partir dos tamanhos gerados por tools/crops.py */
const srcset = n => { const s = IMGS[n]; if (!s) return `src="assets/img/${n}.webp"`; const v = s.slice(2); const mid = v.includes(960) ? `${n}-960` : v.includes(480) ? `${n}-480` : n;
  return `src="assets/img/${mid}.webp" srcset="${[...v.map(w => `assets/img/${n}-${w}.webp ${w}w`), `assets/img/${n}.webp ${s[0]}w`].join(', ')}" width="${s[0]}" height="${s[1]}"`; };
/* grupo de rádio acessível feito de chips */
const radios = (el, items, cur, on, render = it => esc(it[1])) => {
  el.insertAdjacentHTML('beforeend', items.map(it => `<button type="button" class="chip" role="radio" aria-checked="${it[0] === cur}" data-v="${it[0]}">${render(it)}</button>`).join(''));
  el.setAttribute('role', 'radiogroup');
  const bs = $$('.chip', el);
  const mark = v => bs.forEach(b => { b.setAttribute('aria-checked', b.dataset.v === v); b.tabIndex = b.dataset.v === v ? 0 : -1; });
  const set = (v, quiet) => { mark(v); if (!quiet) on(v); };
  bs.forEach((b, i) => { b.tabIndex = b.dataset.v === cur ? 0 : -1; b.addEventListener('click', () => { set(b.dataset.v); tap(); });
    b.addEventListener('keydown', e => { const d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]; if (!d) return; e.preventDefault(); const nb = bs[(i + d + bs.length) % bs.length]; nb.focus(); set(nb.dataset.v); }); });
  return set;
};
const dot = k => `<span class="dot" style="--c:${C[k]}"></span>`;
/* botões com teclas no hover */
const keyBtns = (scope = document) => $$('.btn:not([data-k])', scope).forEach(b => {
  b.dataset.k = 1; const txt = b.innerHTML; b.innerHTML = `<span>${txt}</span><span class="kk" aria-hidden="true">${keyW(7, 1.2, .3).map((w, i) => `<i style="--w:${w.toFixed(2)};--i:${i}"></i>`).join('')}</span>`; });
/* ajuda contextual das ferramentas */
$$('.help-q').forEach(b => b.addEventListener('click', () => { const p = $('#' + b.getAttribute('aria-controls')); const open = p.hidden; p.hidden = !open; b.setAttribute('aria-expanded', open); store.set('help-seen', 1); }));

/* ---------- janelas: Esc, foco preso, resto da página inerte ---------- */
let lenis = null;
const INERT = () => [$('#main'), $('#hd'), $('#fim'), $('.skip')];
const modals = [];
const FOC = 'a[href],button:not([disabled]),input,select,textarea,[tabindex]:not([tabindex="-1"])';
const openModal = (el, close, back = document.activeElement) => { modals.push({ el, close, back }); INERT().forEach(n => n && (n.inert = true)); modals.forEach(m => m.el !== el && (m.el.inert = true)); lenis && lenis.stop(); };
const closeModal = el => { const i = modals.findIndex(m => m.el === el); if (i < 0) return; const m = modals.splice(i, 1)[0];
  if (modals.length) modals[modals.length - 1].el.inert = false; else { INERT().forEach(n => n && (n.inert = false)); lenis && lenis.start(); }
  if (m.back && m.back.focus && document.contains(m.back)) m.back.focus({ preventScroll: true }); };
document.addEventListener('keydown', e => {
  const top = modals[modals.length - 1]; if (!top) return;
  if (e.key === 'Escape') { e.preventDefault(); top.close(); return; }
  if (e.key === 'Tab') { const f = $$(FOC, top.el).filter(x => x.getClientRects().length && !x.closest('[hidden]')); if (!f.length) return; const first = f[0], last = f[f.length - 1];
    if (!top.el.contains(document.activeElement)) { e.preventDefault(); first.focus(); }
    else if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); } else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); } }
});

/* ---------- downloads ---------- */
let DL = null;
const framed = (() => { try { return self !== top; } catch (e) { return true; } })();
try { if (window.claude && window.claude.use) window.claude.use('downloads').then(d => { DL = d; }).catch(() => {}); } catch (e) {}
const dlg = $('#dlg'); let dlgURL;
const closeDlg = () => { if (dlg.hidden) return; dlg.hidden = true; if (dlgURL) URL.revokeObjectURL(dlgURL); dlgURL = null; closeModal(dlg); };
$('#dlgX').addEventListener('click', closeDlg);
const save = async (name, blob, text, btn) => {
  if (DL) { try { await DL.save({ filename: name, data: blob }); toast('Arquivo salvo: ' + name); done(btn, 'Salvo ✓'); return; } catch (e) { const c = e && e.code; if (c === 'declined') { toast('Download cancelado.'); return; } if (c === 'rate_limited') { toast('Aguarde um instante e tente de novo.'); return; } } }
  if (!framed) { const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 5000); toast('Baixando ' + name); done(btn, 'Baixando ✓'); return; }
  const back = document.activeElement; dlgURL = URL.createObjectURL(blob);
  $('#dlgT').textContent = name;
  const v = $('#dlgView'), cp = $('#dlgCopy');
  if (text) { v.innerHTML = `<textarea readonly aria-label="Código do arquivo"></textarea>`; $('textarea', v).value = text; cp.hidden = false; cp.onclick = () => copy(text, 'Código copiado.', cp); $('#dlgP').textContent = 'Neste visualizador o download direto não está disponível. Copie o código e salve como ' + name + '.'; }
  else if (/\.png$/.test(name)) { v.innerHTML = `<img alt="Prévia de ${esc(name)}" src="${dlgURL}">`; cp.hidden = true; $('#dlgP').textContent = 'Neste visualizador o download direto não está disponível. Clique com o botão direito na imagem (ou toque e segure) e escolha salvar.'; }
  else { v.innerHTML = ''; cp.hidden = true; $('#dlgP').textContent = 'Neste visualizador o download direto não está disponível. Abra o Brand Digital no navegador, pelo link do artifact, para baixar ' + name + '.'; }
  dlg.hidden = false; openModal(dlg, closeDlg, back); $('#dlgX').focus();
};
const canvasPng = (cv, name, btn) => cv.toBlob(b => b && save(name, b, null, btn), 'image/png');
/* zip sem compressão (formato "store"), suficiente para SVG, TXT, CSS e JSON */
const CRC = (() => { const t = []; for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; } return t; })();
const crc32 = b => { let c = ~0; for (let i = 0; i < b.length; i++) c = CRC[(c ^ b[i]) & 255] ^ (c >>> 8); return (~c) >>> 0; };
const makeZip = files => { const enc = new TextEncoder(), parts = [], cd = []; let off = 0;
  files.forEach(f => { const nm = enc.encode(f.name), d = typeof f.data === 'string' ? enc.encode(f.data) : f.data, crc = crc32(d);
    const h = new DataView(new ArrayBuffer(30)); [[0, 0x04034b50, 4], [4, 20, 2], [6, 0x0800, 2], [12, 0x21, 2], [14, crc, 4], [18, d.length, 4], [22, d.length, 4], [26, nm.length, 2]].forEach(([o, v, s]) => s === 4 ? h.setUint32(o, v, true) : h.setUint16(o, v, true));
    parts.push(h, nm, d);
    const c = new DataView(new ArrayBuffer(46)); [[0, 0x02014b50, 4], [4, 20, 2], [6, 20, 2], [8, 0x0800, 2], [14, 0x21, 2], [16, crc, 4], [20, d.length, 4], [24, d.length, 4], [28, nm.length, 2], [42, off, 4]].forEach(([o, v, s]) => s === 4 ? c.setUint32(o, v, true) : c.setUint16(o, v, true));
    cd.push(c, nm); off += 30 + nm.length + d.length; });
  const size = cd.reduce((s, p) => s + p.byteLength, 0), e = new DataView(new ArrayBuffer(22));
  e.setUint32(0, 0x06054b50, true); e.setUint16(8, files.length, true); e.setUint16(10, files.length, true); e.setUint32(12, size, true); e.setUint32(16, off, true);
  return new Blob([...parts, ...cd, e], { type: 'application/zip' }); };

/* ---------- vetores do logo e dos ícones para canvas ---------- */
const P2 = {};
const lkPaths = () => P2.lk || (P2.lk = $$('#lk path').map(p => new Path2D(p.getAttribute('d'))));
const icoLayers = n => P2[n] || (P2[n] = $$(`#i-${n} g`).map(g => ({ b: g.classList.contains('b'), p: $$('path', g).map(p => new Path2D(p.getAttribute('d'))) })));
const drawLogo = (ctx, x, y, w, col) => { const s = w / LK.w; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.fillStyle = col; lkPaths().forEach(p => ctx.fill(p)); ctx.restore(); };
const drawIcon = (ctx, n, x, y, s, ca, cb) => { ctx.save(); ctx.translate(x, y); ctx.scale(s / 100, s / 100); icoLayers(n).forEach(l => { ctx.fillStyle = l.b ? cb : ca; l.p.forEach(p => ctx.fill(p)); }); ctx.restore(); };
const logoSVG = hex => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1742 566" width="1742" height="566"><title>Milano Padel Club</title><g fill="${hex}">${$$('#lk path').map(p => `<path d="${p.getAttribute('d')}"/>`).join('')}</g></svg>`;
const iconSVG = (n, a, b) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="512" height="512">${$$(`#i-${n} g`).map(g => `<g fill="${g.classList.contains('b') ? b : a}">${$$('path', g).map(p => `<path d="${p.getAttribute('d')}"/>`).join('')}</g>`).join('')}</svg>`;
/* listras em canvas: duas fileiras que aceleram em sentidos opostos */
const keyRects = (x, y, w, h, n, a, vertical = true) => { const ws = keyW(n, a, .07), out = [];
  if (vertical) { const P = w / n; for (let r = 0; r < 2; r++) ws.forEach((f, i) => { const bw = P * f * .92, bx = r ? x + w - (i + 1) * P : x + i * P; out.push([bx, y + r * h / 2, bw, h / 2]); }); }
  else { const P = h / n; for (let r = 0; r < 2; r++) ws.forEach((f, i) => { const bh = P * f * .92, by = r ? y + h - (i + 1) * P : y + i * P; out.push([x + r * w / 2, by, w / 2, bh]); }); }
  return out; };
const keysCanvas = (ctx, x, y, w, h, n, a, col, vertical = true) => { ctx.fillStyle = col; keyRects(x, y, w, h, n, a, vertical).forEach(([rx, ry, rw, rh]) => ctx.fillRect(Math.round(rx), Math.round(ry), Math.ceil(rw), Math.ceil(rh))); };
const fontsReady = Promise.all([`400 100px Imbue`, `100px "Pinyon Script"`, `100px Belleza`, `500 40px Gupter`].map(f => document.fonts.load(f))).catch(() => {});

/* título de marca em canvas: caixa alta + palavra em Script */
const fitCaps = (ctx, lines, maxW, maxFs) => { ctx.font = `400 100px ${F.cap}`; const wm = Math.max(...lines.map(l => ctx.measureText(l).width), 1); return Math.min(maxFs, 100 * maxW / wm); };
const splitCaps = s => { s = s.trim().toUpperCase(); if (s.length < 11 || !s.includes(' ')) return s ? [s] : []; const ws = s.split(/\s+/); let best = [s], bd = 1e9; for (let i = 1; i < ws.length; i++) { const a = ws.slice(0, i).join(' '), b = ws.slice(i).join(' '), d = Math.abs(a.length - b.length); if (d < bd) { bd = d; best = [a, b]; } } return best; };
const drawTitle = (ctx, o) => {
  const lines = splitCaps(o.caps), post = o.post ? [o.post.toUpperCase()] : [];
  const fs = fitCaps(ctx, [...lines, ...post, ' '], o.w, o.maxFs) * (lines.length ? 1 : .8);
  let y = o.y; const lh = fs * .86;
  if (o.sup) { const ss = Math.max(fs * .2, 18); ctx.font = `500 ${ss}px ${F.txt}`; ctx.fillStyle = o.cap; ctx.textBaseline = 'alphabetic'; if (ctx.letterSpacing !== undefined) ctx.letterSpacing = (ss * .14) + 'px'; ctx.fillText(o.sup.toUpperCase(), o.x, y + ss); if (ctx.letterSpacing !== undefined) ctx.letterSpacing = '0px'; y += ss * 1.9; }
  ctx.font = `400 ${fs}px ${F.cap}`; ctx.fillStyle = o.cap;
  lines.forEach(l => { y += lh; ctx.fillText(l, o.x, y); });
  const ws = fs * (lines.length ? .92 : 1.25);
  if (o.word) { ctx.font = `400 ${ws}px ${F.scr}`; ctx.fillStyle = o.scr; y += lines.length ? ws * .62 : ws * .8; ctx.fillText(o.word, o.x + (lines.length ? o.w * .16 : 0), y); }
  if (post.length) { ctx.font = `400 ${fs}px ${F.cap}`; ctx.fillStyle = o.cap; y += lh * .95; ctx.fillText(post[0], o.x, y); }
  return { bottom: y + fs * .25, fs };
};

/* ---------- Lenis + ScrollTrigger ---------- */
if (!RM && window.Lenis) {
  lenis = new Lenis({ lerp: .12, wheelMultiplier: 1 });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add(t => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
}
const go = (target, opts = {}) => {
  const el = typeof target === 'string' ? $(target) : target;
  if (lenis) lenis.scrollTo(el ?? target, { offset: 0, duration: 1.2, ...opts });
  else if (typeof target === 'number') scrollTo({ top: target }); else el && el.scrollIntoView();
};
document.addEventListener('click', e => {
  const a = e.target.closest('a[href^="#"]'); if (!a) return;
  const id = a.getAttribute('href'); if (id.length < 2 || !$(id)) return;
  e.preventDefault(); if (menuOpen) closeMenu(true); go(id); history.replaceState(null, '', id);
});

/* ---------- títulos em letras e palavras em Script ---------- */
$$('[data-split]').forEach(el => {
  el.setAttribute('aria-label', el.textContent.trim());
  el.innerHTML = el.textContent.trim().split(/\s+/).map(w => `<span class="split-w" aria-hidden="true">${[...w].map(c => `<span class="split-c">${esc(c)}</span>`).join('')}</span>`).join(' ');
  if (RM) return;
  gsap.from($$('.split-c', el), { yPercent: 112, duration: 1, ease: 'expo.out', stagger: .03, scrollTrigger: { trigger: el, start: 'top 90%', once: true } });
});
/* observa o pai: o clip-path inicial esconde a própria palavra e o observer não a veria */
const scrIO = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { $$('.scr-auto', e.target).forEach(w => w.classList.add('on')); scrIO.unobserve(e.target); } }), { rootMargin: '0px 0px -15% 0px' });
new Set($$('.scr-auto').map(el => el.parentElement)).forEach(p => scrIO.observe(p));
const rewrite = el => { if (RM) return; el.classList.remove('on'); void el.offsetWidth; el.classList.add('on'); };

/* ---------- listras de transição entre capítulos ---------- */
if (!RM) $$('.wipe').forEach(w => {
  w.style.setProperty('--from', `var(--${w.dataset.from})`);
  const n = isMob() ? 10 : 16, ws = keyW(n, 1.5, .25);
  w.innerHTML = [0, 1].map(() => `<div>${ws.map(f => `<i style="flex:${f.toFixed(3)} 0 0"></i>`).join('')}</div>`).join('');
  const rows = $$('div', w);
  const tl = gsap.timeline({ scrollTrigger: { trigger: w.parentElement, start: 'top bottom', end: 'top 25%', scrub: .3 } });
  tl.fromTo($$('i', rows[0]), { scaleX: 1 }, { scaleX: 0, ease: 'power2.in', stagger: { each: .05, from: 'end' }, duration: .6 }, 0)
    .fromTo($$('i', rows[1]), { scaleX: 1 }, { scaleX: 0, ease: 'power2.in', stagger: { each: .05, from: 'start' }, duration: .6 }, .12);
});

/* ---------- cabeçalho: capítulo atual, cores, progresso, link e cor da barra do navegador ---------- */
const chapters = $$('main > section.ch, .ft');
const hd = $('#hd'), where = $('#where'), whereN = $('#whereN'), prog = $('#prog'), themeMeta = $('meta[name=theme-color]');
prog.innerHTML = chapters.map(() => '<b></b>').join('');
const progB = $$('b', prog);
const HDC = { dk: ['dk', 'mint', 'coral'], mint: ['mint', 'dk', 'coral'], blue: ['blue', 'mint', 'coral'], coral: ['dk', 'mint', 'coral'], paper: ['paper', 'dk', 'coral'] };
let curCh = null, hashReady = false;
const setChapter = s => {
  if (s === curCh) return; curCh = s; const i = chapters.indexOf(s), [b, f, p] = HDC[s.dataset.bg];
  hd.style.setProperty('--hb', `var(--${b})`); hd.style.setProperty('--hf', `var(--${f})`); hd.style.setProperty('--hp', `var(--${p})`);
  themeMeta.setAttribute('content', C[s.dataset.bg] || C.dk);
  progB.forEach((x, k) => x.classList.toggle('cur', k === i));
  $$('#menuList a').forEach((a, k) => a.setAttribute('aria-current', k === i ? 'true' : 'false'));
  if (hashReady && location.hash !== '#' + s.id) history.replaceState(null, '', '#' + s.id);
  const set = () => { where.textContent = s.dataset.ch; whereN.textContent = String(i + 1).padStart(2, '0'); };
  if (RM) { set(); return; }
  gsap.timeline().to(where, { yPercent: -110, duration: .2, ease: 'power2.in' }).add(set).fromTo(where, { yPercent: 110 }, { yPercent: 0, duration: .4, ease: 'expo.out' });
};
const updProg = () => { const y = scrollY + 90; chapters.forEach((s, i) => { const t = s.offsetTop, h = s.offsetHeight || 1; progB[i].style.setProperty('--p', clamp((y - t) / h, 0, 1).toFixed(3)); }); };
ScrollTrigger.addEventListener('refresh', updProg);
if (lenis) lenis.on('scroll', updProg); else addEventListener('scroll', updProg, { passive: true });

/* ---------- índice ---------- */
const menu = $('#menu'), menuBtn = $('#menuBtn'), menuKeys = $('.menu-keys');
const navItems = chapters.map(s => [s.id, s.dataset.ch]);
$('#menuList').innerHTML = navItems.map(([id, n]) => `<li><a href="#${id}">${esc(n)}</a></li>`).join('');
$('#ftNav').innerHTML = navItems.slice(0, -1).map(([id, n]) => `<li><a href="#${id}">${esc(n)}</a></li>`).join('');
menuKeys.innerHTML = keyW(14, 1.3, .35).map(f => `<i style="flex:${f.toFixed(2)} 0 0"></i>`).join('');
let menuOpen = false;
const openMenu = () => {
  if (menuOpen) return; menuOpen = true; menu.hidden = false; menuBtn.setAttribute('aria-expanded', 'true'); openModal(menu, () => closeMenu(), menuBtn);
  const cur = $('#menuList a[aria-current=true]') || $('#menuList a');
  if (RM) { cur.focus(); return; }
  gsap.timeline().fromTo($$('i', menuKeys), { scaleY: 0 }, { scaleY: 1, duration: .4, ease: 'expo.inOut', stagger: .015 })
    .fromTo('.menu-in', { autoAlpha: 0 }, { autoAlpha: 1, duration: .2 }, '-=.12')
    .fromTo('.menu-list li', { y: 24, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: .4, ease: 'expo.out', stagger: .02 }, '<');
  cur.focus({ preventScroll: true });
};
function closeMenu(fast) {
  if (!menuOpen) return; menuOpen = false; menuBtn.setAttribute('aria-expanded', 'false');
  const fin = () => { menu.hidden = true; };
  closeModal(menu);
  if (RM || fast) { fin(); return; }
  gsap.timeline({ onComplete: fin }).to('.menu-in', { autoAlpha: 0, duration: .12 }).to($$('i', menuKeys), { scaleY: 0, transformOrigin: 'bottom', duration: .26, ease: 'power3.in', stagger: .008 }).set($$('i', menuKeys), { transformOrigin: 'top' });
}
menuBtn.addEventListener('click', () => menuOpen ? closeMenu() : openMenu());
$('#menuClose').addEventListener('click', () => closeMenu());
const linkFor = id => (framed ? ARTIFACT : location.href.split('#')[0]) + '#' + id;
$('#copyLink').addEventListener('click', e => copy(linkFor((curCh || chapters[0]).id), 'Link do capítulo copiado.', e.currentTarget));
const mb = $('#motionBtn'); mb.setAttribute('aria-pressed', RM); mb.textContent = RM ? 'Menos movimento: ligado' : 'Menos movimento';
mb.addEventListener('click', () => { store.set('rm', 0); try { localStorage.setItem('milano-rm', RM ? '0' : '1'); } catch (e) {} location.reload(); });

/* ---------- busca (/ ou Ctrl K) e atalhos (?) ---------- */
const pal = $('#pal'), palIn = $('#palIn'), palList = $('#palList');
const PI = [...navItems.map(([id, n], i) => ({ t: n, s: 'Capítulo ' + String(i + 1).padStart(2, '0'), k: n + ' ' + id, run: () => go('#' + id) })),
  ...['dk', 'mint', 'blue', 'coral', 'black', 'white'].map(k => ({ t: `${NAME[k]} ${C[k]}`, sw: C[k], s: 'Copiar HEX de tela', k: `cor ${NAME[k]} hex ${C[k]} rgb ${rgb(C[k])}`, run: () => copy(C[k], C[k] + ' copiado.') })),
  ...['dk', 'mint', 'blue', 'coral'].map(k => ({ t: `Pantone ${MANUAL[k][1]}`, sw: C[k], s: NAME[k] + ' no impresso', k: `pantone impresso ${NAME[k]} ${MANUAL[k][0]}`, run: () => copy('Pantone ' + MANUAL[k][1], 'Pantone ' + MANUAL[k][1] + ' copiado.') })),
  { t: 'Versões do logo', s: 'Uso do logo', k: 'logo versoes combinacoes cores', run: () => go('#uso') },
  { t: 'Área de proteção', s: 'Uso do logo', k: 'logo protecao margem respiro 2x', run: () => go('#protecao') },
  { t: 'Redução mínima', s: 'Uso do logo', k: 'logo tamanho minimo 100 px 25 mm', run: () => go('#minimo') },
  { t: 'Teste de contraste', s: 'Cores', k: 'contraste combinacao acessibilidade wcag', run: () => go('.pairs') },
  { t: 'Laboratório de títulos', s: 'Tipografia', k: 'titulo script fonte old money laboratorio', run: () => go('#lab') },
  { t: 'Gerador de listras', s: 'Grafismo', k: 'listras teclas grafismo gerador', run: () => go('#gStage') },
  { t: 'Montar placa', s: 'Ícones', k: 'placa sinalizacao icone seta', run: () => go('#placa') },
  { t: 'Baixar o kit (.zip)', s: 'Kit de arquivos', k: 'kit zip baixar arquivos svg logo download', run: () => go('#kitAll') },
  { t: 'Estúdio de peças', s: 'Post, story, cartaz', k: 'estudio post story cartaz png peca', run: () => go('#estudio') }];
let palSel = 0, palRes = [];
const palRender = () => { const q = norm(palIn.value.trim()); palRes = (q ? PI.filter(it => q.split(/\s+/).every(w => norm(it.t + ' ' + it.k + ' ' + it.s).includes(w))) : PI.slice(0, 16)).slice(0, 30); palSel = clamp(palSel, 0, Math.max(0, palRes.length - 1));
  palList.innerHTML = palRes.length ? palRes.map((it, i) => `<li role="option" id="po${i}" aria-selected="${i === palSel}" data-i="${i}"><span>${it.sw ? `<i class="sw" style="background:${it.sw}"></i>` : ''}${esc(it.t)}</span><small>${esc(it.s)}</small></li>`).join('') : '<li aria-disabled="true">Nada encontrado. Tente "logo", "rosa" ou "placa".</li>';
  palIn.setAttribute('aria-activedescendant', palRes.length ? 'po' + palSel : ''); const s = $('#po' + palSel); s && s.scrollIntoView({ block: 'nearest' }); };
const closePal = () => { if (pal.hidden) return; pal.hidden = true; closeModal(pal); };
const openPal = () => { if (!pal.hidden) return; if (menuOpen) closeMenu(true); pal.hidden = false; palIn.value = ''; palSel = 0; palRender(); openModal(pal, closePal); palIn.focus(); };
const palRun = i => { const it = palRes[i]; if (!it) return; closePal(); setTimeout(it.run, 30); };
palIn.addEventListener('input', () => { palSel = 0; palRender(); });
palIn.addEventListener('keydown', e => { if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); palSel = clamp(palSel + (e.key === 'ArrowDown' ? 1 : -1), 0, palRes.length - 1); palRender(); } if (e.key === 'Enter') { e.preventDefault(); palRun(palSel); } });
palList.addEventListener('click', e => { const li = e.target.closest('[data-i]'); if (li) palRun(+li.dataset.i); });
pal.addEventListener('click', e => { if (e.target === pal) closePal(); });
$('#searchBtn').addEventListener('click', openPal);
const help = $('#help');
const closeHelp = () => { if (help.hidden) return; help.hidden = true; closeModal(help); };
const openHelp = () => { if (!help.hidden) return; if (menuOpen) closeMenu(true); help.hidden = false; openModal(help, closeHelp); $('#helpX').focus(); };
$('#helpX').addEventListener('click', closeHelp); $('#helpBtn').addEventListener('click', openHelp);
help.addEventListener('click', e => { if (e.target === help) closeHelp(); }); dlg.addEventListener('click', e => { if (e.target === dlg) closeDlg(); });
const stepCh = d => { const i = chapters.indexOf(curCh || chapters[0]); const n = chapters[clamp(i + d, 0, chapters.length - 1)]; go(n); };
document.addEventListener('keydown', e => {
  if (e.defaultPrevented || e.altKey) return;
  const typing = e.target.closest && e.target.closest('input,textarea,select,[contenteditable]');
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); pal.hidden ? openPal() : closePal(); return; }
  if (typing || e.metaKey || e.ctrlKey || modals.length) return;
  const k = e.key.toLowerCase();
  if (k === '/') { e.preventDefault(); openPal(); } else if (e.key === '?') { e.preventDefault(); openHelp(); }
  else if (k === 'j') stepCh(1); else if (k === 'k') stepCh(-1); else if (k === 'i' || k === 'e') { e.preventDefault(); openMenu(); }
});

/* tecla C: copia o HEX da faixa de cor sob o cursor */
let hovBand = null;
document.addEventListener('pointermove', e => { hovBand = e.target.closest ? e.target.closest('.band') : null; }, { passive: true });
document.addEventListener('keydown', e => {
  if (e.key.toLowerCase() !== 'c' || e.metaKey || e.ctrlKey || e.altKey || modals.length || !hovBand) return;
  if (e.target.closest && e.target.closest('input,textarea,select,[contenteditable]')) return;
  const k = hovBand.dataset.k; copy(C[k], C[k] + ' copiado.', hovBand);
});

/* ---------- cursor: ponto, anel e o que o clique faz ---------- */
if (FINE && !RM) {
  const cur = $('#cursor'), ct = $('#cursorT'); let tx = -100, ty = -100, x = -100, y = -100;
  const LBL = [['.combos button,.gcard', 'Ampliar'], ['.band', 'Abrir códigos'], ['.code,[data-cp]', 'Copiar'], ['.zone-drag,.dd-logo', 'Arraste'], ['.g-stage', 'Arraste'], ['.camp-track', 'Arraste']];
  let cIdle = 0;
  addEventListener('pointermove', e => { tx = e.clientX; ty = e.clientY; const t = e.target.closest ? e.target : null; cur.classList.add('on'); clearTimeout(cIdle); cIdle = setTimeout(() => cur.classList.remove('on'), 1400);
    const txt = t && t.closest('input,textarea,select'); cur.classList.toggle('txt', !!txt);
    cur.classList.toggle('big', !!(t && t.closest('a,button,label,canvas,.gcard,.camp-track')));
    const l = t && LBL.find(([s]) => t.closest(s)); cur.classList.toggle('lbl', !!l); if (l) ct.textContent = l[1]; }, { passive: true });
  document.documentElement.addEventListener('mouseleave', () => cur.classList.remove('on'));
  gsap.ticker.add(() => { if (Math.abs(tx - x) + Math.abs(ty - y) < .2) return; x += (tx - x) * .3; y += (ty - y) * .3; cur.style.transform = `translate(${x}px,${y}px)`; });
}

/* ========== 1 ABERTURA: a foto da rede está lá desde o início ========== */
const heroLogo = $('#heroLogo');
heroLogo.innerHTML = $('#lk').innerHTML;
const hk = $('#heroKeys'), hn = isMob() ? 12 : 22, hws = keyW(hn, 1.4, .1);
hk.innerHTML = [0, 1].map(r => `<div>${(r ? [...hws].reverse() : hws).map(f => `<i style="flex:${f.toFixed(3)} 0 0;margin-right:${(1 - f) * 2.2}vw"></i>`).join('')}</div>`).join('');
$$('[data-cascade]').forEach(el => { el.innerHTML = el.textContent.split(' ').map(w => `<span class="w">${esc(w)}</span>`).join(' '); });
if (RM) {
  $$('path', heroLogo).forEach(p => { p.style.fillOpacity = 1; p.style.strokeWidth = 0; p.style.strokeDashoffset = 0; });
  $('#heroScr').classList.add('scr-auto', 'on'); gsap.set('.hero-photo', { scale: 1 });
} else {
  $('#heroScr').classList.add('write');
  const intro = gsap.timeline({ delay: .1 });
  intro.fromTo('.hero-photo', { scale: 1.16 }, { scale: 1.08, duration: 2.4, ease: 'expo.out' }, 0)
    .from($$('i', hk), { yPercent: -460, duration: 1, ease: 'expo.out', stagger: { each: .02, from: 'random' } }, 0)
    .fromTo($$('path', heroLogo), { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1, ease: 'power2.inOut', stagger: .04 }, .1)
    .to($$('path', heroLogo), { fillOpacity: 1, strokeWidth: 0, duration: .5, ease: 'power1.out', stagger: .02 }, .9)
    .from($$('.hero-content .w'), { yPercent: 80, autoAlpha: 0, duration: .7, ease: 'expo.out', stagger: .06 }, .6)
    .add(() => $('#heroScr').classList.add('on'), 1.2)
    .from('.hero-go', { y: 20, autoAlpha: 0, duration: .6, ease: 'expo.out' }, 1.4);
  if (!NOPIN) {
    const tl = gsap.timeline({ scrollTrigger: { trigger: '#abertura', start: 'top top', end: () => '+=' + innerHeight * (isMob() ? .8 : 1.1), pin: true, scrub: .5 } });
    tl.to('.hero-content', { yPercent: -16, autoAlpha: 0, duration: .45, ease: 'power2.in' }, 0)
      .to(hk, { yPercent: 105, duration: .4, ease: 'power2.in' }, 0)
      .to('#heroScrim', { opacity: .12, duration: .6, ease: 'power1.inOut' }, .1)
      .to('.hero-photo', { scale: 1, duration: 1, ease: 'none' }, 0);
  }
}

/* ========== 2 DESAFIO: teclas da foto se alinham ao rolar; palavras acendem; sem fixar ========== */
const dw = $('#desafioWords');
dw.innerHTML = dw.textContent.split(' ').map(w => `<span class="wd">${esc(w)}</span>`).join(' ');
const dStrips = $('#dstrips'), DN = 10;
dStrips.innerHTML = Array.from({ length: DN }, (_, i) => `<i class="dstrip" style="background-position:${(i / (DN - 1) * 100).toFixed(3)}% 50%"></i>`).join('');
const dSts = $$('.dstrip', dStrips), dWds = $$('.wd', dw);
if (RM || NOPIN) { dWds.forEach(w => w.style.opacity = 1); }
else {
  if (isMob()) dWds.forEach(w => w.style.opacity = 1);
  else gsap.fromTo(dWds, { opacity: .2 }, { opacity: 1, stagger: .03, ease: 'none', scrollTrigger: { trigger: dw, start: 'top 85%', end: 'bottom 50%', scrub: .4 } });
  gsap.fromTo(dSts, { yPercent: i => (i % 2 ? 1 : -1) * 55, autoAlpha: 0 }, { yPercent: 0, autoAlpha: 1, ease: 'power2.out', stagger: { each: .05, from: 'start' },
    scrollTrigger: { trigger: '#desafioPhoto', start: 'top 92%', end: 'top 30%', scrub: .6 } });
}

/* ========== 3 CONCEITO: o mosaico se monta ao entrar, desmonta e remonta ========== */
const mos = $('#mosaic'), mq = isMob() ? '-960' : '';
const tiles = ['moodboard-1', 'moodboard-2'].map(img => Array.from({ length: 12 }, (_, k) => { const c = k % 4, r = (k / 4) | 0; const d = document.createElement('div'); d.className = 'tl'; d.style.cssText = `left:${c * 25}%;top:${r * 33.334}%;background-image:url(assets/img/${img}${mq}.webp);background-position:${c / 3 * 100}% ${r / 2 * 100}%`; mos.append(d); return d; }));
const rnd = (a, b) => a + Math.random() * (b - a);
const scatter = () => ({ xPercent: rnd(-220, 220), yPercent: rnd(-180, 180), rotation: rnd(-30, 30), scale: rnd(.3, .7), autoAlpha: 0 });
const mcap = $('#mosaicCap');
if (NOPIN) { gsap.set(tiles[1], { autoAlpha: 0 }); }
else {
  tiles.forEach(set => set.forEach(t => gsap.set(t, scatter())));
  gsap.to(tiles[0], { xPercent: 0, yPercent: 0, rotation: 0, scale: 1, autoAlpha: 1, ease: 'power3.out', stagger: { each: .03, from: 'random' }, scrollTrigger: { trigger: '#conceito', start: 'top 85%', end: 'top 5%', scrub: .5 } });
  const tl = gsap.timeline({ scrollTrigger: { trigger: '#conceito', start: 'top top', end: () => '+=' + innerHeight * 1.5, pin: '.conceito-stage', scrub: .6,
    onUpdate: s => { const t = s.progress > .5 ? 'Guarda-sóis, listras, hotéis e drinks.' : 'Cartazes, hotéis, bares e o tênis.'; if (mcap.textContent !== t) mcap.textContent = t; } } });
  tl.to({}, { duration: .15 })
    .to(tiles[0], { yPercent: () => rnd(-180, 180), xPercent: () => rnd(-200, 200), rotation: () => rnd(-35, 35), scale: .3, autoAlpha: 0, duration: .4, ease: 'power2.in', stagger: { each: .018, from: 'center' } })
    .to(tiles[1], { xPercent: 0, yPercent: 0, rotation: 0, scale: 1, autoAlpha: 1, duration: .5, ease: 'power3.out', stagger: { each: .022, from: 'random' } }, '-=.15')
    .to({}, { duration: .2 });
  tl.fromTo(mos, { scale: .97, rotation: -.8 }, { scale: 1.02, rotation: .8, duration: tl.duration(), ease: 'none' }, 0);
}

/* ========== 4 PERSONALIDADE ========== */
const TRAITS = [['Formal', 5], ['Séria', 5], ['Impositiva', 5], ['Cumpridora', 5], ['Motivadora', 5], ['Aguerrida', 4], ['Masculina', 4],
  ['Conservadora', 4], ['Racional', 4], ['Experiente', 4], ['Clássica', 4], ['Rebuscada', 3], ['Discreta', 3], ['Extrovertida', 3]];
const trEl = $('#traits');
trEl.innerHTML = TRAITS.map(([n, v]) => `<li class="trait" tabindex="0" role="button" aria-label="${n}: ${v} de 5"><b>${n}</b><span class="kb" aria-hidden="true">${[0, 1, 2, 3, 4].map(i => `<i class="${i < v ? 'f' : ''}"></i>`).join('')}</span><span class="v" aria-hidden="true">${v}/5</span></li>`).join('');
const togTrait = li => { $$('.trait.show', trEl).forEach(o => o !== li && o.classList.remove('show')); li.classList.toggle('show'); tap(); };
trEl.addEventListener('click', e => { const li = e.target.closest('.trait'); if (li) togTrait(li); });
trEl.addEventListener('keydown', e => { if ((e.key === 'Enter' || e.key === ' ') && e.target.closest('.trait')) { e.preventDefault(); togTrait(e.target.closest('.trait')); } });
const filled = $$('.kb i.f', trEl);
if (RM) filled.forEach(i => i.style.setProperty('--f', 1));
else gsap.fromTo(filled, { '--f': 0 }, { '--f': 1, ease: 'power2.out', stagger: .04, scrollTrigger: { trigger: trEl, start: 'top 85%', end: 'bottom 70%', scrub: .5 } });

/* ========== 5 LOGO: construção em cena fixa ========== */
const bl = $('#buildLogo');
bl.innerHTML = `<g>${$('#lk').innerHTML.replace(/<path /g, '<path class="lp" ')}</g>
<g>${[LK.top, LK.base, LK.pcTop, LK.pcBot].map(y => `<line class="guia" x1="-40" x2="1782" y1="${y}" y2="${y}"/>`).join('')}
${[0, LK.w].map(x => `<line class="guia" y1="-60" y2="${LK.pcBot + 60}" x1="${x}" x2="${x}"/>`).join('')}
<path class="cota" pathLength="1" d="M1790 ${LK.top}H1830V${LK.base}H1790"/>
<path class="cota" pathLength="1" d="M1790 ${LK.base + 10}H1830V${LK.pcTop - 4}H1790"/>
<path class="cota" pathLength="1" d="M1790 ${LK.pcTop + 4}H1830V${LK.pcBot}H1790"/>
<path class="cota" pathLength="1" d="M0 ${LK.pcBot + 90}V${LK.pcBot + 130}H${LK.w}V${LK.pcBot + 90}"/>
<text x="1860" y="${(LK.top + LK.base) / 2 + 28}">4x</text><text x="1860" y="${(LK.base + LK.pcTop) / 2 + 28}">1,4x</text>
<text x="1860" y="${(LK.pcTop + LK.pcBot) / 2 + 28}">x</text><text x="${LK.w / 2}" y="${LK.pcBot + 240}" text-anchor="middle">20x</text></g>`;
const lvs = $$('.lv'), stepLis = $$('#steps li'), stepNow = $('#stepNow');
let stepCur = -1;
const setStep = i => { if (i === stepCur) return; stepCur = i; stepLis.forEach((li, k) => { li.classList.toggle('on', k === i); $('button', li).setAttribute('aria-current', k === i ? 'step' : 'false'); });
  const li = stepLis[i]; stepNow.innerHTML = `<b>${i + 1}. ${esc($('b', li).textContent)}</b>${esc($('span', li).textContent)}`; };
setStep(0);
let logoST = null;
if (NOPIN) { stepLis.forEach(li => li.classList.add('on')); gsap.set('#buildLogo .lp', { strokeDashoffset: 0, fillOpacity: 1, strokeWidth: 0 }); gsap.set('#buildLogo .cota', { strokeDashoffset: 0 }); gsap.set(['#buildLogo .guia', '#buildLogo text'], { opacity: 1 }); }
else {
  const tl = gsap.timeline({ scrollTrigger: { trigger: '#logo', start: 'top top', end: () => '+=' + innerHeight * 3.4, pin: '.logo-stage', scrub: .5, onUpdate: s => setStep(Math.min(4, Math.floor(s.progress * 5 + .05))) } });
  logoST = tl.scrollTrigger;
  tl.fromTo(lvs[0], { scale: 1.12 }, { scale: 1, duration: 1, ease: 'none' }, 0);
  [1, 2, 3].forEach(k => tl.fromTo(lvs[k], { clipPath: 'inset(0% 0% 0% 100%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: .5, ease: 'power3.inOut' }, k - .2));
  [1, 2].forEach(k => tl.fromTo(lvs[k], { scale: 1.06 }, { scale: 1, duration: 1.2, ease: 'none', immediateRender: false }, k - .2));
  tl.fromTo('#buildLogo', { scale: .94 }, { scale: 1, duration: 2, ease: 'none', immediateRender: false }, 2.8);
  tl.to('#buildLogo .lp', { strokeDashoffset: 0, duration: .55, ease: 'power1.inOut', stagger: .018 }, 2.95)
    .to('#buildLogo .lp', { fillOpacity: 1, strokeWidth: 0, duration: .25, stagger: .01 }, 3.45)
    .to('#buildLogo .guia', { opacity: 1, duration: .2 }, 3.95)
    .to('#buildLogo .cota', { strokeDashoffset: 0, duration: .4, stagger: .08 }, 4.05)
    .to('#buildLogo text', { opacity: 1, duration: .2, stagger: .06 }, 4.3)
    .to({}, { duration: .55 }, 4.5);
}
$$('#steps button').forEach((b, i) => b.addEventListener('click', () => {
  tap(); if (!logoST) return; const s = logoST; go(s.start + (s.end - s.start) * (i + .5) / 5, { duration: 1 });
}));

/* versões aprovadas: as listras atrás do logo, como nas páginas */
const COMBOS = [['dk', 'mint'], ['mint', 'dk'], ['blue', 'mint'], ['mint', 'blue'], ['coral', 'dk'], ['white', 'black']];
const NB = { coral: [C.dk, C.mint] };
$('#combos').innerHTML = COMBOS.map(([b, f]) => { const [nb, nf] = NB[b] || ['transparent', C[f]]; const k = TONE[b] && b !== 'mint';
  return `<li><button type="button" style="background:${C[b]};--nb:${nb};--nf:${nf}" data-b="${b}" data-f="${f}" aria-label="${NAME[f]} sobre ${NAME[b].toLowerCase()}: ver em tela cheia">${k ? `<span class="ck" style="--k:${TONE[b]}" aria-hidden="true">${keysHTML(isMob() ? 9 : 14, 1.5, .1, 0)}</span>` : ''}<span class="lg"><svg viewBox="0 0 1742 566" aria-hidden="true" style="fill:${C[f]}"><use href="#lk"/></svg></span><span class="nm" aria-hidden="true"><span>${NAME[f]} sobre ${NAME[b].toLowerCase()}</span><span>${fmtR(ratio(C[b], C[f]))}:1</span></span></button></li>`; }).join('');
if (!RM) gsap.from('#combos li', { y: 40, autoAlpha: 0, duration: .8, ease: 'expo.out', stagger: .06, scrollTrigger: { trigger: '#combos', start: 'top 85%', once: true } });

/* tela cheia (inundação): Esc, foco preso, fundo clicável, deslizar na galeria */
const flood = $('#flood'), floodIn = $('#floodIn'); let floodNav = null;
const openFlood = (from, bg, fg, html, nav) => {
  floodNav = nav || null;
  flood.style.setProperty('--fb', bg); flood.style.setProperty('--ff', fg); flood.classList.toggle('on-coral', bg === C.coral);
  floodIn.innerHTML = html; keyBtns(floodIn); const first = flood.hidden; flood.hidden = false;
  if (first) openModal(flood, closeFlood, from);
  const r = from ? from.getBoundingClientRect() : { top: innerHeight / 2, left: innerWidth / 2, right: innerWidth / 2, bottom: innerHeight / 2 };
  if (!RM && first) { gsap.fromTo(flood, { clipPath: `inset(${r.top}px ${innerWidth - r.right}px ${innerHeight - r.bottom}px ${r.left}px round 4px)` }, { clipPath: 'inset(0px 0px 0px 0px round 0px)', duration: .6, ease: 'expo.inOut' });
    gsap.from(floodIn.children, { y: 24, autoAlpha: 0, duration: .5, ease: 'expo.out', stagger: .04, delay: .25 }); }
  $('#floodX').focus();
};
function closeFlood() { if (flood.hidden) return; const fin = () => { flood.hidden = true; gsap.set(flood, { clearProps: 'clipPath' }); };
  closeModal(flood); if (RM) fin(); else gsap.to(flood, { clipPath: `inset(50% 50% 50% 50% round 0px)`, duration: .35, ease: 'power3.in', onComplete: fin }); }
$('#floodX').addEventListener('click', closeFlood);
flood.addEventListener('click', e => { if (e.target === flood || e.target === floodIn) closeFlood(); });
flood.addEventListener('keydown', e => { if (floodNav && (e.key === 'ArrowRight' || e.key === 'ArrowLeft') && !e.target.closest('input')) { e.preventDefault(); floodNav(e.key === 'ArrowRight' ? 1 : -1); } });
let swX = null; flood.addEventListener('pointerdown', e => { if (floodNav && e.pointerType !== 'mouse') swX = e.clientX; });
flood.addEventListener('pointerup', e => { if (swX === null) return; const d = e.clientX - swX; swX = null; if (Math.abs(d) > 50) floodNav(d < 0 ? 1 : -1); });
$('#combos').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; const { b: bg, f } = b.dataset;
  openFlood(b, C[bg], C[f], `<h3 id="floodT" class="sr">${NAME[f]} sobre ${NAME[bg].toLowerCase()}</h3><svg class="fl-logo" viewBox="0 0 1742 566" aria-hidden="true"><use href="#lk"/></svg><p class="fl-cap">${NAME[f]} sobre ${NAME[bg].toLowerCase()}. Contraste ${fmtR(ratio(C[bg], C[f]))}:1.</p>`); });

/* foto da bandeira: parallax leve */
if (!RM) gsap.fromTo('#bandeira img', { yPercent: -12 }, { yPercent: 0, ease: 'none', scrollTrigger: { trigger: '#bandeira', start: 'top bottom', end: 'bottom top', scrub: true } });

/* área de proteção */
const zone = $('#zone'), zbox = $('#zoneBox'), zd = $('#zoneDrag'), zmsg = $('#zoneMsg');
let zHit = false;
const zCheck = () => { const a = zbox.getBoundingClientRect(), b = zd.getBoundingClientRect(); const hit = !(b.right < a.left || b.left > a.right || b.bottom < a.top || b.top > a.bottom);
  zone.classList.toggle('hit', hit); zmsg.classList.toggle('bad', hit); if (hit !== zHit && hit) tap(); zHit = hit;
  zmsg.textContent = hit ? 'O selo invadiu a área de proteção. Afaste-o: 2x livres em todos os lados.' : 'Área livre. O selo está fora da proteção.'; };
const zLayout = () => { const L = zbox.firstElementChild.getBoundingClientRect().width || 300; zbox.style.padding = (L * .1).toFixed(1) + 'px'; zCheck(); };
let zDrag = null;
const zMove = (x, y) => { const r = zone.getBoundingClientRect(), s = zd.offsetWidth; zd.style.left = clamp(x - r.left - s / 2, 0, r.width - s) + 'px'; zd.style.top = clamp(y - r.top - s / 2, 0, r.height - s) + 'px'; zCheck(); };
zd.addEventListener('pointerdown', e => { zDrag = e.pointerId; zd.setPointerCapture(e.pointerId); zd.classList.add('dragging'); });
zd.addEventListener('pointermove', e => { if (zDrag === e.pointerId) zMove(e.clientX, e.clientY); });
const zUp = () => { zDrag = null; zd.classList.remove('dragging'); };
zd.addEventListener('pointerup', zUp); zd.addEventListener('pointercancel', zUp);
zd.addEventListener('keydown', e => { const d = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key]; if (!d) return; e.preventDefault(); const r = zd.getBoundingClientRect(); zMove(r.left + r.width / 2 + d[0] * 16, r.top + r.height / 2 + d[1] * 16); });
$('#zoneReset').addEventListener('click', e => { zd.style.left = ''; zd.style.top = ''; zCheck(); done(e.currentTarget, 'Pronto ✓'); });
addEventListener('resize', zLayout); zLayout();

/* redução mínima */
const minIn = $('#minSize'), minLogo = $('#minLogo'), minSt = $('#minStage');
const minUpd = () => { const v = +minIn.value, bad = v < 100; minLogo.style.width = v + 'px'; $('#minRead').textContent = v + ' px'; minSt.classList.toggle('bad', bad);
  $('#minMsg').textContent = bad ? 'Abaixo de 100 px. PADEL CLUB perde a leitura: não use.' : 'Acima do mínimo. Pode usar.'; $('#minMsg').classList.toggle('bad', bad); };
minIn.addEventListener('input', minUpd); minUpd();

/* ========== 6 CORES ========== */
const BANDS = ['dk', 'mint', 'blue', 'coral', 'black', 'white'];
const bandFg = k => ({ dk: C.mint, mint: C.dk, blue: C.mint, coral: C.dk, black: C.white, white: C.dk }[k]);
$('#bands').innerHTML = BANDS.map(k => `<button type="button" class="band${['black', 'white'].includes(k) ? ' band-sm' : ''}" data-k="${k}" style="background:${C[k]};color:${bandFg(k)}" aria-label="${NAME[k]}, ${C[k]}: abrir os códigos">${TONE[k] ? `<span class="bk" style="--k:${TONE[k]}" aria-hidden="true">${keyW(12, 1.5, .1).map(f => `<i style="flex:${f.toFixed(3)} 0 0;margin-right:${((1 - f) * 2).toFixed(2)}%"></i>`).join('')}</span>` : ''}<b>${NAME[k]}</b><small>${C[k]}${MANUAL[k][1] ? `<em>Pantone ${MANUAL[k][1]}</em>` : ''}</small></button>`).join('');
$('#bands').addEventListener('click', e => { const b = e.target.closest('.band'); if (!b) return; const k = b.dataset.k, m = MANUAL[k];
  const codes = [['Tela · HEX', C[k]], ['Tela · RGB', rgb(C[k])], ...(m[1] ? [['Impresso · Pantone', 'Pantone ' + m[1]], ['Manual · HEX', m[0]]] : [])];
  openFlood(b, C[k], bandFg(k), `<h3 id="floodT">${NAME[k]}</h3><div class="codes">${codes.map(([l, v]) => `<button type="button" class="code" data-copy="${v}"><small>${l}</small><b>${v}</b></button>`).join('')}</div><p class="fl-cap">${m[1] ? 'Na tela, use o valor de tela: é a cor que a apresentação mostra. No impresso, use o Pantone. O HEX do manual fica como referência.' : 'Cor de apoio. Na apresentação, o logo em preto aparece sobre o branco.'} Toque num código para copiar.</p>`); });
floodIn.addEventListener('click', e => { const c = e.target.closest('[data-copy]'); if (c) { copy(c.dataset.copy, c.dataset.copy + ' copiado.'); c.classList.add('done'); setTimeout(() => c.classList.remove('done'), 900); } });
if (!RM) gsap.from('.band', { yPercent: 30, autoAlpha: 0, duration: .9, ease: 'expo.out', stagger: .07, scrollTrigger: { trigger: '#bands', start: 'top 80%', once: true } });

/* teste de combinação */
const pb = { b: 'dk', f: 'mint' };
const pairUpd = () => { const out = $('#pairOut'), bg = C[pb.b], fg = C[pb.f]; out.style.background = bg; out.style.color = fg;
  const r = ratio(bg, fg), lvl = r >= 7 ? 'AAA' : r >= 4.5 ? 'AA' : r >= 3 ? 'AA só para texto grande' : 'abaixo do mínimo';
  const ap = APPROVED.has(pb.b + '/' + pb.f);
  $('#pairRes').innerHTML = pb.b === pb.f ? 'Mesma cor no fundo e no texto: nada aparece.' : `<b>${fmtR(r)}:1</b> · ${lvl}. ${ap ? 'Versão do logo que está na apresentação.' : 'Esta versão do logo não está na apresentação.'}`; };
radios($('#pairBg'), BANDS.map(k => [k, NAME[k]]), pb.b, v => { pb.b = v; pairUpd(); }, it => dot(it[0]) + esc(it[1]));
radios($('#pairFg'), BANDS.map(k => [k, NAME[k]]), pb.f, v => { pb.f = v; pairUpd(); }, it => dot(it[0]) + esc(it[1]));
pairUpd();

/* ========== 7 TIPOGRAFIA: laboratório ========== */
const LAB0 = { a: 'Todo jogo é em', w: 'Casa', bg: 'dk', sup: '' };
const lab = { ...LAB0, ...store.get('lab', {}) };
const lin1 = $('#labIn1'), lin2 = $('#labIn2'), labScr = $('#labScr');
lin1.value = lab.a; lin2.value = lab.w;
const labFit = () => { const c = $('#labCaps'), art = $('#labArt'); c.style.fontSize = ''; const max = art.clientWidth * .86; if (c.scrollWidth > max) c.style.fontSize = (parseFloat(getComputedStyle(c).fontSize) * max / c.scrollWidth) + 'px'; };
const labRender = (write = true) => {
  const P = PAL[lab.bg], art = $('#labArt'); art.style.setProperty('--lb', P.bg); art.style.setProperty('--lc', P.cap); art.style.setProperty('--ls', P.scr);
  $('#labSup').textContent = lab.sup; $('#labCaps').textContent = lab.a.toUpperCase();
  const word = lab.w.trim(); labScr.textContent = word ? word.charAt(0).toUpperCase() + word.slice(1).replace(/\.*$/, '') + '.' : '';
  labScr.classList.add('write'); labFit(); if (write) rewrite(labScr); else if (RM) labScr.classList.add('on');
  const nw = lab.a.trim() ? lab.a.trim().split(/\s+/).length : 0, ws = word.split(/\s+/).filter(Boolean).length;
  $('#labChecks').innerHTML = [[nw > 0 && nw <= 5, `Caixa alta curta: ${nw} ${nw === 1 ? 'palavra' : 'palavras'} (até 5, sugestão)`], [ws === 1, ws === 1 ? 'Uma palavra em Script' : 'Use uma palavra só no Script'], [true, 'Script com inicial maiúscula e ponto final'], [true, `Script na cor de acento: ${P.scr === C.coral ? 'rosa' : 'verde escuro sobre o rosa'}`]].map(([ok, t]) => `<li class="${ok ? '' : 'no'}">${esc(t)}</li>`).join('');
  $$('#labPresets button').forEach(b => { const p = PHRASES[b.dataset.i]; b.setAttribute('aria-pressed', p[1] === lab.a && p[2].replace('.', '') === lab.w.replace('.', '')); });
  store.set('lab', lab);
};
let labT; const labIn = () => { lab.a = lin1.value; lab.w = lin2.value; lab.sup = ''; clearTimeout(labT); labT = setTimeout(() => labRender(true), 260); labRender(false); };
lin1.addEventListener('input', labIn); lin2.addEventListener('input', labIn);
const labBgSet = radios($('#labBg'), Object.keys(PAL).map(k => [k, PAL[k].n]), lab.bg, v => { lab.bg = v; labRender(true); }, it => dot(it[0]) + esc(it[1]));
$('#labPresets').innerHTML = PHRASES.map((p, i) => p[3] ? '' : `<button type="button" class="chip" aria-pressed="false" data-i="${i}">${esc(phraseTxt(p))}</button>`).join('');
$('#labPresets').addEventListener('click', e => { const b = e.target.closest('[data-i]'); if (!b) return; const p = PHRASES[b.dataset.i]; lab.sup = p[0]; lab.a = p[1]; lab.w = p[2].replace('.', ''); lin1.value = p[1]; lin2.value = lab.w; labRender(true); tap(); });
const labCanvas = () => { const P = PAL[lab.bg], W = 1920, H = 1080, cv = document.createElement('canvas'); cv.width = W; cv.height = H; const ctx = cv.getContext('2d');
  ctx.fillStyle = P.bg; ctx.fillRect(0, 0, W, H); drawLogo(ctx, W * .79, H * .07, W * .15, P.cap);
  const word = $('#labScr').textContent; const m = W * .07;
  const probe = drawTitle(document.createElement('canvas').getContext('2d'), { x: m, y: 0, w: W * .86, maxFs: H * .3, sup: lab.sup, caps: lab.a, word, cap: P.cap, scr: P.scr });
  drawTitle(ctx, { x: m, y: (H - probe.bottom) / 2, w: W * .86, maxFs: H * .3, sup: lab.sup, caps: lab.a, word, cap: P.cap, scr: P.scr }); return cv; };
$('#labPng').addEventListener('click', async e => { const b = e.currentTarget; await fontsReady; canvasPng(labCanvas(), 'milano-titulo.png', b); });
$('#labCopy').addEventListener('click', e => copy(`${lab.sup ? lab.sup + ' ' : ''}${lab.a.toUpperCase()} ${$('#labScr').textContent}`, 'Texto copiado.', e.currentTarget));
$('#labReset').addEventListener('click', e => { Object.assign(lab, LAB0); lin1.value = lab.a; lin2.value = lab.w; labBgSet(lab.bg, true); labRender(true); done(e.currentTarget, 'Pronto ✓'); });
labRender(false); fontsReady.then(() => labRender(false));
new IntersectionObserver((es, o) => es.forEach(e => { if (e.isIntersecting) { rewrite(labScr); o.disconnect(); } }), { threshold: .5 }).observe($('#labArt'));
addEventListener('resize', labFit);

/* ========== 8 GRAFISMO: gerador de listras ========== */
const G0 = { n: 14, a: 1.6, dir: 'v', pal: 'dk', logo: true };
const gS = { ...G0, ...store.get('listras', {}), live: 0 };
const gc = $('#gCanvas'), gx = gc.getContext('2d');
const GP = { dk: [C.dk, C.mint], mint: [C.mint, C.dk], blue: [C.blue, C.mint], coral: [C.coral, C.dk] };
const gPaint = (ctx, W, H, live) => { const [bg, fg] = GP[gS.pal], a = clamp(gS.a + live, 0, 3.4);
  ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H); keysCanvas(ctx, 0, 0, W, H, gS.n, a, fg, gS.dir === 'v');
  if (gS.logo) { const lw = W * .5, lh = lw * LK.h / LK.w, pad = lw * .1; ctx.fillStyle = bg; ctx.fillRect((W - lw) / 2 - pad, (H - lh) / 2 - pad, lw + 2 * pad, lh + 2 * pad); drawLogo(ctx, (W - lw) / 2, (H - lh) / 2, lw, fg); } };
/* a prévia é desenhada no tamanho de tela; o PNG sai em 1200 × 1500 */
const gSize = () => { const w = Math.round(Math.min(gc.clientWidth || 480, 900) * Math.min(devicePixelRatio || 1, 2)); if (w > 0 && gc.width !== w) { gc.width = w; gc.height = Math.round(w * 1.25); } };
const gDraw = () => { gPaint(gx, gc.width, gc.height, gS.live); $('#gNv').textContent = gS.n; $('#gAv').textContent = fmtR(gS.a); $('#gHud').textContent = `${gS.n} listras · aceleração ${fmtR(gS.a)}`; };
const gSave = () => store.set('listras', { n: gS.n, a: gS.a, dir: gS.dir, pal: gS.pal, logo: gS.logo });
const gDirSet = radios($('#gDir'), [['v', 'Verticais'], ['h', 'Horizontais']], gS.dir, v => { gS.dir = v; gDraw(); gSave(); });
const gPalSet = radios($('#gPal'), [['dk', 'Verde escuro e verde claro'], ['mint', 'Verde claro e verde escuro'], ['blue', 'Azul e verde claro'], ['coral', 'Rosa e verde escuro']], gS.pal, v => { gS.pal = v; gDraw(); gSave(); }, it => dot(it[0]) + esc(it[1]));
const gN = $('#gN'), gA = $('#gA'), gL = $('#gLogo');
const gSync = () => { gN.value = gS.n; gA.value = Math.round(gS.a * 10); gL.checked = gS.logo; };
gN.addEventListener('input', () => { gS.n = +gN.value; gDraw(); gSave(); });
gA.addEventListener('input', () => { gS.a = gA.value / 10; gDraw(); gSave(); });
gL.addEventListener('change', e => { gS.logo = e.target.checked; gDraw(); gSave(); });
const gst = $('#gStage'); let gd = null;
gst.addEventListener('pointerdown', e => { gd = { x: e.clientX, y: e.clientY, n: gS.n, a: gS.a }; gst.setPointerCapture(e.pointerId); gst.classList.add('drag'); });
gst.addEventListener('pointermove', e => { if (!gd) return; const r = gst.getBoundingClientRect(); gS.n = Math.round(clamp(gd.n + (e.clientX - gd.x) / r.width * 30, 5, 32)); gS.a = Math.round(clamp(gd.a - (e.clientY - gd.y) / r.height * 4, 0, 3) * 10) / 10; gSync(); gS.live = 0; gDraw(); });
const gUp = () => { if (!gd) return; gd = null; gst.classList.remove('drag'); gSave(); };
gst.addEventListener('pointerup', gUp); gst.addEventListener('pointercancel', gUp);
$('#gPng').addEventListener('click', e => { const cv = document.createElement('canvas'); cv.width = 1200; cv.height = 1500; gPaint(cv.getContext('2d'), 1200, 1500, 0); canvasPng(cv, 'milano-listras.png', e.currentTarget); });
$('#gSvg').addEventListener('click', e => { const [bg, fg] = GP[gS.pal], W = 1200, H = 1500; const r = keyRects(0, 0, W, H, gS.n, gS.a, gS.dir === 'v').map(([x, y, w, h]) => `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}"/>`).join('');
  let logo = ''; if (gS.logo) { const lw = W * .5, lh = lw * LK.h / LK.w, pad = lw * .1, s = lw / LK.w; logo = `<rect x="${(W - lw) / 2 - pad}" y="${(H - lh) / 2 - pad}" width="${lw + 2 * pad}" height="${lh + 2 * pad}" fill="${bg}"/><g fill="${fg}" transform="translate(${(W - lw) / 2} ${(H - lh) / 2}) scale(${s.toFixed(5)})">${$$('#lk path').map(p => `<path d="${p.getAttribute('d')}"/>`).join('')}</g>`; }
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}"><rect width="${W}" height="${H}" fill="${bg}"/><g fill="${fg}">${r}</g>${logo}</svg>`;
  save('milano-listras.svg', new Blob([svg], { type: 'image/svg+xml' }), svg, e.currentTarget); });
$('#gReset').addEventListener('click', e => { Object.assign(gS, G0); gSync(); gDirSet(gS.dir, true); gPalSet(gS.pal, true); store.del('listras'); gDraw(); done(e.currentTarget, 'Pronto ✓'); });
let gVis = false, gTick = 0; new IntersectionObserver(es => es.forEach(e => { gVis = e.isIntersecting; })).observe(gc);
if (!RM) gsap.ticker.add(t => { if (!gVis || gd || (gTick++ & 1)) return; gS.live = Math.sin(t * .9) * .35; gDraw(); });
const gResize = () => { gSize(); gDraw(); };
addEventListener('resize', gResize); gSync(); gResize(); fontsReady.then(gResize);

/* ========== 9 ÍCONES ========== */
const ICO = [['raquete', 'Raquete'], ['quadras', 'Quadras'], ['bola', 'Bola'], ['vestiarios', 'Vestiários'], ['chuveiro', 'Chuveiro'], ['feminino', 'Feminino'], ['masculino', 'Masculino'], ['piscina', 'Piscina'], ['cafe', 'Café'], ['restaurante', 'Restaurante'],
  ['bar', 'Bar'], ['loja', 'Loja'], ['servico', 'Serviço'], ['estacionamento', 'Estacionamento'], ['escada', 'Escada'], ['entrada', 'Entrada'], ['seta-cima', 'Seta para cima'], ['seta-direita', 'Seta para a direita'], ['seta-baixo', 'Seta para baixo'], ['seta-esquerda', 'Seta para a esquerda']];
const ig = $('#icoGrid');
ig.innerHTML = ICO.map(([k, n], i) => `<li><button type="button" data-k="${k}" aria-pressed="${i === 0}" aria-label="${n}"><svg viewBox="0 0 100 100" aria-hidden="true">${$('#i-' + k).innerHTML}</svg></button></li>`).join('');
$('#icoBg').innerHTML = Array.from({ length: 21 }, (_, i) => `<line x1="${i * 5}" x2="${i * 5}" y1="0" y2="100"/><line y1="${i * 5}" y2="${i * 5}" x1="0" x2="100"/>`).join('') + '<circle cx="50" cy="50" r="40"/><circle cx="50" cy="50" r="28"/><line x1="0" y1="0" x2="100" y2="100" style="stroke-opacity:.25"/><line x1="100" y1="0" x2="0" y2="100" style="stroke-opacity:.25"/>';
const icoPaths = $$('path', ig);
if (!RM) gsap.fromTo(icoPaths, { '--o': 1, '--fo': 0 }, { '--o': 0, '--fo': 1, ease: 'none', stagger: .004, scrollTrigger: { trigger: ig, start: 'top 85%', end: 'bottom 60%', scrub: .5 } });
let icoCur = 'raquete';
ig.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; $$('button', ig).forEach(o => o.setAttribute('aria-pressed', o === b)); const k = b.dataset.k, n = ICO.find(x => x[0] === k)[1]; icoCur = k; tap();
  const sel = $('#icoSel'); sel.innerHTML = $('#i-' + k).innerHTML; sel.setAttribute('aria-label', n); $('#icoCap').textContent = n;
  if (!RM) gsap.fromTo($$('path', sel), { strokeDasharray: 1, strokeDashoffset: 1, fillOpacity: 0, stroke: C.mint, strokeWidth: .8 }, { strokeDashoffset: 0, fillOpacity: 1, strokeWidth: 0, duration: .8, ease: 'power2.inOut', stagger: .04 }); });
$('#icoSel').innerHTML = $('#i-raquete').innerHTML;

/* montador de placas (canvas) */
const DEST = [['quadras', 'Quadras'], ['vestiarios', 'Vestiários'], ['bar', 'Bar'], ['restaurante', 'Restaurante'], ['cafe', 'Café'], ['piscina', 'Piscina'], ['loja', 'Loja'], ['estacionamento', 'Estacionamento'], ['entrada', 'Entrada'], ['escada', 'Escada'], ['chuveiro', 'Chuveiro'], ['feminino', 'Feminino'], ['masculino', 'Masculino'], ['servico', 'Serviço']];
const ARR = [['seta-cima', '↑ Para cima'], ['seta-direita', '→ Direita'], ['seta-esquerda', '← Esquerda'], ['seta-baixo', '↓ Para baixo'], ['', 'Sem seta']];
const P0 = { type: 'lista', pal: 'dk', rows: [['seta-cima', 'quadras'], ['seta-direita', 'vestiarios'], ['seta-esquerda', 'bar'], ['seta-direita', 'restaurante']], next: 0 };
const pS = { ...JSON.parse(JSON.stringify(P0)), ...store.get('placa', {}) };
const PP = { dk: [C.dk, C.mint, C.coral], mint: [C.mint, C.dk, C.coral], coral: [C.coral, C.dk, C.dk], blue: [C.blue, C.mint, C.coral] };
const pc = $('#pCanvas'), px = pc.getContext('2d');
const pDraw = () => { const [bg, fg, ac] = PP[pS.pal]; const dn = k => DEST.find(d => d[0] === k)[1];
  if (pS.type === 'lista') { pc.width = 900; pc.height = 1240; } else if (pS.type === 'unica') { pc.width = 1600; pc.height = 760; } else { pc.width = 900; pc.height = 1040; }
  const W = pc.width, H = pc.height; px.clearRect(0, 0, W, H); px.fillStyle = bg; px.fillRect(0, 0, W, H); px.textBaseline = 'middle';
  if (pS.type === 'lista') {
    drawLogo(px, (W - 330) / 2, 90, 330, fg); const rows = pS.rows.filter(r => r[1]); const top = 330, rh = (H - top - 90) / 4;
    rows.forEach(([a, d], i) => { const y = top + i * rh; px.fillStyle = fg; px.globalAlpha = .35; px.fillRect(70, y + rh - 2, W - 140, 2); px.globalAlpha = 1;
      if (a) drawIcon(px, a, 70, y + rh / 2 - 34, 68, fg, fg); drawIcon(px, d, 170, y + rh / 2 - 40, 80, fg, ac);
      px.font = `500 46px ${F.txt}`; px.fillStyle = fg; if (px.letterSpacing !== undefined) px.letterSpacing = '7px'; px.fillText(dn(d).toUpperCase(), 290, y + rh / 2 + 4); if (px.letterSpacing !== undefined) px.letterSpacing = '0px'; });
  } else if (pS.type === 'unica') { const [a, d] = pS.rows[0];
    drawIcon(px, d, 90, H / 2 - 190, 380, fg, ac); px.font = `400 ${H * .56}px ${F.cap}`; px.fillStyle = fg; const t = dn(d).toUpperCase(); let fs = H * .56; const maxW = W - 620 - (a ? 260 : 0); const tw = px.measureText(t).width; if (tw > maxW) { fs *= maxW / tw; px.font = `400 ${fs}px ${F.cap}`; }
    px.fillText(t, 510, H / 2 + fs * .06); if (a) drawIcon(px, a, W - 300, H / 2 - 110, 220, fg, fg);
  } else { const d = pS.rows[0][1];
    drawIcon(px, d, (W - 420) / 2, 150, 420, fg, ac); px.font = `500 64px ${F.txt}`; px.fillStyle = fg; px.textAlign = 'center'; if (px.letterSpacing !== undefined) px.letterSpacing = '9px'; px.fillText(dn(d).toUpperCase(), W / 2, H - 200); if (px.letterSpacing !== undefined) px.letterSpacing = '0px'; px.textAlign = 'left'; }
  store.set('placa', pS);
};
const pRowsEl = $('#pRows');
const pRowsUI = () => { const n = pS.type === 'lista' ? 4 : 1, arrow = pS.type !== 'quadrada';
  pRowsEl.innerHTML = Array.from({ length: n }, (_, i) => `<div class="prow" data-row="${i}">${arrow ? `<label>Seta ${n > 1 ? i + 1 : ''}<select data-r="${i}" data-c="0">${ARR.map(([k, l]) => `<option value="${k}"${pS.rows[i][0] === k ? ' selected' : ''}>${l}</option>`).join('')}</select></label>` : ''}<label>Destino ${n > 1 ? i + 1 : ''}<select data-r="${i}" data-c="1">${DEST.map(([k, l]) => `<option value="${k}"${pS.rows[i][1] === k ? ' selected' : ''}>${l}</option>`).join('')}</select></label></div>`).join(''); };
pRowsEl.addEventListener('change', e => { const s = e.target; pS.rows[s.dataset.r][s.dataset.c] = s.value; pDraw(); });
const pTypeOn = v => { pS.type = v; if (v === 'unica' && pS.rows[0][1] === 'quadras') pS.rows[0] = ['seta-direita', 'bar']; if (v === 'quadrada' && !['feminino', 'masculino'].includes(pS.rows[0][1])) pS.rows[0] = [pS.rows[0][0], 'feminino']; pRowsUI(); pDraw(); };
const pTypeSet = radios($('#pType'), [['lista', 'Direcional'], ['unica', 'Destino'], ['quadrada', 'Sanitário']], pS.type, pTypeOn);
const pPalSet = radios($('#pPal'), Object.keys(PP).map(k => [k, NAME[k]]), pS.pal, v => { pS.pal = v; pDraw(); }, it => dot(it[0]) + esc(it[1]));
$('#pPng').addEventListener('click', e => canvasPng(pc, 'milano-placa.png', e.currentTarget));
$('#pReset').addEventListener('click', e => { Object.assign(pS, JSON.parse(JSON.stringify(P0))); pTypeSet(pS.type, true); pPalSet(pS.pal, true); pRowsUI(); pDraw(); done(e.currentTarget, 'Pronto ✓'); });
/* o ícone escolhido vai para a próxima linha da placa */
$('#icoUse').addEventListener('click', () => { const k = icoCur, isArrow = k.startsWith('seta-'), dest = DEST.find(d => d[0] === k);
  if (!isArrow && !dest) { toast(`${ICO.find(x => x[0] === k)[1]} é ícone de peça, não de placa. Escolha um destino ou uma seta.`); return; }
  if (pS.type !== 'lista' && !(pS.type === 'quadrada' && ['feminino', 'masculino'].includes(k))) { pTypeSet('lista', true); pS.type = 'lista'; }
  const n = pS.type === 'lista' ? 4 : 1, i = pS.next % n; if (isArrow) pS.rows[i][0] = k; else pS.rows[i][1] = k; pS.next = (i + 1) % n;
  pRowsUI(); pDraw(); const row = $(`.prow[data-row="${i}"]`); row && row.classList.add('flash'); setTimeout(() => row && row.classList.remove('flash'), 1200);
  toast(`Linha ${i + 1} da placa: ${isArrow ? 'seta ' + ARR.find(a => a[0] === k)[1] : dest[1]}.`); tap(); });
pRowsUI(); pDraw(); fontsReady.then(pDraw);

/* ========== 10 CAMPANHA: corredor que se desliza ========== */
/* cor e foto de cada frase: as composições de foto + frase são as das páginas 27, 37, 49 e 50 */
const CARD = [['dk'], ['dk', 'foto-raquete-drinks', 'Raquete azul listrada com o logo e dois drinks gelados em cima, na quadra verde.'], ['mint'], ['mint'],
  ['blue', 'foto-grama', 'Logo Milano Padel Club pintado em branco na grama da quadra, com sombras da rede.'], ['blue', 'foto-cardapio', 'Mão segura o cardápio de drinks rosa com MENU em azul, ao lado de um coquetel, sobre tecido listrado azul e branco.'],
  ['dk', 'foto-livro', 'Pessoa segura um livro azul listrado com o logo, em frente a portas de madeira.'], ['coral'], ['mint'], ['coral'], ['mint'], ['coral'], ['mint']];
const track = $('#campTrack');
track.innerHTML = PHRASES.map((p, i) => { const [k, ph, alt] = CARD[i], P = PAL[k], ks = keyW(isMob() ? 12 : 18, 1.4, .1);
  return `<article class="card${ph ? ' ph' : ''}" style="--cb:${P.bg};--cc:${P.cap};--cs:${P.scr};--ck:${k === 'blue' ? C.mint : P.key}" aria-label="${i + 1} de ${PHRASES.length + 1}: ${esc([p[0], phraseTxt(p)].filter(Boolean).join(' '))}">
  ${ph ? `<figure class="c-ph"><img ${srcset(ph)} sizes="(max-width: 700px) 84vw, 34vw" alt="${esc(alt)}" loading="lazy" decoding="async"></figure>` : ''}
  <div class="c-txt"><svg class="c-logo" viewBox="0 0 1742 566" aria-hidden="true"><use href="#lk"/></svg>
  ${p[0] ? `<p class="c-sup" aria-hidden="true">${esc(p[0])}</p>` : ''}${p[1] ? `<p class="c-caps" aria-hidden="true">${esc(p[1])}</p>` : ''}<p class="c-scr" aria-hidden="true">${esc(p[2])}</p>${p[3] ? `<p class="c-post" aria-hidden="true">${esc(p[3])}</p>` : ''}
  <div class="c-keys" aria-hidden="true">${ks.map((f, k2) => `<i style="flex:${f.toFixed(3)} 0 0;margin-right:${((1 - f) * 1.6).toFixed(2)}%;--i:${k2}"></i>`).join('')}</div></div></article>`; }).join('')
  + `<article class="card card-txt" style="--cb:${C.dk};--cc:${C.mint};--cs:${C.coral};--ck:${C.mint}" aria-label="${PHRASES.length + 1} de ${PHRASES.length + 1}"><div class="c-txt"><svg class="c-logo" viewBox="0 0 1742 566" aria-hidden="true"><use href="#lk"/></svg><p class="c-caps">Para que o clube faça parte da vida, e não só do jogo.</p></div></article>`;
const cards = $$('.card', track), cCount = $('#campCount'), cBar = $('#campBar');
if (RM) cards.forEach(c => c.classList.add('on'));
else { const cio = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('on'); cio.unobserve(e.target); } }), { root: track, threshold: .3 }); cards.forEach(c => cio.observe(c)); }
const campIdx = () => { const x = track.scrollLeft + 2; let k = 0; cards.forEach((c, i) => { if (c.offsetLeft - track.offsetLeft - parseFloat(getComputedStyle(track).paddingLeft) <= x) k = i; }); return track.scrollLeft + track.clientWidth >= track.scrollWidth - 4 ? cards.length - 1 : k; };
const campUpd = () => { const i = campIdx(); cCount.textContent = `${i + 1} de ${cards.length}`; cBar.style.setProperty('--p', ((i + 1) / cards.length).toFixed(3)); };
const campGo = i => { const c = cards[clamp(i, 0, cards.length - 1)]; track.scrollTo({ left: c.offsetLeft - track.offsetLeft - parseFloat(getComputedStyle(track).paddingLeft), behavior: RM ? 'auto' : 'smooth' }); };
track.addEventListener('scroll', () => requestAnimationFrame(campUpd), { passive: true });
$('#campPrev').addEventListener('click', () => campGo(campIdx() - 1)); $('#campNext').addEventListener('click', () => campGo(campIdx() + 1));
track.addEventListener('keydown', e => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (!d) return; e.preventDefault(); campGo(campIdx() + d); });
/* arrastar com o mouse */
let cDrag = null;
track.addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse' || e.button) return; cDrag = { x: e.clientX, l: track.scrollLeft, moved: false }; });
addEventListener('pointermove', e => { if (!cDrag) return; const d = e.clientX - cDrag.x; if (Math.abs(d) > 4) { cDrag.moved = true; track.classList.add('grab'); } if (cDrag.moved) track.scrollLeft = cDrag.l - d; });
addEventListener('pointerup', () => { if (!cDrag) return; const m = cDrag.moved; cDrag = null; track.classList.remove('grab'); if (m) campGo(campIdx() + (track.scrollLeft % 1 > .5 ? 1 : 0)); });
if (!RM) gsap.fromTo(track, { x: () => innerWidth * .22 }, { x: 0, ease: 'none', scrollTrigger: { trigger: '#camp', start: 'top bottom', end: 'top 35%', scrub: .5, invalidateOnRefresh: true } });
campUpd();

/* ========== 11 APLICAÇÕES: galeria ========== */
const GAL = [
  ['camp', 'kv-encontre', 'Encontre os Seus.', 'Peça: ENCONTRE OS Seus., com o logo e a linha Para que o clube faça parte da vida, e não só do jogo. Listras horizontais à direita.', 'Caixa alta em verde claro, <em>Script em rosa</em> e listras horizontais.'],
  ['camp', 'kv-meu-lugar', 'Meu Lugar.', 'Peça: MEU Lugar. sobre verde escuro com o logo no topo.', 'Logo no topo e o par de títulos <em>centralizado</em>.'],
  ['camp', 'kv-casa', 'Todo jogo é em Casa.', 'Peça: TODO JOGO é em Casa. sobre verde claro, com teclas em verde escuro embaixo.', 'Fundo verde claro e as <em>teclas</em> em verde escuro na base.'],
  ['camp', 'kv-aqui-dentro', 'Aqui dentro, Milano.', 'Peça: Lá fora, São Paulo. AQUI DENTRO, Milano. sobre degradê de verde para azul.', 'Linha de apoio pequena acima, em <em>caixa alta espaçada</em>.'],
  ['camp', 'kv-outra-conversa', 'Outra Conversa.', 'Peça: Aqui dentro é OUTRA Conversa. sobre azul, com listras verdes embaixo.', 'Azul com listras verdes: <em>duas cores</em> da paleta de uma vez.'],
  ['camp', 'kv-continua', 'Continua na Vida.', 'Peça: Começa na quadra. CONTINUA NA Vida. sobre verde, com listras embaixo.', 'Script em rosa fechando a frase, com <em>ponto final</em>.'],
  ['camp', 'selos', 'Selos', 'Selos redondos e etiquetas (Ciao, Salute, Falta um, Todo jogo é em Casa) em volta de uma raquete rosa com uma taça.', 'Ícone, listras e frases da campanha em <em>selos</em> pequenos.'],
  ['cart', 'cartaz-todo-jogo', 'Todo jogo é em Casa.', 'Cartaz azul: TODO JOGO é em Casa., com o logo.', 'Caixa alta <em>empilhada</em> até a borda do cartaz.'],
  ['cart', 'cartaz-raquetes', 'Raquetes', 'Cartaz ilustrado: duas raquetes encostadas sobre fundo rosa.', 'Ilustração chapada, só com as <em>cores da paleta</em>.'],
  ['cart', 'cartaz-falta-um', 'Falta Um.', 'Cartaz verde claro: FALTA Um. Quadra 2, agora., com o logo.', 'Linha de apoio curta e o logo <em>pequeno</em> na base.'],
  ['cart', 'cartaz-rede', 'Rede de Relacionamento.', 'Cartaz ilustrado: aperto de mãos sobre a rede, REDE DE Relacionamento.', 'A <em>rede</em> da quadra vira desenho e mensagem.'],
  ['cart', 'cartaz-deu-match', 'Deu Match.', 'Cartaz rosa: DEU Match. com duas raquetes ilustradas.', 'Script grudado na caixa alta, na <em>mesma linha</em>.'],
  ['cart', 'cartaz-continua', 'Continua na Vida.', 'Cartaz ilustrado: mulher lendo numa espreguiçadeira, Começa na quadra. CONTINUA NA Vida.', 'Formato horizontal, com o título no <em>topo</em>.'],
  ['cart', 'cartaz-ponto', 'Ponto de Encontro.', 'Cartaz azul claro: quadra vista de cima com a bola, PONTO DE Encontro.', 'A quadra vista de cima, com a bola em <em>rosa</em>.'],
  ['post', 'post-insieme', 'Insieme.', 'Post verde claro: Ninguém aqui está sozinho. Insieme. com listras verdes.', 'Script na <em>vertical</em>, com listras embaixo.'],
  ['post', 'post-benvenuti', 'Benvenuti al club', 'Post listrado verde: BENVENUTI al club, São Paulo Villa-Lobos.', 'Listras verdes de fundo e <em>São Paulo, Villa-Lobos</em> na base.'],
  ['post', 'post-alem', 'Além do Jogo.', 'Post rosa: ALÉM DO Jogo.', 'No rosa, o Script vai em <em>verde escuro</em>.'],
  ['post', 'post-match', 'Deu Match.', 'Post azul com degradê: DEU Match.', 'Degradê de azul para rosa <em>atrás</em> do título.'],
  ['post', 'post-icone', 'Ícone', 'Post azul com o ícone da raquete em verde claro e rosa.', 'Um <em>ícone</em> sozinho também é peça.'],
  ['post', 'post-gradiente', 'Logo', 'Post com degradê de rosa para azul e o logo em verde claro.', 'Só o logo, sobre o <em>degradê</em>.']];
const CAT = [['all', 'Tudo'], ['camp', 'Campanha'], ['cart', 'Cartazes'], ['post', 'Posts']];
const gal = $('#gal');
gal.innerHTML = GAL.map(([c, s, t, alt, obs], i) => `<li data-c="${c}"><button type="button" class="gcard" data-i="${i}" aria-label="${esc(t)}: ampliar"><span class="im"><img ${srcset(s)} sizes="(max-width: 600px) 46vw, (max-width: 1100px) 31vw, 23vw" alt="${esc(alt)}" loading="lazy" decoding="async"></span><span class="cap"><b>${esc(t)}</b><span>Observe: ${obs}</span></span></button></li>`).join('');
radios($('#galF'), CAT, 'all', v => { $$('li', gal).forEach(li => li.hidden = v !== 'all' && li.dataset.c !== v); ScrollTrigger.refresh(); });
if (!RM) {
  const gio = new IntersectionObserver(es => es.forEach(e => { if (!e.isIntersecting) return; gio.unobserve(e.target); gsap.fromTo(e.target, { '--r': 1 }, { '--r': 0, duration: .9, ease: 'power3.inOut' }); }), { threshold: .15 });
  $$('.im', gal).forEach(im => { im.style.setProperty('--r', 1); gio.observe(im); });
}
if (FINE && !RM) {
  gal.addEventListener('pointermove', e => { const c = e.target.closest('.gcard'); if (!c) return; const r = c.getBoundingClientRect(); const dx = (e.clientX - r.left) / r.width - .5, dy = (e.clientY - r.top) / r.height - .5; c.style.transform = `perspective(900px) rotateY(${dx * 8}deg) rotateX(${-dy * 8}deg)`; });
  gal.addEventListener('pointerout', e => { const c = e.target.closest('.gcard'); if (c && !c.contains(e.relatedTarget)) c.style.transform = ''; });
}
const showGal = (i, from) => { const vis = $$('li:not([hidden]) .gcard', gal).map(b => +b.dataset.i); const g = GAL[i], k = vis.indexOf(i);
  const html = `<h3 id="floodT" class="sr">${esc(g[2])}</h3><img ${srcset(g[1])} sizes="90vw" alt="${esc(g[3])}"><p class="fl-cap"><b>${esc(g[2])}</b>. Observe: ${g[4]}</p><div class="fl-nav"><button type="button" class="btn" data-n="-1">Anterior</button><p class="fl-count" aria-live="polite">${k + 1} de ${vis.length}</p><button type="button" class="btn" data-n="1">Próxima</button></div>`;
  const nav = d => { const ni = vis[(k + d + vis.length) % vis.length]; showGal(ni); };
  if (from) openFlood(from, C.dk, C.mint, html, nav); else { floodIn.innerHTML = html; keyBtns(floodIn); floodNav = nav; const nb = $(`[data-n]`, floodIn); nb && $$('[data-n]', floodIn).find(b => true); } };
gal.addEventListener('click', e => { const b = e.target.closest('.gcard'); if (b) showGal(+b.dataset.i, b); });
floodIn.addEventListener('click', e => { const b = e.target.closest('[data-n]'); if (b && floodNav) { const d = +b.dataset.n; floodNav(d); const nb = $(`[data-n="${d}"]`, floodIn); nb && nb.focus(); } });

/* ========== 12 COMO APLICAR: os seis fundos mostram a regra na hora ========== */
const dd = { f: 'mint' }, ddLogo = $('#ddLogo'), ddRes = $('#ddRes');
const DDB = ['dk', 'mint', 'blue', 'coral', 'white', 'black'];
$('#ddBgs').innerHTML = DDB.map(k => `<li><button type="button" data-k="${k}" style="background:${C[k]}" aria-describedby="ddRes"><svg viewBox="0 0 1742 566" aria-hidden="true"><use href="#lk"/></svg><span>${NAME[k]}</span><b class="mark" aria-hidden="true"></b></button></li>`).join('');
const ddVerdict = (b, f) => { const ok = APPROVED.has(b + '/' + f), same = C[b] === C[f]; return { ok, same, r: ratio(C[b], C[f]) }; };
const ddPaint = () => { $$('#ddBgs button').forEach(btn => { const b = btn.dataset.k, v = ddVerdict(b, dd.f); $('svg', btn).style.fill = C[dd.f]; const mk = $('.mark', btn); mk.className = 'mark ' + (v.ok ? 'ok' : 'no'); mk.textContent = v.ok ? 'Faça' : 'Evite';
  btn.setAttribute('aria-label', `Logo ${NAME[dd.f].toLowerCase()} sobre ${NAME[b].toLowerCase()}: ${v.ok ? 'faça' : 'evite'}`); }); };
const ddApply = btn => { const b = btn.dataset.k, f = dd.f, v = ddVerdict(b, f);
  $$('#ddBgs button').forEach(o => o.classList.toggle('sel', o === btn));
  ddRes.innerHTML = v.same ? `<b>Não faça.</b> Logo e fundo na mesma cor: o logo some.` : v.ok ? `<b>Faça.</b> ${NAME[f]} sobre ${NAME[b].toLowerCase()} é uma das versões da apresentação. Contraste ${fmtR(v.r)}:1.` : `<b>Evite</b> <span class="tag">sugestão</span> ${NAME[f]} sobre ${NAME[b].toLowerCase()} não aparece na apresentação. Contraste ${fmtR(v.r)}:1.`;
  tap(); if (!RM) gsap.fromTo($('svg', btn), { scale: .7, rotation: -3 }, { scale: 1, rotation: 0, duration: .6, ease: 'back.out(2)' }); };
radios($('#ddColor'), [['mint', 'Verde claro'], ['dk', 'Verde escuro'], ['blue', 'Azul'], ['black', 'Preto']], 'mint', v => { dd.f = v; ddLogo.style.setProperty('--ddc', C[v]); ddPaint(); const s = $('#ddBgs .sel'); if (s) ddApply(s); else ddRes.textContent = 'Toque num fundo para ver o motivo.'; }, it => dot(it[0]) + esc(it[1]));
ddLogo.style.setProperty('--ddc', C.mint); ddPaint();
$('#ddBgs').addEventListener('click', e => { const b = e.target.closest('button'); if (b) ddApply(b); });
let ghost = null, overB = null;
ddLogo.addEventListener('pointerdown', e => { e.preventDefault(); ddLogo.setPointerCapture(e.pointerId); ddLogo.classList.add('drag'); ghost = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); ghost.setAttribute('viewBox', '0 0 1742 566'); ghost.classList.add('dd-ghost'); ghost.style.setProperty('--ddc', C[dd.f]); ghost.innerHTML = '<use href="#lk"/>'; document.body.append(ghost); ghost.style.left = e.clientX + 'px'; ghost.style.top = e.clientY + 'px'; });
ddLogo.addEventListener('pointermove', e => { if (!ghost) return; ghost.style.left = e.clientX + 'px'; ghost.style.top = e.clientY + 'px'; const el = document.elementFromPoint(e.clientX, e.clientY); const b = el && el.closest('#ddBgs button'); if (b !== overB) { overB && overB.classList.remove('over'); overB = b; b && b.classList.add('over'); } });
const ddEnd = () => { if (!ghost) return; ghost.remove(); ghost = null; ddLogo.classList.remove('drag'); if (overB) { overB.classList.remove('over'); ddApply(overB); overB = null; } };
ddLogo.addEventListener('pointerup', ddEnd); ddLogo.addEventListener('pointercancel', ddEnd);
ddLogo.addEventListener('click', () => { if (!ghost) toast('Arraste até um fundo, ou toque direto no fundo.'); });

const TODO = [['Logo numa das seis versões de cor da apresentação.', 0], ['2x de área livre em volta do logo (x é a altura de PADEL CLUB).', 0], ['Logo com pelo menos 100 px na tela ou 25 mm no impresso.', 0],
  ['Título em caixa alta Old Money com uma palavra em Script.', 1], ['Listras e cores só da paleta.', 1], ['Foto real do clube, nítida, com a marca no objeto.', 1]];
const doneL = store.get('todo', []);
$('#todo').innerHTML = TODO.map(([t, s], i) => `<li><label><input type="checkbox" data-i="${i}"${doneL.includes(i) ? ' checked' : ''}><span>${esc(t)}${s ? ' <span class="tag">sugestão</span>' : ''}</span></label></li>`).join('');
const todoUpd = () => { const n = $$('#todo input:checked').length; $('#todoCount').textContent = n === TODO.length ? 'Tudo conferido. Pode publicar.' : `${n} de ${TODO.length} conferidos.`; };
$('#todo').addEventListener('change', () => { store.set('todo', $$('#todo input:checked').map(i => +i.dataset.i)); todoUpd(); tap(); });
todoUpd();

/* kit de arquivos */
const pal4 = ['dk', 'mint', 'blue', 'coral', 'black', 'white'];
const slug = k => NAME[k].toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/\s+/g, '-');
const palTxt = () => 'Milano Padel Club · paleta\n\n' + pal4.map(k => `${NAME[k]}\n  Tela: ${C[k]} · RGB ${rgb(C[k])}\n${MANUAL[k][1] ? `  Impresso: Pantone ${MANUAL[k][1]}\n  HEX do manual: ${MANUAL[k][0]}\n` : ''}`).join('\n');
const palCSS = () => ':root{\n' + pal4.map(k => `  --milano-${slug(k)}:${C[k]};`).join('\n') + '\n}\n';
const palJSON = () => JSON.stringify(Object.fromEntries(pal4.map(k => [slug(k), { tela: C[k], rgb: rgb(C[k]), ...(MANUAL[k][1] ? { pantone: MANUAL[k][1], manual: MANUAL[k][0] } : {}) }])), null, 2);
const LOGOS = ['mint', 'dk', 'blue', 'black'];
const DLS = [...LOGOS.map(k => ({ t: `Logo ${NAME[k].toLowerCase()} (SVG)`, sw: C[k], b: 'Baixar SVG', run: btn => { const s = logoSVG(C[k]); save(`milano-logo-${slug(k)}.svg`, new Blob([s], { type: 'image/svg+xml' }), s, btn); } })),
  { t: 'Paleta: HEX de tela', b: 'Copiar', run: btn => copy(pal4.map(k => `${NAME[k]}: ${C[k]}`).join('\n'), 'Paleta copiada.', btn) },
  { t: 'Paleta: Pantone', b: 'Copiar', run: btn => copy(pal4.filter(k => MANUAL[k][1]).map(k => `${NAME[k]}: Pantone ${MANUAL[k][1]}`).join('\n'), 'Pantones copiados.', btn) },
  { t: 'Paleta como variáveis CSS', b: 'Copiar', run: btn => copy(palCSS(), 'Variáveis CSS copiadas.', btn) },
  { t: 'Paleta completa (.txt)', b: 'Baixar TXT', run: btn => { const t = palTxt(); save('milano-paleta.txt', new Blob([t], { type: 'text/plain' }), t, btn); } }];
$('#dl').innerHTML = DLS.map((d, i) => `<li><span>${d.sw ? `<i class="sw" style="background:${d.sw}"></i>` : ''}${esc(d.t)}</span><button type="button" class="btn btn-mint" data-d="${i}"${d.b === 'Copiar' ? ' data-cp="1"' : ''}>${d.b}</button></li>`).join('')
  + `<li><span>Peças em PNG</span><a class="btn btn-mint" href="#estudio">Abrir o estúdio</a></li>`;
$('#dl').addEventListener('click', e => { const b = e.target.closest('[data-d]'); if (b) DLS[b.dataset.d].run(b); });
$('#kitAll').addEventListener('click', e => { const files = [...LOGOS.map(k => ({ name: `logo/milano-logo-${slug(k)}.svg`, data: logoSVG(C[k]) })),
  ...ICO.map(([k]) => ({ name: `icones/milano-icone-${k}.svg`, data: iconSVG(k, C.dk, C.coral) })),
  { name: 'paleta/milano-paleta.txt', data: palTxt() }, { name: 'paleta/milano-paleta.css', data: palCSS() }, { name: 'paleta/milano-paleta.json', data: palJSON() },
  { name: 'LEIA-ME.txt', data: 'Milano Padel Club · kit de arquivos\n\nlogo/: o logotipo nas quatro cores das versões da apresentação (verde claro, verde escuro, azul, preto). Use sempre sobre os fundos aprovados.\nicones/: os 20 ícones de sinalização em verde escuro e rosa.\npaleta/: códigos de tela, RGB, Pantone e HEX do manual.\n\nFontes (Old Money, Old Money Script e The Foriene Serif) são licenciadas e não vão no kit.\n' }];
  save('milano-kit.zip', makeZip(files), null, e.currentTarget); });

/* ========== 13 ESTÚDIO ========== */
const FMT = { sq: [1080, 1080, 'Post 1:1'], pt: [1080, 1350, 'Post 4:5'], st: [1080, 1920, 'Story 9:16'], cz: [1240, 1754, 'Cartaz A'] };
const S0 = { f: 'pt', p: 'dk', s: 'v', ph: 3, rules: true };
const sS = { ...S0, ...store.get('estudio', {}) };
const sc = $('#stCanvas'), sx = sc.getContext('2d');
let sInfo = {};
const studio = (ctx, W, H, rules) => { const P = PAL[sS.p], ph = PHRASES[sS.ph], m = Math.round(.08 * Math.min(W, H));
  ctx.fillStyle = P.bg; ctx.fillRect(0, 0, W, H);
  let bandH = 0, bandW = 0;
  if (sS.s === 'v') { bandH = Math.round(H * .12); keysCanvas(ctx, 0, H - bandH, W, bandH, 18, 1.4, P.key, true); }
  if (sS.s === 'h') { bandW = Math.round(W * .16); keysCanvas(ctx, W - bandW, 0, bandW, H, 16, 1.4, P.key, false); }
  const lw = Math.round((W - bandW) * .3), lh = lw * LK.h / LK.w, x2 = lw / 10, lx = m, ly = H - bandH - m - lh;
  drawLogo(ctx, lx, ly, lw, P.cap);
  const tw = W - 2 * m - bandW, maxFs = H * .2;
  const probe = drawTitle(document.createElement('canvas').getContext('2d'), { x: m, y: 0, w: tw, maxFs, sup: ph[0], caps: ph[1], word: ph[2], post: ph[3], cap: P.cap, scr: P.scr });
  const avail = ly - x2 * 2 - m; const ty = Math.max(m, m + (avail - probe.bottom) / 2);
  drawTitle(ctx, { x: m, y: ty, w: tw, maxFs, sup: ph[0], caps: ph[1], word: ph[2], post: ph[3], cap: P.cap, scr: P.scr });
  sInfo = { lw, clash: ty + probe.bottom > ly - x2 * 2, m, W, H, P };
  if (rules) { /* guias finas em verde-menta (ou verde escuro sobre o fundo menta), legendas em Old Money, sem caixas */
    const gc = P.bg === C.mint ? C.dk : C.mint, gw = Math.max(1.5, W / 700), fs = Math.round(W / 36);
    ctx.save(); ctx.strokeStyle = gc; ctx.fillStyle = gc; ctx.lineWidth = gw; ctx.textBaseline = 'alphabetic';
    ctx.strokeRect(m, m, W - 2 * m - bandW, H - 2 * m - bandH);
    ctx.strokeRect(lx - x2 * 2, ly - x2 * 2, lw + x2 * 4, lh + x2 * 4);
    ctx.font = `400 ${fs}px ${F.cap}`; const t1 = 'MARGEM 8%', w1 = ctx.measureText(t1).width;
    ctx.fillText(t1, W - bandW - m - w1, m - fs * .4);
    ctx.font = `400 ${fs}px ${F.cap}`; ctx.fillText('2X', lx + lw + x2 * 2 + 12, ly + lh / 2 + fs * .3);
    ctx.restore(); }
};
const stDraw = () => { const [W, H] = FMT[sS.f]; sc.width = W; sc.height = H; studio(sx, W, H, sS.rules);
  const ok = [[sInfo.lw >= 100, `Logo com ${Math.round(sInfo.lw)} px de largura (mínimo 100 px)`], [!sInfo.clash, sInfo.clash ? 'O título invade a área de proteção do logo' : 'Área de proteção do logo livre'], [true, 'Frase da campanha, sem mudar o texto'], [true, `Script na cor de acento (${sInfo.P.scr === C.coral ? 'rosa' : 'verde escuro sobre o rosa'})`]];
  $('#stChecks').innerHTML = ok.map(([o, t]) => `<li class="${o ? '' : 'no'}">${esc(t)}</li>`).join(''); store.set('estudio', sS); };
const stFmtSet = radios($('#stFmt'), Object.entries(FMT).map(([k, v]) => [k, v[2]]), sS.f, v => { sS.f = v; stDraw(); });
const stPalSet = radios($('#stPal'), Object.keys(PAL).map(k => [k, PAL[k].n]), sS.p, v => { sS.p = v; stDraw(); }, it => dot(it[0]) + esc(it[1]));
const stStrSet = radios($('#stStripe'), [['0', 'Sem listras'], ['v', 'Na base'], ['h', 'Na lateral']], sS.s, v => { sS.s = v; stDraw(); });
const stPh = $('#stPh');
stPh.innerHTML = PHRASES.map((p, i) => `<button type="button" class="chip" aria-pressed="${i === sS.ph}" data-i="${i}">${esc(phraseTxt(p))}</button>`).join('');
stPh.addEventListener('click', e => { const b = e.target.closest('[data-i]'); if (!b) return; sS.ph = +b.dataset.i; $$('button', stPh).forEach(o => o.setAttribute('aria-pressed', o === b)); stDraw(); tap(); });
const stR = $('#stRules'); stR.checked = sS.rules;
stR.addEventListener('change', e => { sS.rules = e.target.checked; stDraw(); });
const stFull = () => { const [W, H] = FMT[sS.f]; const cv = document.createElement('canvas'); cv.width = W; cv.height = H; studio(cv.getContext('2d'), W, H, false); stDraw(); return cv; };
const stName = () => `milano-${FMT[sS.f][2].toLowerCase().replace(/[^a-z0-9]+/g, '-')}.png`;
$('#stPng').addEventListener('click', async e => { const b = e.currentTarget; await fontsReady; canvasPng(stFull(), stName(), b); });
$('#stImg').addEventListener('click', async e => { const b = e.currentTarget; await fontsReady;
  try { if (!window.ClipboardItem || !navigator.clipboard.write) throw 0; const blob = await new Promise(r => stFull().toBlob(r, 'image/png')); await navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })]); toast('Imagem copiada. Cole no Slack, Figma ou e-mail.'); done(b); }
  catch (er) { toast('Este visualizador não deixa copiar imagens. Use Baixar PNG.'); } });
$('#stCopy').addEventListener('click', e => { const [W, H, n] = FMT[sS.f], P = PAL[sS.p], ph = PHRASES[sS.ph];
  copy(`${n} (${W}×${H} px)\nFundo: ${P.n} ${P.bg}\nCaixa alta: «${ph[1] || '-'}», fonte Old Money, ${P.cap}\nScript: «${ph[2]}», fonte Old Money Script, ${P.scr}\n${ph[3] ? 'Caixa alta depois do Script: «' + ph[3] + '»\n' : ''}${ph[0] ? 'Apoio: «' + ph[0] + '», fonte The Foriene Serif\n' : ''}Logo: ${Math.round(sInfo.lw)} px de largura, canto inferior esquerdo, 2x de área livre\nMargem: 8% do lado menor\nListras: ${{ 0: 'sem', v: 'na base', h: 'na lateral' }[sS.s]}`, 'Especificação copiada.', e.currentTarget); });
$('#stReset').addEventListener('click', e => { Object.assign(sS, S0); stFmtSet(sS.f, true); stPalSet(sS.p, true); stStrSet(sS.s, true); stR.checked = true; $$('button', stPh).forEach(o => o.setAttribute('aria-pressed', +o.dataset.i === sS.ph)); stDraw(); done(e.currentTarget, 'Pronto ✓'); });
stDraw(); fontsReady.then(stDraw);

/* primeira visita: a ajuda da primeira ferramenta aparece aberta */
if (!store.get('help-seen', 0)) { const q = $('#lab .help-q'); $('#labHelp').hidden = false; q.setAttribute('aria-expanded', 'true'); }

/* capítulo atual: criado por último, depois das cenas fixas */
chapters.forEach(s => ScrollTrigger.create({ trigger: s, start: 'top 90px', end: 'bottom 90px', onToggle: self => self.isActive && setChapter(s) }));
setChapter(chapters[0]);
keyBtns();
/* link direto para um capítulo (#cores etc.) */
const hashGo = () => { const h = location.hash.slice(1); const t = h && document.getElementById(h); if (t && chapters.includes(t)) { if (lenis) lenis.scrollTo(t, { immediate: true, force: true }); else t.scrollIntoView(); ScrollTrigger.update(); setChapter(t); } };
const ready = () => { ScrollTrigger.refresh(); hashGo(); hashReady = true; updProg(); };
if (document.readyState === 'complete') fontsReady.then(ready); else addEventListener('load', () => fontsReady.then(ready));
addEventListener('hashchange', hashGo);
}
