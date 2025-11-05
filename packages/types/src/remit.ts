export type CurrencyConversion = {
  target: string;
  rate: number;
  fee: number;
  defaultAmount: number;
  isDefault: boolean;
};

export type RemitCurrency = {
  id: string;
  code: string;
  country: string;
  isConversionAllowed: boolean;
  conversions: CurrencyConversion[];
  isDefault: boolean;
  createdAt: string;
  updatedAt: string;
};

export type RemitCurrencyCreatePayload = {
  code: string;
  country: string;
  isDefault?: boolean;
  isConversionAllowed?: boolean;
  conversions?: CurrencyConversion[];
};

export type RemitCurrencyUpdatePayload = {
  id: string;
  body: RemitCurrencyCreatePayload;
};
