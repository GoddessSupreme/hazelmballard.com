// Contact form: send in place; fall back to Formspree's own page if that fails.
document.querySelectorAll('form.contact-form').forEach(function (form) {
  var status = form.querySelector('.form-status');
  var button = form.querySelector('[type=submit]');
  form.addEventListener('submit', function (event) {
    event.preventDefault();
    button.disabled = true;
    status.textContent = 'Sending…';
    fetch(form.action, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } })
      .then(function (response) {
        if (!response.ok) { HTMLFormElement.prototype.submit.call(form); return; }
        form.reset();
        status.textContent = "Thank you. Your message is on its way.";
        button.disabled = false;
      })
      .catch(function () {
        status.textContent = 'Something went wrong. Please try again, or message @woventhebook on Instagram.';
        button.disabled = false;
      });
  });
});
