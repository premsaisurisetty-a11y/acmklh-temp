/* Team page: Present / Previous dropdown and 3D dice whose side face links to LinkedIn */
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

  function show(k, animate) {
    current = k;
    btn.querySelector('.lbl').textContent = TEAMS[k].label;
    opts.forEach(o => o.setAttribute('aria-selected', String(o.dataset.k === k)));
    note.textContent = TEAMS[k].note || '';
    const draw = () => {
      // balance the rows: up to 6 in one row, otherwise split evenly over two rows
      const n = TEAMS[k].members.length;
      grid.style.setProperty('--cols', n <= 6 ? Math.max(n, 3) : Math.ceil(n / 2));
      grid.innerHTML = TEAMS[k].members.map(m => {
        const href = m.linkedin || CHAPTER_LINKEDIN;
        const label = m.linkedin ? `${m.name} on LinkedIn` : `ACM KLH on LinkedIn (profile for ${m.name} coming soon)`;
        return `<div class="member" tabindex="0">
          <div class="cube-wrap"><div class="cube">
            <div class="face top"></div>
            ${m.linkedin ? `<div class="face right li"><a href="${href}" aria-label="${ACM.esc(label)}" tabindex="-1">${LI}</a></div>` : '<div class="face right li" aria-hidden="true"></div>'}
            ${m.photo ? `<div class="face front photo"><img src="${m.photo}" alt="${ACM.esc(m.name)}" loading="lazy"></div>` : `<div class="face front">${m.initials || initials(m.name)}</div>`}
          </div></div>
          <h3>${ACM.esc(m.name)}</h3><span class="mono">${ACM.esc(m.role)}</span>
        </div>`;
      }).join('');
      sizeCubes();
      grid.querySelectorAll('.member').forEach(el => {
        el.addEventListener('click', ev => {
          if (ev.target.closest('a')) return;           // let the LinkedIn link work
          const wasOpen = el.classList.contains('open');
          grid.querySelectorAll('.member.open').forEach(x => x.classList.remove('open'));
          if (!wasOpen) el.classList.add('open');
        });
        el.addEventListener('keydown', ev => { if (ev.key === 'Enter') { const a = el.querySelector('a'); if (el.classList.contains('open') && a) a.click(); else el.classList.add('open'); } });
      });
      grid.classList.remove('swapping');
    };
    if (animate && !reduce) { grid.classList.add('swapping'); setTimeout(draw, 220); } else draw();
    try { history.replaceState(null, '', location.pathname + (k === 'present' ? '' : '?team=' + k)); } catch (e) { /* ignore */ }
  }
  function sizeCubes() { grid.querySelectorAll('.cube-wrap').forEach(w => w.style.setProperty('--s', w.clientWidth + 'px')); }
  addEventListener('resize', sizeCubes);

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

  document.getElementById('faculty').innerHTML = FACULTY.map(f => `<div><b>${ACM.esc(f.name)}</b><span>${ACM.esc(f.role)}</span></div>`).join('');
  show(current, false);
})();
