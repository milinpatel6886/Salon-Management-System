/**
 * Shared utility helpers
 */

export const formatCurrency = (amount) =>
  new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', minimumFractionDigits: 0 }).format(amount);

export const formatDate = (dateStr) =>
  new Date(dateStr).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' });

export const categoryEmoji = { Hair: '💇‍♀️', Skin: '✨', Makeup: '💄', Nails: '💅', Massage: '🌿', Other: '🌸' };

export const truncate = (str, n = 80) =>
  str && str.length > n ? str.slice(0, n) + '…' : str;
