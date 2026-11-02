"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { MapPinIcon, SearchIcon } from "lucide-react";

import { Input } from "@workspace/ui/components/input";
import { Button } from "@workspace/ui/components/button";

export function SearchForm() {
  const router = useRouter();
  const [form, setForm] = React.useState({
    keywords: "",
    location: "",
  });

  function handleChangeInput(e: React.ChangeEvent<HTMLInputElement>) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  function handleSearchEvents() {
    const params = new URLSearchParams();

    if (form.keywords.length) {
      params.set("keywords", form.keywords);
    }

    if (form.location.length) {
      params.set("location", form.location);
    }

    if (params.size) {
      router.push(`/search?${params.toString()}`);
    }
  }

  return (
    <div className="flex flex-col md:flex-row gap-2">
      <div className="relative flex-1">
        <SearchIcon className="size-4 absolute left-2.5 top-2.5 text-muted-foreground" />
        <Input
          name="keywords"
          placeholder="What are you looking for?"
          className="pl-8"
          onChange={handleChangeInput}
        />
      </div>

      <div className="relative flex-1">
        <MapPinIcon className="size-4 absolute left-2.5 top-2.5 text-muted-foreground" />
        <Input
          name="location"
          placeholder="Enter location"
          className="pl-8"
          onChange={handleChangeInput}
        />
      </div>

      <Button type="submit" className="col-span-2" onClick={handleSearchEvents}>
        Search events
      </Button>
    </div>
  );
}
