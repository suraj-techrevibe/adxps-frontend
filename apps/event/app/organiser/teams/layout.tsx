import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Teams - Organiser Portal",
};

export default function TeamsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
