import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@workspace/ui/components/avatar";
import { Badge } from "@workspace/ui/components/badge";
import { EventInfo } from "@workspace/types/event";
import { getInitials } from "@workspace/utils/get-initials";

type Props = {
  partnersAndCommunities: EventInfo["partnersAndCommunities"];
  organizer: EventInfo["organizer"];
};

export function EventDetailPeople({
  partnersAndCommunities,
  organizer,
}: Props) {
  return (
    <div className="space-y-6">
      {/* Organizer */}
      <div className="space-y-4">
        <h4 className="text-lg sm:text-xl font-bold">Organized By</h4>
        <div className="flex items-center gap-4 rounded-xl border bg-card p-4 sm:p-5">
          <Avatar className="size-14 sm:size-16 border-2 border-primary/20 shadow-sm">
            <AvatarImage src={organizer.avatar || ""} alt={organizer.name} />
            <AvatarFallback className="text-base sm:text-lg font-bold">
              {getInitials(organizer.name)}
            </AvatarFallback>
          </Avatar>
          <div className="space-y-0.5">
            <p className="text-base sm:text-lg font-semibold">
              {organizer.name}
            </p>
            <p className="text-sm text-muted-foreground">Organizer</p>
          </div>
        </div>
      </div>

      {/* Partners and communities */}
      {partnersAndCommunities.length > 0 && (
        <div className="space-y-4">
          <h4 className="text-lg sm:text-xl font-bold">
            Our Community &amp; Partners
          </h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {partnersAndCommunities.map((partnerCommunity, idx) => (
              <div
                key={idx}
                className="flex items-center gap-3 rounded-xl border bg-card p-3 sm:p-4 hover:shadow-sm transition-shadow"
              >
                <Avatar className="size-10 sm:size-12 border shadow-xs shrink-0">
                  <AvatarImage
                    src={partnerCommunity.avatar || ""}
                    alt={partnerCommunity.name}
                  />
                  <AvatarFallback className="text-sm font-bold">
                    {getInitials(partnerCommunity.name)}
                  </AvatarFallback>
                </Avatar>
                <div className="min-w-0">
                  <p className="text-sm sm:text-base font-semibold truncate">
                    {partnerCommunity.name}
                  </p>
                  <Badge
                    variant="secondary"
                    className="text-[11px] px-2 py-0 h-5 font-normal mt-0.5"
                  >
                    {partnerCommunity.role}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
