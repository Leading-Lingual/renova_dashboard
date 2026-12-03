"use client";
import Image from "next/image";
import WhiteLogo from "@/assets/logo-white.svg";
import Heading from "@/components/Heading";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";
import { useState } from "react";
import SearchCategoryIcon from "@iconify-react/streamline-flex/search-category-remix";
import ArticleIcon from "@iconify-react/andrsrxn/article-edit";
import FAQIcon from "@iconify-react/streamline-ultimate/contact-us-faq";
import YellowChatIcon from "@/assets/yellowChatIcon.svg";
import VideoIcon from "@iconify-react/akar-icons/video";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { useRouter } from "next/navigation";

const HelpAndSupport = () => {
  const [search, setSearch] = useState("");
  const router = useRouter();
  const helpCategories = [
    {
      title: "Articles",
      subtitle: "View our article list",
      icon: ArticleIcon,
      onClick: () => router.push("/help-and-support/articles"),
    },
    {
      title: "FAQs",
      subtitle: "Go through our FAQs",
      icon: FAQIcon,
      onClick: () => router.push("/help-and-support/faqs"),
    },
    {
      title: "Video Demos",
      subtitle: "Video tutorials",
      icon: VideoIcon,
      onClick: () => null,
    },
  ];
  return (
    <div className="flex h-full w-full flex-col overflow-hidden">
      <div className="flex-col overflow-clip bg-brand-700  flex w-full justify-center items-center py-7.75 md:py-15.5  relative">
        <Link href="/">
          <Image
            alt="logo"
            src={WhiteLogo}
            className="hidden md:block absolute top-6 left-20 w-34.75 h-13"
          />
        </Link>
        <div className="p-6 flex flex-col gap-3.75 w-full z-10">
          <Heading
            containerClass="justify-center! text-center"
            titleClassName=" text-white! text-xl"
            subTitleClassName=" text-white!"
            title="How Can We Help?"
            subtitle="Search our FAQs, articles or browse by keywords."
          />
          <InputGroup className="h-12.5 px-4 max-w-160 w-full border-black-100 m-auto bg-white">
            <InputGroupAddon>
              <SearchCategoryIcon className="size-4" />
            </InputGroupAddon>
            <InputGroupInput
              id="search"
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search for help articles, guides or topics"
            />
          </InputGroup>
        </div>
        <Image
          alt="yellowIcon"
          src={YellowChatIcon}
          className="absolute bottom-5.5 left-1/2"
        />
        <div className="absolute h-10 rounded-full bg-accent-300 -right-5 bottom-1/2 w-13 md:w-20"></div>
        <div className="absolute h-10 rounded-full bg-accent-300 -left-4 md:-left-5 -bottom-4.5 md:bottom-8 w-15"></div>
      </div>
      <div className="md:py-11.75 h-full overflow-auto w-full ">
        <div className="max-w-200 flex flex-col gap-10 m-auto w-full p-6 py-7.25 md:px-8 lg:p-0">
          <Heading
            titleClassName="text-xl"
            title="Help & Support"
            subtitle="Find answers, explore guides or contact our support team for assistance"
          />
          <div className="flex flex-col gap-18">
            <div className="flex flex-col gap-2">
              <Heading
                title="Help categories"
                subtitle="Choose from our resource categories"
                titleClassName="text-base!"
              />
              <div className="gap-4 flex flex-col md:flex-row w-full">
                {helpCategories.map((item) => (
                  <div
                    onClick={item.onClick}
                    key={item.title}
                    className="flex-1 p-3 border rounded-[8px] flex flex-col items-center justify-center gap-3 cursor-pointer"
                  >
                    <div className="rounded-full size-10 bg-brand-50 flex justify-center items-center">
                      <item.icon className="size-6 bg-none text-brand-500 " />
                    </div>
                    <Heading
                      containerClass="justify-center! text-center"
                      title={item.title}
                      subtitle={item.subtitle}
                    />
                  </div>
                ))}
              </div>
            </div>
            <div className="flex flex-col justify-center items-center gap-3">
              <Heading
                containerClass="justify-center! text-center"
                title="Didn’t find an answer to your questions?"
                subtitle="Get in touch with us for details on additional service"
                titleClassName="text-base!"
              />

              <Button className="max-w-145 h-12.5 w-full">
                <Link href="/help-and-support/create-ticket">
                  Create a Ticket
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HelpAndSupport;
