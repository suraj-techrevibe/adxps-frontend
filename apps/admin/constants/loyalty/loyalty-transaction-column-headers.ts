const loyaltyTransactionColumnHeaders = {
  id: "S.N",
  userId: "User Id",
  transactionType: "Type",
  points: "Points",
  source: "Source",
  referenceId: "Reference Id",
  expiresAt: "Expiration Date",
  createdAt: "Created At",
  updatedAt: "Last Updated",
};

export const loyaltyTransactionColumnHeaderMaps = new Map(
  Object.entries(loyaltyTransactionColumnHeaders)
);
