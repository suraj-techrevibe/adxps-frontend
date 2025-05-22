type TaxReturnWhy = {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
};

export const taxReturnWhys: TaxReturnWhy[] = [
  {
    id: "1",
    title: "Maximized Refunds",
    description:
      "We go beyond basic filing to uncover every deduction and credit you're entitled to. Our thorough review process is designed to help you keep more of what you’ve earned.",
    imageUrl: "/images/tax-return/why-ad-tax/funds.svg",
  },
  {
    id: "2",
    title: "Personalized Support",
    description:
      "Get the help you need, when you need it. Our friendly and knowledgeable team offers one-on-one support to answer your questions and guide you through your tax return.",
    imageUrl: "/images/tax-return/why-ad-tax/support.svg",
  },
  {
    id: "3",
    title: "Secure & Confidential",
    description:
      "Your personal and financial information is treated with the highest level of care and confidentiality. We follow strict privacy standards to ensure your data is always handled responsibly.",
    imageUrl: "/images/tax-return/why-ad-tax/privacy.svg",
  },
];
