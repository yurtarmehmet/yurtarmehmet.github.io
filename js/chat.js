// The conversation. Mini me answers from answers.js; real me writes an email.
{
  const $ = (id) => document.getElementById(id);
  const [root, log, chips, form, ask, note, hang, restart] =
    [document.body, ...['log', 'chips', 'form', 'ask', 'note', 'hang', 'restart'].map($)];
  const modes = [...document.querySelectorAll('.modes button')];
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  const COPY = {
    mini: ['Ask mini me a question', 'Ask mini me anything basic', note.textContent],
    real: ['Write a message to Mehmet', 'Write to the real me', `Real me answers by email. Sending opens your email app with the message ready for ${EMAIL}.`],
  };
  const asked = new Set();
  let mode = 'mini';
  let waiting = 0;

  const mailto = (body) => `mailto:${EMAIL}?subject=${encodeURIComponent('Hello from your website')}&body=${encodeURIComponent(body)}`;

  const add = (className, tag = 'div') => {
    const element = document.createElement(tag);
    element.className = className;
    log.append(element);
    return element;
  };

  const setMode = (next, focus = true) => {
    mode = next;
    root.classList.toggle('real', mode === 'real');
    modes.forEach((button) => button.setAttribute('aria-pressed', String(button.dataset.mode === mode)));
    [$('ask-label').textContent, ask.placeholder, note.textContent] = COPY[mode];
    chips.hidden = mode === 'real';
    if (focus) ask.focus();
  };

  const suggest = (ids) => {
    chips.replaceChildren(...ids.filter((id) => ANSWERS[id].ask && !asked.has(id)).slice(0, 4).map((id) => {
      const chip = document.createElement('button');
      chip.type = 'button';
      chip.textContent = ANSWERS[id].ask;
      chip.addEventListener('click', () => send(ANSWERS[id].ask));
      return chip;
    }));
  };

  // Keep the newest question in view, even when its answer is taller than the screen.
  const follow = (question) => {
    const top = question.getBoundingClientRect().top + scrollY - 70;
    scrollTo({ top: Math.min(top, document.documentElement.scrollHeight - innerHeight), behavior: calm.matches ? 'auto' : 'smooth' });
  };

  // Fade words in one by one. The full text is in the page at once, for screen readers.
  const stream = (element) => {
    let index = 0;
    const walk = (node) => {
      if (node.nodeType === Node.TEXT_NODE) {
        node.replaceWith(...node.data.split(/(?<=\s)/).map((word) => {
          const span = document.createElement('span');
          span.className = 'w';
          span.style.setProperty('--i', index);
          index += 1;
          span.textContent = word;
          return span;
        }));
      } else [...node.childNodes].forEach(walk);
    };
    element.querySelectorAll(':scope > p').forEach(walk);
    element.querySelectorAll(':scope > :not(p)').forEach((extra) => {
      extra.classList.add('late');
      extra.style.setProperty('--i', index);
      index += 6;
    });
  };

  const reply = ({ say, show = '' }, question) => {
    const element = add('me');
    element.innerHTML = say.map((line) => `<p>${line}</p>`).join('') + show;
    if (question) {
      const links = document.createElement('div');
      links.className = 'links';
      const link = document.createElement('a');
      link.className = 'main';
      link.href = mailto(question);
      link.textContent = 'Email it to the real me';
      links.append(link);
      element.append(links);
    }
    stream(element);
  };

  const send = (text) => {
    root.classList.add('talking');
    restart.hidden = false;
    const bubble = add('you', 'p');
    bubble.textContent = text;

    if (mode === 'real') {
      reply({ say: [`Your email app should be open with that message. If nothing happened, write to <a href="${mailto(text).replace(/"/g, '&quot;')}">${EMAIL}</a>.`] });
      follow(bubble);
      location.href = mailto(text);
      return;
    }

    const id = findAnswer(text);
    const answer = id ? ANSWERS[id] : UNKNOWN;
    if (id) asked.add(id);
    const dots = add('dots');
    dots.innerHTML = '<i></i><i></i><i></i>';
    chips.replaceChildren();
    hang.classList.remove('sway');
    void hang.offsetWidth;
    hang.classList.add('sway');
    follow(bubble);

    const turn = waiting;
    setTimeout(() => {
      if (turn !== waiting) return;
      dots.remove();
      reply(answer, id ? null : text);
      suggest([...new Set([...answer.next, 'contact', ...START])]);
      follow(bubble);
    }, calm.matches ? 0 : 650);
  };

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const text = ask.value.trim();
    if (!text) { ask.focus(); return; }
    ask.value = '';
    send(text);
  });
  ask.addEventListener('keydown', (event) => {
    if (event.key !== 'Enter' || event.shiftKey || event.isComposing) return;
    event.preventDefault();
    form.requestSubmit();
  });
  modes.forEach((button) => button.addEventListener('click', () => setMode(button.dataset.mode)));
  log.addEventListener('click', (event) => { if (event.target.closest('[data-real]')) setMode('real'); });
  document.addEventListener('ask', (event) => { setMode('mini', false); send(event.detail); });
  restart.addEventListener('click', () => {
    waiting += 1;
    asked.clear();
    log.replaceChildren();
    root.classList.remove('talking');
    restart.hidden = true;
    setMode('mini', false);
    suggest(START);
    scrollTo({ top: 0 });
  });

  suggest(START);
}
