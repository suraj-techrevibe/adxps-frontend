import { UserCheck, RefreshCw } from "lucide-react";
import { EventInfo } from "@workspace/types/event";

type Props = {
  minimumAge: EventInfo["minimumAge"];
  isTransferable: EventInfo["isTransferable"];
};

export function EventDetailInfo({ minimumAge, isTransferable }: Props) {
  return (
    <div className="space-y-3">
      <h4 className="text-xl font-bold">Additional Information</h4>

      <div className="flex flex-wrap gap-2">
        <div className="inline-flex items-center gap-1.5 rounded-full border bg-card px-3 py-1.5 text-sm">
          <UserCheck className="size-3.5 text-muted-foreground" />
          <span className="font-medium">Age:</span>
          <span className="text-muted-foreground">
            {minimumAge ? `${minimumAge}+ only` : "All ages"}
          </span>
        </div>

        <div className="inline-flex items-center gap-1.5 rounded-full border bg-card px-3 py-1.5 text-sm">
          <RefreshCw className="size-3.5 text-muted-foreground" />
          <span className="font-medium">Transfer:</span>
          <span className="text-muted-foreground">
            {isTransferable ? "Allowed" : "Not Allowed"}
          </span>
        </div>
      </div>
    </div>
  );
}
