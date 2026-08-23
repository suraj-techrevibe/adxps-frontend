import React from "react";

const steps = [
  {
    id: "01",
    title: "Book a consultation",
    description:
      "We review your background, course or occupation, and current visa status.",
    color: "#2b2768",
  },
  {
    id: "02",
    title: "Eligibility & document check",
    description:
      "We confirm which visa or pathway fits and list exactly what evidence you need.",
    color: "#ff9418",
  },
  {
    id: "03",
    title: "Education Services",
    description:
      "We help you choose and enrol in Australian universities.",
    color: "#5b4df4",
  },
  {
    id: "04",
    title: "Education Services",
    description:
      "We help you choose and enrol in Australian universities.",
    color: "#ff9418",
  },
];

export function HowItWorksSection() {
  return (
    <section
      id="how-it-works"
      className="relative w-full overflow-hidden bg-[linear-gradient(180deg,#17115e_0%,#17115e_72%,#fff7e9_72%,#fff7e9_100%)] px-5 pb-10 pt-14 md:px-8 lg:px-10"
    >
      <div
        className="relative mx-auto hidden w-full max-w-[1532px] overflow-hidden rounded-[42px] lg:block"
        style={{ aspectRatio: "1532 / 678" }}
      >
        <svg
          viewBox="0 0 1532 678"
          preserveAspectRatio="xMidYMid meet"
          className="h-full w-full"
          aria-label="How it works"
        >
          <defs>
            <linearGradient
              id="panelGradient"
              x1="0"
              y1="0"
              x2="0"
              y2="678"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#a4a4a3" />
              <stop offset="100%" stopColor="#969695" />
            </linearGradient>

            <linearGradient
              id="step4Gradient"
              x1="1300"
              y1="290"
              x2="1160"
              y2="570"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#ff9418" />
              <stop offset="78%" stopColor="#ff9418" />
              <stop offset="100%" stopColor="#5b4df4" />
            </linearGradient>
          </defs>

          <rect
            x="0"
            y="0"
            width="1532"
            height="678"
            rx="42"
            fill="url(#panelGradient)"
          />

          <rect
            x="0"
            y="0"
            width="1532"
            height="678"
            rx="42"
            fill="white"
            opacity="0.025"
          />

          <rect
            x="260"
            y="48"
            width="1010"
            height="205"
            rx="38"
            fill="white"
            opacity="0.065"
            stroke="white"
            strokeOpacity="0.09"
          />

          <g
            fill="none"
            stroke="#302c6c"
            strokeWidth="1"
            opacity="0.085"
          >
            {Array.from({ length: 18 }).map((_, index) => (
              <path
                key={`left-${index}`}
                d={`M-100 ${150 + index * 11}
                  C190 ${82 + index * 8}
                  500 ${150 + index * 9}
                  1010 ${405 + index * 5}`}
              />
            ))}
          </g>

          <g
            fill="none"
            stroke="#302c6c"
            strokeWidth="1"
            opacity="0.085"
          >
            {Array.from({ length: 16 }).map((_, index) => (
              <path
                key={`right-${index}`}
                d={`M1070 ${-35 + index * 13}
                  C1195 ${70 + index * 8}
                  1360 ${220 + index * 9}
                  1590 ${440 + index * 8}`}
              />
            ))}
          </g>

          <g
            transform="translate(676 65)"
            fill="none"
            stroke="#2b2768"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <rect x="5" y="6" width="19" height="17" rx="2" />
            <rect x="0" y="2" width="19" height="17" rx="2" />
          </g>

          <text
            x="722"
            y="87"
            fontFamily="inherit"
            fontSize="16"
            fontWeight="500"
            letterSpacing="4"
            fill="#2b2768"
          >
            HOW IT WORKS
          </text>

          <text
            x="766"
            y="146"
            textAnchor="middle"
            fontFamily="inherit"
            fontSize="44"
            fontWeight="700"
            fill="#2b2768"
          >
            Four steps from first conversation to a lodged
          </text>

          <text
            x="766"
            y="201"
            textAnchor="middle"
            fontFamily="inherit"
            fontSize="44"
            fontWeight="700"
            fill="#2b2768"
          >
            application
          </text>

          <path
            d="
              M421 260
              C354 226 250 219 184 266
              C117 314 105 418 145 493
              C183 565 272 595 345 555
              C405 522 445 468 448 412
            "
            fill="none"
            stroke="#2b2768"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          <circle cx="421" cy="260" r="11" fill="#2b2768" />

          <path
            d="
              M458 324
              C523 280 610 260 688 267
              C724 270 756 279 783 294
            "
            fill="none"
            stroke="#ff9418"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          <circle cx="783" cy="294" r="11" fill="#ff9418" />

          <path
            d="
              M462 507
              C509 542 568 567 626 574
              C690 581 742 558 772 516
              C798 480 810 431 804 380
            "
            fill="none"
            stroke="#ff9418"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          <circle cx="462" cy="507" r="11" fill="#ff9418" />

          <path
            d="
              M840 336
              C868 291 919 268 976 266
              C1048 263 1109 294 1134 351
              C1163 416 1148 494 1099 540
              C1054 583 984 599 917 584
              C884 577 854 564 829 548
            "
            fill="none"
            stroke="#5b4df4"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          <circle cx="829" cy="548" r="11" fill="#5b4df4" />

          <path
            d="
              M1162 295
              C1219 260 1302 253 1369 275
              C1438 298 1477 352 1479 421
              C1481 493 1442 549 1377 575
              C1311 601 1229 593 1163 557
            "
            fill="none"
            stroke="url(#step4Gradient)"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          <circle cx="1162" cy="295" r="11" fill="#ff9418" />
          <circle cx="1163" cy="557" r="11" fill="#5b4df4" />

          <g
            fill="none"
            stroke="#2b2768"
            strokeWidth="1.15"
            fontFamily="inherit"
            fontWeight="300"
            fontSize="56"
            textAnchor="middle"
          >
            <text x="270" y="354">
              01
            </text>

            <text x="635" y="354">
              02
            </text>

            <text x="990" y="354">
              03
            </text>

            <text x="1320" y="354">
              04
            </text>
          </g>

          <g
            fill="#2b2768"
            fontFamily="inherit"
            fontWeight="600"
            fontSize="20"
            textAnchor="middle"
          >
            <text x="270" y="397">
              Book a consultation
            </text>

            <text x="635" y="394">
              <tspan x="635" dy="0">
                Eligibility &amp; document
              </tspan>

              <tspan x="635" dy="25">
                check
              </tspan>
            </text>

            <text x="990" y="397">
              Education Services
            </text>

            <text x="1320" y="397">
              Education Services
            </text>
          </g>

          <g
            fill="#2b2768"
            fontFamily="inherit"
            fontSize="17"
            fontWeight="400"
            textAnchor="middle"
          >
            <text x="270" y="446">
              <tspan x="270" dy="0">
                We review your background,
              </tspan>

              <tspan x="270" dy="24">
                course or occupation, and
              </tspan>

              <tspan x="270" dy="24">
                current visa status.
              </tspan>
            </text>

            <text x="635" y="458">
              <tspan x="635" dy="0">
                We confirm which visa or
              </tspan>

              <tspan x="635" dy="24">
                pathway fits and list exactly
              </tspan>

              <tspan x="635" dy="24">
                what evidence you need.
              </tspan>
            </text>

            <text x="990" y="446">
              <tspan x="990" dy="0">
                We help you choose and enrol
              </tspan>

              <tspan x="990" dy="24">
                in Australian universities.
              </tspan>
            </text>

            <text x="1320" y="446">
              <tspan x="1320" dy="0">
                We help you choose and enrol
              </tspan>

              <tspan x="1320" dy="24">
                in Australian universities.
              </tspan>
            </text>
          </g>
        </svg>
      </div>

      <div className="mx-auto grid w-full max-w-[900px] grid-cols-1 gap-5 rounded-[30px] bg-[#9d9d9c] p-6 sm:grid-cols-2 lg:hidden">
        {steps.map((step) => (
          <article
            key={step.id}
            className="relative min-h-[230px] rounded-[28px] border-2 bg-white/[0.03] px-6 py-7 text-center text-[#2b2768]"
            style={{ borderColor: step.color }}
          >
            <span
              className="absolute -left-2 top-8 h-4 w-4 rounded-full"
              style={{ backgroundColor: step.color }}
            />

            <p
              className="text-5xl font-light"
              style={{
                WebkitTextStroke: "1px #2b2768",
                color: "transparent",
              }}
            >
              {step.id}
            </p>

            <h3 className="mt-4 text-lg font-semibold">
              {step.title}
            </h3>

            <p className="mt-4 leading-6">
              {step.description}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}