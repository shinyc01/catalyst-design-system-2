/* Small page helpers for the generated frame pages (Get started, Foundations, Resources, Patterns overview):
   the release status and inline kit icons. */
(function () {
  const { h } = window.DOCS;
  const st = document.getElementById('page-status');
  if (st) ReactDOM.createRoot(st).render(window.DOCS.status());
  document.querySelectorAll('.d-content [data-icon]').forEach(el => ReactDOM.createRoot(el).render(h(IFS.Icon, { name: el.dataset.icon, size: +el.dataset.size || 16 })));
  window.DOCS.iconsMounted = true;
})();
