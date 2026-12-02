export function pesosToCents(pesos) {
  return Math.round(Number(pesos) * 100);
}

export function centsToPesos(cents) {
  return Number((Number(cents) / 100).toFixed(2));
}

export function calculateMarginPercent(revenueCents, costCents) {
  if (!revenueCents || revenueCents <= 0) {
    return 0;
  }
  const profit = revenueCents - costCents;
  return Number(((profit / revenueCents) * 100).toFixed(1));
}