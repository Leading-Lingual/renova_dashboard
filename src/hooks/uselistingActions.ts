"use client";
import { useCallback } from "react";
import {
  useMutation,
  UseMutationOptions,
  WithRequired,
} from "@tanstack/react-query";
import { toast } from "sonner";
import {
  ArchiveListingMutation,
  PublishListingMutation,
  RestoreListingMutation,
  UnPublishListingMutation,
} from "@/actions/listing/listing.mutation";
import { saveListingMutation, unSaveListingMutation } from "@/actions/marketplace/marketplace.mutation";
import { useKycActionGate } from "@/hooks/useKycActionGate";

type ListingActionConfig = {
  mutation: WithRequired<
    UseMutationOptions<"", Error, string, unknown>,
    "mutationKey"
  >;
  successMessage: string;
  errorMessage: string;
};
const useListingAction = ({
  mutation,
  successMessage,
  errorMessage,
}: ListingActionConfig) => {
  const { mutate, ...rest } = useMutation(mutation);

  const run = useCallback(
    (listingId: string) =>
      mutate(listingId, {
        onSuccess: () => toast.success(successMessage),
        onError: (error) => toast.error(error.message || errorMessage),
      }),
    [mutate, successMessage, errorMessage],
  );

  return { run, ...rest };
};

export const useListingActions = () => {
  const { isKycDialogOpen, setIsKycDialogOpen, runIfKycVerified } =
    useKycActionGate();
  const archive = useListingAction({
    mutation: ArchiveListingMutation,
    successMessage: "Listing archived!",
    errorMessage: "Failed to archive listing",
  });

  const restore = useListingAction({
    mutation: RestoreListingMutation,
    successMessage: "Listing restored!",
    errorMessage: "Failed to restore listing",
  });

  const gatedRestore = {
    ...restore,
    run: async (listingId: string) =>
      runIfKycVerified(() => restore.run(listingId)),
  };

  const publish = useListingAction({
    mutation: PublishListingMutation,
    successMessage: "Listing published!",
    errorMessage: "Failed to publish listing",
  });

  const gatedPublish = {
    ...publish,
    run: async (listingId: string) =>
      runIfKycVerified(() => publish.run(listingId)),
  };

  const unPublish = useListingAction({
    mutation: UnPublishListingMutation,
    successMessage: "Moved to draft",
    errorMessage: "Failed to convert to draft",
  });

  const save = useListingAction({
    mutation: saveListingMutation,
    successMessage: "Listing saved!",
    errorMessage: "Failed to save listing",
  });

  const unSave = useListingAction({
    mutation: unSaveListingMutation,
    successMessage: "Listing removed saved!",
    errorMessage: "Failed to remove listing",
  });

  const isAnyPending =
    archive.isPending ||
    gatedRestore.isPending ||
    gatedPublish.isPending ||
    unPublish.isPending ||
    save.isPending ||
    unSave.isPending;

  return {
    archive,
    restore: gatedRestore,
    publish: gatedPublish,
    unPublish,
    save,
    unSave,
    isAnyPending,
    isKycDialogOpen,
    setIsKycDialogOpen,
  };
};
