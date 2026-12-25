/* Shared client/admin candidate card. Client template is the single layout source. */
(function(){
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
    function matchColor(pct) { return pct >= 90 ? 'var(--slate-dd)' : pct >= 80 ? 'var(--slate)' : 'var(--faint)'; }
    function fitCls(f) { return f === 'Top match' ? 'fit-p' : f === 'Strong match' ? 'fit-s' : 'fit-o'; }
    function ringSVG(pct, size = 32, stroke = 4, color) {
      color = color || 'var(--slate-d)';
      const r = (size - stroke) / 2, c = 2 * Math.PI * r, off = c * (1 - pct / 100);
      return `<svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" style="transform:rotate(-90deg)">
    <circle cx="${size / 2}" cy="${size / 2}" r="${r}" stroke="var(--track)" stroke-width="${stroke}" fill="none"/>
    <circle cx="${size / 2}" cy="${size / 2}" r="${r}" stroke="${color}" stroke-width="${stroke}" fill="none" stroke-linecap="round"
      stroke-dasharray="${c}" stroke-dashoffset="${off}" style="transition:stroke-dashoffset 1s cubic-bezier(.22,.9,.3,1)"/></svg>`;
    }


window.CCSearchCandidateCard = function(c, i, options = {}) {
      const ex = !!options.expanded; /* collapsed by default; client can expand */
      const enter = options.enter ? ' cand-enter' : '';
      const svBtn = () => options.saveButton || '';
      return `
  <div class="cand-card${enter}" data-cand="${c.id}" style="--i:${i}">
    <div class="cand-top">
      <div class="cand-id">
        <div class="cand-avatar">${esc(options.avatar || 'CC')}</div>
        <div><div class="cand-name">${esc(options.displayName || c.id)} <span class="badge ${fitCls(c.fit)}">${c.fit}</span>${c.extra ? '<span class="badge fit-o" style="margin-left:6px">Broader match</span>' : ''}</div><div class="cand-role">${esc(c.role)}</div></div>
      </div>
      <div class="match-ring" data-match="${c.match}" data-color="${matchColor(c.match)}">${ringSVG(c.match, 46, 5, matchColor(c.match))}<div class="num">${c.match}</div></div>
    </div>
    <div class="cand-info"><span class="avail-pill ${c.availLater ? 'later' : ''}"><span class="avail-dot"></span>${esc(c.avail)}</span><span><b>Experience</b>${c.exp}</span><span><b>Region</b>${c.region}</span></div>
    <div class="cand-skills">${c.skills.map(s => `<span class="skill-pill">${esc(s)}</span>`).join('')}</div>
    <div class="why-box"><div class="why-t">✦ Why they fit</div><ul>${c.why.map(w => `<li>${esc(w)}</li>`).join('')}</ul></div>
    ${ex ? `
      <div class="rate-line">${c.rate}${/^Managed/.test(c.rate) ? '' : '<span>Estimated bill rate</span>'}</div>
      ${c.certs.length ? `<div class="why-t" style="margin:10px 0 6px">All certifications</div>
      <div class="cand-skills">${c.certs.map(s => `<span class="skill-pill">${esc(s)}</span>`).join('')}</div>` : ''}
      ${c.industries.length ? `<div class="why-t" style="margin:10px 0 6px">Industries</div>
      <div class="cand-skills">${c.industries.map(s => `<span class="skill-pill">${esc(s)}</span>`).join('')}</div>` : ''}
      ${c.standout.length ? `<div class="why-t" style="margin:10px 0 6px">Standout experience</div>
      <ul style="margin:0 0 4px;padding-left:18px;font-size:12px;line-height:1.7">${c.standout.map(s => `<li>${esc(s)}</li>`).join('')}</ul>` : ''}
      ${options.expandedHtml || ''}
    `: ''}
    <div class="cand-foot">
      <button class="view-more" data-expand="${c.id}">${ex ? 'View less ▲' : 'View more ▼'}</button>
      <div class="cand-actions">${svBtn(c.id)}<button class="btn ghost sm" data-viewprofile="${c.id}">View Profile</button><button class="btn primary sm" data-bookinterview="${c.id}">Request interview</button></div>
    </div>
  </div>`;
    }
})();
