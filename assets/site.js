/* ACM KLH: shared behaviour for every page (menu, lightbox, card tilt, countdown, event cards). Needs data.js first. */
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* mobile navigation drawer */
(function () {
  const btn = document.getElementById('menuBtn');
  const nav = document.getElementById('mobileNav');
  if (!btn || !nav) return;
  const close = () => { nav.hidden = true; btn.setAttribute('aria-expanded', 'false'); btn.setAttribute('aria-label', 'Open menu'); };
  const open = () => { nav.hidden = false; btn.setAttribute('aria-expanded', 'true'); btn.setAttribute('aria-label', 'Close menu'); };
  btn.addEventListener('click', () => (nav.hidden ? open() : close()));
  nav.querySelectorAll('a').forEach(a => a.addEventListener('click', close));
  addEventListener('keydown', e => { if (e.key === 'Escape' && !nav.hidden) close(); });
  addEventListener('resize', () => { if (innerWidth > 900 && !nav.hidden) close(); });
})();

/* lightbox: any element with data-full opens its image (works for content added later too) */
(function () {
  const dlg = document.createElement('dialog');
  dlg.className = 'lb';
  dlg.setAttribute('aria-label', 'Enlarged image');
  dlg.innerHTML = '<button class="x" type="button" aria-label="Close">×</button><img alt=""><p></p>';
  document.body.appendChild(dlg);
  const img = dlg.querySelector('img'), cap = dlg.querySelector('p');
  dlg.querySelector('.x').addEventListener('click', () => dlg.close());
  dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); });
  document.addEventListener('click', e => {
    const el = e.target.closest('[data-full]');
    if (!el) return;
    e.preventDefault();
    const thumb = el.querySelector('img');
    img.src = el.dataset.full; img.alt = thumb ? thumb.alt : '';
    const b = el.querySelector('.cap b, .cap2 b'), s = el.querySelector('.cap span, .cap2 span');
    cap.textContent = el.dataset.cap || [b && b.textContent, s && s.textContent].filter(Boolean).join(' · ');
    try { dlg.showModal(); } catch (err) { dlg.setAttribute('open', ''); }
  });
})();

/* CSS 3D tilt for elements marked data-tilt */
if (!reduce) {
  document.addEventListener('pointermove', e => {
    const card = e.target.closest && e.target.closest('[data-tilt]');
    document.querySelectorAll('[data-tilt].tilting').forEach(c => { if (c !== card) { c.classList.remove('tilting'); c.style.transform = ''; } });
    if (!card || e.pointerType === 'touch') return;
    const r = card.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
    card.classList.add('tilting');
    card.style.transform = `perspective(900px) rotateY(${x * 12}deg) rotateX(${-y * 12}deg)`;
  });
}

