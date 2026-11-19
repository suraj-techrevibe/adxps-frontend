"use client";

import Link from "next/link";
import { Avatar, AvatarFallback, AvatarImage } from "@workspace/ui/components/avatar";
import { Card, CardContent, CardHeader, CardTitle } from "@workspace/ui/components/card";
import { Badge } from "@workspace/ui/components/badge";
import { useGetMyTeamsQuery } from "@/store/api/eventApi";

export default function TeamsPage() {
  const { data, isLoading } = useGetMyTeamsQuery();
  const members = data?.results ?? [];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">Teams</h1>
        <p className="text-sm text-muted-foreground">Team members across your accessible events.</p>
      </div>
      <Card>
        <CardHeader><CardTitle className="text-base">All team members</CardTitle></CardHeader>
        <CardContent className="p-0">
          {isLoading ? <p className="flex min-h-64 items-center justify-center p-6 text-center text-sm text-muted-foreground">Loading teams...</p> : members.length === 0 ? <div className="flex min-h-64 items-center justify-center p-6 text-center text-sm text-muted-foreground">No team members found.</div> : (
            <div className="divide-y">
              {members.map((member) => (
                <div key={member.userId} className="flex flex-col gap-3 p-5 md:flex-row md:items-center md:justify-between">
                  <div className="flex items-center gap-3">
                    <Avatar className="size-9"><AvatarImage src={member.avatar} alt={member.name} /><AvatarFallback>{member.name.slice(0, 2).toUpperCase()}</AvatarFallback></Avatar>
                    <div><p className="font-medium">{member.name}</p><p className="text-xs text-muted-foreground">{member.email}</p></div>
                  </div>
                  <div className="flex flex-wrap gap-2 md:justify-end">
                    {member.events.map((event) => <Link key={`${member.userId}-${event.eventId}`} href={`/organiser/my-events/${event.eventId}/team`}><Badge variant="outline" className="cursor-pointer hover:bg-muted">{event.eventTitle} · {event.role.replace("EVENT_", "").replaceAll("_", " ")}</Badge></Link>)}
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
