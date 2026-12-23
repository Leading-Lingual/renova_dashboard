"use client";
import {
  getLogisticsAgreementQuery,
  getOrderDetailQuery,
  getLogisticsItemQuery,
} from "@/actions/orders/orders.query";
import { getUser } from "@/actions/user/user.query";
import Heading from "@/components/Heading";
import OrderDetailCard from "@/components/orders/OrderDetailCard";
import {
  Progress,
  ProgressLabel,
  ProgressValue,
} from "@/components/ui/progress";
import { useQueries, useQuery } from "@tanstack/react-query";
import { ArrowLeft, Check } from "lucide-react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import dayjs from "dayjs";
import LogisticsConfirmedCard from "@/components/orders/Logistics/LogisticsConfirmedCard";
import CalendarDays from "@iconify-react/akar-icons/calendar";

const OrderDetailsContent = ({ orderId }: { orderId: string }) => {
  const { data, error, isPending } = useQuery(getOrderDetailQuery(orderId));
  const {
    data: me,
    error: userError,
    isPending: isUserPending,
  } = useQuery(getUser);

  const { data: agreement, isPending: isAgreementPending } = useQuery(
    getLogisticsAgreementQuery(orderId),
  );

  const role = data?.buyer.id === me?.id ? "BUYER" : "SELLER";
  const logisticsItemQueries = useQueries({
    queries: (role === "BUYER" ? (data?.items ?? []) : []).map((item) =>
      getLogisticsItemQuery(orderId, item.listingId),
    ),
  });
  const isCheckingReceipt = role === "BUYER" && logisticsItemQueries.some((query) => query.isPending);
  const canVerifyReceipt =
    role !== "BUYER" ||
    (logisticsItemQueries.length > 0 &&
      logisticsItemQueries.every((query) => query.data?.canVerifyReceipt === true));
  const progress =
    data?.status === "COMPLETED" ? 100 : data?.status === "PAID" ? 50 : 0;

  const router = useRouter();
  const canConfirmlogistics = agreement?.canConfirm;

  return (
    <div className="flex h-full w-full flex-col gap-4 overflow-auto px-6 py-6 md:gap-6 md:px-8">
      <ArrowLeft
        className="shrink-0 cursor-pointer"
        onClick={() => router.back()}
      />
      <div className="flex flex-col gap-4">
        <Heading
          titleClassName="text-[20px]"
          title="Order Details"
          subtitle="View and Manage Orders"
        />
        {isPending || isUserPending ? (
          <div
            aria-label="Loading payment and logistics status"
            aria-busy="true"
            className="flex min-h-40 flex-col justify-between gap-5 rounded-lg border border-black-50 bg-[#f8f8f8] p-4 md:min-h-40 md:flex-row md:items-center"
          >
            <div className="flex w-full items-start gap-4">
              <div className="size-7 shrink-0 animate-pulse rounded-full bg-black-50" />
              <div className="flex w-full flex-col gap-3">
                <div className="h-5 w-36 animate-pulse rounded bg-black-50" />
                <div className="h-4 w-full animate-pulse rounded bg-black-50" />
                <div className="h-4 w-5/6 animate-pulse rounded bg-black-50" />
                <div className="h-4 w-48 animate-pulse rounded bg-black-50" />
              </div>
            </div>
            <div className="h-14 w-full shrink-0 animate-pulse rounded-xl bg-black-50 md:w-44" />
          </div>
        ) : (
          data?.status === "PAID" && (
            <section className="flex flex-col items-start justify-between gap-5 rounded-lg border border-black-50 bg-[#f8f8f8] p-4 md:flex-row md:items-center">
              <div className="flex items-start gap-4">
                <div className="flex size-7 shrink-0 items-center justify-center rounded-full bg-brand-500">
                  <Check className="size-5 text-white" aria-hidden="true" />
                </div>
                <div className="flex flex-col gap-2">
                  <h2 className="text-base font-bold text-black-500">
                    {role === "BUYER" ? "Payment Sent" : "Payment received"}
                  </h2>
                  {role === "BUYER" ? (
                    <div
                      className={`${!canConfirmlogistics ? "w-full" : "max-w-182.25"}`}
                    >
                      <p className="text-sm text-black-500">
                        Your payment for Order{" "}
                        <strong>#{data.orderNumber}</strong> has been received
                        by Renova. This payment does not cover logistics.
                      </p>
                      <p className="text-sm text-black-500">
                        Your funds are currently held securely by Renova and
                        have not yet been released to the seller. Payment will
                        only be released once the material has been delivered
                        and you have confirmed receipt. Contact the seller to
                        agree on pickup or delivery arrangements.
                      </p>
                      <p className="text-sm text-black-500">
                        <strong>Important Information:</strong> Please confirm
                        whether you have received the material within the
                        specified confirmation period. If the seller confirms
                        that the material has been sent or delivered but you
                        fail to acknowledge receipt or report an issue within
                        the given timeframe, Renova may proceed with releasing
                        the payment to the seller.
                      </p>
                    </div>
                  ) : (
                    <p
                      className={`text-sm text-black-500 ${!canConfirmlogistics ? "w-full" : "max-w-182.25"}`}
                    >
                      The buyer has successfully paid for this order. Payment
                      does not cover logistics. Contact the buyer to agree on
                      pickup or delivery arrangements. Your payment will be
                      initiated after the buyer has received the material.
                    </p>
                  )}
                  <p className="flex items-center gap-2 text-sm text-black-500">
                    <CalendarDays
                      className="size-5 shrink-0"
                      aria-hidden="true"
                    />
                    Confirmed on{" "}
                    {dayjs(data.paidAt || data.updatedAt).format(
                      "Do MMMM YYYY, h:mm A",
                    )}
                  </p>
                </div>
              </div>
              {canConfirmlogistics && (
                <Button
                  disabled={isAgreementPending}
                  type="button"
                  onClick={() => router.push(`/orders/${orderId}/logistics`)}
                  className="h-14 w-full rounded-xl px-4 text-base font-bold md:w-auto"
                >
                  Coordinate Logistics
                </Button>
              )}
            </section>
          )
        )}
        {data && me && !canConfirmlogistics && (
          <LogisticsConfirmedCard
            isBuyer={role === "BUYER"}
            orderNumber={data.orderNumber}
            onProceed={() => router.push(`/orders/${orderId}/verify`)}
            canVerifyReceipt={canVerifyReceipt}
            isCheckingReceipt={isCheckingReceipt}
          />
        )}
        {data && data.items.length > 1 && (
          <Progress value={progress} className="w-full">
            <ProgressLabel>Order progress</ProgressLabel>
            <ProgressValue />
          </Progress>
        )}
        {isPending || isUserPending ? (
          <div
            aria-label="Loading order details"
            aria-busy="true"
            className="flex flex-col gap-4"
          >
            <div className="h-2 w-full animate-pulse rounded bg-black-50" />
            <div className="flex flex-col w-full gap-4">
              {Array.from({ length: 2 }, (_, index) => (
                <div
                  key={index}
                  className="flex flex-col w-full gap-1 rounded-[8px] border py-2"
                >
                  <div className="flex items-center justify-between px-4 py-1">
                    <div className="flex flex-col gap-2">
                      <div className="h-5 w-32 animate-pulse rounded bg-black-50" />
                      <div className="h-4 w-28 animate-pulse rounded bg-black-50" />
                    </div>
                    <div className="h-5 w-20 animate-pulse rounded bg-black-50" />
                  </div>
                  <hr className="my-2.5 w-full" />
                  <div className="flex w-full gap-5.5 px-4 py-2">
                    <div className="size-16 shrink-0 animate-pulse rounded-[8px] bg-black-50" />
                    <div className="flex flex-1 flex-col gap-3">
                      <div className="flex justify-between gap-4">
                        <div className="h-5 w-32 animate-pulse rounded bg-black-50" />
                        <div className="h-5 w-20 animate-pulse rounded bg-black-50" />
                      </div>
                      <div className="flex justify-between">
                        <div className="h-4 w-12 animate-pulse rounded bg-black-50" />
                        <div className="h-4 w-28 animate-pulse rounded bg-black-50" />
                      </div>
                      <div className="flex justify-between">
                        <div className="h-4 w-16 animate-pulse rounded bg-black-50" />
                        <div className="h-4 w-16 animate-pulse rounded bg-black-50" />
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : data && me ? (
          <div className="flex flex-col gap-4">
            {data.items.map((item) => (
              <OrderDetailCard
                key={item.listingId}
                detail={item}
                orderedAt={data.createdAt}
                OrderTotal={data.summary.total}
                timeline={data.timeline}
                role={role}
              />
            ))}
          </div>
        ) : error || userError ? (
          <div className="text-danger-500"> failed to load orders details</div>
        ) : null}{" "}
      </div>
    </div>
  );
};

export default OrderDetailsContent;
