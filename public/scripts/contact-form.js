// BaliGO contact form — frontend-only validation demo (no backend submission).
// CSP: script-src 'self' — external same-origin file (Astro would inline a bundled script).
(function () {
  'use strict';

  var form = document.getElementById('contact-form');
  if (!form) return;

  var fields = ['name', 'email', 'subject', 'message'];

  function clearErrors() {
    fields.forEach(function (field) {
      var input = document.getElementById(field);
      var errEl = document.getElementById(field + '-error');
      if (input) input.setAttribute('aria-invalid', 'false');
      if (errEl) errEl.textContent = '';
    });
    var feedback = document.getElementById('submit-feedback');
    if (feedback) feedback.textContent = '';
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    clearErrors();

    var errs = {};

    var nameInput = document.getElementById('name');
    var name = nameInput.value.trim();
    if (!name) errs.name = 'Please enter your name.';

    var emailInput = document.getElementById('email');
    var email = emailInput.value.trim();
    if (!email) {
      errs.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      errs.email = 'Please enter a valid email address.';
    }

    var subjectInput = document.getElementById('subject');
    var subject = subjectInput.value.trim();
    if (!subject) errs.subject = 'Please provide a subject.';

    var messageInput = document.getElementById('message');
    var message = messageInput.value.trim();
    if (!message) errs.message = 'Please provide a message.';

    var hasErrors = false;
    fields.forEach(function (field) {
      var input = document.getElementById(field);
      var errEl = document.getElementById(field + '-error');
      if (errs[field]) {
        input.setAttribute('aria-invalid', 'true');
        errEl.textContent = errs[field];
        hasErrors = true;
      }
    });

    var feedback = document.getElementById('submit-feedback');
    if (hasErrors) {
      feedback.textContent = '';
    } else {
      feedback.textContent = 'Message placeholder — this is a frontend-only demonstration. No message was sent to a backend.';
    }
  });
})();
