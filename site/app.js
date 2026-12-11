// Root & Reason | The Experience: progressive enhancement only. Every section reads and works without this file.
(() => {
  const form = document.querySelector('form[name="inquiry"]');

  // 1. "Plan a gathering" links: preselect the facilitation preference for the two Ways to Host buttons,
  //    clear it for the general button. Visitors can change it.
  const prefs = { facilitator: 'Root & Reason facilitator leads', self: 'Root & Reason designs, host leads' };
  const setPreference = (key) => {
    if (!form) return;
    form.querySelectorAll('input[name="facilitation"]').forEach((r) => { r.checked = Boolean(key && r.value === prefs[key]); });
  };
  const goToPlan = (key) => {
    setPreference(key);
    const plan = document.getElementById('plan');
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (window.__lenis && !reduce) window.__lenis.scrollTo(plan, { duration: 1.4 });
    else plan.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
    history.replaceState(null, '', key ? `?host=${key}#plan` : '#plan');
    setTimeout(() => form?.querySelector('#f-name')?.focus({ preventScroll: true }), reduce ? 0 : 1450);
  };
  document.querySelectorAll('[data-plan]').forEach((link) => {
    link.addEventListener('click', (e) => { e.preventDefault(); goToPlan(link.dataset.plan || ''); });
  });
  const initial = new URLSearchParams(location.search).get('host');
  if (initial && prefs[initial]) setPreference(initial);

  // 2. The inquiry: visible labels, errors beside each field, one submission at a time,
  //    entries kept when sending fails, and a confirmation only once Netlify has accepted it.
  if (form) {
    const status = form.querySelector('.form__status');
    const button = form.querySelector('button[type="submit"]');
    const confirm = form.parentElement.querySelector('.confirm');
    const checks = [
      ['f-name', 'e-name', (v) => v.trim() ? '' : 'Please tell us your name.'],
      ['f-email', 'e-email', (v) => !v.trim() ? 'Please add an email address so we can reply.' : (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) ? '' : 'That address looks incomplete. Write it as name@example.com.')],
      ['f-message', 'e-message', (v) => v.trim() ? '' : 'A sentence or two is enough. It is fine to say you are still working it out.'],
    ];
    const validate = () => {
      let first = null;
      checks.forEach(([id, errId, rule]) => {
        const input = form.querySelector('#' + id); const msg = rule(input.value);
        form.querySelector('#' + errId).textContent = msg;
        if (msg) { input.setAttribute('aria-invalid', 'true'); first ||= input; } else input.removeAttribute('aria-invalid');
      });
      return first;
    };
    checks.forEach(([id]) => form.querySelector('#' + id).addEventListener('blur', (e) => { if (e.target.hasAttribute('aria-invalid')) validate(); }));

    let sending = false;
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (sending) return;
      const invalid = validate();
      if (invalid) { status.dataset.state = 'error'; status.textContent = 'Please check the highlighted fields.'; invalid.focus(); return; }
      sending = true; button.setAttribute('aria-busy', 'true'); button.disabled = true;
      status.dataset.state = ''; status.textContent = 'Sending…';
      try {
        const res = await fetch('/', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: new URLSearchParams(new FormData(form)).toString() });
        if (!res.ok) throw new Error(String(res.status));
        form.hidden = true; confirm.hidden = false; confirm.focus();
      } catch {
        status.dataset.state = 'error';
        status.innerHTML = 'Your inquiry did not go through, and nothing was sent. Your words are still here. Try again, or email <a href="mailto:rootandreasoninfo@gmail.com?subject=Planning%20a%20Root%20%26%20Reason%20gathering">rootandreasoninfo@gmail.com</a>.';
        sending = false; button.removeAttribute('aria-busy'); button.disabled = false;
      }
    });
  }

  // 3. The sample board: a native dialog with tap-to-zoom, a visible close, Escape to exit, focus returned,
  //    and a direct link to the full-size image. Enabled once the studio adds the board (data-full).
  const dialog = document.querySelector('dialog.viewer');
  document.querySelectorAll('[data-viewer-open]').forEach((opener) => {
    const full = opener.dataset.full;
    const pending = opener.parentElement.querySelector('[data-viewer-pending]');
    if (!full || !dialog || typeof dialog.showModal !== 'function') {
      if (full) { // no dialog support: fall back to the image itself
        opener.removeAttribute('aria-disabled');
        opener.addEventListener('click', () => { location.href = full; });
        pending?.remove();
      }
      return;
    }
    opener.removeAttribute('aria-disabled'); pending?.remove();
    const stage = dialog.querySelector('.viewer__stage');
    const img = stage.querySelector('img') || stage.appendChild(document.createElement('img'));
    opener.addEventListener('click', () => {
      img.src = full; img.alt = opener.dataset.caption || '';
      dialog.querySelector('#viewer-caption').textContent = opener.dataset.caption || '';
      dialog.querySelector('[data-viewer-full]').href = full;
      stage.classList.remove('is-zoomed');
      dialog.showModal();
      dialog.querySelector('[data-viewer-close]').focus();
    });
    dialog.querySelector('[data-viewer-close]').addEventListener('click', () => dialog.close());
    dialog.addEventListener('close', () => opener.focus());
    img.addEventListener('click', (e) => {
      const zoomed = stage.classList.toggle('is-zoomed');
      if (zoomed) {
        const r = img.getBoundingClientRect();
        const fx = (e.clientX - r.left) / r.width, fy = (e.clientY - r.top) / r.height;
        requestAnimationFrame(() => { stage.scrollLeft = fx * img.offsetWidth - stage.clientWidth / 2; stage.scrollTop = fy * img.offsetHeight - stage.clientHeight / 2; });
      }
    });
  });
})();
