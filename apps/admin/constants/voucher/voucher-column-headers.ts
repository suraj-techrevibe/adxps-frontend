const voucherColumnHeaders = {
  id: "S.N",
  code: "Code",
  amount: "Amount",
  pointsUsed: "Used Coins",
  userId: "User Id",
  status: "Status",
  expiresAt: "Expiration Date",
  createdAt: "Created At",
  updatedAt: "Last Updated",
};

export const voucherColumnHeaderMaps = new Map(
  Object.entries(voucherColumnHeaders)
);
