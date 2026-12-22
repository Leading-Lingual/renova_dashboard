"use client";
import Heading from "@/components/Heading";
import Image from "next/image";
import Link from "next/link";
import WhiteLogo from "@/assets/logo-white.svg";
import SectionCard from "@/components/SectionCard";

const Articles = () => {
  const articleGroups = [
    {
      type: "Profile & Account",
      articles: [
        "Understanding Renova Account Types",
        "How to Create a Renova Account",
        "How to Verify Your Account",
        "How to Change Your Password",
        "How to Switch Between Your Account Roles",
        "How to Deactivate or Delete Your Account",
      ],
    },
    {
      type: "Payment",
      articles: [
        "How to Withdraw Money from Your Wallet",
        "How to Add Money to Your Renova Wallet",
        "Understanding Your Transaction History",
        "What Happens When a Payment Fails?",
        "What Happens When a Winning Bidder Doesn't Pay?",
        "Understanding Renova's Transaction Fees",
      ],
    },
    {
      type: "Pickup & Delivery",
      articles: [
        "How Pickup and Delivery Work on Renova",
        "How to Track Your Order",
        "What to Do If Your Pickup Is Delayed",
        "What Happens If a Seller Isn't Available for Pickup?",
        "What to Do If Your Materials Are Not Delivered",
        "Understanding Pickup and Delivery Responsibilities",
      ],
    },

    {
      type: "Safety & Security",
      articles: [
        "How Renova Keeps Your Account Secure",
        "How to Identify and Avoid Scams",
        "How Renova Verifies Listed Materials",
        "Protecting Your Personal and Financial Information",
        "Understanding Renova's Buyer and Seller Protection",
        "What to Do If You Suspect Your Account Has Been Compromised",
      ],
    },
  ];

  return (
    <div className="flex h-full w-full flex-col overflow-hidden">
      <div className="flex-col overflow-clip bg-brand-700  flex w-full justify-center items-center py-[20.5px] md:py-[37.5px]  relative">
        <Link href="/">
          <Image
            alt="logo"
            src={WhiteLogo}
            className="hidden md:block absolute top-6 left-20 w-34.75 h-13"
          />
        </Link>
        <div className="p-6 flex w-full ">
          <Heading
            containerClass="justify-center! text-center"
            titleClassName=" text-white! text-xl md:text-2xl"
            subTitleClassName=" text-white!"
            title="Articles"
            subtitle="Find answers, explore guides and articles and understand everything you need"
          />
        </div>
      </div>
      <div className="md:py-11.75 h-full overflow-auto w-full ">
        <div className="max-w-200 flex flex-col  gap-10 m-auto w-full p-6 py-7.25 md:px-8 lg:p-0">
          {articleGroups.map((item) => (
            <SectionCard useAccordion={false} key={item.type} title={item.type}>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-y-4 gap-x-14">
                {item.articles.map((itemArticle) => (
                  <Link
                    // href={`/help-and-support/articles/${itemArticle.replaceAll(" ", "-").toLowerCase()}`}
                    href={"#"}
                    key={itemArticle}
                  >
                    <p className="text-s">{itemArticle}</p>
                  </Link>
                ))}
              </div>
            </SectionCard>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Articles;
