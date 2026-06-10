import { TaxCalulatorFormValues } from "@/schemas/tax-calculator-form";
import { convertStringToNumber } from "@workspace/utils/convert-string-to-number";

export interface TaxCalculationResult {
  grossEmploymentIncome: number;
  businessIncome: number;
  otherIncome: number;
  totalDeductions: number;
  taxableIncome: number;
  incomeTax: number;
  lito: number;
  otherOffsets: number;
  medicareLevy: number;
  totalTaxLiability: number;
  totalTaxWithheld: number;
  balance: number; // positive = refund, negative = owed
}

function calculateResidentTax(taxableIncome: number): number {
  if (taxableIncome <= 18200) {
    return 0;
  } else if (taxableIncome <= 45000) {
    return (taxableIncome - 18200) * 0.19;
  } else if (taxableIncome <= 120000) {
    return 5092 + (taxableIncome - 45000) * 0.325;
  } else if (taxableIncome <= 180000) {
    return 29467 + (taxableIncome - 120000) * 0.37;
  } else {
    return 51667 + (taxableIncome - 180000) * 0.45;
  }
}

function calculateLito(taxableIncome: number): number {
  if (taxableIncome <= 37500) {
    return 700;
  } else if (taxableIncome <= 45000) {
    return Math.max(0, 700 - (taxableIncome - 37500) * 0.05);
  } else if (taxableIncome <= 66667) {
    return Math.max(0, 325 - (taxableIncome - 45000) * 0.015);
  } else {
    return 0;
  }
}

function calculateMedicareLevy(taxableIncome: number, exempt: boolean): number {
  if (exempt) {
    return 0;
  }
  if (taxableIncome <= 26000) {
    return 0;
  } else if (taxableIncome <= 32500) {
    return (taxableIncome - 26000) * 0.1;
  } else {
    return taxableIncome * 0.02;
  }
}

function calculateTaxRefund(values: TaxCalulatorFormValues): TaxCalculationResult {
  const grossEmploymentIncome = convertStringToNumber(values.grossAnnualIncome);
  const businessIncome = convertStringToNumber(values.businessIncome);
  const otherIncome = convertStringToNumber(values.otherIncome);
  const totalTaxWithheld = convertStringToNumber(values.totalTaxWithheld);
  const totalDeductions = convertStringToNumber(values.totalDeduction);
  const otherOffsetsInput = convertStringToNumber(values.otherOffsets);
  const medicareExempt = values.medicareExempt ?? false;

  const totalIncome = grossEmploymentIncome + businessIncome + otherIncome;
  const taxableIncome = Math.max(0, totalIncome - totalDeductions);

  const incomeTax = calculateResidentTax(taxableIncome);
  const lito = calculateLito(taxableIncome);

  const appliedLito = Math.min(incomeTax, lito);
  const remainingTaxAfterLito = incomeTax - appliedLito;

  const appliedOtherOffsets = Math.min(remainingTaxAfterLito, otherOffsetsInput);
  const remainingTax = remainingTaxAfterLito - appliedOtherOffsets;

  const medicareLevy = calculateMedicareLevy(taxableIncome, medicareExempt);

  const totalTaxLiability = remainingTax + medicareLevy;
  const balance = totalTaxWithheld - totalTaxLiability;

  return {
    grossEmploymentIncome,
    businessIncome,
    otherIncome,
    totalDeductions,
    taxableIncome,
    incomeTax,
    lito: appliedLito,
    otherOffsets: appliedOtherOffsets,
    medicareLevy,
    totalTaxLiability,
    totalTaxWithheld,
    balance,
  };
}

export { calculateResidentTax, calculateLito, calculateMedicareLevy, calculateTaxRefund };