/* ---------- shared event UI ---------- */
const UI = (() => {
  const initials = t => t.replace(/[^A-Za-z0-9 ]/g, ' ').split(/\s+/).filter(w => w && /[A-Z0-9]/.test(w[0])).slice(0, 2).map(w => w[0]).join('');
  const STATUS = { past: 'Past', present: 'Happening now', future: 'Upcoming' };

  function card(e, q = '') {
    const st = ACM.status(e);
    const hl = s => {
      const safe = ACM.esc(s);
      if (!q) return safe;
      const re = new RegExp('(' + q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')', 'ig');
      return safe.replace(re, '<mark>$1</mark>');
    };
    const pic = e.photo
      ? `<div class="eimg"><span class="st ${st}">${STATUS[st]}</span>${e.flagship ? '<span class="fbadge">Flagship</span>' : ''}<img src="${e.photo}" alt="" loading="lazy"></div>`
      : `<div class="eimg ph"><span class="st ${st}">${STATUS[st]}</span>${e.flagship ? '<span class="fbadge">Flagship</span>' : ''}${initials(e.short || e.title)}</div>`;
    return `<a class="ecard t-${e.type}" href="event.html?id=${encodeURIComponent(e.id)}">
      ${pic}
      <div class="ebody">
        <div class="emeta"><span class="ty">${ACM.esc(e.type)}</span><time datetime="${e.start}">${ACM.label(e)}</time></div>
        <h3>${hl(e.short || e.title)}</h3>
        <p>${hl(e.body[0])}</p>
        <div class="emore"><span>${ACM.esc(e.venue)}</span><span>Read more →</span></div>
      </div></a>`;
  }

  /* "next up" band with a live countdown to the next upcoming event */
  function nextUp(el) {
    if (!el) return;
    const now = new Date();
    const live = EVENTS.filter(e => ACM.status(e, now) === 'present');
    const next = EVENTS.filter(e => ACM.status(e, now) === 'future').sort((a, b) => ACM.parse(a.start) - ACM.parse(b.start))[0];
    const target = live[0] || next;
    if (!target) {
      const last = ACM.sorted(-1)[0];
      el.classList.add('empty');
      el.innerHTML = `<div>
        <div class="kick"><b></b>Upcoming events</div>
        <h3>No upcoming events have been announced yet.</h3>
        <p>New events are posted on our Instagram first. Our most recent event was <strong>${ACM.esc(last.short || last.title)}</strong> on ${ACM.label(last)}.</p>
        <a class="btn" href="https://www.instagram.com/acm_klh/">Follow @acm_klh <span class="arr">→</span></a>
      </div>`;
      return;
    }
    const isLive = ACM.status(target, now) === 'present';
    el.innerHTML = `<div>
        <div class="kick"><b></b>${isLive ? 'Happening now' : 'Next up'}</div>
        <h3>${ACM.esc(target.short || target.title)}</h3>
        <p>${ACM.label(target)} · ${ACM.esc(target.venue)}</p>
        <a class="btn" href="event.html?id=${encodeURIComponent(target.id)}">Event details <span class="arr">→</span></a>
      </div>
      <div class="clock" role="timer" aria-label="Time until the event starts">
        <div><b data-u="d">00</b><span>Days</span></div><div><b data-u="h">00</b><span>Hours</span></div>
        <div><b data-u="m">00</b><span>Minutes</span></div><div><b data-u="s">00</b><span>Seconds</span></div>
      </div>`;
    const units = Object.fromEntries([...el.querySelectorAll('[data-u]')].map(b => [b.dataset.u, b]));
    const goal = isLive ? ACM.endOf(target) : ACM.parse(target.start);
    if (isLive) el.querySelector('.clock').setAttribute('aria-label', 'Time until the event ends');
    function tick() {
      let s = Math.max(0, Math.floor((goal - new Date()) / 1000));
      const d = Math.floor(s / 86400); s -= d * 86400;
      const h = Math.floor(s / 3600); s -= h * 3600;
      const m = Math.floor(s / 60); s -= m * 60;
      units.d.textContent = String(d).padStart(2, '0'); units.h.textContent = String(h).padStart(2, '0');
      units.m.textContent = String(m).padStart(2, '0'); units.s.textContent = String(s).padStart(2, '0');
    }
    tick(); setInterval(tick, 1000);
  }
  return { card, nextUp, initials, STATUS };
})();

