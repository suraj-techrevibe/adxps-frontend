type EventFaqItem = {
  id: string;
  question: string;
  answer: string;
};

export const eventFaqs: EventFaqItem[] = [
  {
    id: "1",
    question: "How can I book tickets for an event?",
    answer:
      "Simply browse through our events, select your preferred one and proceed to fill the ticket booking form.",
  },
  {
    id: "2",
    question: "Can I cancel or refund my ticket?",
    answer:
      "Refund and cancellation policies vary depending on the event organizer. Please check the event’s terms before booking.",
  },
  {
    id: "3",
    question: "Can I transfer my ticket to someone else?",
    answer:
      "Some event organizers allow ticket transfers, while others don’t. Please check the event policy before booking.",
  },
  {
    id: "4",
    question: "Do I need to carry an ID proof to the event?",
    answer:
      "Yes, for security reasons, some events may require you to carry a valid photo ID along with your ticket.",
  },
  {
    id: "5",
    question: "What happens if the event is postponed or canceled?",
    answer:
      "In case of postponement, your ticket remains valid for the new date. If the event is canceled, you will receive a full refund as per the organizer’s refund policy.",
  },
];
