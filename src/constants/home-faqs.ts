export type HomeFaqItem = {
  id: string;
  question: string;
  answer: string;
};

export const homeFaqs: HomeFaqItem[] = [
  {
    id: "1",
    question: "How do I get started with your services?",
    answer:
      "You can reach out to us via phone, email, or visit our office. Our team will assess your needs and recommend the best service options.",
  },
  {
    id: "2",
    question: "Are your services available online?",
    answer:
      "Yes! Many of our services, including consultancy, travel bookings, IT support, and tax filing, can be accessed remotely. We use digital tools to ensure convenience and efficiency, no matter where you're located.",
  },
  {
    id: "3",
    question: "Do you offer packages or discounts for combined services?",
    answer:
      "Yes, we offer customized packages and discounted rates for clients who use multiple services. Contact us for a personalized quote.",
  },
  {
    id: "4",
    question: "What are your service charges?",
    answer:
      "Our pricing varies depending on the service. Some consultations (like initial study/work abroad advice) are free, while others have a fixed or project-based fee. For remittance, we charge a small service fee depending on the amount and destination. Contact us for a transparent, no-obligation quote.",
  },
  {
    id: "5",
    question: "How do I stay updated about your offers and new services?",
    answer:
      "You can follow us on social media, subscribe to our newsletter, or visit our website for the latest updates. We regularly share news, promotions, updates, and special discounts for our valued clients.",
  },
];