/* ---------- floating navigation (Aceternity-style: hidden near the top, shown when scrolling up) ---------- */
(function () {
  const here = location.pathname.split('/').pop() || 'index.html';
  const current = here === 'event.html' ? 'events.html' : here;
  const ICON = {
    home: '<path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
    about: '<circle cx="12" cy="12" r="9"/><line x1="12" y1="11" x2="12" y2="16"/><circle cx="12" cy="7.6" r=".6" fill="currentColor"/>',
    events: '<rect x="3" y="5" width="18" height="16" rx="2"/><line x1="3" y1="10" x2="21" y2="10"/><line x1="8" y1="3" x2="8" y2="7"/><line x1="16" y1="3" x2="16" y2="7"/>',
    awards: '<path d="M8 4h8v5a4 4 0 0 1-8 0z"/><path d="M8 6H5a3 3 0 0 0 3 4M16 6h3a3 3 0 0 1-3 4"/><line x1="12" y1="13" x2="12" y2="17"/><path d="M8.5 20h7l-1-3h-5z"/>',
    gallery: '<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="9" cy="9" r="2"/><path d="M21 16l-5-5L5 21"/>',
    team: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.8-3.6 3.4-5.5 6.5-5.5s5.7 1.9 6.5 5.5"/><circle cx="17" cy="9" r="2.6"/><path d="M16 14.6c2.7.2 4.6 1.9 5.4 4.9"/>',
    contact: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>'
  };
  const PAGES = [['index.html', 'Home', 'home'], ['about.html', 'About', 'about'], ['events.html', 'Events', 'events'], ['awards.html', 'Awards', 'awards'],
                 ['gallery.html', 'Gallery', 'gallery'], ['team.html', 'Team', 'team'], ['contact.html', 'Contact', 'contact']];
  const joinHref = (document.querySelector('.top .btn') || {}).href || 'contact.html';
  const svg = k => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICON[k]}</svg>`;

  const bar = document.createElement('nav');
  bar.className = 'fnav'; bar.setAttribute('aria-label', 'Floating navigation');
  bar.innerHTML = PAGES.map(([f, n, k]) => `<a class="fi" href="${f}"${f === current ? ' aria-current="page"' : ''} aria-label="${n}"><span class="ic">${svg(k)}</span><span class="tx">${n}</span></a>`).join('')
    + `<button class="theme-btn" type="button" data-theme-toggle aria-label="Switch to dark mode"><svg class="moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg><svg class="sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2.2M12 19.3v2.2M4.6 4.6l1.6 1.6M17.8 17.8l1.6 1.6M2.5 12h2.2M19.3 12h2.2M4.6 19.4l1.6-1.6M17.8 6.2l1.6-1.6"/></svg></button>`
    + `<a class="fjoin" href="${joinHref}">Join ACM</a>`;
  document.body.appendChild(bar);

  // always visible once the page header has scrolled out of view (on Home, after the 3D opening)
  const header = document.querySelector('header.top');
  function update() {
    const past = header ? header.getBoundingClientRect().bottom < 8 : scrollY > 80;
    bar.classList.toggle('show', past);
  }
  addEventListener('scroll', update, { passive: true });
  addEventListener('resize', update);
  update();
  // keyboard users: show the bar whenever focus moves into it
  bar.addEventListener('focusin', () => bar.classList.add('show'));
})();

