"use client";

import React from "react";
import { Loader2Icon, SendIcon } from "lucide-react";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@workspace/ui/components/dialog";
import { Input } from "@workspace/ui/components/input";
import { Label } from "@workspace/ui/components/label";
import { toast } from "@workspace/ui/components/sonner";
import { Button } from "@workspace/ui/components/button";
import { PhoneInput } from "@workspace/ui/components/phone-input";

import { EventInfo } from "@workspace/types/event";
import { ApiErrorResponse } from "@workspace/types/response";
import { isObject } from "@workspace/utils/is-object";
import { useInviteGuestToEventMutation } from "@/store/api/event-api";

type EventGuestInviteDialogProps = {
  eventInfo: EventInfo;
  isDialogOpen: boolean;
  handleChangeDialog: (value: boolean) => void;
};

export function EventGuestInviteDialog({
  eventInfo,
  isDialogOpen,
  handleChangeDialog,
}: EventGuestInviteDialogProps) {
  const [email, setEmail] = React.useState("");
  const [name, setName] = React.useState("");
  const [phone, setPhone] = React.useState("");

  const [inviteGuest, { isLoading }] = useInviteGuestToEventMutation();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    if (!email.trim()) {
      toast.error("Guest email is required");
      return;
    }

    try {
      await inviteGuest({
        eventId: eventInfo.id,
        body: {
          email: email.trim(),
          name: name.trim() || undefined,
          phone: (phone || "").trim() || undefined,
        },
      }).unwrap();

      toast.success("Invitation sent successfully");
      setEmail("");
      setName("");
      setPhone("");
      handleChangeDialog(false);
    } catch (error: unknown) {
      let errorMessage = "Failed to send invitation";

      if (error instanceof Error) {
        errorMessage = error.message;
      } else if (isObject(error) && "data" in error) {
        const apiError = (error as { data?: ApiErrorResponse["data"] }).data;
        if (apiError?.message) {
          errorMessage = apiError.message;
        }
      }

      toast.error(errorMessage);
    }
  }

  return (
    <Dialog open={isDialogOpen} onOpenChange={handleChangeDialog}>
      <DialogContent>
        <form onSubmit={handleSubmit}>
          <DialogHeader>
            <DialogTitle className="text-lg">Invite Guest</DialogTitle>
            <DialogDescription>
              Send a ticket invitation to {eventInfo.title}
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="guest-email">
                Guest Email <span className="text-destructive">*</span>
              </Label>
              <Input
                id="guest-email"
                type="email"
                placeholder="guest@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="guest-name">Guest Name</Label>
              <Input
                id="guest-name"
                placeholder="John Doe"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="guest-phone">Guest Phone</Label>
              <PhoneInput
                value={phone || undefined}
                onChange={(v) => setPhone(v || "")}
                placeholder="Enter phone number"
                defaultCountry="AU"
                className="w-full"
              />
            </div>
          </div>

          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => handleChangeDialog(false)}
              disabled={isLoading}
            >
              Cancel
            </Button>
            <Button type="submit" disabled={isLoading}>
              {isLoading ? (
                <Loader2Icon className="size-4 animate-spin" />
              ) : (
                <SendIcon className="size-4" />
              )}
              Send Invitation
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
