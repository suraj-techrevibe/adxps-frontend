export interface TuitionRow {
  id: string;
  qualification: string;
  duration: string;
  tuition: string;
}

export const tuitionByQualification: TuitionRow[] = [
  {
    id: "1",
    qualification: "Certificate III / IV",
    duration: "6–12 Months",
    tuition: "$5,000 – $12,000 AUD",
  },
  {
    id: "2",
    qualification: "Diploma / Advanced Diploma",
    duration: "1–2 Years",
    tuition: "$8,000 – $20,000 AUD",
  },
  {
    id: "3",
    qualification: "Bachelor's Degree",
    duration: "3–4 Years",
    tuition: "$20,000 – $45,000 AUD",
  },
  {
    id: "4",
    qualification: "Master's Degree",
    duration: "1–2 Years",
    tuition: "$22,000 – $50,000 AUD",
  },
];
