"use client";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useRouter } from "next/navigation";
import Verifyicon from "@iconify-react/uix-sharp/kyc-legal"

export function KycReminderDialog({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const router = useRouter();

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        showCloseButton={false}
        className="w-full max-w-130 gap-0 rounded-md px-6 pb-6 pt-6"
      >
        <DialogHeader className="items-center text-center">
          <div className="mb-4 flex size-11 items-center justify-center rounded-full bg-brand-500 text-white">
            <Verifyicon className="size-6" strokeWidth={1.8} />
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
            onClick={() => onOpenChange(false)}
            className="h-10 flex-1 border-brand-500 text-brand-800 hover:bg-brand-50"
          >
            Maybe Later
          </Button>
          <Button
            type="button"
            onClick={() => {
              onOpenChange(false);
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
