import Link from "next/link";
import { notFound } from "next/navigation";
import { EventTeam } from "@/components/organiser/events/event-team";

export default async function OrganiserEventWorkspacePage({
  params,
}: {
  params: Promise<{ eventId: string }>;
}) {
  const { eventId } = await params;
  if (!eventId) notFound();
  return (
    <div className="space-y-6">
      <div>
        <Link
          href="/organiser/my-events"
          className="text-sm text-muted-foreground hover:underline"
        >
          ← My Events
        </Link>
        <h1 className="mt-2 text-2xl font-bold">Event workspace</h1>
      </div>
      <div className="flex gap-2 border-b pb-2 text-sm">
        <Link
          href={`/organiser/my-events/${eventId}`}
          className="font-medium"
        >
          Overview
        </Link>
        <Link
          href={`/organiser/my-events/${eventId}/team`}
          className="text-muted-foreground hover:text-foreground"
        >
          Team & Access
        </Link>
      </div>
      <p className="text-muted-foreground">
        Choose a workspace section above to manage this event.
      </p>
    </div>
  );
}
