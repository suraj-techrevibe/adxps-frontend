"use client";

import React, { useState } from "react";
import Image from "next/image";

interface Testimonial {
  id: number;
  quote: string;
  name: string;
  role: string;
  image: string;
}

const testimonials: Testimonial[] = [
  {
    id: 1,
    quote:
      "It greatly facilitates collaboration between teams. Building a feature becomes faster because we know each other's progress in real time.",
    name: "Ram Hari",
    role: "Freelancer Design",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=500&fit=crop&crop=face",
  },
  {
    id: 2,
    quote:
      "The platform transformed how we handle our tax filings. Everything is transparent and the team is incredibly responsive to our needs.",
    name: "Sarah Thompson",
    role: "Small Business Owner",
    image: "https://images.unsplash.com/photo-1494790108755-2616b612b647?w=400&h=500&fit=crop&crop=face",
  },
  {
    id: 3,
    quote:
      "I was amazed by the speed and accuracy of the return process. They saved me hours of stress and got me a better refund than I expected.",
    name: "James Liu",
    role: "Software Engineer",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=500&fit=crop&crop=face",
  },
  {
    id: 4,
    quote:
      "As an international student, tax returns felt overwhelming. This service made it simple, clear, and stress-free from start to finish.",
    name: "Priya Nair",
    role: "International Student",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=500&fit=crop&crop=face",
  },
];

const DotGrid = () => (
  <div className="absolute top-4 left-4 grid grid-cols-8 gap-1.5 z-10">
    {Array.from({ length: 64 }).map((_, i) => (
      <div key={i} className="w-1 h-1 rounded-full bg-white opacity-60" />
    ))}
  </div>
);

const Testimonials: React.FC = () => {
  const [current, setCurrent] = useState(0);

  const prev = () =>
    setCurrent((c) => (c - 1 + testimonials.length) % testimonials.length);
  const next = () => setCurrent((c) => (c + 1) % testimonials.length);

  const t = testimonials[current];

  return (
    <section className="px-6 py-14 font-sans">
      {/* Label */}
      <p className="text-xs font-semibold tracking-widest text-[#F5A623] uppercase mb-2">
        Testimonials
      </p>

      {/* Heading */}
      <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-8">
        What they say about us
      </h2>

      {/* Card */}
      <div className="relative bg-[#3C2F5C] rounded-2xl overflow-visible flex flex-col md:flex-row min-h-[260px]">
        {/* Left — image + dot grid */}
        <div className="relative w-full md:w-80 shrink-0 flex items-end justify-center md:justify-start md:pl-6">
          <DotGrid />
          <div className="relative z-30 w-64 md:w-72 h-72 md:h-[300px] rounded-xl overflow-hidden mx-auto md:ml-8 mt-8 md:-mb-24 shadow-2xl">
            <img
              src={t?.image}
              alt={t?.name}
              className="w-full h-full object-cover transition-opacity duration-500"
            />
          </div>
        </div>

        {/* Right — quote */}
        <div className="flex-1 flex items-center px-6 md:px-20 py-12 md:py-16">
          <p className="text-white text-sm md:text-2xl lg:text-md leading-relaxed font-light max-w-xl">
            &ldquo;{t?.quote}&rdquo;
          </p>
        </div>
      </div>

      {/* Below card row — name + arrows */}
      <div className="flex items-end justify-between mt-6 md:mt-8 px-2">
        {/* Author */}
        <div className="md:ml-80 md:pl-6">
          <p className="text-sm font-bold text-gray-900">{t?.name}</p>
          <p className="text-xs text-gray-500 mt-0.5">{t?.role}</p>
        </div>

        {/* Navigation arrows */}
        <div className="flex items-center gap-4">
          <button
            onClick={prev}
            aria-label="Previous testimonial"
            className="w-9 h-9 flex items-center justify-center rounded-full border border-gray-400
                       text-gray-500 hover:border-[#3B2D6B] hover:text-[#3B2D6B] transition-colors"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path
                d="M10 13L5 8L10 3"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
          <button
            onClick={next}
            aria-label="Next testimonial"
            className="w-9 h-9 flex items-center justify-center rounded-full border border-gray-400
                       text-gray-500 hover:border-[#3B2D6B] hover:text-[#3B2D6B] transition-colors"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path
                d="M6 3L11 8L6 13"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>
      </div>

      {/* Dot indicators */}
      <div className="flex justify-center gap-2 mt-6">
        {testimonials.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            aria-label={`Go to testimonial ${i + 1}`}
            className={`rounded-full transition-all duration-300 ${i === current
              ? "w-5 h-2 bg-[#3B2D6B]"
              : "w-2 h-2 bg-gray-300 hover:bg-gray-400"
              }`}
          />
        ))}
      </div>
    </section>
  );
};

export default Testimonials;
