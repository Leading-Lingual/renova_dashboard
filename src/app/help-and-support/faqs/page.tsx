"use client";
import Heading from "@/components/Heading";
import Image from "next/image";
import Link from "next/link";
import WhiteLogo from "@/assets/logo-white.svg";
import { Badge } from "@/components/ui/badge";
import { useState } from "react";
import { Minus, Plus } from "lucide-react";

const FAQPage = () => {
  const [currentGroup, setCurrentgroup] = useState("Payment");
  const [openQuestion, setOpenQuestion] = useState<string | null>(null);
  const questionGroups = [
    {
      type: "Payment",
      faqs: [
        {
          question: "How do I withdraw money from my Renova wallet?",
          answer:
            "Navigate to your Wallet, select Withdraw, choose or add your verified bank account, enter the amount you wish to withdraw, and submit your request. Your withdrawal will be processed according to the applicable processing timelines",
        },
        {
          question:
            "What happens if my payment fails but my account is debited?",
          answer: "If debited on failed transaction you would receive a refund within 24 to 48 hrs, if this doesn't happen please contact support.",
        },
        {
          question: "Are there transaction or withdrawal fees?",
          answer: "Yes, a small transaction fee is charged on every transaction in Renova",
        },
        {
          question:
            "What happens if I win a bid but fail to make payment within 24 hours?",
          answer: "You would lose the bid and won't be able to bid on that item again",
        },
        {
          question: "What payment methods does Renova accept?",
          answer: "Renova accepts multiple payment methods",
        },
        {
          question: "Can I buy materials without funding my wallet?",
          answer: "Yes, you absolutely can!",
        },
      ],
    },
    {
      type: "Profile & Account",
      faqs: [
        {
          question: "",
          answer: "",
        },
      ],
    },
    {
      type: "Safety & Security",
      faqs: [
        {
          question: "",
          answer: "",
        },
      ],
    },
    {
      type: "Pickup & Delivery",
      faqs: [
        {
          question: "",
          answer: "",
        },
      ],
    },
  ];

  const groupFaqs = questionGroups.find((item) => item.type === currentGroup);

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
            title="Frequently Asked Questions"
            subtitle="Find quick answers to common questions about using Renova."
          />
        </div>
      </div>
      <div className="md:py-11.75 h-full overflow-auto w-full ">
        <div className="max-w-200 flex flex-col  gap-8 m-auto w-full p-6 py-7.25 md:px-8 lg:p-0">
          <div className="flex gap-5.5 overflow-auto ">
            {questionGroups.map((item) => (
              <Badge
                key={item.type}
                variant={currentGroup === item.type ? "default" : "outline"}
                onClick={() =>
                  currentGroup === item.type ? null : setCurrentgroup(item.type)
                }
                className="h-10.25 px-6 text-m-bold! border border-black-100 cursor-pointer"
              >
                {item.type}
              </Badge>
            ))}
          </div>
          <div className="flex flex-col gap-5">
            {groupFaqs?.faqs.map((item, index) => {
              const questionId = `${item.question}-${index}`;
              const isOpen = openQuestion === questionId;

              return item.answer === "" && item.question === "" ? null : (
                <div
                  key={questionId}
                  role="button"
                  tabIndex={0}
                  aria-expanded={isOpen}
                  onClick={() => setOpenQuestion(isOpen ? null : questionId)}
                  onKeyDown={(event) => {
                    if (event.key === "Enter" || event.key === " ") {
                      event.preventDefault();
                      setOpenQuestion(isOpen ? null : questionId);
                    }
                  }}
                  className="cursor-pointer rounded-lg bg-[#F8F8F8] text-black-500"
                >
                  <div className="flex w-full items-center justify-between gap-4 p-4 md:gap-14.75">
                    <div className="flex min-w-0 flex-1 flex-col">
                      <p className="font-bold">{item.question}</p>
                      <div
                        aria-hidden={!isOpen}
                        className={`grid transition-[grid-template-rows,opacity,margin] duration-300 ease-in-out ${isOpen ? "mt-2 grid-rows-[1fr] opacity-100" : "mt-0 grid-rows-[0fr] opacity-0"}`}
                      >
                        <div className="overflow-hidden">
                          <p className="text-s">{item.answer}</p>
                        </div>
                      </div>
                    </div>
                    <button
                      type="button"
                      aria-label={`${isOpen ? "Close" : "Open"} ${item.question}`}
                      tabIndex={-1}
                      aria-hidden="true"
                      className="pointer-events-none shrink-0 rounded p-0.5"
                    >
                      {isOpen ? (
                        <Minus className="size-6" />
                      ) : (
                        <Plus className="size-6" />
                      )}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default FAQPage;
