// src/lib/format.js
export const eur = (n) =>
  new Intl.NumberFormat('fr-FR', {
    style: 'currency',
    currency: 'EUR',
    maximumFractionDigits: 2,
  }).format(n ?? 0);

export const eur0 = (n) =>
  new Intl.NumberFormat('fr-FR', {
    style: 'currency',
    currency: 'EUR',
    maximumFractionDigits: 0,
  }).format(n ?? 0);

export const pct = (n) => `${String(n ?? 0).replace('.', ',')} %`;

export const int = (n) =>
  new Intl.NumberFormat('fr-FR').format(n ?? 0);
