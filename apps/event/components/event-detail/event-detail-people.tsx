import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@workspace/ui/components/avatar";
import { Button } from "@workspace/ui/components/button";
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
        <h4 className="text-lg font-bold">Organized By</h4>

        <div className="flex gap-3 items-center">
          <Avatar className="border shadow-xs size-12">
            <AvatarImage src="" alt={organizer.name} />
            <AvatarFallback className="text-sm font-bold">
              {getInitials(organizer.name)}
            </AvatarFallback>
          </Avatar>
          <div>
            <p className="text-base font-semibold">{organizer.name}</p>
            <p className="text-xs text-muted-foreground">{organizer.email}</p>
          </div>
        </div>

        <div className="flex gap-2">
          <Button variant="outline" size="sm" className="bg-white/70 text-black/70">
            Contact
          </Button>
          <Button variant="outline" size="sm" className="bg-black/70 text-white">
            + Follow
          </Button>
        </div>
      </div>

      {/* {guests.length > 0 && (
        <div className="space-y-3">
          <h4 className="text-lg font-bold">Guests</h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {guests.map((guest, idx) => (
              <div
                key={idx}
                className="flex gap-2.5 items-center border p-4 rounded-xl shadow-xs"
              >
                <Avatar className="border shadow-xs size-10">
                  <AvatarImage src="" alt={guest.name} />
                  <AvatarFallback className="text-sm font-bold">
                    {getInitials(guest.name)}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <p className="text-base font-semibold">{guest.name}</p>
                  <p className="text-xs text-muted-foreground">{guest.title}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )} */}
    </>
  );
}
