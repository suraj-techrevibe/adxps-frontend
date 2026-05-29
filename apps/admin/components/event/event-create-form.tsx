"use client";

import { EventCreateForm as SharedEventCreateForm } from "@workspace/ui/components/event-create-form";
import { useCreateEventMutation } from "@/store/api/event-api";
import { useUploadAssetMutation, useUploadMultipleAssetsMutation } from "@/store/api/asset-api";

export function EventCreateForm() {
  const [createEvent] = useCreateEventMutation();
  const [uploadAsset] = useUploadAssetMutation();
  const [uploadMultipleAssets] = useUploadMultipleAssetsMutation();

  return (
    <SharedEventCreateForm
      onCreateEvent={async (payload) => { await createEvent(payload).unwrap(); }}
      uploadAsset={(fd) => uploadAsset(fd).unwrap()}
      uploadMultipleAssets={(fd) => uploadMultipleAssets(fd).unwrap()}
    />
  );
}
