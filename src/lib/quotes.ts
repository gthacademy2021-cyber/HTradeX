const quotes = [
  "Protect the downside first. The upside takes care of itself when the process holds.",
  "A journal shows what you actually did, not what you remember doing.",
  "Size for the loss you can absorb, not the win you are hoping for.",
  "Review the losses before you celebrate the wins.",
  "Consistency is a habit you build one logged trade at a time.",
];

/** Stable quote for each calendar day, so it does not change on every refresh. */
export function quoteForDate(isoDate: string) {
  const [y, m, d] = isoDate.split("-").map(Number);
  const dayNumber = Math.floor(Date.UTC(y, m - 1, d) / 86_400_000);
  return quotes[((dayNumber % quotes.length) + quotes.length) % quotes.length];
}
