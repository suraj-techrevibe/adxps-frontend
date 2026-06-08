import { TaxCalulatorFormValues } from "@/schemas/tax-calculator-form";
import { convertStringToNumber } from "@workspace/utils/convert-string-to-number";

// $18,201 – $45,000 : 16%
// $45,001 – $135,000 : 30%
// $135,001 – $190,000 : 37%
// Over $190,000 : 45%

function calculateResidentTax(taxableIncome: number): number {
  if (taxableIncome <= 18200) {
    return 0;
  } else if (taxableIncome <= 45000) {
    return (taxableIncome - 18200) * 0.16;
  } else if (taxableIncome <= 135000) {
    return 4288 + (taxableIncome - 45000) * 0.3;
  } else if (taxableIncome <= 190000) {
    return 31288 + (taxableIncome - 135000) * 0.37;
  } else {
    return 51638 + (taxableIncome - 190000) * 0.45;
  }
}

function calculateTaxRefund(values: TaxCalulatorFormValues): number {
  const grossAnnualIncome = convertStringToNumber(values.grossAnnualIncome);
  const totalTaxWithheld = convertStringToNumber(values.totalTaxWithheld);
  const businessIncome = convertStringToNumber(values.businessIncome);
  const totalDeduction = convertStringToNumber(values.totalDeduction);
  const reportableEmployerSuperContribution = convertStringToNumber(
    values.reportableEmployerSuperContribution
  );
  const otherIncome = convertStringToNumber(values.otherIncome);
  const medicareExempt = values.medicareExempt ?? false;

  const totalIncome =
    grossAnnualIncome +
    businessIncome +
    otherIncome +
    reportableEmployerSuperContribution;
  const taxableIncome = Math.max(0, totalIncome - totalDeduction);

  const incomeTax = calculateResidentTax(taxableIncome);

  let medicareLevy = 0;
  if (!medicareExempt) {
    medicareLevy = taxableIncome * 0.02;
  }

  const totalTax = incomeTax + medicareLevy;
  const taxReturn = totalTaxWithheld - totalTax;
  return taxReturn;
}

export { calculateResidentTax, calculateTaxRefund };
