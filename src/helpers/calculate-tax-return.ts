import { TaxCalulatorFormValues } from "@/schemas/tax-return-schema";

// $18,201 – $45,000 : 16%
// $45,001 – $135,000 : 30%
// $135,001 – $190,000 : 37%
// Over $190,000 : 45%

function parseNumber(value: string): number {
  const parsed = parseFloat(value);
  return isNaN(parsed) ? 0 : parsed;
}

export function calculateTaxReturn(values: TaxCalulatorFormValues): number {
  const grossAnnualIncome = parseNumber(values.grossAnnualIncome);
  const totalTaxWithheld = parseNumber(values.totalTaxWithheld);
  const businessIncome = parseNumber(values.businessIncome);
  const totalDeduction = parseNumber(values.totalDeduction);
  const reportableEmployerSuperContribution = parseNumber(
    values.reportableEmployerSuperContribution
  );
  const otherIncome = parseNumber(values.otherIncome);

  let tax = 0;
  const totalIncome =
    grossAnnualIncome +
    businessIncome +
    otherIncome +
    reportableEmployerSuperContribution;
  const taxableIncome = Math.max(0, totalIncome - totalDeduction);

  if (taxableIncome <= 18200) {
    tax = 0;
  } else if (taxableIncome <= 45000) {
    tax = (taxableIncome - 18200) * 0.16;
  } else if (taxableIncome <= 135000) {
    tax = 4288 + (taxableIncome - 45000) * 0.3;
  } else if (taxableIncome <= 190000) {
    tax = 31288 + (taxableIncome - 135000) * 0.37;
  } else {
    tax = 51638 + (taxableIncome - 190000) * 0.45;
  }

  const taxReturn = totalTaxWithheld - tax;
  return taxReturn;
}
