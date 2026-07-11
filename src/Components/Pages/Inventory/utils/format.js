// ===================== GENERIC UTILITIES =====================
// Small, dependency-free helpers used across the whole app.

export function rand(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

export function pick(arr) {
  return arr[rand(0, arr.length - 1)];
}

export function pad(n, len) {
  return String(n).padStart(len, '0');
}

export function uid(prefix, n, len = 4) {
  return `${prefix}-${pad(n, len)}`;
}

export function seedShuffle(arr) {
  return arr.slice().sort(() => Math.random() - 0.5);
}

export function addDays(date, n) {
  const r = new Date(date);
  r.setDate(r.getDate() + n);
  return r;
}

export function daysBetween(a, b) {
  return Math.round((b - a) / (1000 * 60 * 60 * 24));
}

export function fmtDate(d) {
  if (!d) return '—';
  return new Date(d).toLocaleDateString('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

export function money(n) {
  return '₹' + Number(n || 0).toLocaleString('en-IN', { maximumFractionDigits: 0 });
}

// Reference "today" for the whole prototype so relative dates
// (expiry, ageing, etc.) stay stable within a session.
export const TODAY = new Date();

// Maps every status string used across the app to a badge tone.
export const STATUS_MAP = {
  Active: 'success', Approved: 'success', Completed: 'success', Received: 'success', Accepted: 'success',
  Paid: 'success', Fulfilled: 'success', Released: 'success', 'Variance Approved': 'success', 'In Stock': 'success',
  Closed: 'neutral', Draft: 'neutral', Inactive: 'neutral', 'Non-Formulary': 'neutral', OK: 'neutral', Scheduled: 'neutral',
  'Pending Approval': 'warning', 'Pending QC': 'warning', Pending: 'warning', 'Partially Received': 'warning', 'Partially Accepted': 'warning',
  'Partially Paid': 'warning', 'Partially Fulfilled': 'warning', 'Under Review': 'warning', 'In Progress': 'warning', Restricted: 'warning',
  'On Hold': 'warning', 'Sent to Supplier': 'info', Sent: 'info', Included: 'info', 'Credit Note Received': 'info',
  Rejected: 'critical', Cancelled: 'critical', Expired: 'critical', Quarantined: 'critical', Recalled: 'critical',
  Disposed: 'critical', Unpaid: 'critical', Discontinued: 'critical', Damaged: 'critical',
  'Converted to PO': 'primary', 'Approved - Restocked': 'success', 'Approved - Disposed': 'neutral',
};

export function toneForStatus(status) {
  return STATUS_MAP[status] || 'neutral';
}
