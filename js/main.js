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

  /* ---------- Línea de tiempo ---------- */
  const tl = $('#timeline');
  const fill = el('div', 'fill');
  tl.appendChild(fill);
  let activeTag = null;

  D.experience.forEach((j, idx) => {
    const li = el('li', 'job reveal');
    li.dataset.tags = j.tags.join('|');
    const card = el('button', 'job-card');
    card.type = 'button';
    card.setAttribute('aria-expanded', 'false');
    const bodyId = 'job-' + j.id;
    card.setAttribute('aria-controls', bodyId);

    const top = el('div', 'job-top');
    const left = el('div');
    const role = el('div', 'job-role');
    role.append(j.role + ' — ', el('span', 'job-company', j.company));
    left.append(role, el('div', 'job-meta', `${j.period} · ${j.place}`));
    top.append(left, el('span', 'badge', j.duration));
    card.appendChild(top);
    if (j.summary) card.appendChild(el('p', 'job-sum', j.summary));

    const tags = el('div', 'tags');
    j.tags.forEach(t => {
      const s = el('span', 'tag', t);
      s.dataset.tag = t;
      tags.appendChild(s);
    });
    card.appendChild(tags);
    const more = el('span', 'more');
    more.append('Ver detalle ', el('i', '', '▾'));
    card.appendChild(more);

    const body = el('div', 'job-body');
    body.id = bodyId;
    const inner = el('div');
    j.groups.forEach(g => {
      const grp = el('div', 'group');
      if (g.title) grp.appendChild(el('h4', '', g.title));
      const ul = el('ul');
      g.items.forEach(i => ul.appendChild(el('li', '', i)));
      grp.appendChild(ul);
      inner.appendChild(grp);
    });
    body.appendChild(inner);
    card.appendChild(body);

    card.addEventListener('click', () => {
      const open = li.classList.toggle('open');
      card.setAttribute('aria-expanded', open);
      more.firstChild.textContent = open ? 'Ocultar ' : 'Ver detalle ';
    });
    li.appendChild(card);
    tl.appendChild(li);
    if (idx === 0) card.click(); // el trabajo más reciente arranca abierto
  });

  // Filtros por tecnología
  const filters = $('#filters');
  const allTags = [...new Set(D.experience.flatMap(j => j.tags))];
  function setFilter(tag) {
    activeTag = tag;
    filters.querySelectorAll('.chip').forEach(c =>
      c.classList.toggle('on', (c.dataset.tag || null) === tag));
    tl.querySelectorAll('.job').forEach(j => {
      const has = !tag || j.dataset.tags.split('|').includes(tag);
      j.classList.toggle('dim', !has);
      j.querySelectorAll('.tag').forEach(t => t.classList.toggle('hit', !!tag && t.dataset.tag === tag));
    });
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

  // Educación
  D.education.forEach(e => {
    const c = el('div', 'edu-card');
    c.append(el('b', '', e.title), el('span', '', e.school), el('em', '', e.period));
    $('#edu').appendChild(c);
  });

  // Progreso de la línea
  function updateTimeline() {
    const r = tl.getBoundingClientRect();
    const vh = innerHeight;
    const h = Math.max(0, Math.min(r.height - 16, vh * .6 - r.top));
    fill.style.height = h + 'px';
    tl.querySelectorAll('.job').forEach(j => {
      const b = j.getBoundingClientRect();
      j.classList.toggle('seen', b.top < vh * .6);
    });
  }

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
    updateTimeline();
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
