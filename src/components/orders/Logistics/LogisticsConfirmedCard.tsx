import { Check } from "lucide-react";
import dayjs from "dayjs";
import { Button } from "@/components/ui/button";
import CalendarDays from "@iconify-react/akar-icons/calendar";

interface LogisticsConfirmedCardProps {
  isBuyer: boolean;
  orderNumber: string;
  onProceed: () => void;
  canVerifyReceipt?: boolean;
  isCheckingReceipt?: boolean;
}

export default function LogisticsConfirmedCard({
  isBuyer,
  orderNumber,
  onProceed,
  canVerifyReceipt = true,
  isCheckingReceipt = false,
}: LogisticsConfirmedCardProps) {
  return (
    <section className="flex flex-col items-start justify-between gap-4 rounded-lg border border-black-50 bg-[#f8f8f8] p-4 md:flex-row md:items-center">
      <div className="flex min-w-0 items-start gap-4">
        <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-[#00732f]">
          <Check className="size-5 text-white" aria-hidden="true" />
        </span>
        <div className="flex flex-col gap-2">
          <h2 className="text-base font-bold text-black-500">
            Logistics Confirmed for Order #{orderNumber}
          </h2>
          <p className="max-w-182.25 text-sm text-black-500">
            {isBuyer
              ? "Your logistics arrangements have been confirmed. The seller is preparing the materials. Once it is delivered, proceed to verify the materials."
              : "Your logistics arrangements have been confirmed. The next step is to prepare and verify the materials. Only proceed to fulfillment after the material has been handed over to the seller."}
          </p>
          {isBuyer && !canVerifyReceipt && !isCheckingReceipt && (
            <p className="text-sm text-brand-500 font-bold" role="status">
              Waiting for seller to confirm handover.
            </p>
          )}
          {/* <p className="flex items-center gap-2 text-sm text-black-500">
            <CalendarDays className="size-5 shrink-0" aria-hidden="true" />
            Handed over on {dayjs(confirmedAt).format("Do MMMM YYYY, h:mm A")}
          </p> */}
        </div>
      </div>
      <Button
        type="button"
        disabled={isBuyer && (isCheckingReceipt || !canVerifyReceipt)}
        onClick={onProceed}
        className="h-12 w-full shrink-0 rounded-xl px-4 text-sm font-bold md:w-auto"
      >
        {isBuyer
          ? isCheckingReceipt
            ? "Checking handover…"
            : "Verify Material"
          : "Proceed to Fulfillment"}
      </Button>
    </section>
  );
}
