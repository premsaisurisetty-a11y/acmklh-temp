/* Team page: Present / Previous dropdown and portrait cards (black and white, colour on hover) */
(function () {
  const grid = document.getElementById('teamgrid');
  const btn = document.getElementById('ddBtn');
  const listEl = document.getElementById('ddList');
  const note = document.getElementById('teamNote');
  const LI = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z"/></svg>';
  const keys = Object.keys(TEAMS);
  let current = new URLSearchParams(location.search).get('team');
  if (!TEAMS[current]) current = 'present';

  const initials = n => n.split(/\s+/).filter(Boolean).map(w => w[0]).filter(c => /[A-Z]/i.test(c)).slice(0, 2).join('').toUpperCase();

  listEl.innerHTML = keys.map(k => `<li role="option" id="opt-${k}" data-k="${k}" aria-selected="${k === current}">${TEAMS[k].label}<span>${TEAMS[k].members.length} ${TEAMS[k].members.length === 1 ? 'person' : 'people'}</span></li>`).join('');
  const opts = [...listEl.querySelectorAll('li')];

  // one portrait card: black-and-white photo, wavy edge, name panel, LinkedIn icon
  const WAVE = '<svg class="tc-wave" viewBox="0 0 400 24" preserveAspectRatio="none" aria-hidden="true"><path d="M0 14 C 60 2, 110 4, 170 12 S 300 24, 400 8 L400 24 L0 24 Z"/></svg>';
  function card(m, i) {
    const li = m.linkedin
      ? `<a class="tc-li" href="${m.linkedin}" target="_blank" rel="noopener" aria-label="${ACM.esc(m.name)} on LinkedIn">${LI}</a>` : '';
    const pic = m.photo
      ? `<img src="${m.photo}" alt="${ACM.esc(m.name)}" loading="lazy">`
      : `<span class="tc-initials" aria-hidden="true">${m.initials || initials(m.name)}</span>`;
    return `<article class="tcard" style="--i:${i}">
      <div class="tc-photo">${pic}${WAVE}</div>
      <div class="tc-info"><h3>${ACM.esc(m.name)}</h3><span>${ACM.esc(m.role)}</span>${li}</div>
    </article>`;
  }

  function show(k, animate) {
    current = k;
    btn.querySelector('.lbl').textContent = TEAMS[k].label;
    opts.forEach(o => o.setAttribute('aria-selected', String(o.dataset.k === k)));
    note.textContent = TEAMS[k].note || '';
    const draw = () => {
      grid.innerHTML = TEAMS[k].members.map(card).join('');
      grid.classList.remove('swapping');
    };
    if (animate && !reduce) { grid.classList.add('swapping'); setTimeout(draw, 220); } else draw();
    try { history.replaceState(null, '', location.pathname + (k === 'present' ? '' : '?team=' + k)); } catch (e) { /* ignore */ }
  }

  // dropdown behaviour (click, arrow keys, Enter, Escape)
  let focusIdx = 0;
  const open = () => { listEl.hidden = false; btn.setAttribute('aria-expanded', 'true'); focusIdx = keys.indexOf(current); paint(); listEl.focus(); };
  const close = () => { listEl.hidden = true; btn.setAttribute('aria-expanded', 'false'); };
  const paint = () => { opts.forEach((o, i) => o.classList.toggle('focus', i === focusIdx)); listEl.setAttribute('aria-activedescendant', opts[focusIdx].id); };
  btn.addEventListener('click', () => (listEl.hidden ? open() : close()));
  opts.forEach((o, i) => o.addEventListener('click', () => { close(); btn.focus(); if (o.dataset.k !== current) show(o.dataset.k, true); }));
  listEl.addEventListener('keydown', e => {
    if (e.key === 'ArrowDown') { focusIdx = (focusIdx + 1) % opts.length; paint(); e.preventDefault(); }
    else if (e.key === 'ArrowUp') { focusIdx = (focusIdx - 1 + opts.length) % opts.length; paint(); e.preventDefault(); }
    else if (e.key === 'Enter' || e.key === ' ') { opts[focusIdx].click(); e.preventDefault(); }
    else if (e.key === 'Escape') { close(); btn.focus(); }
  });
  document.addEventListener('click', e => { if (!e.target.closest('.dd')) close(); });

  document.getElementById('faculty').innerHTML = FACULTY.map(card).join('');
  show(current, false);
})();
