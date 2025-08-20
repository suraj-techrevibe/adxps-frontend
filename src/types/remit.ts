export type RemitCurrency = {
  id: string;
  code: string;
  rate: number;
  countryCode: string;
  fee: number;
  isBaseCurrency: boolean;
  isConversionRestricted: boolean;
  allowedTargetCurrencies: string[];
  createdAt: string;
  updatedAt: string;
};

export type RemitCurrencyCreatePayload = {
  code: string;
  rate: number;
  countryCode: string;
  fee: number;
  isBaseCurrency?: boolean;
  isConversionRestricted?: boolean;
  allowedTargetCurrencies?: string[];
};

export type RemitCurrencyUpdatePayload = {
  id: string;
  body: {
    code: string;
    rate: number;
    countryCode: string;
    fee: number;
    isBaseCurrency?: boolean;
    isConversionRestricted?: boolean;
    allowedTargetCurrencies?: string[];
  };
};
