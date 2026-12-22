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
})();
