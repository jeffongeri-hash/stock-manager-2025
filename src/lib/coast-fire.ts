/** Coast FIRE formulas extracted unchanged from CoastFireTrackerWidget. */
export const fmtCoastMoney = (n: number) =>
  isFinite(n)
    ? n.toLocaleString('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 })
    : '—';

export function computeCoastFire({
  currentAge, retireAge, invested, monthly, annualSpend, swr, realReturn,
}: {
  currentAge: number; retireAge: number; invested: number; monthly: number; annualSpend: number; swr: number; realReturn: number;
}) {
  const years = Math.max(0, retireAge - currentAge);
  const r = realReturn / 100;
  const sw = swr / 100;
  const fireNumber = annualSpend / sw;
  const coastToday = fireNumber / Math.pow(1 + r, years);
  const projectedNoContrib = invested * Math.pow(1 + r, years);
  const annualContrib = monthly * 12;
  const projectedWithContrib =
    invested * Math.pow(1 + r, years) +
    (r > 0 ? annualContrib * ((Math.pow(1 + r, years) - 1) / r) : annualContrib * years);
  const pct = coastToday > 0 ? Math.min(100, (invested / coastToday) * 100) : 0;
  const gap = Math.max(0, coastToday - invested);

  let coastAge: number | null = null;
  let bal = invested;
  for (let i = 0; i <= years; i++) {
    const yearsLeft = years - i;
    const targetNow = fireNumber / Math.pow(1 + r, yearsLeft);
    if (bal >= targetNow && coastAge === null) coastAge = currentAge + i;
    bal = bal * (1 + r) + annualContrib;
  }

  const series: { age: number; value: number; target: number }[] = [];
  let runBal = invested;
  for (let i = 0; i <= years; i++) {
    series.push({
      age: currentAge + i,
      value: runBal,
      target: fireNumber / Math.pow(1 + r, years - i),
    });
    runBal = runBal * (1 + r) + annualContrib;
  }

  return { years, fireNumber, coastToday, projectedNoContrib, projectedWithContrib, pct, gap, coastAge, series };
}
