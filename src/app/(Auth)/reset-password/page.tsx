"use client";
import AuthWrapper from "@/components/AuthWrapper";
import FormHeader from "@/components/FormHeader";
import PasswordToggle from "@/components/PasswordToggle";
import { Button } from "@/components/ui/button";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";
import { useRouter } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import PasswordIcon from "@iconify-react/mdi/password";
import { ArrowRightCircle, Loader2 } from "lucide-react";
import { validatePassword } from "@/lib/utils";
import { Controller, useForm, useWatch } from "react-hook-form";
import { resetPasswordSchema } from "@/validations/auth.validation";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useMutation } from "@tanstack/react-query";
import { resetPasswordMutation } from "@/actions/auth/auth.mutation";
import { toast } from "sonner";
import { useResetPassword } from "@/context/ResetPasswordProvider";

function ResetPasswordForm() {
  const router = useRouter();
  const {token}=useResetPassword()

  useEffect(() => {
    if (!token) {
      return router.push("/forgot-password");
    }
  }, [token, router]);
  const [passwordInputType, setPasswordInputType] = useState<
    "text" | "password"
  >("password");
  const [confirmPasswordInputType, setConfirmPasswordInputType] = useState<
    "text" | "password"
  >("password");
  const { mutate: resetPassword, isPending } = useMutation(
    resetPasswordMutation,
  );

  const form = useForm<z.infer<typeof resetPasswordSchema>>({
    resolver: zodResolver(resetPasswordSchema),
    defaultValues: {
      resetToken: token ?? "",
      newPassword: "",
      confirmPassword: "",
    },
  });

  const password = useWatch({ control: form.control, name: "newPassword" });
  
  const ValidPassword = validatePassword(password);

  function onSubmit(data: z.infer<typeof resetPasswordSchema>) {
    resetPassword(data, {
      onSuccess(data) {
        toast.success(data.message);
        router.push(`/login`);
        form.reset();
      },

      onError: (error) => {
        toast.error(error.message);
      },
    });
  }

  return (
    <AuthWrapper>
      <div className="flex bg-white md:rounded-2xl md:px-18.75 md:py-[92.5px] w-full gap-6 md:gap-11  flex-col h-full overflow-auto no-scrollbar">
        <div className="flex flex-col gap-6">
          <FormHeader
            title="Reset Password"
            subtitle="In order to keep your account safe you need to create a strong password."
          />
          <div className="flex flex-col gap-4">
            <form
              className="flex flex-col gap-6"
              onSubmit={form.handleSubmit(onSubmit)}
            >
              <Controller
                control={form.control}
                name="newPassword"
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel
                      htmlFor={field.name}
                      className="text-m-medium text-brand-800"
                    >
                      Password
                    </FieldLabel>

                    <InputGroup className="h-14">
                      <InputGroupAddon>
                        <PasswordIcon className="size-6" />
                      </InputGroupAddon>
                      <InputGroupInput
                        {...field}
                        id={field.name}
                        aria-invalid={fieldState.invalid}
                        type={passwordInputType}
                        placeholder="Create your password"
                      />
                      <InputGroupAddon align="inline-end">
                        <PasswordToggle
                          inputType={passwordInputType}
                          onAction={() =>
                            setPasswordInputType((prev) =>
                              prev === "password" ? "text" : "password",
                            )
                          }
                        />
                      </InputGroupAddon>
                    </InputGroup>
                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </Field>
                )}
              />
              <Controller
                control={form.control}
                name="confirmPassword"
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel
                      htmlFor={field.name}
                      className="text-m-medium text-brand-800"
                    >
                      Confirm Password
                    </FieldLabel>

                    <InputGroup className="h-14">
                      <InputGroupAddon>
                        <PasswordIcon className="size-6" />
                      </InputGroupAddon>
                      <InputGroupInput
                        {...field}
                        id={field.name}
                        aria-invalid={fieldState.invalid}
                        type={confirmPasswordInputType}
                        placeholder="Confirm your password"
                      />
                      <InputGroupAddon align="inline-end">
                        <PasswordToggle
                          inputType={confirmPasswordInputType}
                          onAction={() =>
                            setConfirmPasswordInputType((prev) =>
                              prev === "password" ? "text" : "password",
                            )
                          }
                        />
                      </InputGroupAddon>
                    </InputGroup>
                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </Field>
                )}
              />
            </form>
            <div className="flex flex-col gap-2">
              <p className="text-black-500 text-heading-xs-semibold">
                Your Password must contain
              </p>
              <div className="flex flex-col gap-1">
                {ValidPassword.map((criteria, index) => (
                  <div key={index} className={`flex gap-2 items-center`}>
                    <ArrowRightCircle
                      className={`size-4 ${form.getValues("newPassword") ? (criteria.isValid ? "text-brand-400" : "text-danger-400") : "text-black-200 "} `}
                    />
                    <p
                      className={`text-s ${form.getValues("newPassword") ? (criteria.isValid ? "text-brand-500 font-semibold" : "text-danger-500 font-semibold") : "text-black-300"} `}
                    >
                      {criteria.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-4 items-center text-black-500">
          <Button
            disabled={isPending}
            onClick={form.handleSubmit(onSubmit)}
            className="text-white h-14 w-full"
          >
            {isPending && <Loader2 className="animate-spin" />}
            Reset Password
          </Button>
        </div>
      </div>
    </AuthWrapper>
  );
}

export default function ResetPasswordPage() {
  return (
    <Suspense fallback={null}>
      <ResetPasswordForm />
    </Suspense>
  );
}
