"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@workspace/ui/components/avatar";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@workspace/ui/components/card";
import { Badge } from "@workspace/ui/components/badge";
import { Button } from "@workspace/ui/components/button";
import { useGetMyTeamsQuery } from "@/store/api/eventApi";

export default function TeamsPage() {
  const { data, isLoading } = useGetMyTeamsQuery();
  const members = data?.results ?? [];
  const [search, setSearch] = useState("");
  const filteredMembers = useMemo(() => {
    const value = search.trim().toLowerCase();
    if (!value) return members;
    return members.filter((member) =>
      [
        member.name,
        member.email,
        ...member.events.map((event) => event.eventTitle),
      ]
        .join(" ")
        .toLowerCase()
        .includes(value),
    );
  }, [members, search]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">Teams</h1>
        <p className="text-sm text-muted-foreground">
          Team members across your accessible events.
        </p>
      </div>
      <div className="grid gap-3 sm:grid-cols-3">
        {[
          ["Team members", members.length],
          [
            "Assigned events",
            new Set(
              members.flatMap((member) =>
                member.events.map((event) => event.eventId),
              ),
            ).size,
          ],
          ["Visible results", filteredMembers.length],
        ].map(([label, value]) => (
          <Card key={String(label)}>
            <CardContent className="p-4">
              <p className="text-sm text-muted-foreground">{label}</p>
              <p className="mt-1 text-2xl font-semibold">{value}</p>
            </CardContent>
          </Card>
        ))}
      </div>
      <Card>
        <CardHeader className="gap-4 md:flex-row md:items-center md:justify-between">
          <CardTitle className="text-base">All team members</CardTitle>
          <div className="flex min-h-10 w-full items-center gap-2 rounded-md border px-3 md:max-w-sm">
            <Search className="size-4 shrink-0 text-muted-foreground" />
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search members or events…"
              className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground"
            />
            {search ? (
              <Button variant="ghost" size="sm" onClick={() => setSearch("")}>
                Clear
              </Button>
            ) : null}
          </div>
        </CardHeader>
        <CardContent className="p-0">
          {isLoading ? (
            <p className="flex min-h-64 items-center justify-center p-6 text-center text-sm text-muted-foreground">
              Loading teams...
            </p>
          ) : filteredMembers.length === 0 ? (
            <div className="flex min-h-64 items-center justify-center p-6 text-center text-sm text-muted-foreground">
              {search
                ? "No team members match your search."
                : "No team members found."}
            </div>
          ) : (
            <div className="divide-y">
              {filteredMembers.map((member) => (
                <div
                  key={member.userId}
                  className="flex flex-col gap-3 p-5 md:flex-row md:items-center md:justify-between"
                >
                  <div className="flex items-center gap-3">
                    <Avatar className="size-9">
                      <AvatarImage src={member.avatar} alt={member.name} />
                      <AvatarFallback>
                        {member.name.slice(0, 2).toUpperCase()}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-medium">{member.name}</p>
                      <p className="text-xs text-muted-foreground">
                        {member.email}
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2 md:justify-end">
                    {member.events.map((event) => (
                      <Link
                        key={`${member.userId}-${event.eventId}`}
                        href={`/organiser/my-events/${event.eventId}/team`}
                      >
                        <Badge
                          variant="outline"
                          className="cursor-pointer hover:bg-muted"
                        >
                          {event.eventTitle} ·{" "}
                          {event.role
                            .replace("EVENT_", "")
                            .replaceAll("_", " ")}
                        </Badge>
                      </Link>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
