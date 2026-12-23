"use client";

import { useRouter } from "next/navigation";
import { useMutation, useQueries, useQuery, useQueryClient } from "@tanstack/react-query";
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { toast } from "sonner";
import Flag from "@iconify-react/ant-design/flag-outlined";
import {
  getLogisticsItemQuery,
  getOrderDetailQuery,
} from "@/actions/orders/orders.query";
import {
  submitBuyerVerificationMutation,
  submitSellerHandoverMutation,
} from "@/actions/orders/fulfilment.mutation";
import { getUser } from "@/actions/user/user.query";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import Heading from "@/components/Heading";
import Image from "next/image";
import WhiteLogo from "@/assets/logo-white.svg";
import {
  orderVerificationSchema,
  type OrderVerificationFormValues,
} from "@/validations/order-verification.validation";
import VerificationChoice from "@/components/orders/Verification/VerificationChoice";
import VerificationEvidenceSection from "@/components/orders/Verification/VerificationEvidenceSection";
import VerificationSection from "@/components/orders/Verification/VerificationSection";
import OrderVerificationSkeleton from "@/components/orders/Verification/OrderVerificationSkeleton";

export default function OrderVerificationContent({
  orderId,
}: {
  orderId: string;
}) {
  const router = useRouter();
  const queryClient = useQueryClient();
  const sellerHandover = useMutation(submitSellerHandoverMutation);
  const buyerVerification = useMutation(submitBuyerVerificationMutation);
  const {
    data: order,
    isPending: orderPending,
    isError: orderError,
  } = useQuery(getOrderDetailQuery(orderId));
  const {
    data: me,
    isPending: userPending,
    isError: userError,
  } = useQuery(getUser);
  const isBuyer = order?.buyer.id === me?.id;
  const logisticsItemQueries = useQueries({
    queries: (isBuyer ? (order?.items ?? []) : []).map((item) =>
      getLogisticsItemQuery(orderId, item.listingId),
    ),
  });
  const canVerifyReceipt =
    !isBuyer ||
    (logisticsItemQueries.length > 0 &&
      logisticsItemQueries.every((query) => query.data?.canVerifyReceipt === true));
  const isCheckingReceipt =
    isBuyer && logisticsItemQueries.some((query) => query.isPending);
  const blockBuyerVerification =
    isBuyer && (!canVerifyReceipt || isCheckingReceipt);
  const roleLoaded = Boolean(order && me);
  const form = useForm<OrderVerificationFormValues>({
    resolver: zodResolver(orderVerificationSchema),
    defaultValues: {
      role: isBuyer ? "BUYER" : "SELLER",
      materialMatches: undefined,
      evidence: [],
      message: "",
      confirmed: false,
      quantityReceived: 0,
      materialCondition: undefined,
      handedOver: undefined,
      quantityHandedOver: 0,
      recipient: undefined,
    },
  });

  const onSubmit = async (values: OrderVerificationFormValues) => {
    try {
      if (isBuyer) {
        const received = (values.quantityReceived ?? 0) > 0;
        const updatedOrder = await buyerVerification.mutateAsync({
          orderId,
          images: values.evidence,
          report: {
            kind: "BUYER_VERIFICATION",
            received,
            ...(received ? {
              materialMatches: values.materialMatches === "yes",
              condition: values.materialCondition?.toUpperCase() as "GOOD" | "FAIR" | "POOR" | "CONTAMINATED" | "DAMAGED",
            } : {}),
            quantityKg: received ? values.quantityReceived! : 0,
            ...(values.message.trim() ? { notes: values.message.trim() } : {}),
          },
        });
        queryClient.setQueryData(["orderDetail", orderId], updatedOrder);
      } else {
        const handedOver = values.handedOver === "yes";
        const updatedOrder = await sellerHandover.mutateAsync({
          orderId,
          images: values.evidence,
          report: {
            kind: "SELLER_HANDOVER",
            handedOver,
            ...(handedOver ? { materialMatches: values.materialMatches === "yes" } : {}),
            quantityKg: handedOver ? values.quantityHandedOver! : 0,
            recipient: handedOver
              ? values.recipient === "buyer" ? "BUYER" : "AUTHORIZED_REPRESENTATIVE"
              : "NOBODY",
            accurate: values.confirmed,
            ...(values.message.trim() ? { notes: values.message.trim() } : {}),
          },
        });
        queryClient.setQueryData(["orderDetail", orderId], updatedOrder);
      }
      toast.success(isBuyer ? "Material verification submitted." : "Handover submitted.");
      router.back();
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Unable to submit. Please try again.");
    }
  };

  return (
    <div className="flex h-full w-full flex-col overflow-hidden">
      <div className="relative flex w-full flex-col items-center justify-center overflow-clip bg-brand-700 py-[20.5px] md:py-[37.5px]">
        <Image
          alt="Renova Africa"
          src={WhiteLogo}
          className="absolute left-6 top-5 hidden h-13 w-34.75 md:left-20 lg:block"
        />
        <div className="flex w-full justify-center p-6 text-center">
          <Heading
            containerClass="justify-center! text-center"
            titleClassName="text-white! text-xl md:text-2xl"
            subTitleClassName="text-white!"
            title={
              isBuyer
                ? "Buyer’s Complete Order Material Verification"
                : roleLoaded
                  ? "Seller’s Complete Order Fulfilment"
                  : "Order Verification"
            }
            subtitle={
              isBuyer
                ? "Confirm that the materials you received match your order."
                : roleLoaded
                  ? ""
                  : "Review and confirm order materials or fulfillment."
            }
          />
        </div>
      </div>

      <main className="h-full w-full overflow-auto md:py-11.75">
        {orderPending || userPending ? (
          <OrderVerificationSkeleton />
        ) : orderError || userError || !order || !me ? (
          <div
            className="mx-auto w-full max-w-201.5 px-6 py-8 md:px-8"
            role="alert"
          >
            <p className="rounded-[8px] border border-danger-100 bg-danger-50 p-4 text-sm text-danger-500">
              Unable to load this order. Please try again.
            </p>
          </div>
        ) : (
          <div className="m-auto flex w-full max-w-201.5 flex-col gap-8 p-6 py-7.25 md:px-8 lg:p-0">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="text-xl font-semibold text-black-500">
                  {isBuyer ? "Order Verification" : "Order Fulfillment"}
                </h2>
                <p className="mt-1 text-sm text-black-400">
                  {isBuyer
                    ? "Confirm that the materials received match your order."
                    : "Confirm that the materials have been prepared and handed over to the buyer."}
                </p>
              </div>
              {isBuyer && (
                <Button
                  type="button"
                  variant="ghost"
                  className="shrink-0 gap-2 text-sm"
                >
                  <Flag className="size-4" aria-hidden="true" /> Report Issue
                </Button>
              )}
            </div>

            <form
              onSubmit={form.handleSubmit(onSubmit)}
              className="flex flex-col gap-5"
            >
              {isBuyer && !canVerifyReceipt && !isCheckingReceipt && (
                <p className="text-sm font-bold text-brand-500" role="status">
                  Waiting for seller to confirm handover.
                </p>
              )}
              <VerificationSection title="Material Preparation">
                {isBuyer ? (
                  <div className="flex flex-col gap-2">
                    <p className="text-sm text-black-400">
                      Does the material type match your order?
                    </p>
                    <VerificationChoice
                      control={form.control}
                      name="materialMatches"
                      disabled={blockBuyerVerification}
                      options={[
                        {
                          value: "yes",
                          label: isBuyer
                            ? "Yes, it matches"
                            : "Materials match the original listing.",
                        },
                        {
                          value: "no",
                          label: isBuyer
                            ? "No, it is different"
                            : "No, materials do not match.",
                        },
                      ]}
                    />
                  </div>
                ) : (
                  <label className="flex items-center gap-3 text-sm text-black-500">
                    <Controller
                      control={form.control}
                      name="materialMatches"
                      render={({ field }) => (
                        <Checkbox
                          checked={field.value === "yes" ? true : false}
                          disabled={blockBuyerVerification}
                          onBlur={field.onBlur}
                          onCheckedChange={(checked) =>
                            field.onChange(checked ? "yes":"no")
                          }
                          className="size-7 rounded-[6px] border-black-100"
                        />
                      )}
                    />
                    Materials match the original listing.
                  </label>
                )}
              </VerificationSection>

              {isBuyer ? (
                <VerificationSection title="Quantity Verification & Material Condition">
                  <div className="flex flex-col gap-2">
                  </div>
                  <div className="flex flex-col gap-4 md:flex-row md:gap-12">
                    <Field
                      className="flex-1"
                      data-invalid={
                        form.formState.errors.quantityReceived != null
                      }
                    >
                      <FieldLabel
                        htmlFor="quantity-received"
                        className="text-m-medium text-brand-800"
                      >
                        What quantity did you receive?
                      </FieldLabel>
                      <Controller
                        control={form.control}
                        name="quantityReceived"
                        render={({ field, fieldState }) => (
                          <>
                            <Input
                              id="quantity-received"
                              disabled={blockBuyerVerification}
                              type="text"
                              inputMode="numeric"
                              placeholder="0"
                              value={
                                field.value == null
                                  ? ""
                                  : field.value.toLocaleString("en-NG")
                              }
                              onBlur={field.onBlur}
                              onChange={(event) => {
                                const value = event.target.value.replace(
                                  /,/g,
                                  "",
                                );
                                if (value === "") {
                                  field.onChange(undefined);
                                  return;
                                }
                                if (!/^\d*\.?\d*$/.test(value)) return;
                                field.onChange(Number(value));
                              }}
                              className="h-11.25! rounded-[12px] border-black-200! md:h-14!"
                            />
                            {fieldState.invalid && (
                              <FieldError errors={[fieldState.error]} />
                            )}
                          </>
                        )}
                      />
                    </Field>
                    <Field
                      className="flex-1"
                      data-invalid={
                        form.formState.errors.materialCondition != null
                      }
                    >
                      <FieldLabel
                        htmlFor="material-condition"
                        className="text-m-medium text-brand-800"
                      >
                        Material condition
                      </FieldLabel>
                      <Controller
                        control={form.control}
                        name="materialCondition"
                        render={({ field, fieldState }) => (
                          <>
                            <Select
                              disabled={blockBuyerVerification}
                              value={field.value}
                              onValueChange={field.onChange}
                            >
                              <SelectTrigger
                                id="material-condition"
                                showIcon={false}
                                aria-invalid={fieldState.invalid}
                                className="h-11.25! w-full border-black-200! border-[0.5px] md:h-14!"
                              >
                                <SelectValue placeholder="Select condition" />
                                <span
                                  aria-hidden="true"
                                  className="ml-auto text-lg leading-none"
                                >
                                  ›
                                </span>
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="good">Good</SelectItem>
                              <SelectItem value="fair">Fair</SelectItem>
                              <SelectItem value="poor">Poor</SelectItem>
                              <SelectItem value="contaminated">Contaminated</SelectItem>
                              <SelectItem value="damaged">Damaged</SelectItem>
                              </SelectContent>
                            </Select>
                            {fieldState.invalid && (
                              <FieldError errors={[fieldState.error]} />
                            )}
                          </>
                        )}
                      />
                    </Field>
                  </div>
                </VerificationSection>
              ) : (
                <VerificationSection
                  title="Handover Confirmation"
                  description="Have you handed over the materials to the buyer?"
                >
                  <VerificationChoice
                      control={form.control}
                      name="handedOver"
                    options={[
                      {
                        value: "yes",
                        label: "Yes, materials have been handed over.",
                      },
                      { value: "no", label: "No, handover did not happen." },
                    ]}
                  />
                  <Field
                    className="flex-1"
                    data-invalid={
                      form.formState.errors.quantityHandedOver != null
                    }
                  >
                    <FieldLabel
                      htmlFor="quantity-handed-over"
                      className="text-m-medium text-brand-800"
                    >
                      Quantity handed over
                    </FieldLabel>
                    <Controller
                      control={form.control}
                      name="quantityHandedOver"
                      render={({ field, fieldState }) => (
                        <>
                          <Input
                            id="quantity-handed-over"
                            type="text"
                            inputMode="numeric"
                            placeholder="0"
                            value={
                              field.value == null
                                ? ""
                                : field.value.toLocaleString("en-NG")
                            }
                            onBlur={field.onBlur}
                            onChange={(event) => {
                              const value = event.target.value.replace(
                                /,/g,
                                "",
                              );
                              if (value === "") {
                                field.onChange(undefined);
                                return;
                              }
                              if (!/^\d*\.?\d*$/.test(value)) return;
                              field.onChange(Number(value));
                            }}
                            className="h-11.25! rounded-[12px] border-black-200! md:h-14!"
                          />
                          {fieldState.invalid && (
                            <FieldError errors={[fieldState.error]} />
                          )}
                        </>
                      )}
                    />
                  </Field>
                  <fieldset className="flex flex-col gap-2">
                    <legend className="mb-2 text-m-medium text-brand-800">
                      Who received the materials?
                    </legend>
                      <VerificationChoice
                        control={form.control}
                        name="recipient"
                        disabled={blockBuyerVerification}
                      columns={3}
                      options={[
                        { value: "buyer", label: "Buyer" },
                        {
                          value: "representative",
                          label: "Authorized representative",
                        },
                        { value: "nobody", label: "Nobody" },
                      ]}
                    />
                  </fieldset>
                </VerificationSection>
              )}

              <VerificationEvidenceSection
                control={form.control}
                name="evidence"
                isBuyer={isBuyer}
                disabled={blockBuyerVerification}
              />

              <VerificationSection
                title="Message (Optional)"
                className="gap-1! lg:gap-1!"
              >
                <Field data-invalid={form.formState.errors.message != null}>
                  <FieldLabel
                    htmlFor="verification-message"
                    className="sr-only"
                  >
                    Message (Optional)
                  </FieldLabel>
                  <Controller
                    control={form.control}
                    name="message"
                    render={({ field, fieldState }) => (
                      <>
                        <Textarea
                          {...field}
                          disabled={blockBuyerVerification}
                          id="verification-message"
                          placeholder="Message"
                          className="min-h-26 border-black-200!"
                        />
                        {fieldState.invalid && (
                          <FieldError errors={[fieldState.error]} />
                        )}
                      </>
                    )}
                  />
                </Field>
              </VerificationSection>

              <label className="flex items-center gap-3 text-sm text-black-500">
                <Controller
                  control={form.control}
                  name="confirmed"
                  render={({ field }) => (
                    <Checkbox
                      checked={field.value}
                      disabled={blockBuyerVerification}
                      onBlur={field.onBlur}
                      onCheckedChange={(checked) =>
                        field.onChange(checked === true)
                      }
                      className="size-7 rounded-[6px] border-black-100"
                    />
                  )}
                />
                {isBuyer
                  ? "I confirm that I have physically received the materials."
                  : "I confirm that the information provided is accurate."}
              </label>
              {form.formState.errors.confirmed && (
                <p className="text-xs text-danger-500" role="alert">
                  {form.formState.errors.confirmed.message}
                </p>
              )}

              <div className="mt-2 flex flex-col-reverse gap-3 sm:flex-row">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => router.back()}
                  className="h-12 w-full border-brand-500 md:h-14! md:flex-1"
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  disabled={
                    form.formState.isSubmitting ||
                    sellerHandover.isPending ||
                    buyerVerification.isPending ||
                    blockBuyerVerification
                  }
                  className="h-12 w-full font-bold md:h-14! md:flex-1"
                >
                  {sellerHandover.isPending || buyerVerification.isPending ? "Submitting…" : `Submit ${isBuyer ? "Material Verification" : "Fulfilment"}`}
                </Button>
              </div>
            </form>
          </div>
        )}
      </main>
    </div>
  );
}
