"use client";
import { Button } from "@/components/ui/button";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import Link from "next/link";
import PasswordToggle from "@/components/PasswordToggle";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";
import { Suspense, useState } from "react";
import AuthWrapper from "@/components/AuthWrapper";
import PasswordIcon from "@iconify-react/mdi/password";
import EmailFilledIcon from "@iconify-react/griddy-icons/email-filled";
import FormHeader from "@/components/FormHeader";
import { validatePassword } from "@/lib/utils";
import { ArrowRightCircle, Loader2 } from "lucide-react";
import { SignUpStages } from "./signUpEnum";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/components/ui/input-otp";
import { REGEXP_ONLY_DIGITS } from "input-otp";
import { signUpSchema, verifyEmailSchema } from "@/validations/auth.validation";
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import * as z from "zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import {
  resendOTP,
  signUpMutation,
  verifyEmailMutation,
} from "@/actions/auth/auth.mutation";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { useResendCountdown } from "@/hooks/useResendCountdown";
import { GoogleAuthButton } from "@/components/GoogleAuthButton";
import useQueryParams from "@/hooks/useQueryParams";

const { INITIAL, EMAIL_VERIFICATION } = SignUpStages;

const SignupPage = () => {
  const { get } = useQueryParams();
  const queryClient = useQueryClient();
  const [inputType, setInputType] = useState<"password" | "text">("password");
  const [stage, setStage] = useState<SignUpStages>(() =>
    get("stage") === "email-verification" ? EMAIL_VERIFICATION : INITIAL,
  );
  const isInitialStage = stage === INITIAL;
  const { mutate: signup, isPending: isLoadingSignUp } =
    useMutation(signUpMutation);
  const { mutate: verifyEmail, isPending: isLoadingVerification } =
    useMutation(verifyEmailMutation);
  const { mutate: resend } = useMutation(resendOTP);
  const router = useRouter();
  const { formattedTime, startCountdown, isCounting } = useResendCountdown(60);
  const [isGoogleAuthenticating, setIsGoogleAuthenticating] = useState(false);

  const signupform = useForm<z.infer<typeof signUpSchema>>({
    resolver: zodResolver(signUpSchema),
    defaultValues: {
      email: "",
      password: "",
      confirmPassword: "",
    },
  });

  const otpForm = useForm<z.infer<typeof verifyEmailSchema>>({
    resolver: zodResolver(verifyEmailSchema),
    defaultValues: {
      email: get("email") ?? "",
      otp: "",
    },
  });

  const ValidPassword = validatePassword(signupform.getValues("password"));

  function onSubmit(signupData: z.infer<typeof signUpSchema>) {
    signup(
      { email: signupData.email, password: signupData.password },
      {
        onSuccess: (data) => {
          toast.success(data.message);
          otpForm.reset({ email: signupData.email, otp: "" });
          startCountdown();
          setStage(EMAIL_VERIFICATION);
          signupform.reset();
        },

        onError: (error) => {
          toast.error(error.message);
        },
      },
    );
  }

  function onCodeSubmit(data: z.infer<typeof verifyEmailSchema>) {
    verifyEmail(data, {
      onSuccess(result) {
        queryClient.resetQueries();
        toast.success(result.message);
        if (result.isProfileComplete) {
          router.push("/login");
        } else {
          router.push("/onboarding");
        }
      },

      onError: (error) => {
        toast.error(error.message);
      },
    });
  }

  const handleResendCode = () => {
    resend(
      { email: otpForm.getValues("email") },
      {
        onSuccess(data) {
          toast.success(data.message);
          startCountdown();
        },

        onError: (error) => {
          toast.error(error.message);
        },
      },
    );
  };

  const renderBasedOnStage = () => {
    switch (stage) {
      case INITIAL:
        return (
          <>
            <GoogleAuthButton
              mode="register"
              onAuthStateChange={(authenticating) =>
                setIsGoogleAuthenticating(authenticating)
              }
            />
            <div className="flex items-center gap-4 w-full">
              <hr className="bg-black-100 w-full h-0.5 border-none" />
              <p className="text-black">or</p>
              <hr className="bg-black-100 w-full h-0.5 border-none" />
            </div>
            <form
              id="signup-form"
              onSubmit={signupform.handleSubmit(onSubmit)}
              noValidate
              className="flex flex-col gap-6"
            >
              <Controller
                control={signupform.control}
                name="email"
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel
                      htmlFor={field.name}
                      className="text-m-medium text-brand-800"
                    >
                      Email
                    </FieldLabel>
                    <InputGroup className="h-14">
                      <InputGroupAddon>
                        <EmailFilledIcon className="size-6" />
                      </InputGroupAddon>
                      <InputGroupInput
                        {...field}
                        id={field.name}
                        aria-invalid={fieldState.invalid}
                        type="email"
                        placeholder="Enter your email address"
                        disabled={isGoogleAuthenticating || isLoadingSignUp}
                      />
                    </InputGroup>
                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </Field>
                )}
              />
              <Controller
                control={signupform.control}
                name="password"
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
                        type={inputType}
                        placeholder="Create your password"
                        disabled={isGoogleAuthenticating || isLoadingSignUp}
                      />
                      <InputGroupAddon align="inline-end">
                        <PasswordToggle
                          inputType={inputType}
                          onAction={() =>
                            setInputType((prev) =>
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
              <div className="flex flex-col gap-4">
                <Controller
                  control={signupform.control}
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
                          type={inputType}
                          placeholder="Confirm your password"
                          disabled={isGoogleAuthenticating || isLoadingSignUp}
                        />
                        <InputGroupAddon align="inline-end">
                          <PasswordToggle
                            inputType={inputType}
                            onAction={() =>
                              setInputType((prev) =>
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
                <div className="flex flex-col gap-1">
                  {ValidPassword.map((criteria, index) => (
                    <div key={index} className={`flex gap-2 items-center`}>
                      <ArrowRightCircle
                        className={`size-4  ${signupform.getValues("password") ? (criteria.isValid ? "text-brand-400" : "text-danger-400") : "text-black-200 "} `}
                      />
                      <p
                        className={`text-s ${signupform.getValues("password") ? (criteria.isValid ? "text-brand-500 font-semibold" : "text-danger-500 font-semibold") : "text-black-300"} `}
                      >
                        {criteria.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </form>
          </>
        );
      case EMAIL_VERIFICATION:
        return (
          <>
            <Controller
              control={otpForm.control}
              name="otp"
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <InputOTP
                    {...field}
                    id={field.name}
                    aria-invalid={fieldState.invalid}
                    maxLength={6}
                    pattern={REGEXP_ONLY_DIGITS}
                  >
                    <InputOTPGroup className="flex w-full justify-between">
                      <InputOTPSlot
                        aria-invalid={fieldState.invalid}
                        index={0}
                      />
                      <InputOTPSlot
                        aria-invalid={fieldState.invalid}
                        index={1}
                      />
                      <InputOTPSlot
                        aria-invalid={fieldState.invalid}
                        index={2}
                      />
                      <InputOTPSlot
                        aria-invalid={fieldState.invalid}
                        index={3}
                      />
                      <InputOTPSlot
                        aria-invalid={fieldState.invalid}
                        index={4}
                      />
                      <InputOTPSlot
                        aria-invalid={fieldState.invalid}
                        index={5}
                      />
                    </InputOTPGroup>
                  </InputOTP>
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
            <div className="text-m-medium gap-1 flex items-center m-auto">
              <p>Didn’t receive a code</p>
              <Button
                size="fit"
                variant={"ghost"}
                onClick={handleResendCode}
                disabled={isCounting}
                className={"cursor-pointer"}
              >
                <p className="text-brand-500! text-m-bold!">
                  {isCounting
                    ? `Resend Code in ${formattedTime}`
                    : "Resend OTP"}
                </p>
              </Button>
            </div>
          </>
        );
    }
  };
  return (
    <AuthWrapper
      useFullScreen={!isInitialStage}
      text="Recycle. Earn. Impact. Repeat."
      subtext="
              Upgrade to a smarter way of managing waste. Create your account
              and start turning recyclables into real rewards. Every item you
              recycle brings you one step closer to earning more."
    >
      <div className="h-full w-full flex overflow-hidden bg-white md:rounded-2xl">
        <div className="flex h-full w-full flex-col md:overflow-y-auto justify-center-safe gap-6 md:gap-11 md:px-18.75 md:py-[92.5px]">
          <div className="flex flex-col gap-6 w-full">
            <FormHeader
              title={isInitialStage ? "Create Account" : "OTP Verification"}
              subtitle={
                isInitialStage
                  ? "Sign up to join the future of smarter recycling"
                  : `We sent a 6-digit verification code to ${otpForm.getValues("email")}. Please enter the code below.`
              }
            />
            {renderBasedOnStage()}
          </div>
          <div className="flex flex-col gap-4 items-center text-black-500">
            <Button
              form={isInitialStage ? "signup-form" : undefined}
              type={isInitialStage ? "submit" : "button"}
              disabled={
                isLoadingSignUp ||
                isLoadingVerification ||
                isGoogleAuthenticating
              }
              className="text-white w-full h-14"
              onClick={
                !isInitialStage ? otpForm.handleSubmit(onCodeSubmit) : undefined
              }
            >
              {(isLoadingSignUp || isLoadingVerification) && (
                <Loader2 className="animate-spin" />
              )}
              {isInitialStage ? "Create Account" : "Submit OTP"}
            </Button>
            <div className="text-m-medium gap-1 flex items-center">
              <p>
                {isInitialStage
                  ? "Already have an account?"
                  : "Noticed a typo in your Email"}
              </p>
              {isInitialStage ? (
                <Link href={"/login"} className="text-brand-500 text-m-bold">
                  Log In
                </Link>
              ) : (
                <Button
                  size="fit"
                  variant="ghost"
                  onClick={() => {
                    otpForm.reset({ email: "", otp: "" });
                    setStage(INITIAL);
                  }}
                  className="cursor-pointer"
                >
                  <p className="text-brand-500! text-m-bold!">
                    Edit Email Address
                  </p>
                </Button>
              )}
            </div>
            {isInitialStage && (
              <p className="text-m-medium">
                By submitting, you have agreed to our{" "}
                <Link href="/privacy-policy" className="text-brand-500 underline underline-offset-2">
                  Privacy Policy
                </Link>{" "}and{" "}
                <Link href="/terms-and-conditions" className="text-brand-500 underline underline-offset-2">
                  Terms
                </Link>
              </p>
            )}
          </div>
        </div>
      </div>
    </AuthWrapper>
  );
};

export default function Signup() {
  return (
    <Suspense fallback={null}>
      <SignupPage />
    </Suspense>
  );
}
