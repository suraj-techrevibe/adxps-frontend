"use client";

import { useRouter } from "next/navigation";
import { EventCreateForm as SharedEventCreateForm } from "@workspace/ui/components/event-create-form";
import { useCreateEventMutation } from "@/store/api/eventApi";
import { useUploadAssetMutation, useUploadMultipleAssetsMutation, useDeleteAssetMutation } from "@/store/api/asset-api";

export function CreateEventForm() {
  const router = useRouter();
  const [createEvent] = useCreateEventMutation();
  const [uploadAsset] = useUploadAssetMutation();
  const [uploadMultipleAssets] = useUploadMultipleAssetsMutation();
  const [deleteAsset] = useDeleteAssetMutation();

  return (
    <SharedEventCreateForm
      onCreateEvent={async (payload) => {
        await createEvent(payload).unwrap();
        router.push("/organiser/my-events");
      }}
      uploadAsset={(fd) => uploadAsset(fd).unwrap()}
      uploadMultipleAssets={(fd) => uploadMultipleAssets(fd).unwrap()}
      deleteAsset={async (url) => { await deleteAsset({ url }).unwrap(); }}
      submitLabel="Create Event"
    />
  );
}
