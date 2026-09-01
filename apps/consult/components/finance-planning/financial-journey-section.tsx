import React from "react";

const Orange = "#F29120";
const DarkBlue = "#2A2A5A";
const Grey = "#666666";
const Red = "#E4513E";

const DocumentIcon = () => (
  <svg
    width="32"
    height="32"
    viewBox="0 0 24 24"
    fill="none"
    stroke={Orange}
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
    <polyline points="14 2 14 8 20 8" />
    <line x1="16" y1="13" x2="8" y2="13" />
    <line x1="16" y1="17" x2="8" y2="17" />
    <polyline points="10 9 9 9 8 9" />
  </svg>
);

const GraduationCapIcon = () => (
  <svg
    width="32"
    height="32"
    viewBox="0 0 24 24"
    fill="none"
    stroke={Orange}
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
    <path d="M6 12v5c3 3 9 3 12 0v-5" />
  </svg>
);

const MoneyNotesIcon = () => (
  <svg
    width="32"
    height="32"
    viewBox="0 0 24 24"
    fill="none"
    stroke={Orange}
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <rect x="2" y="6" width="20" height="12" rx="2" />
    <circle cx="12" cy="12" r="2" />
    <path d="M6 12h.01M18 12h.01" />
  </svg>
);

const LaptopWindowIcon = () => (
  <svg
    width="32"
    height="32"
    viewBox="0 0 24 24"
    fill="none"
    stroke={Orange}
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <rect x="3" y="4" width="18" height="12" rx="2" ry="2" />
    <line x1="2" y1="20" x2="22" y2="20" />
  </svg>
);

const Step = ({
  number,
  icon,
  title,
  description,
}: {
  number: number;
  icon: React.ReactNode;
  title: string;
  description: string;
}) => (
  <div className="flex flex-col items-center text-center flex-1 min-w-[250px]">
    <div
      className="relative z-10 bg-white p-6 rounded-2xl border-2"
      style={{ borderColor: Orange }}
    >
      {icon}
      <div
        className="absolute -top-3 -right-3 w-8 h-8 rounded-full flex items-center justify-center text-white font-bold text-sm"
        style={{ backgroundColor: Red }}
      >
        {number}
      </div>
    </div>

    <h3
      className="text-xl md:text-2xl font-bold mt-8 mb-3"
      style={{ color: DarkBlue }}
    >
      {title}
    </h3>
    <p
      className="text-base leading-relaxed max-w-[280px]"
      style={{ color: Grey }}
    >
      {description}
    </p>
  </div>
);

export default function FinancialJourneySection() {
  const steps = [
    {
      number: 1,
      icon: <DocumentIcon />,
      title: "Budget Assessment",
      description:
        "We review your total available funds, family support, and savings to map out a realistic study budget.",
    },
    {
      number: 2,
      icon: <GraduationCapIcon />,
      title: "Scholarship Matching",
      description:
        "We identify merit-based, need-based, and country-specific scholarships you are eligible to apply for.",
    },
    {
      number: 3,
      icon: <MoneyNotesIcon />,
      title: "Education Loan Guidance",
      description:
        "We guide you through bank loan options, documentation, and GIC/blocked account requirements for student visas.",
    },
    {
      number: 4,
      icon: <LaptopWindowIcon />,
      title: "Ongoing Cost Planning",
      description:
        "We advise on budgeting for living costs, tax file numbers, part-time work rights, and financial proof for visa applications.",
    },
  ];

  return (
    <section className="w-full bg-white py-20 font-sans">
      <div className="max-w-[80rem] mx-auto px-6">
        {/* Top Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div
            className="flex items-center gap-2 mb-4 uppercase tracking-widest text-sm font-semibold"
            style={{ color: Grey }}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect x="4" y="2" width="16" height="20" rx="2" ry="2"></rect>
              <line x1="8" y1="6" x2="16" y2="6"></line>
              <circle cx="9" cy="14" r="1"></circle>
              <circle cx="15" cy="14" r="1"></circle>
              <path d="M9 18h6"></path>
            </svg>
            <span>HOW WE HELP</span>
          </div>
          <h1
            className="text-4xl md:text-5xl font-bold"
            style={{ color: DarkBlue }}
          >
            Your Financial Journey, Simplified
          </h1>
        </div>

        {/* Steps Row */}
        <div className="flex flex-col md:flex-row items-start justify-center gap-10 md:gap-0">
          {steps.map((step, index) => (
            <React.Fragment key={step.number}>
              <Step
                number={step.number}
                icon={step.icon}
                title={step.title}
                description={step.description}
              />
              {index < steps.length - 1 && (
                <div className="hidden md:block flex-1 h-0.5 mt-[50px] bg-[#C4C4C4] mx-[-10px] z-0" />
              )}
            </React.Fragment>
          ))}
        </div>
      </div>
    </section>
  );
}
