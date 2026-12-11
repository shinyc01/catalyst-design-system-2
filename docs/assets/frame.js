/* Small page helpers for the generated frame pages (Get started, Foundations, Resources, Patterns overview):
   the release status, inline kit icons and page notices. */
(function () {
  const { h } = window.DOCS;
  const st = document.getElementById('page-status');
  if (st) ReactDOM.createRoot(st).render(window.DOCS.status());
  document.querySelectorAll('.d-content [data-icon]').forEach(el => ReactDOM.createRoot(el).render(h(IFS.Icon, { name: el.dataset.icon, size: +el.dataset.size || 16 })));
  window.DOCS.iconsMounted = true;
  // Dec 11 (owner): page notices are the kit's InlineNotification ([data-kit-notice] = its type; data-title; the last span is the body).
  // The plain note stays as the no-script fallback.
  document.querySelectorAll('[data-kit-notice]').forEach(el => {
    const body = el.querySelector('span:last-child')?.textContent || '';
    el.className = 'd-kit-notice';
    ReactDOM.createRoot(el).render(h(IFS.InlineNotification, { type: el.dataset.kitNotice, title: el.dataset.title, closable: false }, body));
  });
})();