/* quick search: Ctrl+K (or Cmd+K) or "/" opens a palette of pages and events */
(function () {
  const PAGES = [['index.html', 'Home'], ['about.html', 'About'], ['events.html', 'Events'], ['awards.html', 'Awards'],
                 ['gallery.html', 'Gallery'], ['team.html', 'Team'], ['contact.html', 'Contact']];
  const SEARCH = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><line x1="16.5" y1="16.5" x2="21" y2="21"/></svg>';
  const closeSheet = () => {};
  // quick search palette: pages and events, keyboard friendly
  const pal = document.createElement('div');
  pal.className = 'palette'; pal.hidden = true; pal.setAttribute('role', 'dialog'); pal.setAttribute('aria-label', 'Search the site');
  pal.innerHTML = `<div class="box"><div class="field">${SEARCH}<label class="sr-only" for="palQ">Search events and pages</label>
      <input id="palQ" type="text" placeholder="Search events, pages, speakers…" autocomplete="off" role="combobox" aria-expanded="true" aria-controls="palList">
      <button class="esc" type="button">Esc</button></div>
    <ul id="palList" role="listbox"></ul>
    <div class="foot"><span>↑ ↓ to move</span><span>Enter to open</span><span>Esc to close</span></div></div>`;
  document.body.appendChild(pal);
  const inp = pal.querySelector('input'), ul = pal.querySelector('ul');
  let items = [], sel = 0;
  const norm = s => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
  function run() {
    const words = norm(inp.value.trim()).split(/\s+/).filter(Boolean);
    const match = s => words.every(w => norm(s).includes(w));
    const pages = PAGES.filter(([, n]) => !words.length || match(n)).map(([f, n]) => ({ href: f, title: n, sub: 'Page', tag: 'Page' }));
    const evs = (typeof EVENTS !== 'undefined' ? EVENTS : [])
      .filter(e => !words.length ? e.featured : match([e.title, e.short || '', e.type, e.venue, ACM.label(e), ...Object.values(e.details || {})].join(' ')))
      .sort((a, b) => ACM.parse(b.start) - ACM.parse(a.start)).slice(0, 8)
      .map(e => ({ href: `event.html?id=${encodeURIComponent(e.id)}`, title: e.short || e.title, sub: `${ACM.label(e)} · ${e.venue}`, tag: e.type, cls: `t-${e.type}` }));
    items = [...pages, ...evs]; sel = 0;
    const row = (it, i) => `<li role="option" aria-selected="${i === sel}"><a class="${it.cls || ''}${i === sel ? ' on' : ''}" href="${it.href}"><b>${ACM.esc(it.title)}</b><small>${ACM.esc(it.sub)}</small><span>${ACM.esc(it.tag)}</span></a></li>`;
    let html = '', i = 0;
    if (pages.length) html += '<li class="grp">Pages</li>' + pages.map(p => row(p, i++)).join('');
    if (evs.length) html += `<li class="grp">${words.length ? 'Events' : 'Featured events'}</li>` + evs.map(e => row(e, i++)).join('');
    ul.innerHTML = html || `<li class="none">Nothing matches “${ACM.esc(inp.value)}”. <a href="events.html">Browse all events</a>.</li>`;
  }
  function move(d) {
    const links = [...ul.querySelectorAll('li a')]; if (!links.length) return;
    sel = (sel + d + links.length) % links.length;
    links.forEach((a, i) => { a.classList.toggle('on', i === sel); a.parentElement.setAttribute('aria-selected', String(i === sel)); });
    links[sel].scrollIntoView({ block: 'nearest' });
  }
  let lastFocus;
  const openPal = () => { lastFocus = document.activeElement; closeSheet(); pal.hidden = false; inp.value = ''; run(); inp.focus(); };
  const closePal = () => { pal.hidden = true; if (lastFocus && lastFocus.focus) lastFocus.focus(); };
  inp.addEventListener('input', run);
  inp.addEventListener('keydown', e => {
    if (e.key === 'ArrowDown') { move(1); e.preventDefault(); }
    else if (e.key === 'ArrowUp') { move(-1); e.preventDefault(); }
    else if (e.key === 'Enter') { const a = ul.querySelectorAll('li a')[sel]; if (a) location.href = a.href; }
  });
  pal.querySelector('.esc').addEventListener('click', closePal);
  pal.addEventListener('click', e => { if (e.target === pal) closePal(); });
  document.addEventListener('click', e => { const t = e.target.closest('[data-palette]'); if (t) { e.preventDefault(); openPal(); } });
  addEventListener('keydown', e => {
    if (e.key === 'Escape' && !pal.hidden) closePal();
    const typing = /^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement.tagName);
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); pal.hidden ? openPal() : closePal(); }
    else if (e.key === '/' && !typing && pal.hidden && !document.getElementById('q')) { e.preventDefault(); openPal(); }
  });
})();


/* ---------- light / dark theme toggle (remembers the choice; default follows the device) ---------- */
(function () {
  const root = document.documentElement;
  const sync = () => {
    const dark = root.getAttribute('data-theme') === 'dark';
    document.querySelectorAll('[data-theme-toggle]').forEach(b => {
      b.setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
      b.setAttribute('aria-pressed', String(dark));
      b.title = dark ? 'Light mode' : 'Dark mode';
    });
    const meta = document.querySelector('meta[name="theme-color"]') || document.head.appendChild(Object.assign(document.createElement('meta'), { name: 'theme-color' }));
    meta.content = dark ? '#0D1828' : '#FFFFFF';
  };
  document.addEventListener('click', e => {
    if (!e.target.closest('[data-theme-toggle]')) return;
    const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    try { localStorage.setItem('acmTheme', next); } catch (err) { /* private mode: still switches for this page */ }
    sync();
  });
  // follow the device setting live, until the visitor picks a theme themselves
  matchMedia('(prefers-color-scheme: dark)').addEventListener('change', ev => {
    let saved = null; try { saved = localStorage.getItem('acmTheme'); } catch (err) { /* ignore */ }
    if (!saved) { root.setAttribute('data-theme', ev.matches ? 'dark' : 'light'); sync(); }
  });
  sync();
})();
