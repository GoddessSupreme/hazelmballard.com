// Book Club Kit: sign up first, then the download appears under the form.
(function () {
  var link = document.querySelector('[data-kit-link]');
  var form = document.getElementById('signup-form');
  var status = document.getElementById('form-status');
  if (!link || !form || !status) return;
  var hint = form.querySelector('.kit-hint');
  var done = form.querySelector('.kit-ready');
  link.addEventListener('click', function (e) {
    // If the form is not on screen, leave the link as a direct download.
    if (!form.offsetParent) return;
    e.preventDefault();
    hint.hidden = false;
    form.querySelector('[data-form-button]').textContent = 'Get the free kit';
    form.scrollIntoView({ behavior: 'smooth', block: 'center' });
    form.querySelector('#email').focus({ preventScroll: true });
  });
  new MutationObserver(function () {
    if (status.dataset.kind === 'success' || status.dataset.kind === 'already') done.hidden = false;
  }).observe(status, { childList: true, attributes: true, characterData: true, subtree: true });
})();
