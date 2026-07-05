export function monthlyPayment(price, down, annualRate, termMonths) {
  const principal = Math.max(0, (Number(price) || 0) - (Number(down) || 0));
  const r = (Number(annualRate) || 0) / 100 / 12;
  const n = Number(termMonths) || 1;
  if (principal <= 0) return 0;
  if (r === 0) return principal / n;
  const m = (principal * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
  return m;
}