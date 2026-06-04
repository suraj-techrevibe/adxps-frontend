"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";

import { cn } from "@workspace/ui/lib/utils";
import { services } from "@/constants/services";

import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@workspace/ui/components/popover";
import {
  Dialog,
  DialogContent,
} from "@workspace/ui/components/dialog";
import { Button } from "@workspace/ui/components/button";
import { RevealWrapper } from "@workspace/ui/components/reveal-wrapper";
import { ArrowUpRightIcon } from "lucide-react";

type Service = (typeof services)[number];

const SERVICE_ANGLES_DEG = [0, 60, 120, 180, 240, 300];
const RADIUS_PCT = 40;
const RADAR_LINES = [0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330];

export default function ServiceRadar() {
  const [selected, setSelected] = useState<Service | null>(null);

  return (
    <>
      <div className="relative w-[17rem] h-[17rem] sm:w-[25rem] sm:h-[25rem] shrink-0">
        <RadarCircle className="size-[4rem] sm:size-[6rem] border-0" delay={1} />
        <RadarCircle className="size-[8rem] sm:size-[12rem]" delay={1.25} />
        <RadarCircle className="size-[12rem] sm:size-[18rem]" delay={1.5} />
        <RadarCircle className="size-[17rem] sm:size-[25rem]" delay={1.75} />

        {RADAR_LINES.map((deg) => (
          <RadarLine key={deg} delay={2.25} style={{ transform: `rotate(${deg}deg)` }} />
        ))}

        <div className="size-[20rem] sm:size-[28rem] rounded-full absolute inset-0 left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 transform bg-[conic-gradient(rgba(245,158,11,0)_0deg,rgba(245,158,11,0)_90deg,rgba(245,158,11,0.4)_180deg,rgba(245,158,11,0)_180deg,rgba(245,158,11,0)_360deg)] animate-radar-spin pointer-events-none" />

        {services.map((item, index) => {
          const angleDeg = SERVICE_ANGLES_DEG[index] ?? 0;
          const angleRad = (angleDeg * Math.PI) / 180;
          const leftPct = Math.round((50 + Math.cos(angleRad) * RADIUS_PCT) * 1000) / 1000;
          const topPct = Math.round((50 + Math.sin(angleRad) * RADIUS_PCT) * 1000) / 1000;

          return (
            <ServiceItem
              key={item.id}
              service={item}
              blinkDelay={item.radarBlinkDelay}
              onOpen={() => setSelected(item)}
              style={{
                position: "absolute",
                left: `${leftPct}%`,
                top: `${topPct}%`,
                transform: "translate(-50%, -50%)",
              }}
            />
          );
        })}

        <RevealWrapper
          delay={1}
          animateOnView={false}
          initialState={{ opacity: 0 }}
          finalState={{ opacity: 1 }}
          className="size-[4rem] sm:size-[6rem] bg-background rounded-full absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex justify-center items-center border border-primary"
        >
          <Image
            unoptimized={true}
            src="https://yql40txm4p.ufs.sh/f/aZhp8BjcbDRNtJjbFMWQV3HATceW7Uf05v1CSaNu9wmoPsFg"
            alt="logo"
            width={100}
            height={100}
            priority={true}
            className="size-[2.5rem] sm:size-[4rem] pointer-events-none"
          />
        </RevealWrapper>
      </div>

      <ServiceModal
        service={selected}
        open={!!selected}
        onClose={() => setSelected(null)}
      />
    </>
  );
}

// ─── Radar sub-components ───────────────────────────────────────────────────

type RadarCircleProps = { delay: number; className?: string; style?: React.CSSProperties };

function RadarCircle({ delay, className, style }: RadarCircleProps) {
  return (
    <RevealWrapper
      delay={delay}
      animateOnView={false}
      initialState={{ opacity: 0 }}
      finalState={{ opacity: 1 }}
      style={style}
      className={cn(
        "absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 transform rounded-full border border-primary bg-[radial-gradient(circle,rgba(249,197,109,0)_0%,rgba(249,197,109,0.3)_80%,rgba(249,197,109,0.6)_100%)]",
        className
      )}
    />
  );
}

type RadarLineProps = { delay: number; className?: string; style?: React.CSSProperties };

function RadarLine({ delay, className, style }: RadarLineProps) {
  return (
    <RevealWrapper
      delay={delay}
      animateOnView={false}
      initialState={{ opacity: 0 }}
      finalState={{ opacity: 1 }}
      style={{
        position: "absolute",
        top: "50%",
        left: "50%",
        transformOrigin: "left center",
        ...style,
      }}
      className={cn("bg-primary w-[8rem] sm:w-[12rem] h-px", className)}
    />
  );
}

