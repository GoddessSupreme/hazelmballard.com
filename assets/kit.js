// Book Club Kit: sign up first, then the download appears under the form.
(function () {
  var link = document.querySelector('[data-kit-link]');
  var form = document.getElementById('signup-form');
  var status = document.getElementById('form-status');
  if (!link || !form || !status) return;
  var done = form.querySelector('.kit-ready');
  link.addEventListener('click', function (e) {
    // If the form is not on screen, follow the link to the kit page.
    if (!form.offsetParent) return;
    e.preventDefault();
    form.scrollIntoView({ behavior: 'smooth', block: 'center' });
    form.querySelector('#email').focus({ preventScroll: true });
  });
  new MutationObserver(function () {
    if (status.dataset.kind === 'success' || status.dataset.kind === 'already') done.hidden = false;
  }).observe(status, { childList: true, attributes: true, characterData: true, subtree: true });
})();
