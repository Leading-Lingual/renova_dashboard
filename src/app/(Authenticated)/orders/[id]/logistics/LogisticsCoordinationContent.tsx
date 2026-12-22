"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useMutation, useQuery } from "@tanstack/react-query";
import { ArrowLeft, Clock3 } from "lucide-react";
import { getLogisticsAgreementQuery, getOrderDetailQuery } from "@/actions/orders/orders.query";
import { confirmLogisticsAgreementMutation } from "@/actions/orders/logistics.mutation";
import { toast } from "sonner";
import { getUser } from "@/actions/user/user.query";
import { Button } from "@/components/ui/button";
import Arrangement from "@/components/orders/Logistics/Arrangement";
import InfoCard from "@/components/orders/Logistics/InfoCard";
import Heading from "@/components/Heading";
import { Checkbox } from "@/components/ui/checkbox";
import LogisticsCoordinationSuccessDialog from "@/components/orders/Logistics/LogisticsCoordinationSuccessDialog";
import UserIcon from "@iconify-react/ri/user-fill";
import PhoneIcon from "@iconify-react/boxicons/phone-filled";
import LocationIcon from "@iconify-react/carbon/location-filled";
import CalendarDays from "@iconify-react/akar-icons/calendar";
import Truck from "@iconify-react/hugeicons/pickup-02";

