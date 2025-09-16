export function monthlyPayment(principal, annualRatePct, years) {
  const n = years * 12;
  const r = (annualRatePct / 100) / 12;
  if (principal <= 0) return 0;
  if (r === 0) return principal / n;
  return (principal * r) / (1 - Math.pow(1 + r, -n));
}

export function monthlyInsurance(principal, annualInsurancePct) {
  const rAss = (annualInsurancePct / 100) / 12;
  return principal * rAss;
}

export function requiredIncome(monthlyOutflow, dti = 0.35) {
  if (!dti) return 0;
  return monthlyOutflow / dti;
}
