import { JSX } from "react";

import { IconProps, Icons } from "@/components/shared/icons";

type TaxationWhy = {
  id: string;
  title: string;
  description: string;
  icon: (props: IconProps) => JSX.Element;
};

export const taxationWhys: TaxationWhy[] = [
  {
    id: "1",
    title: "Maximized Refunds",
    description:
      "We go beyond basic filing to uncover every deduction and credit you're entitled to. Our thorough review process is designed to help you keep more of what you’ve earned.",
    icon: Icons.fund,
  },
  {
    id: "2",
    title: "Personalized Support",
    description:
      "Get the help you need, when you need it. Our friendly and knowledgeable team offers one-on-one support to answer your questions and guide you through your tax return.",
    icon: Icons.phone,
  },
  {
    id: "3",
    title: "Secure & Confidential",
    description:
      "Your personal and financial information is treated with the highest level of care and confidentiality. We follow strict privacy standards to ensure your data is always handled responsibly.",
    icon: Icons.lock,
  },
];