export default function LogisticsCoordinationContent({
  orderId,
}: {
  orderId: string;
}) {
  const router = useRouter();
  const [agreed, setAgreed] = useState(false);
  const [confirmed, setConfirmed] = useState(false);
  const {
    data: order,
    isPending: isOrderPending,
    isError: orderError,
  } = useQuery(getOrderDetailQuery(orderId));
  const {
    data: agreement,
    isPending: isAgreementPending,
    isError: agreementError,
  } = useQuery(getLogisticsAgreementQuery(orderId));
  const confirmAgreementMutation = useMutation(confirmLogisticsAgreementMutation);
  const {
    data: me,
    isPending: isUserPending,
    isError: userError,
  } = useQuery(getUser);

  const loading = isOrderPending || isUserPending || isAgreementPending;
  const isBuyer = order?.buyer.id === me?.id;
  const otherParty = agreement?.counterparty ?? (isBuyer ? order?.seller : order?.buyer);
  const otherPartyName = otherParty
    ? "name" in otherParty
      ? otherParty.name
      : otherParty.fullName
    : undefined;
  const address = isBuyer
    ? agreement?.counterparty.addresses.map((item) => item.formattedAddress).filter(Boolean).join("\n") || order?.seller.location?.formattedAddress ||
      "Contact the seller to confirm the delivery address."
    : agreement?.counterparty.addresses.map((item) => item.formattedAddress).filter(Boolean).join("\n") || order?.deliveryLocation?.formattedAddress ||
      "No delivery address has been provided.";
  const confirmAgreement = async () => {
    if (!agreed || !agreement?.canConfirm || confirmAgreementMutation.isPending) return;
    try {
      await confirmAgreementMutation.mutateAsync(orderId);
      setConfirmed(true);
    } catch (error) {
      toast.error(
        error instanceof Error
          ? error.message
          : "Unable to confirm the logistics agreement. Please try again.",
      );
    }
  };

  return (
    <div className="flex h-full w-full flex-col gap-5 overflow-auto px-6 py-6 md:gap-6 md:px-8">
      <button
        type="button"
        onClick={() => router.back()}
        className="flex w-fit items-center gap-2 text-black-500"
        aria-label="Go back"
      >
        <ArrowLeft className="size-6" aria-hidden="true" />
        <span className="sr-only">Back to order details</span>
      </button>

      {loading ? (
        <div
          className="flex flex-col gap-5"
          aria-label="Loading logistics details"
          aria-busy="true"
        >
          <div className="h-8 w-56 animate-pulse rounded bg-black-50" />
          <div className="h-4 w-80 max-w-full animate-pulse rounded bg-black-50" />
          <div className="grid gap-4 md:grid-cols-3">
            {[1, 2, 3].map((item) => (
              <div
                key={item}
                className="h-24 animate-pulse rounded-lg border border-black-50 bg-black-50/40"
              />
            ))}
          </div>
          <div className="h-52 animate-pulse rounded-lg border border-black-50 bg-black-50/40" />
        </div>
      ) : orderError || userError || agreementError || !order || !me || !agreement ? (
        <div className="text-danger-500" role="alert">
          Unable to load logistics details for this order.
        </div>
      ) : (
        <>
          <header className="flex flex-col gap-1">
            <h1 className="text-2xl font-bold">
              {isBuyer ? "Seller’s Information" : "Buyer’s Information"}
            </h1>
            <p className="text-sm text-black-400">
              View and coordinate logistics for this order here
            </p>
          </header>

          <div className="grid gap-4 md:grid-cols-3 md:gap-8">
            <InfoCard
              icon={<UserIcon />}
              label={isBuyer ? "Seller’s Name" : "Buyer’s Name"}
              value={otherPartyName || "Name unavailable"}
            />
            <InfoCard
              icon={<PhoneIcon />}
              label="Phone Number"
              value={otherParty?.phoneNumber || "Phone number unavailable"}
              href={
                otherParty?.phoneNumber
                    ? `tel:${otherParty.phoneNumber}`
                  : undefined
              }
            />
            <InfoCard
              icon={<LocationIcon />}
              label={
                isBuyer
                  ? "Seller’s Delivery Address"
                  : "Buyer’s Delivery Address"
              }
              value={address}
            />
          </div>

          <section className="flex flex-col gap-6 rounded-lg border border-black-50 p-4 md:p-6">
            <Heading
              titleClassName="text-base! font-bold! tracking-normal!"
              subTitleClassName="text-sm"
              title="Agree on these details"
              subtitle={`Coordinate directly with the ${isBuyer ? "seller" : "buyer"} and
                confirm the arrangements below.`}
            />
            <div className="flex flex-col gap-4 text-sm">
              <Arrangement
                icon={<CalendarDays />}
                label="Pickup/delivery date"
              />
              <Arrangement icon={<Clock3 />} label="Pickup/delivery time" />
              <Arrangement
                icon={<Truck />}
                label="Transportation arrangements"
              />
            </div>
            <div className="flex flex-col gap-1">
              <Heading
                titleClassName="text-base! font-bold! tracking-normal!"
                subTitleClassName="text-sm"
                title="Have you agreed on the logistics?"
                subtitle={`Confirm once you and the ${isBuyer ? "seller" : "buyer"} have
                agreed on the arrangements.`}
              />

              <div className="py-2.5">
                <div className="flex items-center gap-3">
                  <Checkbox
                    checked={agreed}
                    onCheckedChange={(event) => setAgreed(event)}
                    className="size-8 border-black-100 rounded-md"
                  />
                    <p className="whitespace-pre-line text-sm">
                    I confirm that these arrangements have been agreed upon with
                    the {isBuyer ? "seller" : "buyer"}{" "}
                  </p>
                </div>
              </div>
            </div>
          </section>

          <Button
            type="button"
            disabled={!agreed || !agreement.canConfirm || confirmAgreementMutation.isPending}
            onClick={confirmAgreement}
            className="mx-auto h-14 w-full max-w-134.25 rounded-xl text-base font-bold"
          >
            {confirmAgreementMutation.isPending
              ? "Confirming…"
              : agreement.canConfirm
                ? "I Confirm Logistics Agreement"
                : "Logistics Agreement Confirmed"}
          </Button>

          <LogisticsCoordinationSuccessDialog
            open={confirmed}
            onOpenChange={setConfirmed}
            isBuyer={isBuyer}
            orderId={orderId}
            orderNumber={order.orderNumber}
          />
        </>
      )}
    </div>
  );
}
