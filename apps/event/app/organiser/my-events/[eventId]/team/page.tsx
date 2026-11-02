import Link from "next/link";
import { EventTeam } from "@/components/organiser/events/event-team";

export default async function OrganiserEventTeamPage({
  params,
}: {
  params: Promise<{ eventId: string }>;
}) {
  const { eventId } = await params;
  return (
    <div className="space-y-6">
      <div>
        <Link
          href={`/organiser/my-events/${eventId}`}
          className="text-sm text-muted-foreground hover:underline"
        >
          ← Event workspace
        </Link>
      </div>
      <EventTeam eventId={eventId} />
    </div>
  );
}
