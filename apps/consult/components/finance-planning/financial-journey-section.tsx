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
    className="h-7 w-7 sm:h-8 sm:w-8"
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
    className="h-7 w-7 sm:h-8 sm:w-8"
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
    className="h-7 w-7 sm:h-8 sm:w-8"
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
    className="h-7 w-7 sm:h-8 sm:w-8"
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
  <div className="flex min-w-0 flex-1 flex-col items-center text-center">
    <div
      className="relative z-10 rounded-2xl border-2 p-5 sm:p-6"
      style={{ borderColor: Orange }}
    >
      {icon}

      <div
        className="absolute -right-3 -top-3 flex h-7 w-7 items-center justify-center rounded-full text-[12px] font-bold text-white sm:h-8 sm:w-8 sm:text-sm"
        style={{ backgroundColor: Red }}
      >
        {number}
      </div>
    </div>

    <h3
      className="mb-2 mt-6 text-[18px] font-bold leading-tight sm:mb-3 sm:mt-7 sm:text-xl lg:mt-8 lg:text-2xl"
      style={{ color: DarkBlue }}
    >
      {title}
    </h3>

    <p
      className="max-w-[280px] text-[14px] leading-6 sm:text-[15px] sm:leading-7 lg:text-base lg:leading-relaxed"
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
    <section className="w-full py-12 font-sans sm:py-16 lg:py-20">
      <div className="mx-auto w-full max-w-[80rem] px-4 sm:px-6 md:px-8 lg:px-6">
        <div className="mb-10 flex flex-col items-center text-center sm:mb-12 lg:mb-16">
          <div
            className="mb-3 flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.14em] sm:mb-4 sm:text-sm sm:tracking-widest"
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
              className="h-[18px] w-[18px] shrink-0 sm:h-5 sm:w-5"
            >
              <rect x="4" y="2" width="16" height="20" rx="2" ry="2" />
              <line x1="8" y1="6" x2="16" y2="6" />
              <circle cx="9" cy="14" r="1" />
              <circle cx="15" cy="14" r="1" />
              <path d="M9 18h6" />
            </svg>

            <span>HOW WE HELP</span>
          </div>

          <h1
            className="max-w-4xl text-[30px] font-bold leading-[1.12] sm:text-[36px] md:text-[42px] lg:text-5xl"
            style={{ color: DarkBlue }}
          >
            Your Financial Journey, Simplified
          </h1>
        </div>

        <div className="grid grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-2 sm:gap-y-12 lg:hidden">
          {steps.map((step) => (
            <Step
              key={step.number}
              number={step.number}
              icon={step.icon}
              title={step.title}
              description={step.description}
            />
          ))}
        </div>

        <div className="hidden items-start justify-center lg:flex">
          {steps.map((step, index) => (
            <React.Fragment key={step.number}>
              <Step
                number={step.number}
                icon={step.icon}
                title={step.title}
                description={step.description}
              />

              {index < steps.length - 1 && (
                <div className="z-0 mx-[-10px] mt-[50px] h-0.5 min-w-[20px] flex-1 bg-[#C4C4C4]" />
              )}
            </React.Fragment>
          ))}
        </div>
      </div>
    </section>
  );
}