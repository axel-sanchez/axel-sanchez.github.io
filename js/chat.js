/* Chat con IA sobre el CV. El modelo corre detrás del Worker de /worker. */
(() => {
  'use strict';
  const D = window.CV_DATA;
  const local = ['localhost', '127.0.0.1'].includes(location.hostname);
  const URL_API = D.chatUrl || (local ? 'http://localhost:8787' : '');
  if (!URL_API) return; // sin backend publicado, el chat no se muestra

  const el = (tag, cls, txt) => {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (txt != null) e.textContent = txt;
    return e;
  };

  const SUGGESTIONS = [
    '¿Qué hiciste en Mercado Libre?',
    '¿Tenés experiencia con Jetpack Compose?',
    '¿Cómo usás la IA para programar?',
  ];
  const history = [];
  let busy = false;

  const fab = el('button', 'chat-fab', '💬 Preguntame');
  fab.type = 'button';
  fab.setAttribute('aria-haspopup', 'dialog');
  fab.setAttribute('aria-expanded', 'false');

  const panel = el('section', 'chat');
  panel.hidden = true;
  panel.setAttribute('role', 'dialog');
  panel.setAttribute('aria-label', 'Chat sobre mi experiencia');

  const head = el('header', 'chat-head');
  const who = el('div', 'chat-who');
  who.append(el('b', '', D.name), el('small', '', 'Asistente con IA · preguntame por mi experiencia'));
  const close = el('button', 'chat-x', '✕');
  close.type = 'button';
  close.setAttribute('aria-label', 'Cerrar chat');
  head.append(el('span', 'chat-av', D.initials), who, close);

  const log = el('div', 'chat-log');
  log.setAttribute('aria-live', 'polite');
  const chips = el('div', 'chat-chips');

  const form = el('form', 'chat-form');
  const input = el('input');
  input.type = 'text';
  input.maxLength = 400;
  input.placeholder = 'Escribí tu pregunta…';
  input.setAttribute('aria-label', 'Tu pregunta');
  const send = el('button', 'chat-send', '➤');
  send.type = 'submit';
  send.setAttribute('aria-label', 'Enviar');
  form.append(input, send);

  const legal = el('p', 'chat-legal',
    'Respuestas generadas por IA: pueden tener errores. No escribas datos personales.');
  panel.append(head, log, chips, form, legal);
  document.body.append(panel, fab);

  function bubble(cls, text) {
    const b = el('div', 'msg ' + cls, text);
    log.appendChild(b);
    log.scrollTop = log.scrollHeight;
    return b;
  }

  // Convierte email, teléfono y LinkedIn en links (sin usar innerHTML)
  const esc = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const CONTACTS = [
    [esc(D.email), () => 'mailto:' + D.email],
    [esc(D.phoneLabel), () => 'https://wa.me/' + D.whatsapp],
    ['(?:https?://)?(?:www\\.)?' + esc(D.linkedinLabel), () => D.linkedin],
  ];
  const CONTACT_RE = new RegExp(CONTACTS.map(c => '(' + c[0] + ')').join('|'), 'g');

  function linkify(node, text) {
    let last = 0;
    for (const m of text.matchAll(CONTACT_RE)) {
      const a = el('a', '', m[0]);
      a.href = CONTACTS[m.slice(1).findIndex(Boolean)][1]();
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      node.append(text.slice(last, m.index), a);
      last = m.index + m[0].length;
    }
    node.append(text.slice(last));
  }

  function errorBubble(text) {
    const b = bubble('bot err', text + ' ');
    const a = el('a', '', 'Escribime por WhatsApp');
    a.href = 'https://wa.me/' + D.whatsapp;
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    b.appendChild(a);
    log.scrollTop = log.scrollHeight;
  }

  async function ask(text) {
    text = text.trim();
    if (!text || busy) return;
    busy = true;
    send.disabled = true;
    chips.hidden = true;
    input.value = '';
    bubble('me', text);
    history.push({ role: 'user', text });
    const wait = bubble('bot typing', 'Escribiendo…');
    try {
      const res = await fetch(URL_API, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: history.slice(-8) }),
        signal: AbortSignal.timeout(30000),
      });
      if (res.status === 429) throw new Error('rate');
      if (!res.ok) throw new Error('http');
      const { reply } = await res.json();
      if (!reply) throw new Error('empty');
      wait.remove();
      linkify(bubble('bot'), reply);
      log.scrollTop = log.scrollHeight;
      history.push({ role: 'bot', text: reply });
    } catch (err) {
      wait.remove();
      history.pop(); // la pregunta no se respondió
      input.value = text;
      errorBubble(err.message === 'rate'
        ? 'Muchas preguntas seguidas. Esperá un minuto y probá de nuevo.'
        : 'No pude responder en este momento.');
    }
    busy = false;
    send.disabled = false;
  }

  SUGGESTIONS.forEach(q => {
    const c = el('button', '', q);
    c.type = 'button';
    c.addEventListener('click', () => ask(q));
    chips.appendChild(c);
  });
  form.addEventListener('submit', e => { e.preventDefault(); ask(input.value); });

  function toggle(open) {
    panel.hidden = !open;
    fab.hidden = open;
    fab.setAttribute('aria-expanded', String(open));
    if (open) {
      if (!log.childElementCount) bubble('bot', '¡Hola! Preguntame lo que quieras sobre mi experiencia.');
      input.focus();
    } else fab.focus();
  }
  fab.addEventListener('click', () => toggle(true));
  close.addEventListener('click', () => toggle(false));
  panel.addEventListener('keydown', e => { if (e.key === 'Escape') toggle(false); });
})();
