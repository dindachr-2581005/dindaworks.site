// contact.js — Student Registration Form validation (demonstration only; no data is sent).
document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('registration-form');
  if (!form) return;

  const alertBox = document.getElementById('form-alert');
  const alertList = document.getElementById('form-alert-list');
  const successBox = document.getElementById('form-success');

  const ERROR_CLASSES = ['border-red-500', 'ring-4', 'ring-red-500/15', 'bg-red-50/40'];
  const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/;
  const DIGITS_RE = /^\d+$/;

  const LABELS = {
    fullName: 'Full Name', nim: 'Student ID (NIM)', email: 'Email', faculty: 'Faculty / Major',
    dob: 'Date of Birth', gender: 'Gender', address: 'Address', phone: 'Phone Number',
  };

  // Validation rule for each field. Returns an error message, or '' when valid.
  const rules = {
    fullName(v) {
      if (!v) return 'Full name is required.';
      if (v.length < 3) return 'Full name must be at least 3 characters.';
      if (!/^[A-Za-zÀ-ÿ'.\s-]+$/.test(v)) return 'Name may only contain letters, spaces, periods, or hyphens.';
      return '';
    },
    nim(v) {
      if (!v) return 'Student ID is required.';
      if (!DIGITS_RE.test(v)) return 'Student ID may only contain numbers.';
      if (v.length < 7 || v.length > 12) return 'Student ID must be 7–12 digits long.';
      return '';
    },
    email(v) {
      if (!v) return 'Email address is required.';
      if (!EMAIL_RE.test(v)) return 'Please enter a valid email address (e.g. name@domain.com).';
      return '';
    },
    faculty(v) { return v ? '' : 'Please select a faculty / major.'; },
    dob(v) {
      if (!v) return 'Date of birth is required.';
      const date = new Date(`${v}T00:00:00`);
      if (Number.isNaN(date.getTime())) return 'Date of birth is not valid.';
      const today = new Date(); today.setHours(0, 0, 0, 0);
      if (date > today) return 'Date of birth cannot be in the future.';
      if (date.getFullYear() < 1900) return 'Please enter a realistic birth year.';
      return '';
    },
    gender(v) { return v ? '' : 'Please select a gender.'; },
    address(v) {
      if (!v) return 'Address is required.';
      if (v.length < 10) return 'Address must be at least 10 characters.';
      return '';
    },
    phone(v) {
      if (!v) return 'Phone number is required.';
      if (!DIGITS_RE.test(v)) return 'Phone number may only contain digits (no spaces, + or -).';
      if (v.length < 10) return 'Phone number must be at least 10 digits.';
      if (v.length > 15) return 'Phone number can be at most 15 digits.';
      return '';
    },
  };

  const getValue = (name) => {
    if (name === 'gender') return form.querySelector('input[name="gender"]:checked')?.value || '';
    return form.elements[name].value.trim();
  };

  // Elements that get a red outline when there is an error
  const getTargets = (name) => (name === 'gender'
    ? [...form.querySelectorAll('.gender-option')]
    : [form.elements[name]]);

  function showError(name, message) {
    const errEl = document.getElementById(`${name}-error`);
    const targets = getTargets(name);
    const hasError = Boolean(message);
    targets.forEach((el) => ERROR_CLASSES.forEach((c) => el.classList.toggle(c, hasError)));
    if (name !== 'gender') {
      form.elements[name].setAttribute('aria-invalid', String(hasError));
      if (hasError) form.elements[name].setAttribute('aria-describedby', `${name}-error`);
    }
    if (errEl) {
      errEl.textContent = hasError ? message : '';
      errEl.classList.toggle('hidden', !hasError);
    }
  }

  function validateField(name) {
    const message = rules[name](getValue(name));
    showError(name, message);
    return message;
  }

  // Live validation: when a field loses focus, and while retyping after an error
  Object.keys(rules).forEach((name) => {
    if (name === 'gender') {
      form.querySelectorAll('input[name="gender"]').forEach((r) => r.addEventListener('change', () => validateField('gender')));
      return;
    }
    const el = form.elements[name];
    el.addEventListener('blur', () => { if (getValue(name) !== '' || el.dataset.touched) validateField(name); el.dataset.touched = '1'; });
    el.addEventListener('input', () => { if (el.getAttribute('aria-invalid') === 'true') validateField(name); });
    el.addEventListener('change', () => { if (el.tagName === 'SELECT' || el.type === 'date') validateField(name); });
  });

  // Restrict numeric fields to digits only
  ['nim', 'phone'].forEach((name) => {
    form.elements[name].addEventListener('input', (e) => {
      const cleaned = e.target.value.replace(/\D/g, '');
      if (cleaned !== e.target.value) {
        e.target.value = cleaned;
        showError(name, 'Only numbers are allowed — other characters were removed automatically.');
      }
    });
  });

  // Latest allowed date of birth = today
  const pad = (n) => String(n).padStart(2, '0');
  const now = new Date();
  form.elements.dob.max = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;

  function clearAllErrors() {
    Object.keys(rules).forEach((name) => showError(name, ''));
    alertBox.classList.add('hidden');
    alertList.innerHTML = '';
    form.querySelectorAll('[data-touched]').forEach((el) => delete el.dataset.touched);
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    successBox.classList.add('hidden');

    const errors = Object.keys(rules)
      .map((name) => ({ name, message: validateField(name) }))
      .filter((r) => r.message);

    if (errors.length > 0) {
      alertList.innerHTML = '';
      errors.forEach(({ name, message }) => {
        const li = document.createElement('li');
        li.textContent = `${LABELS[name]}: ${message}`;
        alertList.appendChild(li);
      });
      alertBox.classList.remove('hidden');
      alertBox.scrollIntoView({ behavior: 'smooth', block: 'center' });
      // Move focus to the first invalid field
      const first = errors[0].name;
      const focusEl = first === 'gender' ? form.querySelector('input[name="gender"]') : form.elements[first];
      setTimeout(() => focusEl?.focus({ preventScroll: true }), 300);
      return;
    }

    // All valid: show a truthful message, then clear every field (nothing is sent)
    form.reset();
    clearAllErrors();
    successBox.classList.remove('hidden');
    successBox.scrollIntoView({ behavior: 'smooth', block: 'center' });
    successBox.focus({ preventScroll: true });
  });

  form.addEventListener('reset', () => {
    setTimeout(clearAllErrors, 0);
    successBox.classList.add('hidden');
  });
});
