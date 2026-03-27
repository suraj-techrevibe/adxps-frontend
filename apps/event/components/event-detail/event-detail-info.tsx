import { RichTextRenderer } from "@/rich-text-editor/rich-text-renderer";
import { EventInfo } from "@workspace/types/event";

type Props = {
  minimumAge: EventInfo["minimumAge"];
  isTransferable: EventInfo["isTransferable"];
  policy: EventInfo["policy"];
};

export function EventDetailInfo({ minimumAge, isTransferable, policy }: Props) {
  return (
    <div className="space-y-3">
      <h4 className="text-xl font-bold">Additional Information</h4>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="border rounded-xl space-y-3 p-6">
          <div>
            <p className="text-sm font-medium">Age limit</p>
            <p className="text-sm text-muted-foreground">
              {minimumAge ? `${minimumAge}+ only` : "Open to all age groups"}
            </p>
          </div>

          <div>
            <p className="text-sm font-medium">Ticket Transfer</p>
            <p className="text-sm text-muted-foreground">
              {isTransferable ? "Allowed" : "Not Allowed"}
            </p>
          </div>
        </div>

        <div className="border rounded-xl p-6">
          <p className="font-medium text-sm">Policy</p>
          {!policy ? (
            <p className="text-muted-foreground text-sm">-</p>
          ) : (
            <RichTextRenderer content={policy} />
          )}
        </div>
      </div>
    </div>
  );
}
