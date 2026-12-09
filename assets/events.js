/* Events page: search, Past / Present / Future filter, type and year filters, upcoming countdown */
(function () {
  const grid = document.getElementById('egrid');
  const q = document.getElementById('q');
  const clear = document.getElementById('qclear');
  const typeSel = document.getElementById('ftype');
  const yearSel = document.getElementById('fyear');
  const tabs = [...document.querySelectorAll('.status-tabs button')];
  const line = document.getElementById('resultsLine');
  const pager = document.getElementById('epager');
  let page = 1;
  // 3 rows of cards per page (6 cards when the grid is a single column on phones)
  const perPage = () => {
    const cols = getComputedStyle(grid).gridTemplateColumns.split(' ').filter(Boolean).length || 3;
    return cols === 1 ? 6 : cols * 3;
  };

  UI.nextUp(document.getElementById('nextup'));

  // fill the filter menus from the data
  [...new Set(EVENTS.map(e => e.type))].sort().forEach(t => typeSel.add(new Option(t, t)));
  [...new Set(EVENTS.map(ACM.year))].sort((a, b) => b - a).forEach(y => yearSel.add(new Option(y, y)));

  // read a filter from the address (events.html?status=future&q=ai) so links can point to a view
  const params = new URLSearchParams(location.search);
  let status = ['flagship', 'past', 'present', 'future'].includes(params.get('status')) ? params.get('status') : 'all';
  if (params.get('q')) q.value = params.get('q');
  if (params.get('type')) typeSel.value = params.get('type');
  if (params.get('year')) yearSel.value = params.get('year');
  if (+params.get('page') > 1) page = +params.get('page');

  const norm = s => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
  const hay = e => norm([e.title, e.short || '', e.type, e.venue, ACM.label(e), ...e.body, ...Object.values(e.details || {})].join(' '));

  function render() {
    const term = q.value.trim();
    const words = norm(term).split(/\s+/).filter(Boolean);
    const now = new Date();
    const base = EVENTS.filter(e =>
      (typeSel.value === 'all' || e.type === typeSel.value) &&
      (yearSel.value === 'all' || String(ACM.year(e)) === yearSel.value) &&
      words.every(w => hay(e).includes(w)));
    const counts = { all: base.length, flagship: 0, past: 0, present: 0, future: 0 };
    base.forEach(e => { counts[ACM.status(e, now)]++; if (e.flagship) counts.flagship++; });
    tabs.forEach(b => {
      b.setAttribute('aria-pressed', String(b.dataset.s === status));
      b.querySelector('b').textContent = counts[b.dataset.s];
    });
    // upcoming first (soonest), everything else newest first
    const list = base.filter(e => status === 'all' || (status === 'flagship' ? e.flagship : ACM.status(e, now) === status))
      .sort((a, b) => {
        const fa = ACM.status(a, now) !== 'past', fb = ACM.status(b, now) !== 'past';
        if (fa !== fb) return fa ? -1 : 1;
        return fa ? ACM.parse(a.start) - ACM.parse(b.start) : ACM.parse(b.start) - ACM.parse(a.start);
      });
    clear.hidden = !term;
    const label = { all: 'events', flagship: 'flagship events', past: 'past events', present: 'events happening now', future: 'upcoming events' }[status];
    line.textContent = `${list.length} ${list.length === 1 ? label.replace('events', 'event') : label}${term ? ` matching “${term}”` : ''}`;
    if (!list.length) {
      const msg = status === 'future' ? 'No upcoming events have been announced yet.'
        : status === 'present' ? 'Nothing is happening right now.'
        : 'No events match your search.';
      grid.innerHTML = `<div class="no-results"><h3>${msg}</h3><p>${status === 'future' || status === 'present' ? 'Follow <a href="https://www.instagram.com/acm_klh/">@acm_klh</a> to hear about new events first.' : 'Try another word, or clear the filters.'}</p><button class="btn ghost" type="button" id="resetAll">Show all events</button></div>`;
      document.getElementById('resetAll').addEventListener('click', reset);
      pager.innerHTML = '';
    } else {
      const per = perPage(), pages = Math.ceil(list.length / per);
      page = Math.min(Math.max(1, page), pages);
      grid.innerHTML = list.slice((page - 1) * per, page * per).map(e => UI.card(e, term)).join('');
      drawPager(pages, list.length, per);
    }
    // keep the view in the address so it can be shared
    const p = new URLSearchParams();
    if (status !== 'all') p.set('status', status);
    if (term) p.set('q', term);
    if (typeSel.value !== 'all') p.set('type', typeSel.value);
    if (yearSel.value !== 'all') p.set('year', yearSel.value);
    if (page > 1) p.set('page', page);
    try { history.replaceState(null, '', location.pathname + (p.toString() ? '?' + p : '')); } catch (err) { /* ignore */ }
  }
  function drawPager(pages, total, per) {
    if (pages <= 1) { pager.innerHTML = ''; return; }
    // every page number while there are few pages; past 7, shorten to 1 2 3 … 9 around the current page
    const nums = [];
    for (let i = 1; i <= pages; i++) {
      if (pages <= 7 || i <= 3 || i === pages || Math.abs(i - page) <= 1) nums.push(i);
      else if (nums[nums.length - 1] !== '…') nums.push('…');
    }
    pager.innerHTML = `<button type="button" class="pg-step" data-p="${page - 1}" ${page === 1 ? 'disabled' : ''} aria-label="Previous page">← Prev</button>
      <span class="pg-nums">${nums.map(n => n === '…' ? '<span class="pg-gap">…</span>'
        : `<button type="button" data-p="${n}" ${n === page ? 'aria-current="page"' : ''} aria-label="Page ${n}">${n}</button>`).join('')}</span>
      <button type="button" class="pg-step" data-p="${page + 1}" ${page === pages ? 'disabled' : ''} aria-label="Next page">Next →</button>
      <span class="pg-info mono">Page ${page} of ${pages}</span>`;
  }
  pager.addEventListener('click', e => {
    const b = e.target.closest('button[data-p]');
    if (!b || b.disabled) return;
    page = +b.dataset.p; render();
    const top = document.querySelector('.status-tabs').getBoundingClientRect().top + scrollY - 110;
    scrollTo({ top, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  });
  // a change of filter or search starts again at page 1
  const fresh = fn => (...a) => { page = 1; fn(...a); };

  function reset() { page = 1; status = 'all'; q.value = ''; typeSel.value = 'all'; yearSel.value = 'all'; render(); }

  let t;
  q.addEventListener('input', () => { clearTimeout(t); t = setTimeout(fresh(render), 120); });
  clear.addEventListener('click', () => { q.value = ''; q.focus(); page = 1; render(); });
  typeSel.addEventListener('change', fresh(render));
  yearSel.addEventListener('change', fresh(render));
  tabs.forEach(b => b.addEventListener('click', () => { status = b.dataset.s; page = 1; render(); }));
  // re-page when the number of columns changes
  let lastPer = perPage();
  addEventListener('resize', () => { const n = perPage(); if (n !== lastPer) { lastPer = n; render(); } });
  addEventListener('keydown', e => { if (e.key === '/' && document.activeElement !== q) { e.preventDefault(); q.focus(); } });
  render();
})();
