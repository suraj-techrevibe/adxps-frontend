"use client";

import React from "react";
import Image from "next/image";

import { cn } from "@workspace/ui/lib/utils";
import { services } from "@/constants/services";

import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@workspace/ui/components/popover";
import { RevealWrapper } from "@workspace/ui/components/reveal-wrapper";

export default function ServiceRadar() {
  return (
    <div className="relative w-full">
      <div className="relative w-full h-60 sm:h-82 overflow-x-hidden overflow-y-hidden">
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 -translate-y-1/2">
          <RadarCircle
            className="size-[6rem] sm:size-[9rem] border-0"
            delay={1}
          />
          <RadarCircle className="size-[12rem] sm:size-[18rem]" delay={1.25} />
          <RadarCircle className="size-[18rem] sm:size-[27rem]" delay={1.5} />
          <RadarCircle className="size-[24rem] sm:size-[36rem]" delay={1.75} />
        </div>

        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 -translate-y-[1px]">
          <RadarLine delay={2.25} className="rotate-0" />
          <RadarLine delay={2.25} className="rotate-30" />
          <RadarLine delay={2.25} className="rotate-60" />
          <RadarLine delay={2.25} className="rotate-90" />
          <RadarLine delay={2.25} className="rotate-120" />
          <RadarLine delay={2.25} className="rotate-150" />
          <RadarLine delay={2.25} className="rotate-180" />
          <RadarLine delay={2.25} className="rotate-210" />
          <RadarLine delay={2.25} className="rotate-240" />
          <RadarLine delay={2.25} className="rotate-270" />
          <RadarLine delay={2.25} className="rotate-300" />
          <RadarLine delay={2.25} className="rotate-330" />
        </div>

        <div className="absolute bottom-0 left-1/2">
          {services.map((item) => {
            return (
              <ServiceItem
                key={item.id}
                blinkDelay={item.radarBlinkDelay}
                serviceTitle={item.title}
                serviceSubtitle={item.subtitle}
                className={cn("absolute", item.radarClassName)}
              >
                <item.icon className="size-5 sm:size-8" />
              </ServiceItem>
            );
          })}
        </div>

        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 -translate-y-1/2">
          <div className="size-[28rem] sm:size-[40rem] rounded-full absolute inset-0 left-1/2 top-1/2  -translate-x-1/2 -translate-y-1/2 transform bg-[conic-gradient(rgba(245,158,11,0)_0deg,rgba(245,158,11,0)_90deg,rgba(245,158,11,0.4)_180deg,rgba(245,158,11,0)_180deg,rgba(245,158,11,0)_360deg)] animate-radar-spin pointer-events-none" />
        </div>
      </div>

      <RevealWrapper
        delay={1}
        animateOnView={false}
        initialState={{ opacity: 0 }}
        finalState={{ opacity: 1 }}
        className="size-[6rem] sm:size-[9rem] bg-background rounded-full absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 flex justify-center items-center border border-primary"
      >
        <Image
          unoptimized={true}
          src="https://yql40txm4p.ufs.sh/f/aZhp8BjcbDRNtJjbFMWQV3HATceW7Uf05v1CSaNu9wmoPsFg"
          alt="logo"
          width={100}
          height={100}
          priority={true}
          className="size-[4rem] sm:size-[6rem] pointer-events-none"
        />
      </RevealWrapper>
    </div>
  );
}

type RadarCircleProps = {
  delay: number;
  className?: string;
  style?: React.CSSProperties;
};

function RadarCircle({ delay, className, style }: RadarCircleProps) {
  return (
    <RevealWrapper
      delay={delay}
      animateOnView={false}
      initialState={{ opacity: 0 }}
      finalState={{ opacity: 1 }}
      style={style}
      className={cn(
        "absolute inset-0 left-1/2 top-1/2  -translate-x-1/2 -translate-y-1/2 transform rounded-full border border-primary bg-[radial-gradient(circle,rgba(249,197,109,0)_0%,rgba(249,197,109,0.3)_80%,rgba(249,197,109,0.6)_100%)]",
        className
      )}
    />
  );
}

type RadarLineProps = {
  delay: number;
  className?: string;
  style?: React.CSSProperties;
};

function RadarLine({ delay, className, style }: RadarLineProps) {
  return (
    <RevealWrapper
      delay={delay}
      animateOnView={false}
      initialState={{ opacity: 0 }}
      finalState={{ opacity: 1 }}
      style={style}
      className={cn(
        "bg-primary absolute inset-0 w-[14rem] sm:w-[20rem] h-px origin-left",
        className
      )}
    />
  );
}

type ServiceItemProps = {
  blinkDelay: string;
  serviceTitle: string;
  serviceSubtitle: string;
  className?: string;
  style?: React.CSSProperties;
  children: React.ReactNode;
};

function ServiceItem({
  blinkDelay,
  serviceTitle,
  serviceSubtitle,
  className,
  children,
}: ServiceItemProps) {
  return (
    <RevealWrapper
      delay={2.75}
      animateOnView={false}
      initialState={{ opacity: 0, y: 1 }}
      finalState={{ opacity: 1, y: 0 }}
      className={cn(
        "relative bg-background size-10 sm:size-16 flex justify-center items-center rounded-full shadow-[0px_4px_6px_-1px_rgba(245,158,11,0.4)]",
        className
      )}
    >
      <div
        style={{
          animationDelay: blinkDelay,
        }}
        className="absolute bg-transparent w-full h-full rounded-full shadow-[0px_0px_12px_4px_rgba(245,158,11,0.5)] animate-radar-blink opacity-0 pointer-events-none"
      />

      {children}

      <Popover>
        <PopoverTrigger asChild>
          <div className="w-full h-full absolute" />
        </PopoverTrigger>
        <PopoverContent align="center" className="w-48 p-2">
          <div className="text-center">
            <p className="text-sm font-semibold">{serviceTitle}</p>
            <p className="text-xs text-muted-foreground">{serviceSubtitle}</p>
          </div>
        </PopoverContent>
      </Popover>
    </RevealWrapper>
  );
}
