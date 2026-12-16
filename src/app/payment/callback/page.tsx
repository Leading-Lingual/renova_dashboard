"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { Loader2 } from "lucide-react";
import PaymentCallback from "@/components/payment/PaymentCallback";

function CallbackContent() {
  const params = useSearchParams();
  const reference = params.get("reference")?.trim() || params.get("trxref")?.trim() || "";

  return (
    <main className="flex min-h-screen w-full items-center justify-center bg-gray-50 px-6 py-10">
      <div className="w-full max-w-130 rounded-2xl bg-white p-6 shadow-sm md:p-10">
        <PaymentCallback key={reference} reference={reference} />
      </div>
    </main>
  );
}

export default function PaymentCallbackPage() {
  return (
    <Suspense fallback={<div className="flex min-h-screen items-center justify-center"><Loader2 className="size-9 animate-spin text-product" aria-label="Loading payment callback" /></div>}>
      <CallbackContent />
    </Suspense>
  );
}
