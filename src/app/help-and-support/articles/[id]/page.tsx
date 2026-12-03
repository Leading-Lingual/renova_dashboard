"use client";
import Image from "next/image";
import Link from "next/link";
import Logo from "@/assets/logo.svg";
import { useRouter } from "next/navigation";
import { ArrowLeft, Calendar, Clock, ThumbsDown, ThumbsUp } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import Heading from "@/components/Heading";
import { Button } from "@/components/ui/button";
import SectionCard from "@/components/SectionCard";

const ArticlePage = () => {
  const router = useRouter();
  return (
    <div className="h-full w-full flex flex-col gap-5.75">
      <Link href="/">
        <Image
          alt="logo"
          src={Logo}
          className="hidden md:block ml-20 mt-4 w-34.75 h-13"
        />
      </Link>
      <div className="h-full overflow-auto w-full pb-10 ">
        <div className="max-w-200 flex flex-col  gap-4 m-auto w-full p-6 py-7.25 md:px-8 lg:p-0">
          <ArrowLeft className="cursor-pointer" onClick={() => router.back()} />
          <div className="flex flex-col gap-12">
            <div className="flex flex-col gap-2">
              <div className="flex flex-col">
                <Badge className="bg-brand-50 text-brand-500 px-4 h-8.5 text-s">
                  Payment
                </Badge>
                <div className="flex flex-col gap-2">
                  <p className="font-bold text-2xl">
                    How can I report an incorrect payment?
                  </p>
                  <div className="flex items-center gap-10 text-s">
                    <div className="flex items-center gap-2">
                      <Calendar className="size-4"/>
                      <p className="">Last updated 24th August 2026</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="size-4" />
                      <p className="">2 min read</p>
                    </div>
                  </div>
                  <p className="text-s">
                    Open the transaction in your Wallet and ask for help, or
                    contact Support with the reference.
                  </p>
                </div>
              </div>
              <div className="text-s text-black-500 flex flex-col gap-2 justify-start border-l-[6px] border-brand-500 px-2">
                <div className="flex flex-col gap-2">
                  <p className="text-s font-bold">Option 1</p>
                  <ul className="list-decimal ml-4">
                    <li>
                      All your account records and information will be
                      permanently deleted.
                    </li>
                    <li>Your account cannot be recovered.</li>
                    <li>
                      You cannot undo the deletion once it has been processed.
                    </li>
                  </ul>
                </div>
                <div className="flex flex-col gap-2">
                  <p className="text-s font-bold">Option 2</p>
                  <ul className="list-decimal ml-4">
                    <li>
                      All your account records and information will be
                      permanently deleted.
                    </li>
                    <li>Your account cannot be recovered.</li>
                    <li>
                      You cannot undo the deletion once it has been processed.
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-6">
              <div className=" w-full border rounded-[8px] py-2 px-3 flex justify-between items-center">
                <p className="text-m-bold">Was this article helpful</p>
                <div className="flex gap-5">
                  <Button
                    variant="outline"
                    className="h-10.5 bg-[#F8F8F8] border-black-50"
                  >
                    <ThumbsUp /> Yes
                  </Button>
                  <Button
                    variant="outline"
                    className="h-10.5 bg-[#F8F8F8] border-black-50"
                  >
                    <ThumbsDown /> No
                  </Button>
                </div>
              </div>
              <SectionCard useAccordion={false} title="Related Article">
                <Link href={"#"}>
                  <p className="text-s">
                    Detailed step-by-step guides explaining how Refunds work
                  </p>
                </Link>{" "}
              </SectionCard>
              <div className="flex flex-col justify-center items-center gap-3">
                <Heading
                  containerClass="justify-center! text-center"
                  title="Still need help?"
                  subtitle="If you couldn’t find the answers to your questions, our support team is here to assist you."
                  titleClassName="text-base!"
                />
                <Button className="max-w-145 h-12.5 w-full">
                  <Link href="/help-and-support/create-ticket">
                    Contact Support
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ArticlePage;
