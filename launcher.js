(() => {
  const dialog = document.getElementById('search-dialog');
  const trigger = document.getElementById('open-search');
  if (!trigger || typeof dialog?.showModal !== 'function') return;

  const query = document.getElementById('query');
  const matches = document.getElementById('matches');
  const count = document.getElementById('match-count');
  const normalize = text => text.toLowerCase().normalize('NFKD').replace(/\p{M}/gu, '').replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
  const projects = Array.from(document.querySelectorAll('a[data-find]'), link => {
    const {find, terms = '', icon} = link.dataset;
    const result = document.createElement('a');
    result.className = 'match';
    result.href = link.href;
    const label = document.createElement('span');
    label.textContent = find;
    const mark = icon ? new Image(30, 30) : document.createElement('span');
    if (icon) {
      mark.alt = '';
      mark.loading = 'lazy';
      mark.src = icon;
    } else {
      mark.className = 'match-mark';
      mark.setAttribute('aria-hidden', 'true');
      mark.textContent = '↗';
    }
    result.append(mark, label);
    result.addEventListener('focus', () => select(result));
    result.addEventListener('click', () => dialog.close());
    const title = normalize(find).replaceAll(' ', '');
    const keywords = normalize(find + ' ' + terms).replaceAll(' ', '');
    return {result, title, keywords, hasIcon: Boolean(icon)};
  });
  if (!projects.length) return;

  let current;
  function select(result) {
    current?.classList.remove('current');
    current = result;
    current?.classList.add('current');
    const size = matches.childElementCount;
    count.textContent = size ? size + (size === 1 ? ' result' : ' results') + ' · ' + result.lastChild.textContent : 'No matches. Try another word.';
  }

  function render() {
    const words = normalize(query.value).split(' ');
    const search = words.join('');
    const filtered = projects.filter(project => words.every(word => project.keywords.includes(word)));
    filtered.sort((a, b) => b.title.startsWith(search) - a.title.startsWith(search)
      || b.hasIcon - a.hasIcon);
    matches.replaceChildren(...filtered.map(project => project.result));
    matches.scrollTop = 0;
    select(matches.firstElementChild);
  }

  function open() {
    if (document.activeElement === document.body) trigger.focus({preventScroll: true});
    query.value = '';
    dialog.showModal();
    render();
  }

  if (!/Mac|iPhone|iPad/.test(navigator.userAgent)) trigger.querySelector('kbd').textContent = 'Ctrl K';
  trigger.hidden = false;
  trigger.addEventListener('click', open);
  query.addEventListener('input', render);
  document.addEventListener('keydown', event => {
    if (!(event.metaKey || event.ctrlKey) || event.key.toLowerCase() !== 'k' || event.altKey || event.shiftKey) return;
    if (document.querySelector('dialog[open]') && !dialog.open) return;
    event.preventDefault();
    if (dialog.open) query.select();
    else open();
  });
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const box = dialog.getBoundingClientRect();
    if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) dialog.close();
  });
  dialog.addEventListener('keydown', event => {
    if (event.isComposing) return;
    if (event.key === 'Escape') {
      event.preventDefault();
      dialog.close();
    } else if (event.key === 'Enter' && event.target === query) {
      event.preventDefault();
      current?.click();
    } else if (current && (event.key === 'ArrowDown' || event.key === 'ArrowUp')) {
      event.preventDefault();
      const next = event.key === 'ArrowDown'
        ? current.nextElementSibling || matches.firstElementChild
        : current.previousElementSibling || matches.lastElementChild;
      if (event.target === query) select(next);
      else next.focus();
      next.scrollIntoView({block: 'nearest'});
    }
  });
})();
