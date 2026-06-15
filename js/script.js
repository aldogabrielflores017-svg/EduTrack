/* =========================================================
   EduTrack — Landing Page Scripts
   - Mobile navigation toggle
   - Client-side form validation
   - Success modal
   ========================================================= */

document.addEventListener('DOMContentLoaded', () => {

  /* ---------- Mobile navigation ---------- */
  const navToggle = document.getElementById('navToggle');
  const nav = document.getElementById('nav');

  navToggle.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('is-open');
    navToggle.setAttribute('aria-expanded', isOpen);
  });

  // Close mobile menu when a link is clicked
  nav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      nav.classList.remove('is-open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });

  /* ---------- Signup form validation ---------- */
  const form = document.getElementById('signupForm');
  const successModal = document.getElementById('successModal');

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  function setError(field, hasError) {
    const row = field.closest('.form-row');
    row.classList.toggle('has-error', hasError);
  }

  function validateField(field) {
    let valid = true;

    if (field.hasAttribute('required') && field.value.trim() === '') {
      valid = false;
    }

    if (field.type === 'email' && field.value.trim() !== '') {
      valid = emailPattern.test(field.value.trim());
    }

    setError(field, !valid);
    return valid;
  }

  form.addEventListener('submit', (event) => {
    event.preventDefault(); // never sends to a backend

    const fields = form.querySelectorAll('input[required], select[required]');
    let formIsValid = true;

    fields.forEach((field) => {
      const fieldIsValid = validateField(field);
      if (!fieldIsValid) formIsValid = false;
    });

    if (!formIsValid) {
      // Focus the first invalid field for accessibility
      const firstInvalid = form.querySelector('.has-error input, .has-error select');
      if (firstInvalid) firstInvalid.focus();
      return;
    }

    // Success: clear the form and show the confirmation modal
    form.reset();
    fields.forEach((field) => setError(field, false));
    openModal(successModal);
  });

  // Re-validate a field as soon as the user fixes it
  form.querySelectorAll('input, select').forEach((field) => {
    field.addEventListener('input', () => {
      if (field.closest('.form-row').classList.contains('has-error')) {
        validateField(field);
      }
    });
    field.addEventListener('blur', () => validateField(field));
  });

  /* ---------- Modals (success / terms / privacy) ---------- */
  const allModals = document.querySelectorAll('.modal');

  function openModal(modalEl) {
    modalEl.hidden = false;
    document.body.style.overflow = 'hidden';
    modalEl.querySelector('.modal__close').focus();
  }

  function closeAllModals() {
    allModals.forEach((m) => { m.hidden = true; });
    document.body.style.overflow = '';
  }

  // Links/buttons that open a modal via data-open-modal="modalId"
  document.querySelectorAll('[data-open-modal]').forEach((trigger) => {
    trigger.addEventListener('click', (event) => {
      event.preventDefault();
      const target = document.getElementById(trigger.getAttribute('data-open-modal'));
      if (target) openModal(target);
    });
  });

  // Any element with data-close-modal closes whichever modal it's inside
  document.querySelectorAll('[data-close-modal]').forEach((el) => {
    el.addEventListener('click', closeAllModals);
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closeAllModals();
  });
});
