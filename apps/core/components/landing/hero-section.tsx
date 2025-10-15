import React from "react";

import { RevealWrapper } from "@workspace/ui/components/reveal-wrapper";

export function HeroSection() {
  return (
    <section
      id="home"
      className="px-6 py-12 flex flex-col items-center gap-6 md:gap-12 overflow-hidden"
    >
      <RevealWrapper
        initialState={{ opacity: 0, y: "50%" }}
        finalState={{ opacity: 1, y: "0%" }}
        duration={1}
        delay={0}
        animateOnView={false}
        className="w-full max-w-3xl"
      >
        <h1 className="text-4xl sm:text-5xl font-black text-center scroll-m-20 tracking-tight">
          Comprehensive <span className="text-primary">Solutions</span> For Your
          Needs
        </h1>
      </RevealWrapper>

      <RevealWrapper
        initialState={{ opacity: 0, y: "15%" }}
        finalState={{ opacity: 1, y: "0%" }}
        duration={1}
        delay={0.5}
        animateOnView={false}
        className="w-full"
      >
        <video
          controls={false}
          muted
          autoPlay
          loop
          disablePictureInPicture
          disableRemotePlayback
          preload="auto"
          playsInline
          className="pointer-events-none rounded-2xl md:rounded-4xl object-cover aspect-[3/4.5] sm:aspect-video border border-border shadow-sm min-w-full"
        >
          <source
            src="https://yql40txm4p.ufs.sh/f/aZhp8BjcbDRNWu5P9se6exn8oZU4Atjf3wB1iJXgHq0p2Fl9"
            type="video/mp4"
          />
        </video>
      </RevealWrapper>
    </section>
  );
}
