"use client";
import { Button } from "@/components/ui/button";
import EyeHideSolidIcon from "@iconify-react/clarity/eye-hide-solid";
import EyeSolidIcon from "@iconify-react/clarity/eye-solid";
import MoneyIcon from "@iconify-react/tdesign/money";
import Overview from "@/components/Home/Overview";
import ListingOverveiw from "@/components/Home/ListingOverveiw";
import RecentActivities from "@/components/Home/RecentActivities";
import Pill from "@/components/Pill";
import { useQuery } from "@tanstack/react-query";
import { getDashboard } from "@/actions/user/user.query";
import HomeEmptyState from "@/components/Home/HomeEmptyState";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { getWalletQuery } from "@/actions/wallet/wallet.query";
import { formatDecimal, formatNumber } from "@/lib/utils";
import { ACTIVITIES } from "@/types/user.type";

const ENVIRONMENTAL_ACTIVITIES: string[] = [
  ACTIVITIES.RUN_ENVIRONMENTAL_CAMPAIGNS,
  ACTIVITIES.ORGANIZE_COLLECTION_DRIVES,
  ACTIVITIES.MANAGE_COMMUNITY_OUTREACH,
  ACTIVITIES.PARTNER_WITH_RECYCLERS,
];

const getPermissionSubtitle = (activities: string[] = []) => {
  const permissions: string[] = [];

  if (activities.includes(ACTIVITIES.SELL)) permissions.push("listings", "sales");
  if (activities.includes(ACTIVITIES.BUY)) permissions.push("purchases");
  if (activities.includes(ACTIVITIES.PROCESS_RECYCLE)) permissions.push("recycling activities");
  if (
    activities.some((activity) => ENVIRONMENTAL_ACTIVITIES.includes(activity))
  ) {
    permissions.push("environmental initiatives");
  }

  if (permissions.length === 0) return "View your account activity and impact";
  if (permissions.length === 1) return `Manage your ${permissions[0]}`;
  if (permissions.length === 2) return `Manage your ${permissions[0]} and ${permissions[1]}`;
  return `Manage your ${permissions.slice(0, -1).join(", ")}, and ${permissions[permissions.length - 1]}`;
};

export default function Home() {
  const [isBalanceVisible, setIsBalanceVisible] = useState(true);
  const router = useRouter();
  const { data: dashboardData, isPending } = useQuery(getDashboard);
  const { data:walletData, isPending: walletDatapending } = useQuery(getWalletQuery);

  const hasData =
    dashboardData &&
    (dashboardData?.recentActivity.length !== 0 ||
      dashboardData.recentListings.length !== 0);

  const accountType = dashboardData?.context.accountType;
  const activities = dashboardData?.context.activities;
  const recentActivities = dashboardData?.recentActivity;
  const recentListing = dashboardData?.recentListings;
  const totalWasteRecovered = dashboardData?.overview.totalRecordedQuantityKg;
  const totalValue = dashboardData?.overview.totalEstimatedListingValue;
  const ecosystemActivity = dashboardData?.overview.totalActivities;

  const isSeller = activities?.includes("SELL");

  return (
    <div className="flex py-6 flex-col gap-8 h-full px-6 md:px-8 overflow-auto w-full">
      <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-6 md:gap-0">
        <div className="flex flex-col gap-1">
          <div className="flex flex-col gap-0.5">
            <p className="text-m-bold capitalize ">
              {accountType?.toLocaleLowerCase()}
            </p>
            <p className="text-s font-normal">
              {getPermissionSubtitle(activities)}
            </p>
          </div>
          {accountType !== "NGO" && (
            <div className="flex gap-3">
              {activities?.map((item) => (
                <Pill key={item} small className="capitalize">
                  {item.toLocaleLowerCase()}
                </Pill>
              ))}
            </div>
          )}
        </div>
        <div className=" bg-brand-500 text-white md:text-inherit md:bg-transparent  md:shadow-[0px_1px_4px_0px_#0000000D,0px_1px_4px_0px_#0000001A] rounded-2xl p-4 flex gap-7 items-center justify-between md:items-start md:justify-start">
          <div className="flex gap-4">
            <div className="size-9 rounded-full bg-brand-50 flex">
              <MoneyIcon className="size-4  m-auto text-brand-500" />
            </div>
            <div className="flex flex-col">
              <p className="text-s">Wallet Balance</p>
              <div className="flex gap-6 items-center">
                <p className="">
                  {isBalanceVisible
                    ? `₦ ${formatNumber(formatDecimal(walletData?.available ?? 0))}`
                    : "₦ ••••••"}
                </p>
                <button
                  type="button"
                  onClick={() => setIsBalanceVisible((visible) => !visible)}
                  aria-label={
                    isBalanceVisible ? "Hide balance" : "Show balance"
                  }
                  aria-pressed={isBalanceVisible}
                  className="cursor-pointer"
                >
                  {isBalanceVisible ? (
                    <EyeSolidIcon className="size-4" aria-hidden="true" />
                  ) : (
                    <EyeHideSolidIcon className="size-4" aria-hidden="true" />
                  )}
                </button>
              </div>
            </div>
          </div>
          <Button
            variant="outline"
            onClick={() => router.push("/wallet-and-transactions")}
            className="rounded-full md:rounded-md bg-transparent border-white md:border-brand-500! h-fit md:h-8  md:px-4!"
          >
            <p className="text-s font-semibold md:text-heading-xs-semibold text-white md:text-brand-700">
              View Wallet
            </p>
          </Button>
        </div>
      </div>
      <div
        className={`w-full ${isPending || hasData ? "block" : "hidden md:block"}`}
      >
        <Overview
          totalWasteRecovered={totalWasteRecovered}
          totalValue={totalValue}
          ecosystemActivity={ecosystemActivity}
        />
      </div>
      {isPending ? (
        <>
          <RecentActivities activities={[]} isLoading />
        </>
      ) : hasData ? (
        <>
          {isSeller && <ListingOverveiw listing={recentListing ?? []} />}
          <RecentActivities activities={recentActivities ?? []} />
        </>
      ) : (
        <HomeEmptyState activities={dashboardData?.context.activities} />
      )}
    </div>
  );
}
