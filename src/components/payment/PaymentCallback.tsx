"use client";

import { useEffect, useRef, useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { verifyPaymentMutation } from "@/actions/payment/payment.mutation";
import {
  completeCheckoutSession,
  readCheckoutSession,
} from "@/lib/checkout-session";
import { Check, CircleHelp, CircleX, Clock3 } from "lucide-react";

const statusMessages = {
  PENDING: "Your payment is still processing. Check its status again shortly.",
  FAILED: "Your payment failed. Check your order status before trying again.",
  EXPIRED:
    "This payment session has expired. Return to checkout to start a new payment.",
  REVIEW:
    "Your payment is under review. Please wait for confirmation before trying again.",
};

export default function PaymentCallback({ reference }: { reference: string }) {
  const router = useRouter();
  const started = useRef(false);
  const [hasStarted, setHasStarted] = useState(false);
  const [redirecting, setRedirecting] = useState(false);
  const verification = useMutation(verifyPaymentMutation);
  const { mutate: verifyPayment } = verification;
  const paid =
    verification.data?.paymentStatus === "SUCCESS" &&
    verification.data.purchaseStatus === "PAID";

  useEffect(() => {
    if (started.current || !reference) return;
    started.current = true;
    setHasStarted(true);
    verifyPayment(reference, {
      onSuccess: (result) => {
        if (
          result.paymentStatus === "SUCCESS" &&
          result.purchaseStatus === "PAID"
        ) {
          try {
            if (readCheckoutSession()?.checkout?.reference === reference) {
              completeCheckoutSession(reference);
            }
          } catch {
            // Local session cleanup must not hide a confirmed payment.
          }
          setRedirecting(true);
          window.setTimeout(() => router.replace("/orders"), 1800);
        }
      },
    });
  }, [reference, router, verifyPayment]);

  if (!reference) {
    return (
      <StatusPanel
        tone="warning"
        title="Payment reference missing"
        message="We could not find a payment reference in the callback URL. Open Orders to check whether your payment was recorded."
        action={
          <div className="flex flex-col gap-2">
            <Button
              onClick={() => router.push("/home")}
              className="h-12 md:h-14"
            >
              Go Home
            </Button>
          </div>
        }
      />
    );
  }

  if (!hasStarted || verification.isPending || redirecting) {
    return (
      <div
        className="flex min-h-56 flex-col items-center justify-center gap-4 text-center"
        aria-live="polite"
      >
        <Loader2
          className="size-9 animate-spin text-product"
          aria-hidden="true"
        />
        <h1 className="text-xl font-bold">
          {redirecting ? "Payment successful" : "Verifying payment"}
        </h1>
        <p className="max-w-lg text-sm text-gray-600">
          {redirecting
            ? verification.data?.message ||
              "Your payment is confirmed. Taking you to Orders…"
            : "Please wait while we confirm your payment."}
        </p>
      </div>
    );
  }

  if (verification.isError) {
    return (
      <StatusPanel
        tone="error"
        title="Could not verify payment"
        message={
          verification.error.message ||
          "We could not confirm this payment. Check Orders before trying to pay again."
        }
        action={
          <Button onClick={() => verifyPayment(reference)}>
            Try verification again
          </Button>
        }
      />
    );
  }

  if (verification.data && !paid) {
    const status = verification.data.paymentStatus;
    const purchaseNumber = verification.data?.purchaseId;
    const message =
      verification.data.message ||
      (status === "SUCCESS"
        ? "Payment received; your order confirmation is still processing."
        : statusMessages[status]);
    return (
      <StatusPanel
        tone={status === "FAILED" || status === "EXPIRED" ? "error" : "warning"}
        title={`Payment ${status.toLowerCase()}`}
        message={message}
        purchaseNumber={purchaseNumber}
        action={
          status === "SUCCESS" ? (
            <div className="flex flex-col gap-2">
              <Button
                onClick={() => router.push("/orders")}
                className="h-12 md:h-14"
              >
                View Order Details
              </Button>
              <Button
                onClick={() => router.push("/marketplace")}
                className="h-12 md:h-14"
                variant="outline"
              >
                Continue Shopping
              </Button>
            </div>
          ) : (
            <div className="flex flex-wrap justify-center gap-3">
              {status === "PENDING" && (
                <Button onClick={() => verifyPayment(reference)}>
                  Check again
                </Button>
              )}
              <Button
                variant="outline"
                onClick={() => router.push("/marketplace")}
              >
                Go to MarketPlace
              </Button>
            </div>
          )
        }
      />
    );
  }

  return null;
}

function StatusPanel({
  title,
  message,
  action,
  purchaseNumber,
  orderItems,
  tone = "success",
}: {
  title: string;
  message: string;
  action?: React.ReactNode;
  purchaseNumber?: string;
  orderItems?: string[];
  tone?: "success" | "warning" | "error";
}) {
  const Icon = tone === "warning" ? CircleHelp : tone === "error" ? CircleX : Check;
  const iconColor = tone === "warning" ? "bg-accent-500" : tone === "error" ? "bg-danger-500" : "bg-brand-500";

  return (
    <div className="flex flex-col md:p-2 gap-6" aria-live="polite">
      <div className="flex flex-col gap-2 items-center">
        <div className={`rounded-full size-16 ${iconColor} flex items-center justify-center`}>
          {tone === "warning" && title.toLowerCase().includes("pending") ? (
            <Clock3 className="text-white size-8" />
          ) : (
            <Icon className="text-white size-8" />
          )}
        </div>
        <div className="flex flex-col text-center gap-1">
          <p className="text-xl font-bold">{title}</p>
          {purchaseNumber && (
            <p className="text-m-medium">Purchase {purchaseNumber}</p>
          )}
          <p className="text-s">{message}</p>
        </div>
      </div>
      {orderItems && (
        <div className="bg-brand-50/50 px-4 py-2 flex flex-col gap-5.5">
          {orderItems?.map((item) => (
            <span key={item} className="text-m-bold flex justify-between">
              <p className=""></p>
              <p className=""></p>
            </span>
          ))}
        </div>
      )}
      {action}
    </div>
  );
}
