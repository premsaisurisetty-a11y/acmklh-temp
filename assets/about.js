/* About page: the interactive journey timeline. */
/* ---------------- journey: interactive timeline ---------------- */
(function journey() {
  const jreduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const YEARS = {
    2023: { title: 'The beginning', sum: '20 founding members', text: 'Chartered as the ACM Student Chapter of KL University, Bachupally Campus.' },
    2024: { title: 'Building momentum', sum: '19 events · 150+ members', text: 'Our busiest year: flagship expos, expert talks, a national summit and outreach.' },
    2025: { title: 'National recognition', sum: '18 events · 200 members', text: 'ACM India named us the Outstanding Community Service chapter, and ACM-W was formed.' },
    2026: { title: 'Leading the region', sum: '10 events · 250+ members', text: 'International workshops, AI summits and the region’s ACM India Industry Day.' }
  };
  // [year, date, kind, title, text, stat, photo]
  const MOMENTS = [
    [2023, '3 Dec 2023', 'outreach', 'Outreach session at GRIET', 'Our first outreach session, introducing ACM to students at GRIET.', '100+ attended', ''],
    [2023, '13 Dec 2023', 'milestone', 'Grand inauguration', 'The chapter is formally inaugurated on the Bachupally campus.', '500+ attended', 'img/inauguration-2023.jpg'],
    [2023, '20 Dec 2023', 'outreach', 'Free Eye Camp', 'A free eye check-up camp for the campus community.', '300+ attended', ''],
    [2024, '19 Feb 2024', 'event', 'ACMxKLH InnovateXpo 2024', 'A project expo with more than 100 teams, run with the Department of CSE.', '500+ attended', 'img/innovatexpo-2024.jpg'],
    [2024, '18 Mar 2024', 'event', "International Women's Day", 'A celebration of women in computing on campus.', '200+ attended', 'img/womens-day-2024.jpg'],
    [2024, '20 Sep 2024', 'event', 'Responsible and Safe AI', 'An expert talk by Prof. Ponnurangam Kumaraguru.', '150+ attended', ''],
    [2024, '18 Oct 2024', 'milestone', 'ACM India Regional Chapter Summit', 'Academics, professionals and students from across India, hosted on our campus.', '300+ attended', ''],
    [2024, '10 Dec 2024', 'outreach', 'Hour of Code 2024', 'Programming introduced to students of Canary School, Hyderabad.', '200+ students', ''],
    [2025, '8–18 Feb 2025', 'event', 'SAWiT.AI Hackathon', 'A generative AI hackathon with a full auditorium of student builders.', '100+ participants', 'img/sawit-ai-2025.jpg'],
    [2025, 'Mar 2025', 'award', 'Outstanding Community Service Award', 'ACM India Student Chapter Awards 2024, presented at PSG College of Technology, Coimbatore.', '₹40,000 honorarium', 'img/award-coimbatore.jpg'],
    [2025, '28 Mar 2025', 'milestone', 'ACM-W chapter formed', 'Our women-in-computing chapter is established.', '', 'img/acm-w-formation-2025-crop.jpg'],
    [2025, '29 Aug 2025', 'event', 'ACM KLH Mahotsav 2025', 'A campus-wide celebration of technology and student innovation.', '100+ attended', ''],
    [2026, '14 Feb 2026', 'event', 'IIT Hyderabad Annual Summit', 'Chapter members take part in the annual summit at IIT Hyderabad.', '', 'img/iit-hyderabad-summit-2026.jpg'],
    [2026, '27–28 Feb 2026', 'event', 'ACM AI Student Summit', 'A two-day AI hackathon hosted on our campus.', '100+ participants', 'img/ai-student-summit-2026.jpg'],
    [2026, '5–8 Aug 2026', 'event', 'Architecture to Cloud', 'A five-day international workshop with Dr. IR. Malathy Batumalay, INTI International University.', '150+ attended', 'img/architecture-to-cloud-2026.jpg'],
    [2026, '31 Oct 2026', 'milestone', 'ACM India Industry Day 2026', 'Organised with ACM India to bring students, faculty and industry together.', 'Open to all', 'img/industry-day-2026.jpg'],
    [2026, '31 Oct 2026', 'award', 'ACM Student Chapter Awards, TS & AP', 'Seven honours for chapters, student leaders and faculty mentors across both states.', '7 award categories', '']
  ];
  const LABEL = { milestone: 'Milestone', event: 'Event', award: 'Award', outreach: 'Outreach' };

  const track = document.getElementById('jtrack');
  const scroller = document.getElementById('jscroll');
  const pin = scroller.querySelector('.jpin');
  const fill = document.getElementById('jfill');
  const big = document.getElementById('jbig');
  const yearsEl = document.getElementById('jyears');
  const countEl = document.getElementById('jcount');
  const progEl = document.getElementById('jprog');

  // build the track
  let side = 0;
  const parts = [];
  Object.keys(YEARS).forEach(y => {
    const Y = YEARS[y];
    const yd = document.createElement('div');
    yd.className = 'jyear'; yd.dataset.year = y;
    yd.innerHTML = `<div class="jnode" aria-hidden="true"><div class="ncube"><b></b><b></b><b></b></div></div>
      <div class="ylab"><b>${y}</b><span>${Y.title}</span></div>
      <p class="ysum"><strong>${Y.sum}</strong>${Y.text}</p>`;
    track.appendChild(yd); parts.push(yd);
    MOMENTS.filter(m => m[0] === +y).forEach(([yr, date, kind, title, text, stat, photo]) => {
      const it = document.createElement('article');
      it.className = `jitem k-${kind} ${side++ % 2 ? 'down' : 'up'}`;
      it.dataset.year = yr;
      it.innerHTML = `<div class="jnode" aria-hidden="true"><div class="ncube"><b></b><b></b><b></b></div></div>
        <div class="jcard">
          ${photo ? `<button class="jph" type="button" data-full="${photo}" aria-label="Enlarge photo: ${title}"><img src="${photo}" alt="${title}" loading="lazy"></button>` : ''}
          <div class="meta"><span class="pill">${LABEL[kind]}</span><time>${date}</time></div>
          <h3>${title}</h3><p>${text}</p>${stat ? `<span class="stat">${stat}</span>` : ''}
        </div>`;
      track.appendChild(it); parts.push(it);
    });
  });
  const end = document.createElement('article');
  end.className = `jitem k-end ${side % 2 ? 'down' : 'up'}`;
  end.dataset.year = '2026';
  end.innerHTML = `<div class="jnode" aria-hidden="true"><div class="ncube"><b></b><b></b><b></b></div></div>
    <div class="jcard end"><div class="meta"><span class="pill" style="background:#D9A85A;color:#22446E">Next</span><time>2027</time></div>
    <h3>Your chapter story starts here</h3><p>Join ACM KLH and help write the next year of this timeline.</p>
    <a class="btn" href="#join">Become a member <span class="arr">→</span></a></div>`;
  track.appendChild(end); parts.push(end);

  const moments = parts.filter(p => p.classList.contains('jitem'));
  Object.keys(YEARS).forEach(y => {
    const b = document.createElement('button');
    b.type = 'button'; b.textContent = y; b.dataset.year = y;
    b.addEventListener('click', () => goTo(parts.find(p => p.classList.contains('jyear') && p.dataset.year === y), 0.12));
    yearsEl.appendChild(b);
  });

  // filters
  document.querySelectorAll('#jfilters button').forEach(b => b.addEventListener('click', () => {
    track.dataset.filter = b.dataset.f;
    document.querySelectorAll('#jfilters button').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
  }));

  const mobile = matchMedia('(max-width: 900px)');
  let vw = 0, span = 0, pinTop = 0, centers = [], x = 0, xt = 0, activeIdx = -1, shownYear = '';

  function measure() {
    vw = pin.clientWidth;
    pinTop = parseFloat(getComputedStyle(document.getElementById('journey')).getPropertyValue('--pin-top'));
    if (isNaN(pinTop)) pinTop = 84;
    if (mobile.matches) { scroller.style.height = ''; return; }
    const tw = track.scrollWidth;
    span = Math.max(0, tw - vw);
    scroller.style.height = (pin.offsetHeight + span) + 'px';
    centers = parts.map(p => p.offsetLeft + (p.classList.contains('jyear') ? 0 : p.offsetWidth / 2));
    track.querySelector('.jline').style.width = tw + 'px';
  }
  const docTop = el => el.getBoundingClientRect().top + scrollY;

  function progress() {
    const total = scroller.offsetHeight - pin.offsetHeight;
    return total > 0 ? Math.min(Math.max((scrollY + pinTop - docTop(scroller)) / total, 0), 1) : 0;
  }

  // scroll the page so that a part sits at `at` (fraction of the width) on the line
  function goTo(part, at = 0.5) {
    if (!part) return;
    if (mobile.matches) {
      scrollTo({ top: docTop(part) - innerHeight * 0.35, behavior: jreduce ? 'auto' : 'smooth' });
      return;
    }
    const c = part.offsetLeft + (part.classList.contains('jyear') ? 0 : part.offsetWidth / 2);
    const target = Math.min(Math.max(c - vw * at, 0), span);
    const p = span ? target / span : 0;
    scrollTo({ top: docTop(scroller) - pinTop + p * (scroller.offsetHeight - pin.offsetHeight), behavior: jreduce ? 'auto' : 'smooth' });
  }
  document.getElementById('jprev').addEventListener('click', () => goTo(moments[Math.max(0, momentIndex() - 1)]));
  document.getElementById('jnext').addEventListener('click', () => goTo(moments[Math.min(moments.length - 1, momentIndex() + 1)]));
  function momentIndex() { const a = parts[activeIdx]; const i = moments.indexOf(a); return i < 0 ? moments.findIndex(m => parts.indexOf(m) > activeIdx) - 1 : i; }

  function setActive(idx, lineX) {
    parts.forEach((p, i) => p.classList.toggle('passed', i <= idx || centers[i] <= lineX));
    if (idx === activeIdx) return;
    if (parts[activeIdx]) parts[activeIdx].classList.remove('active');
    activeIdx = idx;
    const a = parts[idx];
    if (!a) return;
    if (a.classList.contains('jitem')) a.classList.add('active');
    const y = a.dataset.year;
    if (y !== shownYear) {
      shownYear = y;
      big.classList.add('swap');
      setTimeout(() => { big.textContent = y; big.classList.remove('swap'); }, jreduce ? 0 : 180);
      yearsEl.querySelectorAll('button').forEach(b => b.setAttribute('aria-current', String(b.dataset.year === y)));
    }
    const mi = moments.indexOf(a);
    const n = mi >= 0 ? mi + 1 : Math.max(1, momentIndex() + 1);
    countEl.textContent = `${String(n).padStart(2, '0')} / ${String(moments.length).padStart(2, '0')}`;
  }

  function nearest(list, v) {
    let best = 0, d = Infinity;
    list.forEach((c, i) => { const dd = Math.abs(c - v); if (dd < d) { d = dd; best = i; } });
    return best;
  }

  let visible = false;
  new IntersectionObserver(([en]) => { visible = en.isIntersecting; }, { rootMargin: '200px 0px' }).observe(scroller);

  function frame() {
    requestAnimationFrame(frame);
    if (!visible) return;
    if (mobile.matches) {
      const r = track.getBoundingClientRect();
      const line = innerHeight * 0.45 - r.top;
      fill.style.height = Math.min(Math.max(line, 0), r.height) + 'px';
      const cs = parts.map(p => p.offsetTop + 18);
      setActive(nearest(cs, line), -1);
      parts.forEach((p, i) => p.classList.toggle('passed', cs[i] <= line));
      return;
    }
    const p = progress();
    xt = -p * span;
    x = jreduce ? xt : x + (xt - x) * 0.14;
    if (Math.abs(xt - x) < 0.1) x = xt;
    track.style.transform = `translate3d(${x.toFixed(2)}px,0,0)`;
    const lineX = -x + vw * 0.5;
    fill.style.width = Math.max(0, lineX) + 'px';
    progEl.style.width = (p * 100).toFixed(2) + '%';
    setActive(nearest(centers, lineX), lineX);
  }

  measure();
  addEventListener('resize', measure);
  mobile.addEventListener && mobile.addEventListener('change', () => { measure(); track.style.transform = ''; fill.style.width = ''; fill.style.height = ''; });
  addEventListener('load', measure);
  frame();
})();

