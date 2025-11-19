"use client";

import React from "react";

import { Button } from "@workspace/ui/components/button";

import { carrerCategories } from "@/constants/carrer-categories";

export function CarrerCategoryMenu() {
  const [selectedCategory, setSelectedCategory] = React.useState<string>("All");

  return (
    <div className="flex flex-row flex-wrap gap-2 items-center justify-center">
      {carrerCategories.map((item) => (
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