// ─── Service orbit icon ──────────────────────────────────────────────────────

type ServiceItemProps = {
  service: Service;
  blinkDelay: string;
  onOpen: () => void;
  className?: string;
  style?: React.CSSProperties;
};

function ServiceItem({ service, blinkDelay, onOpen, className, style }: ServiceItemProps) {
  const [popoverOpen, setPopoverOpen] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleEnter = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setPopoverOpen(true);
  };

  const handleLeave = () => {
    closeTimer.current = setTimeout(() => setPopoverOpen(false), 120);
  };

  return (
    <RevealWrapper
      delay={2.75}
      animateOnView={false}
      initialState={{ opacity: 0, y: 1 }}
      finalState={{ opacity: 1, y: 0 }}
      style={style}
      className={cn("flex flex-col items-center gap-1 z-10", className)}
    >
      <Popover open={popoverOpen} onOpenChange={setPopoverOpen}>
        <PopoverTrigger asChild>
          <button
            onClick={onOpen}
            onMouseEnter={handleEnter}
            onMouseLeave={handleLeave}
            className="relative bg-background size-8 sm:size-12 flex justify-center items-center rounded-full shadow-[0px_4px_6px_-1px_rgba(245,158,11,0.4)] hover:shadow-[0px_0px_16px_4px_rgba(245,158,11,0.5)] transition-shadow duration-300 cursor-pointer"
          >
            <div
              style={{ animationDelay: blinkDelay }}
              className="absolute bg-transparent w-full h-full rounded-full shadow-[0px_0px_12px_4px_rgba(245,158,11,0.5)] animate-radar-blink opacity-0 pointer-events-none"
            />
            <service.icon className="size-4 sm:size-6" />
          </button>
        </PopoverTrigger>

        <PopoverContent
          side="top"
          sideOffset={8}
          onMouseEnter={handleEnter}
          onMouseLeave={handleLeave}
          className="w-52 p-0 overflow-hidden rounded-xl shadow-xl border"
        >
          <div className="relative w-full aspect-video bg-muted overflow-hidden">
            <Image
              unoptimized
              src={service.imageUrl}
              alt={service.title}
              fill
              className="object-cover"
            />
          </div>
          <div className="p-3 space-y-1">
            <p className="text-sm font-semibold leading-tight">{service.title}</p>
            <p className="text-xs text-muted-foreground leading-snug line-clamp-2">
              {service.subtitle}
            </p>
            <button
              onClick={() => { setPopoverOpen(false); onOpen(); }}
              className="inline-flex items-center gap-1 text-xs text-primary font-medium pt-1 hover:underline cursor-pointer"
            >
              Learn more <ArrowUpRightIcon className="size-3" />
            </button>
          </div>
        </PopoverContent>
      </Popover>

      <span className="text-[9px] sm:text-[11px] font-medium text-center leading-tight max-w-[4.5rem] sm:max-w-[5.5rem] text-foreground/80">
        {service.title}
      </span>
    </RevealWrapper>
  );
}

// ─── Service detail modal ────────────────────────────────────────────────────

type ServiceModalProps = {
  service: Service | null;
  open: boolean;
  onClose: () => void;
};

function ServiceModal({ service, open, onClose }: ServiceModalProps) {
  return (
    <Dialog open={open} onOpenChange={(v) => !v && onClose()}>
      <DialogContent className="p-0 overflow-hidden max-w-md gap-0" showCloseButton>
        {service && (
          <>
            <div className="relative w-full aspect-video bg-muted overflow-hidden">
              <Image
                unoptimized
                src={service.imageUrl}
                alt={service.title}
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <div className="absolute bottom-4 left-4 flex items-center gap-2">
                <div className="size-9 rounded-full bg-background/90 flex items-center justify-center shadow">
                  <service.icon className="size-5" />
                </div>
                <p className="text-white font-semibold text-base drop-shadow">{service.title}</p>
              </div>
            </div>

            <div className="p-5 space-y-4">
              <p className="text-muted-foreground text-sm leading-relaxed">
                {service.description}
              </p>

              <div className="flex gap-2 flex-wrap">
                <Button asChild size="sm">
                  <Link href={service.buttons.primary.link} prefetch={false} onClick={onClose}>
                    {service.buttons.primary.name}
                  </Link>
                </Button>

                {service.buttons.secondary && (
                  <Button asChild variant="outline" size="sm">
                    <Link href={service.buttons.secondary.link} prefetch={false} onClick={onClose}>
                      {service.buttons.secondary.name}
                    </Link>
                  </Button>
                )}
              </div>
            </div>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
