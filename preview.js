(() => {
  const dialog = document.getElementById('preview-dialog');
  if (typeof dialog?.showModal !== 'function') return;

  const title = dialog.querySelector('h2');
  const image = new Image();
  image.alt = '';
  dialog.append(image);
  const original = dialog.querySelector('a');
  document.querySelectorAll('.project-preview').forEach(link => {
    const name = link.closest('article').querySelector('h3').textContent;
    link.setAttribute('aria-haspopup', 'dialog');
    link.setAttribute('aria-label', 'Preview ' + name + ' screenshot');
    link.addEventListener('click', event => {
      if (event.ctrlKey || event.shiftKey || event.altKey || event.metaKey || event.button !== 0) return;
      event.preventDefault();
      title.textContent = name;
      image.alt = link.querySelector('img').alt;
      image.src = link.href;
      original.href = link.href;
      dialog.showModal();
    });
  });
})();
