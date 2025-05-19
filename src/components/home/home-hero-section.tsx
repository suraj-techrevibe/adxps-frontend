import React from "react";

export function HomeHeroSection() {
  return (
    <section className="px-6 py-12 flex flex-col items-center gap-6 md:gap-12">
      <h1 className="text-4xl sm:text-5xl lg:text-6xl lg:w-2/3 font-black text-center">
        Comprehensive Solutions For Your Needs
      </h1>

      <video
        controls={false}
        muted
        autoPlay
        loop
        disablePictureInPicture
        disableRemotePlayback
        preload="auto"
        playsInline
        className="pointer-events-none rounded-2xl md:rounded-4xl object-cover aspect-[3/4.5] sm:aspect-video border border-border shadow-sm"
      >
        <source src="/videos/hero.mp4" type="video/mp4" />
      </video>
    </section>
  );
}
