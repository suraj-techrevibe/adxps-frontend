import Link from "next/link";
import { EventTeam } from "@/components/organiser/events/event-team";

export default function OrganiserEventTeamPage({
  params,
}: {
  params: { eventId: string };
}) {
  return (
    <div className="space-y-6">
      <div>
        <Link
          href={`/organiser/my-events/${params.eventId}`}
          className="text-sm text-muted-foreground hover:underline"
        >
          ← Event workspace
        </Link>
      </div>
      <EventTeam eventId={params.eventId} />
    </div>
  );
}
