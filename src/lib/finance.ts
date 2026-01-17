export function calculateBurn(
  revenue: number,
  expenses: number
) {
  const burn = expenses - revenue;
  return burn > 0 ? burn : 0;
}

export function calculateRunway(
  cash: number,
  burn: number
) {
  if (burn === 0) return Infinity;
  return cash / burn;
}

export function getHealthStatus(runway: number) {
  if (runway < 2) return "CRITICAL";
  if (runway < 4) return "WARNING";
  return "SAFE";
}
