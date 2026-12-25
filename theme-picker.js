/* Cloud Club mockups — shared colour palettes.
   Add <script src="theme-picker.js"></script> to <head>. Pick a palette from the colour handle on the
   right edge of the page, or open any page with ?palette=teal. The choice is remembered across pages.
   To add or change a palette, edit PALETTES below: one main colour is enough, the rest is derived. */
(function () {
  'use strict';
  var GROUPS = ['Navy options'];
  var PALETTES = [
    { id: 'navy-a', g: 0, name: 'A · Mockup navy', note: 'Navy, light sky, cyan', c: '#24427f', sw: ['#24427f', '#DBEBF5', '#3FB4C6'],
      x: { light: { '--brand': '#24427f', '--brand-d': '#24427f', '--brand-dd': '#16294f', '--brand-h': '#294b91', '--brand-rgb': '36, 66, 127', '--brand-d-rgb': '36, 66, 127', '--brand-dd-rgb': '22, 41, 79', '--brand-hi': '#DBEBF5', '--brand-hi2': '#ebf4fa', '--brand-soft': '#b6c9dd', '--slate': '#24427f', '--slate-d': '#24427f', '--slate-dd': '#16294f', '--slate-text': '#294b91', '--slate-tint': '#edf5fa', '--slate-tint-2': '#DBEBF5', '--accent': '#24427f', '--accent-tint': '#DBEBF5', '--pc-3': '#3FB4C6', '--pc-4': '#339bab', '--skai': '#6d47e0', '--skai-tint': '#efeafc', '--cyan': '#3FB4C6', '--bg': '#f6f8fb', '--surface-2': '#f6f8fb', '--line': '#dde4ec', '--line-2': '#cfd8e3', '--track': '#e6ecf3', '--card-border': '#dde4ec' },
        dark: { '--brand': '#24427f', '--brand-d': '#2d529f', '--brand-dd': '#16294f', '--brand-h': '#325cb2', '--brand-hi': '#DBEBF5', '--brand-hi2': '#ebf4fa', '--slate': '#6b92dc', '--slate-d': '#486aae', '--slate-dd': '#DBEBF5', '--slate-tint': '#1d3057', '--slate-tint-2': '#223c72', '--accent': '#DBEBF5', '--accent-tint': '#223c72', '--pc-3': '#3FB4C6', '--pc-4': '#339bab', '--skai': '#9a7bf0', '--skai-tint': '#2a2347', '--cyan': '#3FB4C6' } } },
    { id: 'navy-b', g: 0, name: 'B · Slightly darker', note: 'Navy, light sky, cyan', c: '#243d6e', sw: ['#243d6e', '#DBEBF5', '#3FB4C6'],
      x: { light: { '--brand': '#243d6e', '--brand-d': '#243d6e', '--brand-dd': '#162644', '--brand-h': '#29467d', '--brand-rgb': '36, 61, 110', '--brand-d-rgb': '36, 61, 110', '--brand-dd-rgb': '22, 38, 68', '--brand-hi': '#DBEBF5', '--brand-hi2': '#ebf4fa', '--brand-soft': '#b6c8da', '--slate': '#243d6e', '--slate-d': '#243d6e', '--slate-dd': '#162644', '--slate-text': '#29467d', '--slate-tint': '#edf5fa', '--slate-tint-2': '#DBEBF5', '--accent': '#243d6e', '--accent-tint': '#DBEBF5', '--pc-3': '#3FB4C6', '--pc-4': '#339bab', '--skai': '#6d47e0', '--skai-tint': '#efeafc', '--cyan': '#3FB4C6', '--bg': '#f6f8fb', '--surface-2': '#f6f8fb', '--line': '#dde4ec', '--line-2': '#cfd8e3', '--track': '#e6ecf3', '--card-border': '#dde4ec' },
        dark: { '--brand': '#243d6e', '--brand-d': '#2d4c8a', '--brand-dd': '#162644', '--brand-h': '#32559a', '--brand-hi': '#DBEBF5', '--brand-hi2': '#ebf4fa', '--slate': '#6b92dc', '--slate-d': '#4868a5', '--slate-dd': '#DBEBF5', '--slate-tint': '#1d2d4e', '--slate-tint-2': '#223863', '--accent': '#DBEBF5', '--accent-tint': '#223863', '--pc-3': '#3FB4C6', '--pc-4': '#339bab', '--skai': '#9a7bf0', '--skai-tint': '#2a2347', '--cyan': '#3FB4C6' } } },
    { id: 'navy-c', g: 0, name: 'C · Darkest', note: 'Navy, light sky, cyan', c: '#24385e', sw: ['#24385e', '#DBEBF5', '#3FB4C6'],
      x: { light: { '--brand': '#24385e', '--brand-d': '#24385e', '--brand-dd': '#16233a', '--brand-h': '#29406b', '--brand-rgb': '36, 56, 94', '--brand-d-rgb': '36, 56, 94', '--brand-dd-rgb': '22, 35, 58', '--brand-hi': '#DBEBF5', '--brand-hi2': '#ebf4fa', '--brand-soft': '#b6c7d7', '--slate': '#24385e', '--slate-d': '#24385e', '--slate-dd': '#16233a', '--slate-text': '#29406b', '--slate-tint': '#edf5fa', '--slate-tint-2': '#DBEBF5', '--accent': '#24385e', '--accent-tint': '#DBEBF5', '--pc-3': '#3FB4C6', '--pc-4': '#339bab', '--skai': '#6d47e0', '--skai-tint': '#efeafc', '--cyan': '#3FB4C6', '--bg': '#f6f8fb', '--surface-2': '#f6f8fb', '--line': '#dde4ec', '--line-2': '#cfd8e3', '--track': '#e6ecf3', '--card-border': '#dde4ec' },
        dark: { '--brand': '#24385e', '--brand-d': '#2d4676', '--brand-dd': '#16233a', '--brand-h': '#324e84', '--brand-hi': '#DBEBF5', '--brand-hi2': '#ebf4fa', '--slate': '#6b92dc', '--slate-d': '#48659d', '--slate-dd': '#DBEBF5', '--slate-tint': '#1d2a45', '--slate-tint-2': '#223456', '--accent': '#DBEBF5', '--accent-tint': '#223456', '--pc-3': '#3FB4C6', '--pc-4': '#339bab', '--skai': '#9a7bf0', '--skai-tint': '#2a2347', '--cyan': '#3FB4C6' } } },
  ];
  var KEY = 'cc_palette', root = document.documentElement;

  /* Navy A/B/C: violet is for Skai only */
  (function () { var st = document.createElement('style'); st.id = 'cc-skai-css'; st.textContent = 'html[data-palette^=navy-] .g-chip,html[data-palette^=navy-] .aib .ic,html[data-palette^=navy-] .iskai-hint>span,html[data-palette^=navy-] .skstat-t,html[data-palette^=navy-] .mth-badge,html[data-palette^=navy-] .mth.rec .mth-ic{color:var(--skai)!important}html[data-palette^=navy-] .skai:not(.nv),html[data-palette^=navy-] .sk2-left,html[data-palette^=navy-] .sk2-chat,html[data-palette^=navy-] .sk2-launch,html[data-palette^=navy-] .sk2-host,html[data-palette^=navy-] .sk-ctx,html[data-palette^=navy-] .skai-chip:not(.nv .skai-chip){--slate:#6d47e0;--slate-d:#6d47e0;--slate-dd:#4a2fb0;--slate-tint:#f3effd;--slate-tint-2:#e6dffb;--accent:#6d47e0;--accent-tint:#e6dffb;--brand:#6d47e0;--brand-d:#6d47e0;--brand-dd:#4a2fb0;--brand-h:#5d39cf;--brand-rgb:109,71,224;--brand-d-rgb:109,71,224;--brand-dd-rgb:74,47,176}html[data-palette^=navy-][data-theme=dark] .skai:not(.nv),html[data-palette^=navy-][data-theme=dark] .sk2-left,html[data-palette^=navy-][data-theme=dark] .sk2-chat,html[data-palette^=navy-][data-theme=dark] .sk2-launch,html[data-palette^=navy-][data-theme=dark] .sk2-host,html[data-palette^=navy-][data-theme=dark] .sk-ctx,html[data-palette^=navy-][data-theme=dark] .skai-chip:not(.nv .skai-chip){--slate:#a68bf2;--slate-d:#6d47e0;--slate-dd:#e6dffb;--slate-tint:#221a40;--slate-tint-2:#2d2356;--accent:#a68bf2;--accent-tint:#2d2356}html[data-palette^=navy-][data-theme=dark] .sban:not(.mute),html[data-palette^=navy-][data-theme=dark] .mhead{background:linear-gradient(135deg,#3b2688,#5a3bc4)!important;box-shadow:0 14px 30px -16px rgba(109,71,224,.5)!important}html[data-palette^=navy-]:not([data-theme=dark]) .sban:not(.mute),html[data-palette^=navy-]:not([data-theme=dark]) .mhead{background:linear-gradient(135deg,#5436b8,#6d47e0)!important;box-shadow:0 14px 30px -16px rgba(109,71,224,.55)!important}html[data-palette^=navy-] .sqa.ok:not(.dl) .btn{background:#fff!important;color:#4a2fb0!important;border-color:#fff!important}html[data-palette^=navy-][data-theme=dark] .sk2-chat .msg:not(.user){background:#2a2152!important;color:#ece8fb!important}html[data-palette^=navy-] .sqa.ok:not(.dl){background:linear-gradient(135deg,#5436b8,#6d47e0)!important;box-shadow:0 10px 24px rgba(109,71,224,.28)!important}html[data-palette^=navy-] .btn[data-a=skai]{background:#6d47e0!important;border-color:#6d47e0!important;color:#fff!important;box-shadow:0 6px 16px -8px rgba(109,71,224,.6)!important}html[data-palette^=navy-] .btn[data-a=skai]:hover{background:#5d39cf!important}html[data-palette^=navy-] .g-chip,html[data-palette^=navy-] .mth-badge,html[data-palette^=navy-] .mth.rec .mth-ic,html[data-palette^=navy-] .aib .ic,html[data-palette^=navy-] .iskai-hint>span{background:var(--skai-tint)!important}'; (document.head || root).appendChild(st) })();

  /* ---------- colour maths ---------- */
  function hexToHsl(hex) {
    var n = parseInt(hex.slice(1), 16), r = (n >> 16) / 255, g = ((n >> 8) & 255) / 255, b = (n & 255) / 255;
    var mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2, h = 0, s = 0;
    if (mx !== mn) {
      var d = mx - mn; s = l > .5 ? d / (2 - mx - mn) : d / (mx + mn);
      h = mx === r ? (g - b) / d + (g < b ? 6 : 0) : mx === g ? (b - r) / d + 2 : (r - g) / d + 4; h *= 60;
    }
    return [h, s, l];
  }
  function hslToRgb(h, s, l) {
    h = ((h % 360) + 360) % 360 / 360;
    function f(p, q, t) { if (t < 0) t += 1; if (t > 1) t -= 1; return t < 1 / 6 ? p + (q - p) * 6 * t : t < .5 ? q : t < 2 / 3 ? p + (q - p) * (2 / 3 - t) * 6 : p }
    var r, g, b;
    if (s === 0) { r = g = b = l } else { var q = l < .5 ? l * (1 + s) : l + s - l * s, p = 2 * l - q; r = f(p, q, h + 1 / 3); g = f(p, q, h); b = f(p, q, h - 1 / 3) }
    return [Math.round(r * 255), Math.round(g * 255), Math.round(b * 255)];
  }
  function hex(rgb) { return '#' + rgb.map(function (v) { return ('0' + v.toString(16)).slice(-2) }).join('') }
  function col(h, s, l) { return hex(hslToRgb(h, Math.max(0, Math.min(1, s)), Math.max(0, Math.min(1, l)))) }
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)) }

  function build(p) {
    var hsl = hexToHsl(p.c), h = hsl[0], s = hsl[1], l = hsl[2];
    var lt = !!p.lt, primary = p.c, strong = col(h, s, l * (lt ? .88 : .78)), deep = col(h, s, l * (lt ? .74 : .55)), hover = col(h, s, l * (lt ? .95 : .92));
    var rgb = function (hx) { var n = parseInt(hx.slice(1), 16); return (n >> 16) + ', ' + ((n >> 8) & 255) + ', ' + (n & 255) };
    var brand = { '--brand': primary, '--brand-d': strong, '--brand-dd': deep, '--brand-h': hover, '--brand-rgb': rgb(primary), '--brand-d-rgb': rgb(strong), '--brand-dd-rgb': rgb(deep), '--brand-hi': col(h, .45, .86), '--brand-hi2': col(h + 14, .4, .88), '--brand-soft': col(h, .22, .8) };
    var tint = col(h, clamp(s * (lt ? .85 : .6), .15, .85), lt ? .95 : .955), tint2 = col(h, clamp(s * (lt ? .9 : .65), .18, .9), lt ? .9 : .91);
    var light = Object.assign({}, brand, {
      '--slate': primary, '--slate-d': strong, '--slate-dd': deep, '--slate-text': hover, '--slate-tint': tint, '--slate-tint-2': tint2,
      '--accent': primary, '--accent-tint': tint2, '--pc-3': primary, '--pc-4': col(h, s, l * .92),
      '--bg': col(h, clamp(s * (lt ? .55 : .3), .08, .6), lt ? .962 : .975), '--surface-2': col(h, clamp(s * (lt ? .55 : .3), .08, .6), lt ? .962 : .975),
      '--line': col(h, clamp(s * (lt ? .35 : .18), .06, .4), lt ? .87 : .885), '--line-2': col(h, clamp(s * (lt ? .35 : .18), .06, .4), lt ? .83 : .85), '--track': col(h, clamp(s * (lt ? .4 : .2), .06, .45), lt ? .89 : .905), '--card-border': col(h, clamp(s * (lt ? .35 : .18), .06, .4), lt ? .875 : .89)
    });
    var dTint2 = col(h, .2, .22);
    var dark = Object.assign({}, brand, {
      '--slate': col(h, clamp(s * .65, .2, .7), .68), '--slate-d': col(h, clamp(s * .45, .15, .5), .45), '--slate-dd': col(h, .3, .9),
      '--slate-tint': col(h, .18, .17), '--slate-tint-2': dTint2, '--accent': col(h, clamp(s * .65, .2, .7), .68), '--accent-tint': dTint2, '--pc-3': col(h, clamp(s * .65, .2, .7), .68), '--pc-4': col(h, clamp(s * .6, .2, .7), .62),
      '--bg': col(h, .14, .08), '--surface': col(h, .13, .115), '--surface-2': col(h, .13, .135), '--line': col(h, .11, .18), '--line-2': col(h, .11, .22), '--track': col(h, .11, .17)
    });
    if (p.hl) {
      var mix = function (a, b, t) { var A = rgb(a).split(', ').map(Number), B = rgb(b).split(', ').map(Number); return hex(A.map(function (v, i) { return Math.round(v * t + B[i] * (1 - t)) })) };
      Object.assign(light, { '--brand-hi': p.hl, '--brand-hi2': mix(p.hl, '#ffffff', .6), '--brand-soft': mix(p.hl, '#ffffff', .7), '--slate-tint': mix(p.hl, '#ffffff', .22), '--slate-tint-2': mix(p.hl, '#ffffff', .5), '--accent-tint': mix(p.hl, '#ffffff', .75) });
      Object.assign(dark, { '--brand-hi': p.hl, '--brand-hi2': mix(p.hl, '#ffffff', .6), '--slate': p.hl, '--accent': p.hl, '--slate-tint': mix(p.hl, dark['--surface'], .12), '--slate-tint-2': mix(p.hl, dark['--surface'], .22), '--accent-tint': mix(p.hl, dark['--surface'], .22) });
    }
    if (p.x) { Object.assign(light, p.x.light || {}); Object.assign(dark, p.x.dark || {}) }
    return { light: light, dark: dark };
  }
  function decl(o) { return Object.keys(o).map(function (k) { return k + ':' + o[k] }).join(';') }

  /* ---------- apply ---------- */
  function apply(id, silent) {
    var p = PALETTES.filter(function (x) { return x.id === id })[0] || PALETTES[0], st = document.getElementById('cc-palette-css');
    if (!st) { st = document.createElement('style'); st.id = 'cc-palette-css'; (document.head || root).appendChild(st) }
    if (p.id === 'slate') { st.textContent = ''; root.removeAttribute('data-palette') }
    else {
      var b = build(p);
      st.textContent = 'html:root:not([data-theme=dark]){' + decl(b.light) + '}html:root[data-theme=dark]{' + decl(b.dark) + '}';
      root.setAttribute('data-palette', p.id);
    }
    if (!silent) { try { localStorage.setItem(KEY, p.id) } catch (e) { } }
    var dots = document.querySelectorAll('[data-ccpal]');
    for (var i = 0; i < dots.length; i++) { var on = dots[i].getAttribute('data-ccpal') === p.id; dots[i].classList.toggle('on', on); dots[i].setAttribute('aria-checked', on) }
    var cur = document.getElementById('ccp-cur'); if (cur) cur.style.background = p.c;
    return p;
  }
  function initial() {
    var q = /[?&]palette=([\w-]+)/.exec(location.search), v = null;
    if (q) v = q[1]; else { try { v = localStorage.getItem(KEY) } catch (e) { } }
    return PALETTES.some(function (x) { return x.id === v }) ? v : 'navy-a';
  }
  var current = initial();
  apply(current, !/[?&]palette=/.test(location.search) ? true : false);

  /* ---------- picker UI ---------- */
  function ui() {
    if (document.getElementById('ccp')) return;
    var css = document.createElement('style');
    css.textContent =
      '#ccp{position:fixed;right:0;top:50%;transform:translateY(-50%);z-index:2147483000;font:13px/1.4 "DM Sans",system-ui,sans-serif}' +
      '#ccp-btn{display:flex;align-items:center;gap:8px;border:1px solid var(--line-2,#d3dade);border-right:0;background:var(--surface,#fff);color:var(--ink,#262b2f);padding:10px 10px 10px 12px;border-radius:14px 0 0 14px;cursor:pointer;box-shadow:0 8px 24px rgba(0,0,0,.14);font:600 12.5px "DM Sans",system-ui,sans-serif}' +
      '#ccp-btn:hover{background:var(--slate-tint,#eef3f6)}' +
      '#ccp-cur{width:18px;height:18px;border-radius:50%;box-shadow:inset 0 0 0 2px rgba(255,255,255,.65),0 0 0 1px rgba(0,0,0,.12);flex:none}' +
      '#ccp-btn span.t{writing-mode:vertical-rl;transform:rotate(180deg);letter-spacing:.04em}' +
      '#ccp-btn{flex-direction:column;padding:12px 9px}' +
      '#ccp-panel{position:absolute;right:44px;top:50%;transform:translateY(-50%);width:292px;max-height:86vh;overflow:auto;background:var(--surface,#fff);color:var(--ink,#262b2f);border:1px solid var(--line-2,#d3dade);border-radius:16px;box-shadow:0 24px 64px rgba(0,0,0,.22);padding:14px;display:none}' +
      '#ccp.open #ccp-panel{display:block}' +
      '#ccp-panel h4{margin:0 0 2px;font:700 15px Manrope,"DM Sans",system-ui,sans-serif}' +
      '#ccp-panel p{margin:0 0 10px;color:var(--muted,#68727a);font-size:12px}' +
      '.ccp-row{display:flex;align-items:center;gap:12px;width:100%;text-align:left;border:1px solid transparent;background:none;color:inherit;border-radius:12px;padding:8px 10px;cursor:pointer;font:inherit}' +
      '.ccp-row:hover{background:var(--slate-tint,#eef3f6)}' +
      '.ccp-row.on{border-color:var(--slate,#547691);background:var(--slate-tint,#eef3f6)}' +
      '.ccp-g{margin:10px 4px 4px;font:700 11px "DM Sans",system-ui,sans-serif;letter-spacing:.07em;text-transform:uppercase;color:var(--muted,#68727a)}.ccp-g:first-of-type{margin-top:2px}' +
      '.ccp-sw{display:flex;flex:none;border-radius:8px;overflow:hidden;box-shadow:0 0 0 1px rgba(0,0,0,.1)}' +
      '.ccp-sw i{display:block;width:16px;height:30px}' +
      '.ccp-row b{display:block;font-size:13px}.ccp-row small{display:block;color:var(--muted,#68727a);font-size:11.5px}' +
      '.ccp-row .ck{margin-left:auto;opacity:0;font-weight:700;color:var(--slate-d,#3e566a)}.ccp-row.on .ck{opacity:1}' +
      '@media (max-width:640px){#ccp-panel{width:min(292px,calc(100vw - 64px))}}';
    document.head.appendChild(css);
    var box = document.createElement('div'); box.id = 'ccp';
    var lastG = null;
    var rows = PALETTES.map(function (p) {
      var gname = GROUPS[p.g || 0], head = '';
      if (gname !== lastG) { lastG = gname; head = '<div class="ccp-g">' + gname + '</div>' }
      var d = build(p).light;
      return head + '<button type="button" class="ccp-row" role="radio" data-ccpal="' + p.id + '" aria-checked="false"><span class="ccp-sw"><i style="background:' + (p.sw ? p.sw[0] : p.id === 'slate' ? '#3e566a' : d['--slate-d']) + '"></i><i style="background:' + (p.sw ? p.sw[1] : p.c) + '"></i><i style="background:' + (p.sw ? p.sw[2] : p.id === 'slate' ? '#e2ebf0' : d['--slate-tint-2']) + '"></i></span><span><b>' + p.name + '</b><small>' + p.note + '</small></span><span class="ck">✓</span></button>';
    }).join('');
    box.innerHTML = '<button type="button" id="ccp-btn" aria-haspopup="true" aria-expanded="false" title="Change colour theme"><span id="ccp-cur"></span><span class="t">Colours</span></button>' +
      '<div id="ccp-panel" role="radiogroup" aria-label="Colour theme"><h4>Colour theme</h4><p>Pick a palette. It applies to every page and dashboard, light and dark.</p>' + rows + '</div>';
    document.body.appendChild(box);
    function set(open) { box.classList.toggle('open', open); document.getElementById('ccp-btn').setAttribute('aria-expanded', open) }
    box.addEventListener('click', function (e) {
      var r = e.target.closest('[data-ccpal]');
      if (r) { current = apply(r.getAttribute('data-ccpal')).id; return }
      if (e.target.closest('#ccp-btn')) set(!box.classList.contains('open'));
    });
    document.addEventListener('click', function (e) { if (!e.target.closest('#ccp')) set(false) });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') set(false) });
    apply(current, true);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', ui); else ui();
  window.addEventListener('storage', function (e) { if (e.key === KEY && e.newValue) { current = apply(e.newValue, true).id } });
  window.CCPalette = { groups: GROUPS, apply: function (id) { return apply(id) }, list: PALETTES, build: build };
})();
