"use client";

import { getKycDetails } from "@/actions/user/user.query";
import { useQueryClient } from "@tanstack/react-query";
import { useCallback, useState } from "react";

export const useKycActionGate = () => {
  const queryClient = useQueryClient();
  const [isKycDialogOpen, setIsKycDialogOpen] = useState(false);

  const runIfKycVerified = useCallback(
    async (action: () => void) => {
      try {
        const kyc = await queryClient.fetchQuery({
          ...getKycDetails,
          staleTime: 0,
        });

        if (kyc.isKycVerified) {
          action();
          return;
        }
      } catch {
        // If verification status cannot be confirmed, do not perform the action.
      }

      setIsKycDialogOpen(true);
    },
    [queryClient],
  );

  return { isKycDialogOpen, setIsKycDialogOpen, runIfKycVerified };
};
