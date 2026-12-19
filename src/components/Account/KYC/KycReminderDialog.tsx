"use client";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { BadgeCheck } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
// import KycLegalIcon from '@iconify-icons/uix-sharp/kyc-legal';

const KYC_CHECK_INTERVAL = 30 * 60 * 1000;

export function KycReminderDialog({
  isKycVerified,
}: {
  isKycVerified: boolean | undefined;
}) {
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);
  const [isDismissed, setIsDismissed] = useState(false);

  useEffect(() => {
    if (isKycVerified === undefined) return;

    const checkKyc = () => {
      if (isKycVerified) {
        setIsOpen(false);
        setIsDismissed(false);
        return;
      }

      if (!isDismissed) setIsOpen(true);
    };

    checkKyc();
    const intervalId = window.setInterval(checkKyc, KYC_CHECK_INTERVAL);
    return () => window.clearInterval(intervalId);
  }, [isDismissed, isKycVerified]);

  const dismiss = () => {
    setIsOpen(false);
    setIsDismissed(true);
  };

  return (
    <Dialog
      open={isOpen}
      onOpenChange={(open) => {
        if (!open) dismiss();
      }}
    >
      <DialogContent
        showCloseButton={false}
        className="w-full max-w-130 gap-0 rounded-md px-6 pb-6 pt-6 "
      >
        <DialogHeader className="items-center text-center">
          <div className="mb-4 flex size-11 items-center justify-center rounded-full bg-brand-500 text-white">
            <BadgeCheck className="size-6" strokeWidth={1.8} />
          </div>
          <DialogTitle className="text-base font-semibold leading-5 text-black-500">
            Verify Your Identity
          </DialogTitle>
          <DialogDescription className="mt-1 text-xs leading-4.5 text-black-500">
            Complete your identity verification to unlock the full Renova Africa
            experience and access all eligible platform features.
          </DialogDescription>
        </DialogHeader>
        <div className="mt-6 flex flex-col gap-2 sm:flex-row">
          <Button
            type="button"
            variant="outline"
            onClick={dismiss}
            className="h-10 flex-1 border-brand-500 text-brand-800 hover:bg-brand-50"
          >
            Maybe Later
          </Button>
          <Button
            type="button"
            onClick={() => {
              setIsOpen(false);
              router.push("/account?tab=KYC");
            }}
            className="h-10 flex-1 bg-brand-500 text-white hover:bg-brand-600"
          >
            Start Verification
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
