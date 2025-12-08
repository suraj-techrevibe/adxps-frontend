"use client";

import React from "react";

import { Button } from "@workspace/ui/components/button";

import { careerCategories } from "@/constants/career-categories";

export function CareerCategoryMenu() {
  const [selectedCategory, setSelectedCategory] = React.useState<string>("All");

  return (
    <div className="flex flex-row flex-wrap gap-2 items-center justify-center">
      {careerCategories.map((item) => (
        <Button
          key={item}
          size="sm"
          variant={item === selectedCategory ? "default" : "outline"}
          className="rounded-full cursor-pointer"
          onClick={() => setSelectedCategory(item)}
        >
          {item}
        </Button>
      ))}
    </div>
  );
}
