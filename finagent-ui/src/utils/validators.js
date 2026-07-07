const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateEmail(value) {
  if (!value?.trim()) return 'Email address is required';
  if (!EMAIL_RE.test(value)) return 'Enter a valid email address';
  return '';
}

export function validatePassword(value, { minLength = 6 } = {}) {
  if (!value) return 'Password is required';
  if (value.length < minLength) return `Password must be at least ${minLength} characters`;
  return '';
}

export function validateName(value) {
  if (!value?.trim()) return 'Full name is required';
  if (value.trim().length < 2) return 'Enter your full name';
  return '';
}

export function validateConfirmPassword(password, confirm) {
  if (!confirm) return 'Please confirm your password';
  if (password !== confirm) return 'Passwords do not match';
  return '';
}
