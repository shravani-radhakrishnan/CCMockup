/* Shared responsive shell and progressive enhancement for existing portal markup. */
window.PortalUI = (() => {
  const narrow = matchMedia('(max-width: 1024px)');
  // Semantic sidebar icons are shared by every role, independent of route names.
  const iconPaths = {
    overview: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
    profile: '<circle cx="12" cy="8" r="4"/><path d="M5 21v-2a7 7 0 0114 0v2"/>',
    company: '<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M9 8h2M13 8h2M9 12h2M13 12h2M10 21v-4h4v4"/>',
    people: '<path d="M16 21v-2a4 4 0 00-4-4H6a4 4 0 00-4 4v2M22 21v-2a4 4 0 00-3-3.87"/><circle cx="9" cy="7" r="4"/><path d="M16 3.13a4 4 0 010 7.75"/>',
    searches: '<circle cx="10.5" cy="10.5" r="7.5"/><path d="M16 16l5 5"/>',
    saved: '<path d="M6 21V5a2 2 0 012-2h8a2 2 0 012 2v16l-6-4z"/>',
    interviews: '<path d="M21 11.5a8.5 8.5 0 01-12.4 7.55L3 20l1.1-4.2A8.5 8.5 0 1121 11.5z"/>',
    offers: '<path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8zM14 2v6h6M8 13h8M8 17h5"/>',
    projects: '<rect x="3" y="7" width="18" height="14" rx="2"/><path d="M8 7V5a2 2 0 012-2h4a2 2 0 012 2v2M3 12a20 20 0 0018 0M10 12v3h4v-3"/>',
    hours: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    invoices: '<path d="M6 3h12v18l-3-2-3 2-3-2-3 2zM9 7h6M9 11h6M9 15h3"/>',
    referrals: '<circle cx="6" cy="12" r="3"/><circle cx="18" cy="5" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 10.5l6.8-4M8.6 13.5l6.8 4"/>',
    compliance: '<path d="M12 3l8 3v6c0 4.5-3.2 8-8 9-4.8-1-8-4.5-8-9V6zM9 12l2 2 4-4"/>',
    invitations: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 6l9 7 9-7"/>',
    finance: '<path d="M3 3v18h18M7 14l4-4 4 3 6-7"/>',
    notifications: '<path d="M18 8a6 6 0 00-12 0c0 7-3 8-3 8h18s-3-1-3-8M10 20a2 2 0 004 0"/>',
    settings: '<path d="M12 3l2 3 3-.2 1.7 3-1.5 2.7 1.5 2.7-1.7 3-3-.2-2 3-2-3-3 .2-1.7-3L7 11.5 5.3 8.8 7 5.8l3 .2z"/><circle cx="12" cy="11.5" r="3"/>',
    signout: '<path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4M16 17l5-5-5-5M21 12H9"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
    moon: '<path d="M21 12.8A9 9 0 1111.2 3a7 7 0 009.8 9.8z"/>',
    collapse: '<path d="M15 6l-6 6 6 6"/>'
  };
  function icon(name) {
    if (!iconPaths[name]) throw new Error('Unknown sidebar icon: ' + name);
    return `<svg class="sidebar-icon" data-icon="${name}" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${iconPaths[name]}</svg>`;
  }
  const states = new Map();
  const set = (el, key, value) => { if (el.getAttribute(key) !== String(value)) el.setAttribute(key, value); };
  function shell() {
    const side = document.querySelector('#app > .side');
    if (!side) return;
    set(side, 'aria-label', 'Portal navigation');
    side.querySelectorAll('[data-tip]').forEach(el => {
      if (!el.hasAttribute('aria-label')) set(el, 'aria-label', el.dataset.tip);
      if (el.dataset.go) { if (el.classList.contains('on')) set(el, 'aria-current', 'page'); else el.removeAttribute('aria-current'); }
    });
    const toggle = side.querySelector('.tgl');
    if (toggle) set(toggle, 'aria-expanded', !side.classList.contains('c'));
    side.querySelectorAll('.nav').forEach(nav => set(nav, 'aria-label', 'Main navigation'));
    side.querySelectorAll('.seg button').forEach(button => { if (button.title) set(button, 'aria-label', button.title + ' theme'); });
  }
  function dialogs() {
    document.querySelectorAll('.mov [role=dialog]').forEach(dialog => {
      if (!dialog.matches('.mbox, .modal')) return;
      if (dialog.querySelector(':scope > .dialog-body')) return;
      const customWidth = parseFloat((dialog.style.maxWidth || dialog.style.width).match(/[\d.]+px/)?.[0] || '');
      const size = dialog.dataset.dialogSize || (customWidth ? customWidth <= 480 ? 'sm' : customWidth <= 560 ? 'md' : 'lg' : dialog.matches('.w, .xw, .slotbox, .pmbox') ? 'lg' : 'md');
      dialog.style.removeProperty('width'); dialog.style.removeProperty('max-width'); dialog.style.removeProperty('text-align');
      set(dialog, 'data-dialog-size', size);
      dialog.classList.add('portal-dialog');
      const title = dialog.querySelector('h1, h2, h3, h4');
      const close = dialog.querySelector('button.x');
      const legacyHeader = dialog.querySelector(':scope > .mh');
      const legacyBody = dialog.querySelector(':scope > .mb');
      const legacyFooter = dialog.querySelector(':scope > .mf, :scope > .mact');
      const header = legacyHeader || document.createElement('div'); header.classList.add('dialog-header');
      if (!legacyHeader && title) header.append(title);
      if (close) header.append(close);
      const body = legacyBody || document.createElement('div'); body.classList.add('dialog-body');
      const footer = legacyFooter || document.createElement('div'); footer.classList.add('dialog-footer');
      footer.style.removeProperty('justify-content'); footer.style.removeProperty('align-items'); footer.style.removeProperty('padding');
      [...dialog.childNodes].forEach(node => { if (![header, body, footer].includes(node)) body.append(node); });
      if (legacyBody) [...body.childNodes].forEach(node => { if (node === header || node === footer) node.remove(); });
      // Existing renderers already emit secondary/Back first and primary last.
      // Apply the same order to legacy success dialogs and mixed action groups.
      [...footer.children].filter(el=>el.matches('.btn.p, .btn.primary, .btn.dgp')).forEach(el=>footer.append(el));
      dialog.replaceChildren(header, body, ...(footer.childNodes.length ? [footer] : []));
    });
  }
  function managedTable(table) {
    if (table.dataset.managedReady) return;
    table.dataset.managedReady = 'true';
    const key = table.dataset.tableManaged, state = states.get(key) || { query: '', page: 0, per: 10, column: -1, direction: 1 };
    states.set(key, state);
    const rows = [...table.tBodies[0].rows].filter(row=>!row.querySelector('td[colspan]'));
    const headers = [...table.tHead.rows[0].cells];
    const toolbar = document.createElement('div'); toolbar.className = 'table-toolbar';
    const label = document.createElement('label'); label.textContent = 'Filter rows ';
    const search = document.createElement('input'); search.type = 'search'; search.className = 'in'; search.value = state.query; search.setAttribute('aria-label', 'Filter ' + (table.getAttribute('aria-label') || 'table'));
    label.append(search); toolbar.append(label);
    const pagination = document.createElement('div'); pagination.className = 'table-pagination'; pagination.setAttribute('role', 'navigation'); pagination.setAttribute('aria-label', 'Table pages');
    const perLabel = document.createElement('label'); perLabel.textContent = 'Rows per page ';
    const per = document.createElement('select'); per.className = 'in'; per.setAttribute('aria-label', 'Rows per page');
    [5,10,25].forEach(n=>per.add(new Option(n,n))); per.value = state.per; perLabel.append(per);
    const count = document.createElement('span'); count.setAttribute('role','status'); count.setAttribute('aria-live','polite');
    const prev = document.createElement('button'), next = document.createElement('button');
    prev.type = next.type = 'button'; prev.className = next.className = 'btn sm'; prev.textContent = 'Previous'; next.textContent = 'Next';
    prev.setAttribute('aria-label','Previous page'); next.setAttribute('aria-label','Next page'); pagination.append(perLabel, count, prev, next);
    const empty = document.createElement('tr'); empty.className = 'table-empty'; const emptyCell = document.createElement('td'); emptyCell.colSpan = headers.length; emptyCell.textContent = 'No rows match. Try a different filter.'; empty.append(emptyCell);
    const collator = new Intl.Collator(undefined, { numeric: true, sensitivity: 'base' });
    function update() {
      const filtered = rows.filter(row=>row.textContent.toLowerCase().includes(state.query.toLowerCase()));
      if (state.column >= 0) {
        const value = row => {const cell=row.cells[state.column];return cell?.dataset.sortValue ?? cell?.textContent.trim() ?? '';};
        const type = headers[state.column].dataset.sortType || (filtered.length && filtered.every(row=>/^[$€£]?[-+]?\d[\d,]*(?:\.\d+)?%?$/.test(value(row))) ? 'number' : 'text');
        const compare = type==='number' ? (a,b)=>Number(a.replace(/[^\d.+-]/g,''))-Number(b.replace(/[^\d.+-]/g,'')) : type==='date' ? (a,b)=>Date.parse(a)-Date.parse(b) : (a,b)=>collator.compare(a,b);
        filtered.sort((a,b)=>{const av=value(a),bv=value(b);if(!av||!bv)return av?-1:bv?1:0;const result=compare(av,bv);return (Number.isNaN(result)?collator.compare(av,bv):result)*state.direction;});
      }
      const pages = Math.max(1, Math.ceil(filtered.length/state.per)); state.page = Math.min(state.page,pages-1);
      const start = state.page * state.per;
      table.tBodies[0].replaceChildren(...filtered.slice(start,start+state.per));
      if (!filtered.length) table.tBodies[0].append(empty);
      count.textContent = `${filtered.length ? start+1 : 0}–${Math.min(start+state.per,filtered.length)} of ${filtered.length}`;
      prev.disabled = state.page === 0; next.disabled = state.page >= pages-1;
      headers.forEach((th,i)=>set(th,'aria-sort',i===state.column ? state.direction===1?'ascending':'descending':'none'));
    }
    headers.forEach((th,i)=>{
      if (!th.textContent.trim() || th.querySelector('button,input,select,[tabindex],[role=button],[role=link]')) return;
      const button=document.createElement('button'); button.type='button'; button.className='table-sort';
      button.setAttribute('aria-label','Sort by '+th.textContent.trim()); button.append(...th.childNodes); th.append(button);
      button.addEventListener('click',()=>{state.direction=state.column===i ? -state.direction : 1;state.column=i;state.page=0;update();});
    });
    search.addEventListener('input',()=>{state.query=search.value;state.page=0;update();});
    per.addEventListener('change',()=>{state.per=+per.value;state.page=0;update();});
    prev.addEventListener('click',()=>{state.page--;update();}); next.addEventListener('click',()=>{state.page++;update();});
    if (table.dataset.tableSearch !== 'external') table.before(toolbar);
    table.after(pagination); update();
  }
  function tables() {
    document.querySelectorAll('table').forEach(table=>{
      table.classList.add('portal-table');
      if (!table.hasAttribute('aria-label')) set(table,'aria-label',table.closest('.card')?.querySelector('h3')?.textContent.trim() || document.querySelector('.page h1')?.textContent.trim() || 'Records');
      if (!table.dataset.density) set(table,'data-density',table.matches('.htb, .hrt, .dpt2, .cmp')?'compact':'comfortable');
      table.querySelectorAll('th').forEach(th=>{if(!th.hasAttribute('scope')) set(th,'scope',th.closest('thead')?'col':'row');});
      table.querySelectorAll('tr[tabindex][data-a], tr[tabindex][data-ia]').forEach(row=>{
        const cell=row.cells[0]; if(!cell) return;
        if (!cell.querySelector('button,a[href],[role=link]')) {
          const name=cell.querySelector('b') || [...cell.childNodes].find(n=>n.nodeType===3 && n.textContent.trim());
          if (!name) return;
          const button=document.createElement('button');button.type='button';button.className='table-row-action';
          name.replaceWith(button);button.append(name);button.setAttribute('aria-label','Open '+button.textContent.trim());
        }
        row.removeAttribute('tabindex'); if(row.getAttribute('role')==='button') row.removeAttribute('role');
      });
      const wrap=table.closest('.tw');
      if (wrap) {set(wrap,'tabindex','0');set(wrap,'role','region');set(wrap,'aria-label',table.getAttribute('aria-label') || 'Table; scroll horizontally for more columns');}
      const container=table.closest('.card');
      container?.querySelectorAll('.tools, .payf, .cflt').forEach(el=>el.classList.add('table-toolbar'));
      container?.querySelectorAll('.payp, .pager, .gpager').forEach(el=>{el.classList.add('table-pagination');set(el,'role','navigation');set(el,'aria-label','Table pages');});
      table.querySelectorAll('td[colspan] .empty, td.empty, .table-empty td').forEach(el=>el.classList.add('table-empty-message'));
      if (table.dataset.tableManaged && table.tHead && table.tBodies[0]) managedTable(table);
    });
  }
  function sync() { shell(); dialogs(); tables(); }
  document.addEventListener('keydown', e => {
    const action=e.target.closest('[role=link][data-a], [role=button][data-a]');
    if (action && !action.matches('button,a[href],input,select,textarea') && ['Enter',' '].includes(e.key)) {
      e.preventDefault();e.stopImmediatePropagation();action.click();
    }
  },true);
  function init() {
    // Only child changes matter; attribute writes must not trigger observer loops.
    const observer = new MutationObserver(records=>{
      if(records.some(r=>[...r.addedNodes,...r.removedNodes].some(n=>n.nodeType===1))) sync();
    });
    observer.observe(document.body,{subtree:true,childList:true}); sync();
  }
  document.addEventListener('DOMContentLoaded',init);
  return { narrow, sync, icon };
})();
