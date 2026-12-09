/* Event detail page: event.html?id=<event id> */
(function () {
  const root = document.getElementById('eventRoot');
  const id = new URLSearchParams(location.search).get('id');
  const e = id && ACM.byId(id);
  if (!e) {
    root.innerHTML = `<div class="no-results" style="margin:60px 0"><h3>We couldn’t find that event.</h3><p>It may have been renamed. Browse every event instead.</p><a class="btn" href="events.html">All events <span class="arr">→</span></a></div>`;
    return;
  }
  const st = ACM.status(e);
  const list = ACM.sorted(1);
  const i = list.indexOf(e);
  const prev = list[i - 1], next = list[i + 1];
  document.title = `${e.short || e.title} | ACM KLH Bachupally`;
  document.getElementById('ehead').innerHTML = `
    <div class="crumbs"><a href="index.html">Home</a> / <a href="events.html">Events</a> / ${ACM.esc(e.type)}</div>
    <h1>${ACM.esc(e.title)}</h1>
    <p>${ACM.label(e)} · ${ACM.esc(e.venue)}</p>`;

  const rows = [
    ['Date', ACM.label(e) + (e.start.includes('T') ? `, ${e.start.split('T')[1]}` : '')],
    ['Status', UI.STATUS[st]],
    ['Category', e.type],
    ['Venue', e.venue],
    ['Attendance', e.attendance],
    ...Object.entries(e.details || {}),
    ['Organised by', 'ACM KLH Bachupally Student Chapter']
  ].filter(r => r[1]);
  const hero = e.photo
    ? `<div class="ed-hero"><img src="${e.photo}" alt="${ACM.esc(e.title)}" data-full="${e.photo}" data-cap="${ACM.esc(e.title)} · ${ACM.label(e)}"></div>`
    : `<div class="ed-hero ph t-${e.type}" aria-hidden="true">${UI.initials(e.short || e.title)}</div>`;
  const related = EVENTS.filter(x => x !== e && x.type === e.type).sort((a, b) => Math.abs(ACM.parse(a.start) - ACM.parse(e.start)) - Math.abs(ACM.parse(b.start) - ACM.parse(e.start))).slice(0, 3);

  root.innerHTML = `
    <div class="ed t-${e.type}">
      <article>
        ${hero}
        <div class="ed-body">${e.body.map(p => `<p>${ACM.esc(p)}</p>`).join('')}</div>
        ${e.pending ? '<p class="ed-note">The chapter is preparing a fuller write-up and photos for this event.</p>' : ''}
        ${e.poster ? `<p><button class="btn ghost" type="button" data-full="${e.poster}" data-cap="Event poster: ${ACM.esc(e.title)}">View the event poster</button></p>` : ''}
        <nav class="ed-pager" aria-label="More events">
          ${prev ? `<a class="prev" href="event.html?id=${prev.id}"><span>← Earlier event</span><b>${ACM.esc(prev.short || prev.title)}</b></a>` : '<span></span>'}
          ${next ? `<a class="next" href="event.html?id=${next.id}"><span>Later event →</span><b>${ACM.esc(next.short || next.title)}</b></a>` : ''}
        </nav>
      </article>
      <aside class="ed-side">
        ${st !== 'past' ? '<div class="nextup" id="edCountdown"></div>' : ''}
        <div class="ed-card"><h2>Event details</h2><dl>${rows.map(([k, v]) => `<div><dt>${ACM.esc(k)}</dt><dd>${ACM.esc(v)}</dd></div>`).join('')}</dl></div>
        <div class="share-row">
          <button type="button" id="copyLink">Copy link</button>
          <a href="https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(location.href)}">Share on LinkedIn</a>
          <a href="events.html">All events</a>
        </div>
      </aside>
    </div>
    ${related.length ? `<section style="padding-bottom:80px"><div class="sec-head" style="margin-bottom:24px"><span class="mono">More ${ACM.esc(e.type.toLowerCase())} events</span><h2>You might also like</h2></div><div class="egrid">${related.map(r => UI.card(r)).join('')}</div></section>` : ''}`;

  if (st !== 'past') {
    // a countdown just for this event
    const box = document.getElementById('edCountdown');
    const saved = EVENTS.slice();
    EVENTS.length = 0; EVENTS.push(e);
    UI.nextUp(box);
    EVENTS.length = 0; saved.forEach(x => EVENTS.push(x));
  }
  document.getElementById('copyLink').addEventListener('click', async ev => {
    try { await navigator.clipboard.writeText(location.href); ev.target.textContent = 'Link copied'; }
    catch (err) { ev.target.textContent = 'Copy from the address bar'; }
  });
})();
