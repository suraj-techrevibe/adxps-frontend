export type ConsultFaqItem = {
  id: string;
  question: string;
  answer: string;
};

export const consultFaqs: ConsultFaqItem[] = [
  {
    id: "1",
    question: "What services do you offer?",
    answer:
      "We offer a wide range of services including university and college admissions, education and migration counselling, Professional Year programs, and PTE preparation. We also assist with student and work visas, as well as health cover.",
  },
  {
    id: "2",
    question: "How much do your consultancy services cost?",
    answer:
      "Many of our services, including education counselling, are offered free of charge. Costs may apply for visa processing, test prep classes, or specific documentation support. We'll always be transparent about any fees involved.",
  },
  {
    id: "3",
    question: "What are our work process?",
    answer:
      "With our strong network and social media presence, we effectively connect with students, sharing updates on education and migration. We organize seminars and meet programs with educational providers, facilitating valuable connections.",
  },
  {
    id: "4",
    question: "Can you help me choose the right university or course?",
    answer:
      "Absolutely. Our education counsellors work closely with you to understand your goals, interests, and budget to recommend the best-suited universities and courses in Australia or other countries.",
  },
  {
    id: "5",
    question: "Do you provide PTE preparation classes?",
    answer:
      "Yes, we offer tailored PTE preparation classes with expert trainers to help you improve your scores and meet visa or admission requirements.",
  },
];
