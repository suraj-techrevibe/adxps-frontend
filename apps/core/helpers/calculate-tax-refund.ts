import { convertStringToNumber } from "@workspace/utils/convert-string-to-number";

export interface TaxCalculationResult {
  grossEmploymentIncome: number;
  businessIncome: number;
  otherIncome: number;
  totalDeductions: number;
  taxableIncome: number;
  incomeTax: number;
  lito: number;
  medicareLevy: number;
  totalTaxLiability: number;
  totalTaxWithheld: number;
  net: number;
  balance: number;
  effectiveRate: number;
}

function calcBracketTax(income: number, isResident: boolean): number {
  if (isResident) {
    if (income <= 18200) return 0;
    if (income <= 45000) return (income - 18200) * 0.19;
    if (income <= 135000) return 5092 + (income - 45000) * 0.325;
    if (income <= 190000) return 34342 + (income - 135000) * 0.37;
    return 54792 + (income - 190000) * 0.45;
  }
  if (income <= 135000) return income * 0.325;
  if (income <= 190000) return 43875 + (income - 135000) * 0.37;
  return 64225 + (income - 190000) * 0.45;
}

function calcLITO(income: number, isResident: boolean): number {
  if (!isResident) return 0;
  if (income <= 37500) return 700;
  if (income <= 45000) return Math.max(0, 700 - (income - 37500) * 0.05);
  if (income <= 66667) return Math.max(0, 325 - (income - 45000) * 0.015);
  return 0;
}

function calcMedicareLevy(
  income: number,
  medicareStatus: string,
  isResident: boolean
): number {
  if (!isResident || medicareStatus === "full_exempt") return 0;
  if (income <= 26000) return 0;
  if (income <= 32500) return (income - 26000) * 0.1;
  return income * 0.02;
}

export function calculateTaxRefund(values: {
  grossAnnualIncome: string;
  totalTaxWithheld: string;
  residency: string;
  medicareStatus: string;
  businessIncome: string;
  totalDeduction: string;
  otherIncome: string;
  otherOffsets: string;
}): TaxCalculationResult {
  const grossEmploymentIncome = convertStringToNumber(values.grossAnnualIncome);
  const businessIncome = convertStringToNumber(values.businessIncome);
  const otherIncome = convertStringToNumber(values.otherIncome);
  const totalTaxWithheld = convertStringToNumber(values.totalTaxWithheld);
  const totalDeductions = convertStringToNumber(values.totalDeduction);
  const isResident = values.residency === "resident";

  const totalIncome = grossEmploymentIncome + businessIncome + otherIncome;
  const taxableIncome = Math.max(0, totalIncome - totalDeductions);

  const incomeTax = calcBracketTax(taxableIncome, isResident);
  const lito = calcLITO(taxableIncome, isResident);
  const appliedLito = Math.min(incomeTax, lito);
  const taxAfterLito = incomeTax - appliedLito;

  const medicareLevy = calcMedicareLevy(taxableIncome, values.medicareStatus, isResident);

  const totalTaxLiability = taxAfterLito + medicareLevy;
  const balance = totalTaxWithheld - totalTaxLiability;
  const net = taxableIncome - totalTaxLiability;
  const effectiveRate = taxableIncome > 0 ? (totalTaxLiability / taxableIncome) * 100 : 0;

  return {
    grossEmploymentIncome,
    businessIncome,
    otherIncome,
    totalDeductions,
    taxableIncome,
    incomeTax,
    lito: appliedLito,
    medicareLevy,
    totalTaxLiability,
    totalTaxWithheld,
    net,
    balance,
    effectiveRate,
  };
}
