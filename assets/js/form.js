/* ==========================================================================
   FORM.JS — contact form validation
   Client-side validation only (no backend wired up). Replace the
   submitForm() body with a real fetch() call to your API/endpoint.
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  const form = document.querySelector('#contact-form');
  if (!form) return;

  const status = form.querySelector('.form-status');

  const validators = {
    name: (v) => v.trim().length >= 2 || 'Please enter your full name.',
    email: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) || 'Please enter a valid email address.',
    subject: (v) => v.trim().length >= 3 || 'Please add a short subject.',
    message: (v) => v.trim().length >= 20 || 'Please tell us a bit more (20+ characters).',
  };

  function showError(field, message) {
    const group = field.closest('.form-group');
    group.classList.add('has-error');
    const errorEl = group.querySelector('.error-msg');
    if (errorEl) errorEl.textContent = message;
  }

  function clearError(field) {
    const group = field.closest('.form-group');
    group.classList.remove('has-error');
  }

  function validateField(field) {
    const rule = validators[field.name];
    if (!rule) return true;
    const result = rule(field.value);
    if (result === true) {
      clearError(field);
      return true;
    }
    showError(field, result);
    return false;
  }

  form.querySelectorAll('input, textarea, select').forEach(field => {
    field.addEventListener('blur', () => validateField(field));
    field.addEventListener('input', () => {
      if (field.closest('.form-group').classList.contains('has-error')) validateField(field);
    });
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const fields = form.querySelectorAll('input[name], textarea[name]');
    let valid = true;
    fields.forEach(field => {
      if (!validateField(field)) valid = false;
    });

    if (!valid) {
      status.textContent = 'Please correct the highlighted fields before submitting.';
      status.classList.remove('success');
      status.classList.add('show');
      return;
    }

    const submitBtn = form.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = 'Sending...';
    submitBtn.disabled = true;

    // Simulated submit — swap this block for a real fetch() to your backend.
    setTimeout(() => {
      status.textContent = 'Thank you — your message has been sent. Our team will respond within one business day.';
      status.classList.add('show', 'success');
      form.reset();
      submitBtn.innerHTML = originalText;
      submitBtn.disabled = false;
    }, 900);
  });
});
