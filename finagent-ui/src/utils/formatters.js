// Currency preference is stored client-side for now (stand-in for a real
// per-user setting from the backend). Defaults to INR.

const CURRENCY_KEY = 'finagent_currency';

const LOCALE_BY_CURRENCY = {
  INR: 'en-IN',
  USD: 'en-US',
  EUR: 'de-DE',
  GBP: 'en-GB',
};

export const CURRENCIES = ['INR', 'USD', 'EUR', 'GBP'];

export function getCurrency() {
  try {
    return localStorage.getItem(CURRENCY_KEY) || 'INR';
  } catch {
    return 'INR';
  }
}

export function setCurrency(code) {
  try {
    localStorage.setItem(CURRENCY_KEY, code);
  } catch {
    // ignore storage errors
  }
}

export function formatCurrency(value, currency = getCurrency()) {
  const locale = LOCALE_BY_CURRENCY[currency] || 'en-IN';
  return new Intl.NumberFormat(locale, { style: 'currency', currency }).format(value || 0);
}

export function formatDate(value) {
  return new Date(value).toLocaleDateString('en-IN', { month: 'short', day: 'numeric', year: 'numeric' });
}

export function formatPercent(value) {
  return `${Math.round(value)}%`;
}
