import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@workspace/ui/components/avatar";
import { EventInfo } from "@workspace/types/event";
import { getInitials } from "@workspace/utils/get-initials";

type Props = {
  guests: EventInfo["guests"];
  organizer: EventInfo["organizer"];
};

export function EventDetailPeople({ guests, organizer }: Props) {
  return (
    <>
      <div className="space-y-3">
        <h4 className="text-lg font-bold">Our Community and Partners</h4>

        <div className="flex gap-3 items-center">
          <Avatar className="border shadow-xs size-12">
            <AvatarImage src={organizer.avatar || ""} alt={organizer.name} />
            <AvatarFallback className="text-sm font-bold">
              {getInitials(organizer.name)}
            </AvatarFallback>
          </Avatar>
          <div>
            <p className="text-base font-semibold">{organizer.name}</p>
            <p className="text-xs text-muted-foreground">Organizer</p>
          </div>
        </div>

        {guests.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-4">
            {guests.map((guest, idx) => (
              <div
                key={idx}
                className="flex gap-2.5 items-center border p-4 rounded-xl shadow-xs"
              >
                <Avatar className="border shadow-xs size-10">
                  <AvatarImage src={guest.avatar || ""} alt={guest.name} />
                  <AvatarFallback className="text-sm font-bold">
                    {getInitials(guest.name)}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <p className="text-base font-semibold">{guest.name}</p>
                  <p className="text-xs text-muted-foreground">{guest.role}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
}
