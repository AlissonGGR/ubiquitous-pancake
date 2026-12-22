(() => {
  const root = document.documentElement;
  const toggle = document.querySelector('#theme');
  let saved;
  try { saved = localStorage.getItem('portfolio-theme'); } catch {}
  const apply = theme => {
    root.dataset.theme = theme;
    if (toggle) {
      toggle.textContent = theme === 'light' ? '☾' : '☀';
      toggle.setAttribute('aria-label', theme === 'light' ? 'Ativar tema escuro' : 'Ativar tema claro');
    }
  };
  apply(saved === 'light' || saved === 'dark' ? saved : 'dark');
  toggle?.addEventListener('click', () => {
    const theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    apply(theme);
    try { localStorage.setItem('portfolio-theme', theme); } catch {}
  });
  const filters = [...document.querySelectorAll('[data-filter]')];
  const projects = [...document.querySelectorAll('[data-category]')];
  filters.forEach(button => button.addEventListener('click', () => {
    const filter = button.dataset.filter;
    filters.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
    projects.forEach(project => {
      project.hidden = filter !== 'all' && !project.dataset.category.split(' ').includes(filter);
    });
  }));
  const log = document.querySelector('#terminal-log');
  const input = document.querySelector('#terminal-input');
  const form = document.querySelector('#terminal-form');
  const commands = new Map([
    ['help', 'Comandos: about, skills, projects, music, guitar, cat, contact, clear'],
    ['about', 'Alisson Ramos — Analista de TI e estudante de ADS na UniFECAF.'],
    ['skills', 'SQL Server · .NET · Python · Flask · Java · Rust · React · Git'],
    ['projects', 'TechFlow · ConectaStore · DevJava Store · Haikyuu Fly High. Veja a seção Projetos.'],
    ['music', 'Metalcore / prog / hip-hop.'],
    ['guitar', 'Ibanez — Tim Henson Signature. Six strings, endless ideas.'],
    ['cat', 'Black Cat online. Miau.'],
    ['contact', 'LinkedIn: linkedin.com/in/alisson-ramos-6b137b2b8/ · GitHub: AlissonGGR']
  ]);
  const append = (text, className) => {
    const line = document.createElement('p');
    line.textContent = text;
    if (className) line.className = className;
    log.append(line);
  };
  const run = value => {
    if (!log) return;
    const command = value.trim().toLowerCase();
    if (!command) return;
    if (command === 'clear') log.replaceChildren();
    else {
      append('❯ ' + command, 'command');
      append(commands.get(command) ?? 'Comando não encontrado. Digite help.');
      while (log.children.length > 100) log.firstElementChild.remove();
    }
    log.scrollTop = log.scrollHeight;
  };
  form?.addEventListener('submit', event => {
    event.preventDefault();
    run(input.value);
    input.value = '';
    input.focus();
  });
  document.querySelectorAll('[data-command]').forEach(button => {
    button.addEventListener('click', () => run(button.dataset.command));
  });
  const pet = document.querySelector('#cat-pet');
  const response = document.querySelector('#cat-response');
  let pets = 0;
  pet?.addEventListener('click', () => {
    const replies = ['Miau. 🐈‍⬛', 'Ronronando...', 'Companheiro desbloqueado!', 'O gato aprovou seu código.'];
    response.textContent = replies[pets++ % replies.length];
  });
  const age = document.querySelector('#profile-age');
  if (age) {
    const today = new Date();
    const birthdayPending = today.getMonth() < 11 ||
      (today.getMonth() === 11 && today.getDate() < 23);
    age.textContent = String(today.getFullYear() - 2004 - Number(birthdayPending));
  }

  const companion = document.querySelector('#companion');
  if (!companion) return;
  const cat = document.querySelector('#companion-cat');
  const track = document.querySelector('#companion-track');
  const control = document.querySelector('#companion-toggle');
  const bubble = document.querySelector('#companion-bubble');
  const status = document.querySelector('#companion-status');
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const desktop = window.matchMedia('(hover: hover) and (min-width: 721px)');
  let enabled = true;
  try { enabled = localStorage.getItem('portfolio-cat') !== 'off'; } catch {}
  let idleTimer, reactionTimer;
  let lastMove = 0;
  let reaction = 0;
  const sleep = () => {
    if (!enabled || document.hidden) return;
    cat.dataset.state = 'sleep';
    bubble.textContent = 'Zzz...';
  };
  const resetIdle = () => {
    clearTimeout(idleTimer);
    if (enabled && !document.hidden) idleTimer = setTimeout(sleep, 15000);
  };
  const wake = () => {
    if (cat.dataset.state === 'sleep') {
      cat.dataset.state = 'awake';
      bubble.textContent = '';
    }
    resetIdle();
  };
  const setEnabled = value => {
    enabled = value;
    track.hidden = !value;
    control.textContent = value ? 'Ocultar gato' : 'Mostrar gato';
    control.setAttribute('aria-pressed', String(value));
    clearTimeout(idleTimer);
    clearTimeout(reactionTimer);
    cat.dataset.state = 'awake';
    bubble.textContent = '';
    track.dataset.position = '0';
    if (value) resetIdle();
  };
  companion.hidden = false;
  setEnabled(enabled);
  control.addEventListener('click', () => {
    setEnabled(!enabled);
    try { localStorage.setItem('portfolio-cat', enabled ? 'on' : 'off'); } catch {}
  });
  document.addEventListener('pointermove', event => {
    if (!enabled || !desktop.matches || reduced.matches || event.pointerType !== 'mouse') return;
    const now = performance.now();
    if (now - lastMove < 180) return;
    lastMove = now;
    wake();
    if (!cat.matches(':hover') && document.activeElement !== cat && cat.dataset.state !== 'happy') {
      const distance = window.innerWidth - event.clientX;
      track.dataset.position = String(Math.min(3, Math.max(0, Math.floor(distance / (window.innerWidth / 4)))));
    }
  }, { passive: true });
  cat.addEventListener('pointerenter', wake);
  cat.addEventListener('focus', wake);
  cat.addEventListener('click', () => {
    clearTimeout(reactionTimer);
    wake();
    const replies = ['Miau!', '♥', 'Ronronando...', 'Companheiro feliz!'];
    const reply = replies[reaction++ % replies.length];
    cat.dataset.state = 'happy';
    bubble.textContent = reply;
    status.textContent = reply;
    reactionTimer = setTimeout(() => {
      cat.dataset.state = 'awake';
      bubble.textContent = '';
    }, 2200);
  });
  document.addEventListener('visibilitychange', () => {
    clearTimeout(idleTimer);
    if (!document.hidden) wake();
  });
  reduced.addEventListener('change', () => {
    track.dataset.position = '0';
  });
})();
