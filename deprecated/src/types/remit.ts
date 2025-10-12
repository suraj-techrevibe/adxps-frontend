export type RemitCurrency = {
  id: string;
  code: string;
  rate: number;
  countryCode: string;
  isBaseCurrency: boolean;
  isConversionRestricted: boolean;
  allowedTargetCurrencies: string[];
  conversionFees: Record<string, number>;
  createdAt: string;
  updatedAt: string;
};

export type RemitCurrencyCreatePayload = {
  code: string;
  rate: number;
  countryCode: string;
  isBaseCurrency?: boolean;
  isConversionRestricted?: boolean;
  allowedTargetCurrencies?: string[];
  conversionFees: Record<string, number>;
};

export type RemitCurrencyUpdatePayload = {
  id: string;
  body: RemitCurrencyCreatePayload;
};
