"use client";

import React from "react";
import Image from "next/image";

import ScrollOrnament from "./scroll-ornament";
import { useGetCommunityUpdatesQuery } from "@/store/api/kirtanSaanjhApi";
import {
  Marquee,
  MarqueeContent,
  MarqueeItem,
} from "@workspace/ui/components/marquee";

interface CommunityUpdate {
  id: string;
  title: string;
  image: string | null;
  externalUrl: string | null;
}

const FALLBACK_IMAGE = "/kirtan-saanjh/mountains.jpg";

function isSupportedImageSource(source: string | null): source is string {
  if (!source) return false;
  if (source.startsWith("/")) return true;

  try {
    const url = new URL(source);
    return (
      url.protocol === "https:" &&
      (url.hostname === "res.cloudinary.com" ||
        url.hostname === "yql40txm4p.ufs.sh")
    );
  } catch {
    return false;
  }
}

function isSafeExternalUrl(url: string | null): url is string {
  if (!url) return false;

  try {
    const parsedUrl = new URL(url);
    return parsedUrl.protocol === "http:" || parsedUrl.protocol === "https:";
  } catch {
    return false;
  }
}

function UpdateImage({ update }: { update: CommunityUpdate }): React.ReactElement {
  const imageSource = isSupportedImageSource(update.image)
    ? update.image
    : FALLBACK_IMAGE;
  const image = (
    <Image
      src={imageSource}
      alt={update.title}
      width={384}
      height={256}
      className="h-50 w-80 rounded-2xl object-cover sm:h-64 sm:w-96"
    />
  );

  return isSafeExternalUrl(update.externalUrl) ? (
    <a
      href={update.externalUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Open ${update.title}`}
      className="block rounded-2xl transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#0D1F3C]"
    >
      {image}
    </a>
  ) : (
    image
  );
}

function UpdateMarquee({
  updates,
  direction,
  ariaLabel,
}: {
  updates: CommunityUpdate[];
  direction: "ltr" | "rtl";
  ariaLabel: string;
}): React.ReactElement {
  return (
    <Marquee
      dir={direction}
      speed={40}
      autoFill
      pauseOnHover={false}
      pauseOnKeyboard={false}
      aria-label={ariaLabel}
    >
      <MarqueeContent>
        {updates.map((update) => (
          <MarqueeItem key={update.id}>
            <UpdateImage update={update} />
          </MarqueeItem>
        ))}
      </MarqueeContent>
    </Marquee>
  );
}

export default function KirtanCommunitySection(): React.ReactElement {
  const { data, isLoading } = useGetCommunityUpdatesQuery();
  const updates: CommunityUpdate[] = data?.results || [];
  const firstRowUpdates = updates.filter((_, index) => index % 2 === 0);
  const secondRowUpdates =
    updates.length > 1 ? updates.filter((_, index) => index % 2 === 1) : updates;

  return (
    <section className="w-full overflow-hidden bg-[#0D1F3C] py-12">
      <div className="relative mb-8 flex w-full items-start px-6 md:px-16">
        <div className="absolute left-0 top-1/2 hidden -translate-y-1/2 sm:block">
          <ScrollOrnament />
        </div>
        <div className="absolute right-0 top-1/2 hidden -translate-y-1/2 sm:block">
          <ScrollOrnament flip />
        </div>
        <div className="text-center sm:text-left">
          <p className="mb-2 text-[0.65rem] font-bold uppercase tracking-[0.22em] text-white/50">
            From the Community
          </p>
          <h2 className="mb-3 text-2xl font-semibold leading-tight text-white md:text-3xl">
            Monthly updates &amp; activities
          </h2>
          <p className="max-w-2xl text-sm leading-relaxed text-white/65 md:text-base">
            A running log of what the community has been up to as each month unfolds.
          </p>
        </div>
      </div>

      {isLoading ? (
        <div className="space-y-4">
          {[1, 2].map((row) => (
            <div key={row} className="flex gap-4 px-6 md:px-16">
              {[1, 2, 3].map((tile) => (
                <div
                  key={tile}
                  className="h-50 w-80 shrink-0 animate-pulse rounded-2xl bg-white/5 sm:h-64 sm:w-96"
                />
              ))}
            </div>
          ))}
        </div>
      ) : updates.length === 0 ? (
        <div className="flex w-full items-center justify-center py-20">
          <p className="text-sm text-white/50">No updates yet. Check back soon.</p>
        </div>
      ) : (
        <div className="space-y-4 px-6 md:px-16">
          <UpdateMarquee
            updates={firstRowUpdates}
            direction="ltr"
            ariaLabel="Kirtan Saanjh community updates"
          />
          <UpdateMarquee
            updates={secondRowUpdates}
            direction="rtl"
            ariaLabel="More Kirtan Saanjh community updates"
          />
        </div>
      )}
    </section>
  );
}
