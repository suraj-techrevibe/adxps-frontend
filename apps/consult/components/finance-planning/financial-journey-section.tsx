import React from "react";
import Image from "next/image";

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
    className="h-6 w-6 transition-all duration-300 group-hover:scale-110 min-[390px]:h-7 min-[390px]:w-7 sm:h-8 sm:w-8"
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
    className="h-6 w-6 transition-all duration-300 group-hover:scale-110 min-[390px]:h-7 min-[390px]:w-7 sm:h-8 sm:w-8"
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
    className="h-6 w-6 transition-all duration-300 group-hover:scale-110 min-[390px]:h-7 min-[390px]:w-7 sm:h-8 sm:w-8"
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
    className="h-6 w-6 transition-all duration-300 group-hover:scale-110 min-[390px]:h-7 min-[390px]:w-7 sm:h-8 sm:w-8"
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
  desktop = false,
}: {
  number: number;
  icon: React.ReactNode;
  title: string;
  description: string;
  desktop?: boolean;
}) => (
  <div
    className={
      desktop
        ? "group relative flex min-w-0 flex-1 flex-col items-center text-center transition-all duration-300 ease-out hover:-translate-y-1"
        : "group relative flex h-full min-w-0 flex-col items-center overflow-visible rounded-[16px] bg-white px-3 py-5 text-center shadow-[0_8px_24px_-14px_rgba(42,42,90,0.22)] transition-all duration-300 ease-out hover:-translate-y-1 hover:border-[#F29120]/30 hover:shadow-[0_18px_38px_-12px_rgba(42,42,90,0.25)] min-[390px]:px-4 min-[390px]:py-6 sm:rounded-[20px] sm:px-5 sm:py-7 md:px-6"
    }
  >
    <div className="relative">
      <div className="pointer-events-none absolute inset-0 rounded-[18px] bg-[#F29120]/0 blur-xl transition-all duration-300 group-hover:scale-[1.4] group-hover:bg-[#F29120]/15" />

      <div
        className={
          desktop
            ? "relative z-10 rounded-2xl border-2 p-6 shadow-[0_6px_16px_rgba(42,42,90,0.05)] transition-all duration-300 ease-out group-hover:-translate-y-1 group-hover:rotate-[-2deg] group-hover:scale-[1.06] group-hover:bg-[#fff8ee] group-hover:shadow-[0_12px_26px_rgba(242,145,32,0.18)]"
            : "relative z-10 rounded-[14px] border-2 p-4 shadow-[0_5px_14px_rgba(42,42,90,0.04)] transition-all duration-300 ease-out group-hover:-translate-y-1 group-hover:rotate-[-2deg] group-hover:scale-[1.06] group-hover:bg-[#fff8ee] group-hover:shadow-[0_10px_22px_rgba(242,145,32,0.18)] min-[390px]:p-[18px] sm:rounded-2xl sm:p-5 md:p-6"
        }
        style={{ borderColor: Orange }}
      >
        {icon}

        <div
          className={`absolute flex items-center justify-center rounded-full font-bold text-white shadow-md transition-all duration-300 ease-out group-hover:scale-110 group-hover:bg-[#ff5947] group-hover:shadow-[0_5px_14px_rgba(228,81,62,0.35)] ${
            desktop
              ? "-right-3 -top-3 h-8 w-8 text-sm group-hover:-right-3.5 group-hover:-top-3.5"
              : "-right-2.5 -top-2.5 h-6 w-6 text-[10px] group-hover:-right-3 group-hover:-top-3 min-[390px]:h-7 min-[390px]:w-7 min-[390px]:text-[11px] sm:-right-3 sm:-top-3 sm:h-8 sm:w-8 sm:text-sm"
          }`}
          style={{ backgroundColor: Red }}
        >
          {number}
        </div>
      </div>
    </div>

    <h3
      className={
        desktop
          ? "mb-0 mt-8 text-2xl font-bold leading-tight transition-colors duration-300 group-hover:text-[#d97808]"
          : "mt-4 break-words text-[14px] font-bold leading-[1.3] transition-colors duration-300 group-hover:text-[#d97808] min-[390px]:text-[15px] sm:mt-5 sm:text-[18px] md:text-[20px]"
      }
      style={{ color: DarkBlue }}
    >
      {title}
    </h3>

    <span
      className={
        desktop
          ? "mt-3 block h-[3px] w-0 rounded-full bg-[#F29120] transition-all duration-300 ease-out group-hover:w-12"
          : "mt-2 block h-[3px] w-0 rounded-full bg-[#F29120] transition-all duration-300 ease-out group-hover:w-10"
      }
    />

    <p
      className={
        desktop
          ? "mt-3 max-w-[280px] text-base leading-relaxed transition-colors duration-300 group-hover:text-[#514d5d]"
          : "mt-2 w-full max-w-[280px] break-words text-[10.5px] leading-[1.55] transition-colors duration-300 group-hover:text-[#514d5d] min-[390px]:text-[11px] sm:text-[12.5px] sm:leading-5 md:max-w-[320px] md:text-[14px] md:leading-6"
      }
      style={{ color: Grey }}
    >
      {description}
    </p>

    {!desktop && (
      <div className="pointer-events-none absolute -bottom-2 left-1/2 h-3 w-[70%] -translate-x-1/2 rounded-full bg-[#F29120]/0 blur-xl transition-all duration-300 group-hover:bg-[#F29120]/10" />
    )}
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
    <section className="w-full pb-8 pt-0 font-sans sm:pb-10 md:pb-12 xl:pb-8">
      <div className="mx-auto w-full max-w-[80rem] px-3 min-[390px]:px-4 sm:px-6 md:px-8 lg:px-10 xl:px-6">
        <div className="mb-8 flex flex-col items-center text-center min-[390px]:mb-9 sm:mb-10 md:mb-12 xl:mb-16">
          <div
            className="mb-3 flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.13em] min-[390px]:text-[11px] sm:mb-4 sm:text-[13px] sm:tracking-widest"
            style={{ color: Grey }}
          >
            <Image
              src="/images/rpl-simple-steps-icon.png"
              alt=""
              width={20}
              height={20}
              className="h-[17px] w-[17px] shrink-0 object-contain min-[390px]:h-[18px] min-[390px]:w-[18px] sm:h-5 sm:w-5"
            />

            <span>HOW WE HELP</span>
          </div>

          <h1
            className="max-w-4xl text-[28px] font-bold leading-[1.1] min-[390px]:text-[30px] sm:text-[36px] md:text-[42px] xl:text-5xl"
            style={{ color: DarkBlue }}
          >
            Your Financial Journey, Simplified
          </h1>
        </div>

        <div className="grid grid-cols-1 gap-3 min-[360px]:grid-cols-2 min-[390px]:gap-4 sm:gap-5 md:gap-6 xl:hidden">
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

        <div className="hidden items-start justify-center xl:flex">
          {steps.map((step, index) => (
            <React.Fragment key={step.number}>
              <Step
                number={step.number}
                icon={step.icon}
                title={step.title}
                description={step.description}
                desktop
              />

              {index < steps.length - 1 && (
                <div className="group/line z-0 mx-[-10px] mt-[50px] min-w-[20px] flex-1">
                  <div className="relative h-0.5 w-full overflow-hidden bg-[#C4C4C4]">
                    <div className="absolute inset-y-0 left-0 w-0 bg-[#F29120] transition-all duration-500 ease-out group-hover/line:w-full" />
                  </div>
                </div>
              )}
            </React.Fragment>
          ))}
        </div>
      </div>
    </section>
  );
}