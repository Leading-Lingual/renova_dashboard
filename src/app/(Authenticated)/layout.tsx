"use client";
import { getUserProfile } from "@/actions/user/user.query";
import NavBar from "@/components/NavBar";
import SideBar from "@/components/SideBar";
import UserActivityGuard from "@/components/UserActivityGuard";
import { KycReminderDialog } from "@/components/Account/KYC/KycReminderDialog";
import { getKycDetails } from "@/actions/user/user.query";
import { useQuery } from "@tanstack/react-query";
import { Loader2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useTransition } from "react";
import { useState } from "react";

const AuthenticatedLayout: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const { data, isPending: isUserProfileLoading } = useQuery(getUserProfile);
  const { data: kyc, isSuccess: isKycLoaded } = useQuery(getKycDetails);
  const [isInitialReminderDismissed, setIsInitialReminderDismissed] =
    useState(false);
  const router = useRouter();
  const [isRouting, handleRoute] = useTransition();
  const needsOnboarding = data !== undefined && !data.isProfileComplete;

  useEffect(() => {
    if (data && !data.isProfileComplete) {
      handleRoute(() => router.replace("/onboarding"));
    }
  }, [data, router]);

  return (
    <main className="flex h-full w-full">
      {isRouting || needsOnboarding ? (
        <Loader2 className="animate-spin m-auto" />
      ) : (
        <>
          <SideBar />
          <div className="flex flex-col w-full">
            <NavBar />
            <KycReminderDialog
              open={
                isKycLoaded &&
                kyc?.isKycVerified === false &&
                !isInitialReminderDismissed
              }
              onOpenChange={(open) => {
                if (!open) setIsInitialReminderDismissed(true);
              }}
            />
            <UserActivityGuard>
              {isUserProfileLoading ? (
                <Loader2 className="animate-spin m-auto" />
              ) : (
                children
              )}
            </UserActivityGuard>
          </div>
        </>
      )}
    </main>
  );
};

export default AuthenticatedLayout;
