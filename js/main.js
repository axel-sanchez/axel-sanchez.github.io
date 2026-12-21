(() => {
  'use strict';
  const D = window.CV_DATA;
  const $ = (s, r = document) => r.querySelector(s);
  const el = (tag, cls, txt) => {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (txt != null) e.textContent = txt;
    return e;
  };
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(hover:hover) and (pointer:fine)').matches;

  /* ---------- Toast ---------- */
  let toastT;
  function toast(msg) {
    const t = $('#toast');
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(toastT);
    toastT = setTimeout(() => t.classList.remove('show'), 2200);
  }

  /* ---------- Tema ---------- */
  const root = document.documentElement;
  const saved = localStorage.getItem('theme');
  if (saved) root.dataset.theme = saved;
  $('#themeBtn').addEventListener('click', () => {
    const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
    root.dataset.theme = next;
    localStorage.setItem('theme', next);
    $('meta[name="theme-color"]').content = next === 'dark' ? '#0b0f14' : '#f5f7fb';
    initBg(); // recolorea las partículas
  });

  /* ---------- Hero ---------- */
  $('#heroName').textContent = D.name;
  $('#avatarInit').textContent = D.initials;
  $('#heroLead').textContent =
    '7 años construyendo apps móviles para banca, retail y e-commerce. Hoy sumo Spec-Driven Development y herramientas de IA a mi flujo de trabajo.';
  const cv = $('#cvBtn');
  cv.href = D.cvPdf;
  cv.setAttribute('download', 'Axel_Sanchez_CV.pdf');

  // Foto opcional
  const img = $('#avatarImg');
  img.addEventListener('load', () => {
    img.hidden = false;
    $('#avatarInit').hidden = true;
  });
  img.src = D.photo;

  // Typing
  (function typing() {
    const out = $('#typed');
    if (reduced) { out.textContent = D.roles[0]; return; }
    let r = 0, c = 0, del = false;
    (function tick() {
      const word = D.roles[r];
      out.textContent = word.slice(0, c);
      let wait = del ? 35 : 75;
      if (!del && c === word.length) { del = true; wait = 1700; }
      else if (del && c === 0) { del = false; r = (r + 1) % D.roles.length; wait = 350; }
      else c += del ? -1 : 1;
      setTimeout(tick, wait);
    })();
  })();

  // Tilt 3D en la tarjeta (solo con mouse)
  const tilt = $('#tilt');
  if (fine && !reduced) {
    tilt.addEventListener('mousemove', e => {
      const b = tilt.getBoundingClientRect();
      const x = (e.clientX - b.left) / b.width - .5;
      const y = (e.clientY - b.top) / b.height - .5;
      tilt.style.transform = `rotateY(${x * 9}deg) rotateX(${-y * 9}deg)`;
    });
    tilt.addEventListener('mouseleave', () => (tilt.style.transform = ''));
  }

  /* ---------- Perfil + stats ---------- */
  const prof = $('#profile');
  D.profile.forEach((t, i) => {
    const p = el('p', 'reveal');
    p.style.transitionDelay = i * 90 + 'ms';
    // resalta palabras clave del propio texto
    const keys = ['Kotlin', 'Jetpack Compose', 'Clean Architecture', 'Spec-Driven Development'];
    let html = t.replace(/&/g, '&amp;').replace(/</g, '&lt;');
    keys.forEach(k => (html = html.replace(k, `<mark>${k}</mark>`)));
    p.innerHTML = html;
    prof.appendChild(p);
  });
  const stats = $('#stats');
  D.stats.forEach(s => {
    const d = el('div', 'stat reveal');
    const b = el('b', '', '0');
    b.dataset.to = s.value;
    d.append(b, el('span', '', s.label));
    stats.appendChild(d);
  });
  function countUp(b) {
    const to = +b.dataset.to;
    if (reduced) { b.textContent = to; return; }
    const t0 = performance.now(), dur = 1300;
    (function f(t) {
      const k = Math.min((t - t0) / dur, 1);
      b.textContent = Math.round(to * (1 - Math.pow(1 - k, 3)));
      if (k < 1) requestAnimationFrame(f);
    })(t0);
  }

  /* ---------- Sistema de misiones (experiencia) ---------- */
  // Órbita interna = trabajo más antiguo; la externa = el más reciente.
  const jobs = [...D.experience].reverse();
  const orbitsEl = $('#orbits');
  const sysEl = $('#system');
  const mission = $('#mission');
  const stepper = $('#stepper');
  const diam = [36, 52, 68, 83, 98];
  let sel = jobs.length - 1;
  let activeTag = null;
  let tour = null;

  // Sol = foto
  const sunImg = $('#sunImg');
  sunImg.addEventListener('load', () => { sunImg.hidden = false; $('#sunInit').hidden = true; });
  sunImg.src = D.photo;
  $('#sunInit').textContent = D.initials;

  const planets = jobs.map((j, i) => {
    const orbit = el('div', 'orbit');
    orbit.style.setProperty('--d', diam[i] + '%');
    orbit.style.setProperty('--t', 38 + i * 15 + 's');
    orbit.style.setProperty('--a', [205, 40, 290, 130, 335][i % 5] + 'deg');
    const p = el('button', 'planet');
    p.type = 'button';
    p.style.setProperty('--c', j.color);
    p.style.setProperty('--k', (7 + j.months * 0.14).toFixed(2));
    p.setAttribute('aria-label', `${j.company}, ${j.period}`);
    const core = el('span', 'p-core', j.short);
    const name = el('span', 'p-name', j.company);
    p.append(core, name);
    p.addEventListener('click', () => { stopTour(); select(i); });
    orbit.appendChild(p);
    orbitsEl.appendChild(orbit);
    return { orbit, p, j };
  });

  // Stepper cronológico
  const steps = jobs.map((j, i) => {
    const b = el('button', 'step');
    b.type = 'button';
    b.style.setProperty('--c', j.color);
    const yr = j.period.match(/\d{4}/)[0];
    b.append(el('i'), el('b', '', yr), el('span', '', j.company));
    b.addEventListener('click', () => { stopTour(); select(i); });
    stepper.appendChild(b);
    return b;
  });

  function select(i) {
    sel = (i + jobs.length) % jobs.length;
    const j = jobs[sel];
    planets.forEach((o, k) => {
      o.orbit.classList.toggle('on', k === sel);
      o.p.classList.toggle('on', k === sel);
      o.p.setAttribute('aria-pressed', k === sel);
    });
    steps.forEach((s, k) => {
      s.classList.toggle('on', k === sel);
      s.classList.toggle('past', k < sel);
    });
    stepper.style.setProperty('--prog', (sel / (jobs.length - 1)) * 100 + '%');
    sysEl.style.setProperty('--sel', j.color);
    renderMission(j);
  }

  function renderMission(j) {
    mission.style.setProperty('--c', j.color);
    mission.replaceChildren();
    const nav = el('div', 'm-nav');
    const prev = el('button', 'm-btn', '‹'), next = el('button', 'm-btn', '›');
    prev.type = next.type = 'button';
    prev.setAttribute('aria-label', 'Misión anterior');
    next.setAttribute('aria-label', 'Misión siguiente');
    prev.addEventListener('click', () => { stopTour(); select(sel - 1); });
    next.addEventListener('click', () => { stopTour(); select(sel + 1); });
    nav.append(el('span', 'm-chip', `MISIÓN ${String(sel + 1).padStart(2, '0')} / ${String(jobs.length).padStart(2, '0')}`), el('span', 'm-sp'), prev, next);

    const h = el('h3', 'm-title');
    h.append(j.role + ' — ', el('span', '', j.company));
    const meta = el('div', 'm-meta');
    meta.append(el('span', '', j.period), el('span', 'badge', j.duration), el('span', '', j.place));
    mission.append(nav, h, meta);
    if (j.summary) mission.appendChild(el('p', 'm-sum', j.summary));

    const tags = el('div', 'tags');
    j.tags.forEach(t => {
      const s = el('span', 'tag' + (activeTag === t ? ' hit' : ''), t);
      s.dataset.tag = t;
      tags.appendChild(s);
    });
    mission.appendChild(tags);

    const gs = el('div', 'm-groups');
    j.groups.forEach((g, gi) => {
      const d = el('details', 'm-group');
      if (gi === 0 || !g.title) d.open = true;
      const sm = el('summary', '', g.title || 'Logros');
      d.appendChild(sm);
      const ul = el('ul');
      g.items.forEach(it => ul.appendChild(el('li', '', it)));
      d.appendChild(ul);
      gs.appendChild(d);
    });
    mission.appendChild(gs);
    mission.classList.remove('swap');
    void mission.offsetWidth;
    mission.classList.add('swap');
  }

  // Controles: pausar órbitas / recorrido automático
  const pauseBtn = $('#pauseBtn'), tourBtn = $('#tourBtn');
  pauseBtn.addEventListener('click', () => {
    const p = sysEl.classList.toggle('paused');
    pauseBtn.textContent = p ? '▶ Reanudar órbitas' : '⏸ Pausar órbitas';
  });
  function stopTour() {
    if (!tour) return;
    clearInterval(tour); tour = null;
    tourBtn.textContent = '🚀 Recorrido automático';
  }
  tourBtn.addEventListener('click', () => {
    if (tour) return stopTour();
    tourBtn.textContent = '■ Detener recorrido';
    select(0);
    tour = setInterval(() => {
      if (sel >= jobs.length - 1) return stopTour();
      select(sel + 1);
    }, 4200);
  });
  sysEl.addEventListener('keydown', e => {
    if (e.key === 'ArrowRight') { stopTour(); select(sel + 1); }
    if (e.key === 'ArrowLeft') { stopTour(); select(sel - 1); }
  });

  // Filtros por tecnología: resaltan planetas
  const filters = $('#filters');
  const allTags = [...new Set(D.experience.flatMap(j => j.tags))];
  function setFilter(tag) {
    activeTag = tag;
    filters.querySelectorAll('.chip').forEach(c =>
      c.classList.toggle('on', (c.dataset.tag || null) === tag));
    planets.forEach(o => {
      const has = !tag || o.j.tags.includes(tag);
      o.p.classList.toggle('dim', !has);
      o.p.classList.toggle('hit', !!tag && has);
    });
    steps.forEach((s, k) => s.classList.toggle('dim', !!tag && !jobs[k].tags.includes(tag)));
    mission.querySelectorAll('.tag').forEach(t => t.classList.toggle('hit', !!tag && t.dataset.tag === tag));
  }
  const all = el('button', 'chip on', 'Todo');
  all.type = 'button';
  all.addEventListener('click', () => setFilter(null));
  filters.appendChild(all);
  allTags.forEach(t => {
    const c = el('button', 'chip', t);
    c.type = 'button';
    c.dataset.tag = t;
    c.addEventListener('click', () => setFilter(activeTag === t ? null : t));
    filters.appendChild(c);
  });
  select(sel);

  // Educación
  D.education.forEach(e => {
    const c = el('div', 'edu-card');
    c.append(el('b', '', e.title), el('span', '', e.school), el('em', '', e.period));
    $('#edu').appendChild(c);
  });

  /* ---------- Skills ---------- */
  const tabs = $('#skillTabs'), panel = $('#skillPanel');
  function showSkill(id) {
    const s = D.skills.find(x => x.id === id);
    tabs.querySelectorAll('.tab').forEach(t => {
      const on = t.dataset.id === id;
      t.classList.toggle('on', on);
      t.setAttribute('aria-selected', on);
    });
    panel.replaceChildren();
    const h = el('h3');
    h.append(el('span', '', s.icon), s.name);
    const pills = el('div', 'pills');
    s.items.forEach((it, i) => {
      const p = el('button', 'pill', it);
      p.type = 'button';
      p.style.animationDelay = i * 55 + 'ms';
      p.title = 'Ver dónde lo usé';
      p.addEventListener('click', () => jumpToTech(it));
      pills.appendChild(p);
    });
    panel.append(h, pills);
  }
  D.skills.forEach(s => {
    const t = el('button', 'tab', s.name);
    t.type = 'button';
    t.dataset.id = s.id;
    t.setAttribute('role', 'tab');
    t.addEventListener('click', () => showSkill(s.id));
    tabs.appendChild(t);
  });
  showSkill(D.skills[0].id);

  // Resumen tipo "mini cards" (todo a la vista)
  const sa = $('#skillAll');
  D.skills.forEach(s => {
    const m = el('div', 'mini');
    m.append(el('h4', '', s.name), el('p', '', s.items.join(' · ')));
    m.addEventListener('click', () => {
      showSkill(s.id);
      tabs.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'center' });
    });
    sa.appendChild(m);
  });

  // Tocar una skill filtra la experiencia si hay coincidencia exacta con una tag
  function jumpToTech(name) {
    const n = name.toLowerCase();
    const hit = allTags.find(t => n === t.toLowerCase() || n.startsWith(t.toLowerCase() + ' ') || t.toLowerCase().startsWith(n.split(' ')[0]) && n.split(' ')[0].length > 3);
    if (!hit) { toast('Esta tecnología aparece en el detalle de la experiencia'); return; }
    setFilter(hit);
    $('#experiencia').scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
    toast('Filtrando experiencia por ' + hit);
  }

  /* ---------- IA ---------- */
  $('#aiTitle').textContent = D.ai.title;
  $('#aiIntro').textContent = D.ai.intro;
  D.ai.points.forEach((p, i) => {
    const c = el('div', 'ai-card reveal');
    c.style.transitionDelay = i * 80 + 'ms';
    c.append(el('div', 'ai-n', '0' + (i + 1)), el('h3', '', p.t), el('p', '', p.d));
    c.addEventListener('mousemove', e => {
      const b = c.getBoundingClientRect();
      c.style.setProperty('--mx', e.clientX - b.left + 'px');
      c.style.setProperty('--my', e.clientY - b.top + 'px');
    });
    $('#aiGrid').appendChild(c);
  });

  /* ---------- Contacto ---------- */
  const svg = {
    mail: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>',
    li: '<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.75h4V21H3zM9.5 9.75h3.8v1.6h.05c.53-1 1.84-2 3.8-2 4.06 0 4.8 2.67 4.8 6.14V21h-4v-4.9c0-1.17-.02-2.67-1.63-2.67-1.63 0-1.88 1.27-1.88 2.58V21h-4z"/></svg>',
    pin: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg>',
    dl: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12m0 0-4-4m4 4 4-4M4 20h16"/></svg>',
  };
  function card(tag, icon, small, big, hint, attrs, onClick) {
    const c = el(tag, 'c-card');
    Object.entries(attrs || {}).forEach(([k, v]) => c.setAttribute(k, v));
    const ic = el('span', 'c-ic');
    ic.innerHTML = icon;
    const tx = el('span');
    tx.append(el('small', '', small), el('b', '', big));
    if (hint) tx.appendChild(el('em', '', hint));
    c.append(ic, tx);
    if (onClick) c.addEventListener('click', onClick);
    return c;
  }
  const cg = $('#contactGrid');
  cg.append(
    card('button', svg.mail, 'Email', D.email, 'Tocá para copiar', { type: 'button' }, async () => {
      try { await navigator.clipboard.writeText(D.email); toast('Email copiado ✓'); }
      catch { location.href = 'mailto:' + D.email; }
    }),
    card('a', svg.li, 'LinkedIn', D.linkedinLabel, 'Abrir perfil', { href: D.linkedin, target: '_blank', rel: 'noopener noreferrer' }),
    card('div', svg.pin, 'Ubicación', D.location, ''),
    card('a', svg.dl, 'Currículum', 'Descargar PDF', 'Axel_Sanchez_CV.pdf', { href: D.cvPdf, download: 'Axel_Sanchez_CV.pdf' })
  );
  $('#footTxt').textContent = `© ${new Date().getFullYear()} ${D.name} · Hecho con HTML, CSS y JS`;
  $('#toTop').addEventListener('click', () => scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' }));

  /* ---------- Reveal ---------- */
  const io = new IntersectionObserver(es => {
    es.forEach(e => {
      if (!e.isIntersecting) return;
      e.target.classList.add('in');
      e.target.querySelectorAll?.('.stat b').forEach(countUp);
      if (e.target.classList.contains('stat')) countUp($('b', e.target));
      io.unobserve(e.target);
    });
  }, { threshold: .12, rootMargin: '0px 0px -40px 0px' });
  document.querySelectorAll('.reveal').forEach(n => io.observe(n));

  /* ---------- Scroll: progreso, scrollspy ---------- */
  const links = [...document.querySelectorAll('#navlinks a')];
  const secs = links.map(a => $(a.getAttribute('href')));
  function onScroll() {
    const h = document.documentElement;
    $('#progress').style.width = (scrollY / (h.scrollHeight - innerHeight)) * 100 + '%';
    let cur = 0;
    secs.forEach((s, i) => { if (s.getBoundingClientRect().top < innerHeight * .4) cur = i; });
    links.forEach((a, i) => {
      a.classList.toggle('active', i === cur);
      if (i === cur && innerWidth < 760) a.scrollIntoView({ inline: 'center', block: 'nearest' });
    });
  }
  let ticking = false;
  addEventListener('scroll', () => {
    if (!ticking) { ticking = true; requestAnimationFrame(() => { onScroll(); ticking = false; }); }
  }, { passive: true });
  addEventListener('resize', onScroll);
  onScroll();

  /* ---------- Fondo: red neuronal de partículas ---------- */
  const cvs = $('#bg'), ctx = cvs.getContext('2d');
  let pts = [], W, H, mouse = { x: -999, y: -999 }, raf;
  const glow = $('#glow');
  function initBg() {
    const dpr = Math.min(devicePixelRatio || 1, 2);
    W = cvs.width = innerWidth * dpr;
    H = cvs.height = innerHeight * dpr;
    cvs.style.width = innerWidth + 'px';
    cvs.style.height = innerHeight + 'px';
    const n = Math.min(90, Math.floor((innerWidth * innerHeight) / 17000));
    pts = Array.from({ length: n }, () => ({
      x: Math.random() * W, y: Math.random() * H,
      vx: (Math.random() - .5) * .35 * dpr, vy: (Math.random() - .5) * .35 * dpr,
    }));
    cvs._dpr = dpr;
    cancelAnimationFrame(raf);
    draw();
  }
  function draw() {
    const dpr = cvs._dpr, link = 150 * dpr;
    const light = root.dataset.theme === 'light';
    const rgb = light ? '14,159,90' : '61,220,132';
    ctx.clearRect(0, 0, W, H);
    for (const p of pts) {
      if (!reduced) { p.x += p.vx; p.y += p.vy; }
      if (p.x < 0 || p.x > W) p.vx *= -1;
      if (p.y < 0 || p.y > H) p.vy *= -1;
      const dx = p.x - mouse.x * dpr, dy = p.y - mouse.y * dpr, d = Math.hypot(dx, dy);
      if (d < 120 * dpr && !reduced) { p.x += dx / d * .8; p.y += dy / d * .8; }
      ctx.beginPath();
      ctx.arc(p.x, p.y, 1.6 * dpr, 0, 7);
      ctx.fillStyle = `rgba(${rgb},.65)`;
      ctx.fill();
    }
    for (let i = 0; i < pts.length; i++) {
      for (let j = i + 1; j < pts.length; j++) {
        const d = Math.hypot(pts[i].x - pts[j].x, pts[i].y - pts[j].y);
        if (d < link) {
          ctx.strokeStyle = `rgba(${rgb},${(1 - d / link) * .28})`;
          ctx.lineWidth = dpr * .8;
          ctx.beginPath();
          ctx.moveTo(pts[i].x, pts[i].y);
          ctx.lineTo(pts[j].x, pts[j].y);
          ctx.stroke();
        }
      }
    }
    if (!reduced) raf = requestAnimationFrame(draw);
  }
  addEventListener('mousemove', e => {
    mouse.x = e.clientX; mouse.y = e.clientY;
    glow.style.transform = `translate(${e.clientX - 260}px,${e.clientY - 260}px)`;
  }, { passive: true });
  addEventListener('touchmove', e => {
    const t = e.touches[0]; mouse.x = t.clientX; mouse.y = t.clientY;
  }, { passive: true });
  let rz;
  addEventListener('resize', () => { clearTimeout(rz); rz = setTimeout(initBg, 200); });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) cancelAnimationFrame(raf); else if (!reduced) draw();
  });
  initBg();
})();
