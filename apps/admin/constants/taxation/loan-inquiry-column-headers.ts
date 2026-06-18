const loanInquiryColumnHeaders = {
  id: "S.N",
  name: "Name",
  email: "Email",
  phone: "Phone",
  source: "Source",
  loanType: "Loan Type",
  loanAmount: "Loan Amount",
  workflow_status: "Status",
  createdAt: "Submitted At",
  updatedAt: "Last Updated",
};

export const loanInquiryColumnHeaderMaps = new Map(
  Object.entries(loanInquiryColumnHeaders)
);
