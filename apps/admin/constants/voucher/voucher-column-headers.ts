const voucherColumnHeaders = {
  id: "S.N",
  code: "Code",
  amount: "Amount",
  pointsUsed: "Used Coins",
  user: "User",
  status: "Status",
  expiresAt: "Expiration Date",
  createdAt: "Created At",
  updatedAt: "Last Updated",
};

export const voucherColumnHeaderMaps = new Map(
  Object.entries(voucherColumnHeaders)
);
