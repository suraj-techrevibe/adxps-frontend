import Link from "next/link";

import { socialLinks } from "@/constants/social-links";

import { RevealWrapper } from "@workspace/ui/components/reveal-wrapper";
import { Badge } from "@workspace/ui/components/badge";

export function SocialMediaSection() {
  return (
    <section
      id="day-at-office"
      className="px-6 py-12 max-w-[80rem] mx-auto space-y-12"
    >
      <div className="max-w-2xl mx-auto flex flex-col gap-2 items-center text-center">
        <RevealWrapper>
          <Badge variant="outline">Want to follow along?</Badge>
        </RevealWrapper>

        <RevealWrapper>
          <h3 className="font-display text-3xl font-bold">Connect With Us</h3>
        </RevealWrapper>

        <RevealWrapper>
          <p className="text-base text-muted-foreground">
            Follow us across platforms to see early previews, honest progress,
            and real conversations. This is where ideas evolve and feedback
            shapes direction.
          </p>
        </RevealWrapper>
      </div>

      <div className="max-w-3xl mx-auto space-y-6">
        <div className="flex items-center justify-center gap-4 flex-wrap">
          {socialLinks
            .filter((i) => i.placement.includes("team"))
            .map((social, index) => {
              const Icon = social.icon;

              return (
                <Link
                  key={index}
                  href={social.href}
                  prefetch={false}
                  target="_blank"
                  className="min-w-36 flex flex-col gap-3 items-center justify-center p-8 rounded-2xl border border-boder shadow hover:shadow-2xl hover:scale-[1.05] bg-background transition-all duration-300"
                >
                  <Icon className="size-12" />
                  <p className="font-semibold">{social.title}</p>
                </Link>
              );
            })}
        </div>

        <div className="text-center border w-full px-6 py-4 rounded-xl shadow-xs">
          <p className="text-base font-medium">
            Join thousands of followers who get daily insights into our company
            culture and behind-the-scenes moments!
          </p>
        </div>
      </div>
    </section>
  );
}
