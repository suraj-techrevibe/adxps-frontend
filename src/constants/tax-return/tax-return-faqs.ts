export type TaxReturnFaqItem = {
  id: string;
  question: string;
  answer: string;
};

export const taxReturnFaqs: TaxReturnFaqItem[] = [
  {
    id: "1",
    question: "Who can use your tax-return service?",
    answer:
      "Our services are available for individuals, freelancers, small business owners, and anyone who needs help filing their taxes. Whether your tax situation is simple or complex, we’re here to assist.",
  },
  {
    id: "2",
    question: "How much do your services cost?",
    answer:
      "Pricing depends on the complexity of your tax return. We offer transparent, upfront pricing with no hidden fees—contact us for a free consultation or quote..",
  },
  {
    id: "3",
    question: "What documents do I need to get started?",
    answer:
      "You’ll typically need identification, income statements (like W-2 or 1099 forms), and any documents related to deductions or credits (like expenses, tuition, or mortgage interest). We’ll provide a checklist to make it easy.",
  },
  {
    id: "4",
    question: "How long does it take to process my tax return?",
    answer:
      "Most returns are completed within 2–5 business days after receiving all necessary documents. Complex cases may take slightly longer, but we’ll keep you updated every step of the way.",
  },
  {
    id: "5",
    question: "Is my personal information safe with you?",
    answer:
      "Yes, your information is handled with strict confidentiality. We follow professional standards to protect your privacy and ensure your data is only used for preparing your return.",
  },
];
