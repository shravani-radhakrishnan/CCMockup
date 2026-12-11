/* Shared keyboard behavior for dynamically rendered portal dialogs and tab panels. */
(() => {
  // Busy and aria-disabled buttons retain their focus and accessible name, but
  // must not trigger portal actions through pointer or keyboard activation.
  const unavailableButton = target => target.closest?.('.btn:is(.loading, [aria-busy="true"], [aria-disabled="true"])');
  document.addEventListener('click', e => {
    if (unavailableButton(e.target)) { e.preventDefault(); e.stopImmediatePropagation(); }
  }, true);
  document.addEventListener('keydown', e => {
    if (['Enter', ' '].includes(e.key) && unavailableButton(e.target)) { e.preventDefault(); e.stopImmediatePropagation(); }
  }, true);
  const focusable = 'button, [href], input, select, textarea, [tabindex]';
  const visible = el => !!el && el.isConnected && !el.closest('[hidden], [inert]') && el.getClientRects().length > 0;
  const stops = root => [...root.querySelectorAll(focusable)].filter(el => visible(el) && !el.disabled && el.tabIndex >= 0);
  const attr = (el, key, value) => { if (el.getAttribute(key) !== String(value)) el.setAttribute(key, value); };
  const describe = el => el && ({ el, id: el.id, attrs: [...el.attributes].filter(a => a.name.startsWith('data-') || a.name === 'aria-label').map(a => [a.name, a.value]) });
  const resolve = (ref, root = document) => {
    if (!ref) return null;
    if (visible(ref.el) && (root === document || root.contains(ref.el))) return ref.el;
    const selector = ref.id ? '#' + CSS.escape(ref.id) : ref.attrs.length ? ref.attrs.map(([k, v]) => `[${k}="${CSS.escape(v)}"]`).join('') : null;
    return selector ? [...root.querySelectorAll(selector)].find(visible) : null;
  };
  let remembered, session = null, inerted = [];
  document.addEventListener('focusin', e => { remembered = describe(e.target); }, true);
  document.addEventListener('click', e => { if (e.target.closest(focusable)) remembered = describe(e.target.closest(focusable)); }, true);
  function release() { inerted.forEach(([el, prior]) => { el.inert = prior; }); inerted = []; }
  function contain(dialog) {
    release();
    for (let node = dialog; node.parentElement; node = node.parentElement) {
      for (const sibling of node.parentElement.children) {
        if (sibling !== node && !['SCRIPT', 'STYLE', 'LINK'].includes(sibling.tagName)) {
          inerted.push([sibling, sibling.inert]); sibling.inert = true;
        }
      }
    }
  }
  function focusDialog(dialog) { (stops(dialog)[0] || dialog).focus({ preventScroll: true }); }
  function sync() {
    document.querySelectorAll('[data-tabset]').forEach(list => {
      const key = list.dataset.tabset, panel = document.querySelector(`[data-tab-panel="${key}"]`);
      const tabs = [...list.querySelectorAll('[data-a], [data-tab]')].filter(t => t.matches('button, [role="tab"]') && !t.classList.contains('dtt-x'));
      if (!panel || !tabs.length) return;
      const active = tabs.find(t => t.classList.contains('on')) || tabs[0];
      const activeId = `portal-${key}-${active.dataset.v || active.dataset.tab || tabs.indexOf(active)}-panel`;
      const placeholder = document.getElementById(activeId);
      if (placeholder && placeholder !== panel) placeholder.remove();
      attr(panel, 'id', activeId);
      tabs.forEach((tab, i) => {
        const id = `portal-${key}-${tab.dataset.v || tab.dataset.tab || i}`, selected = tab === active;
        attr(tab, 'role', 'tab'); attr(tab, 'id', id); attr(tab, 'aria-selected', selected);
        attr(tab, 'tabindex', selected ? 0 : -1); attr(tab, 'aria-controls', id + '-panel');
        let target = selected ? panel : document.getElementById(id + '-panel');
        if (!target) { target = document.createElement('div'); target.hidden = true; panel.after(target); }
        attr(target, 'id', id + '-panel'); attr(target, 'role', 'tabpanel'); attr(target, 'aria-labelledby', id); attr(target, 'tabindex', 0);
      });
    });
    const dialogs = [...document.querySelectorAll('[role="dialog"]')].filter(d => d.closest('.mov, .dov') && d.getClientRects().length);
    dialogs.forEach((dialog, i) => {
      attr(dialog, 'aria-modal', true); attr(dialog, 'tabindex', -1);
      const title = dialog.querySelector('h1, h2, h3, h4');
      if (title) {
        if (!title.id) title.id = `portal-dialog-title-${i}`;
        attr(dialog, 'aria-labelledby', title.id);
      }
    });
    const dialog = dialogs.at(-1);
    if (dialog) {
      if (!session) session = { dialog, opener: remembered, parent: null };
      else if (session.dialog !== dialog) {
        if (session.dialog.isConnected && dialogs.includes(session.dialog)) session = { dialog, opener: remembered, parent: session };
        else if (session.parent && (session.parent.dialog === dialog || dialogs.length < 2)) {
          const previous = session; session = session.parent; session.dialog = dialog;
          contain(dialog); const target = resolve(previous.opener, dialog); if (target) target.focus({ preventScroll: true });
        } else session.dialog = dialog; // A render replaced the current dialog.
      }
      contain(dialog);
      if (!dialog.contains(document.activeElement)) {
        const target = resolve(remembered, dialog); target ? target.focus({ preventScroll: true }) : focusDialog(dialog);
      }
    } else if (session) {
      let closed = session; while (closed.parent) closed = closed.parent;
      session = null; release();
      const target = resolve(closed.opener) || document.querySelector('main h1, .main h1, main, .main');
      if (target) { if (!target.matches(focusable)) target.tabIndex = -1; target.focus({ preventScroll: true }); }
    } else {
      // Switches and tabs can also be replaced by a render.
      if (document.activeElement === document.body && remembered?.el.matches('[role="tab"], [role="switch"]')) resolve(remembered)?.focus({ preventScroll: true });
    }
  }
  document.addEventListener('keydown', e => {
    const tab = e.target.closest('[role="tab"]'), list = tab?.closest('[data-tabset]');
    if (list && e.target === tab) {
      const tabs = [...list.querySelectorAll('[role="tab"]')], i = tabs.indexOf(tab);
      const vertical = list.getAttribute('aria-orientation') === 'vertical';
      const next = vertical ? 'ArrowDown' : 'ArrowRight', prev = vertical ? 'ArrowUp' : 'ArrowLeft';
      if ([next, prev, 'Home', 'End', 'Enter', ' '].includes(e.key)) {
        e.preventDefault(); e.stopImmediatePropagation();
        const index = e.key === 'Home' ? 0 : e.key === 'End' ? tabs.length - 1 : (i + (e.key === next ? 1 : e.key === prev ? -1 : 0) + tabs.length) % tabs.length;
        tabs[index].focus(); tabs[index].click(); queueMicrotask(sync); return;
      }
    }
    if (!session) return;
    const dialog = session.dialog;
    if (e.key === 'Escape') {
      const close = dialog.querySelector('[data-a="mclose"], [data-a="closem"], [data-a="close"], [data-a="docclose"], [data-a="brclose"], [data-a="cancelcard"], [data-a="cdocclose"], [data-slotclose], button.x');
      if (close) { e.preventDefault(); e.stopImmediatePropagation(); close.click(); }
    }
    if (e.key === 'Tab') {
      const items = stops(dialog), first = items[0], last = items.at(-1);
      if (!first) { e.preventDefault(); dialog.focus(); }
      else if (!dialog.contains(e.target) || (e.shiftKey ? e.target === first || e.target === dialog : e.target === last || e.target === dialog)) {
        e.preventDefault(); (e.shiftKey ? last : first).focus();
      }
    }
  }, true);
  document.addEventListener('focusin', e => {
    if (session && session.dialog.isConnected && !session.dialog.contains(e.target)) focusDialog(session.dialog);
  });
  new MutationObserver(sync).observe(document.body, { childList: true, subtree: true });
  sync();
})();
