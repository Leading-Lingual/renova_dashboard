import { Check } from "lucide-react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

interface LogisticsCoordinationSuccessDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  isBuyer: boolean;
  orderId: string;
  orderNumber: string;
}

export default function LogisticsCoordinationSuccessDialog({
  open,
  onOpenChange,
  isBuyer,
  orderId,
  orderNumber,
}: LogisticsCoordinationSuccessDialogProps) {
  const router = useRouter();

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        showCloseButton={false}
        className="w-[calc(100%-2rem)] max-w-130 gap-0 rounded-md bg-white px-6 py-6 text-center text-[#161616] shadow-xl sm:max-w-130"
      >
        <DialogHeader className="items-center gap-3">
          <span className="flex size-11 items-center justify-center rounded-full bg-[#006b2d] text-white">
            <Check className="size-6" strokeWidth={3} aria-hidden="true" />
          </span>
          <DialogTitle className="text-base font-bold leading-5">
            Logistics Coordination Confirmed
          </DialogTitle>
          <DialogDescription className="text-xs leading-[1.45] text-[#333]">
            Your logistics arrangements for Order #{orderNumber} have been
            confirmed. The seller will prepare the order and proceed with the
            agreed fulfillment process.
          </DialogDescription>
        </DialogHeader>
        <p className="mt-4 text-xs leading-[1.45] text-[#333]">
          {isBuyer
            ? "Once you receive the materials, inspect and verify that they match your order before confirming completion on Renova."
            : "Once the materials have been handed over, proceed to fulfillment on Renova."}
        </p>
        <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-center">
          {/* <Button
            type="button"
            variant="outline"
            onClick={() => onOpenChange(false)}
            className="h-10 flex-1 rounded-md border-[#168448] text-xs font-medium text-[#155d35] hover:bg-[#f0f8f2] sm:max-w-45"
          >
            Cancel
          </Button> */}
          <Button
            type="button"
            onClick={() => router.push(`/orders/${orderId}?logisticsCoordinated=true`)}
            className="h-10 flex-1 rounded-md bg-[#006b2d] text-xs font-medium text-white hover:bg-[#005624] sm:max-w-51.25"
          >
            Done
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
