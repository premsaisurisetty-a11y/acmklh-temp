/* Events page: search, Past / Present / Future filter, type and year filters, upcoming countdown */
(function () {
  const grid = document.getElementById('egrid');
  const q = document.getElementById('q');
  const clear = document.getElementById('qclear');
  const typeSel = document.getElementById('ftype');
  const yearSel = document.getElementById('fyear');
  const tabs = [...document.querySelectorAll('.status-tabs button')];
  const line = document.getElementById('resultsLine');

  UI.nextUp(document.getElementById('nextup'));

  // fill the filter menus from the data
  [...new Set(EVENTS.map(e => e.type))].sort().forEach(t => typeSel.add(new Option(t, t)));
  [...new Set(EVENTS.map(ACM.year))].sort((a, b) => b - a).forEach(y => yearSel.add(new Option(y, y)));

  // read a filter from the address (events.html?status=future&q=ai) so links can point to a view
  const params = new URLSearchParams(location.search);
  let status = ['past', 'present', 'future'].includes(params.get('status')) ? params.get('status') : 'all';
  if (params.get('q')) q.value = params.get('q');
  if (params.get('type')) typeSel.value = params.get('type');
  if (params.get('year')) yearSel.value = params.get('year');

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
    const counts = { all: base.length, past: 0, present: 0, future: 0 };
    base.forEach(e => counts[ACM.status(e, now)]++);
    tabs.forEach(b => {
      b.setAttribute('aria-pressed', String(b.dataset.s === status));
      b.querySelector('b').textContent = counts[b.dataset.s];
    });
    // upcoming first (soonest), everything else newest first
    const list = base.filter(e => status === 'all' || ACM.status(e, now) === status)
      .sort((a, b) => {
        const fa = ACM.status(a, now) !== 'past', fb = ACM.status(b, now) !== 'past';
        if (fa !== fb) return fa ? -1 : 1;
        return fa ? ACM.parse(a.start) - ACM.parse(b.start) : ACM.parse(b.start) - ACM.parse(a.start);
      });
    clear.hidden = !term;
    const label = { all: 'events', past: 'past events', present: 'events happening now', future: 'upcoming events' }[status];
    line.textContent = `${list.length} ${list.length === 1 ? label.replace('events', 'event') : label}${term ? ` matching “${term}”` : ''}`;
    if (!list.length) {
      const msg = status === 'future' ? 'No upcoming events have been announced yet.'
        : status === 'present' ? 'Nothing is happening right now.'
        : 'No events match your search.';
      grid.innerHTML = `<div class="no-results"><h3>${msg}</h3><p>${status === 'future' || status === 'present' ? 'Follow <a href="https://www.instagram.com/acm_klh/">@acm_klh</a> to hear about new events first.' : 'Try another word, or clear the filters.'}</p><button class="btn ghost" type="button" id="resetAll">Show all events</button></div>`;
      document.getElementById('resetAll').addEventListener('click', reset);
    } else {
      grid.innerHTML = list.map(e => UI.card(e, term)).join('');
    }
    // keep the view in the address so it can be shared
    const p = new URLSearchParams();
    if (status !== 'all') p.set('status', status);
    if (term) p.set('q', term);
    if (typeSel.value !== 'all') p.set('type', typeSel.value);
    if (yearSel.value !== 'all') p.set('year', yearSel.value);
    try { history.replaceState(null, '', location.pathname + (p.toString() ? '?' + p : '')); } catch (err) { /* ignore */ }
  }
  function reset() { status = 'all'; q.value = ''; typeSel.value = 'all'; yearSel.value = 'all'; render(); }

  let t;
  q.addEventListener('input', () => { clearTimeout(t); t = setTimeout(render, 120); });
  clear.addEventListener('click', () => { q.value = ''; q.focus(); render(); });
  typeSel.addEventListener('change', render);
  yearSel.addEventListener('change', render);
  tabs.forEach(b => b.addEventListener('click', () => { status = b.dataset.s; render(); }));
  addEventListener('keydown', e => { if (e.key === '/' && document.activeElement !== q) { e.preventDefault(); q.focus(); } });
  render();
})();
