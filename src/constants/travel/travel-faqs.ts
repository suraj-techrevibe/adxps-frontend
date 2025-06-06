export type TravelFaqItem = {
  id: string;
  question: string;
  answer: string;
};

export const travelFaqs: TravelFaqItem[] = [
  {
    id: "1",
    question: "How do I book a flight through your website?",
    answer:
      "Simply fill out our online booking request form with your travel details. Our expert agents will review your request and contact you with the best flight options.",
  },
  {
    id: "2",
    question: "How will I receive my flight ticket?",
    answer:
      "After you confirm your booking with our agent, we will issue your flight ticket and email it to you along with your itinerary.",
  },
  {
    id: "3",
    question: "How do I request a travel package?",
    answer:
      "Browse our sample packages or describe your desired destination and preferences in our booking form. Our team will customize a package for you and follow up with options and pricing.",
  },
  {
    id: "4",
    question: "Do I need to create an account to book?",
    answer:
      "No account is needed. Just fill out our form — one of our travel experts will contact you directly to finalize your booking.",
  },
  {
    id: "5",
    question: "When do I make payment?",
    answer:
      "Payment is made only after you approve the travel options we send you. We will provide payment instructions once your booking is confirmed.",
  },
];
