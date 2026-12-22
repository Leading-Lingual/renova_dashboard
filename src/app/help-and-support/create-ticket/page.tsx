import NewSupportTicketPage from "@/app/(Authenticated)/support/new-ticket/page";
import Image from "next/image";
import Link from "next/link";
import Logo from "@/assets/logo.svg";

const CreateTicket = () => {
  return (
    <div className="h-full w-full flex flex-col ">
      <Link href="/">
        <Image
          alt="logo"
          src={Logo}
          className="hidden md:block ml-20 mt-4 w-34.75 h-13"
        />
      </Link>
      <div className="md:pb-11.75 h-full overflow-auto w-full">
        <div className="max-w-200 flex flex-col m-auto w-full p-6 py-7.25 md:px-8 lg:p-0">
          <NewSupportTicketPage />
        </div>
      </div>
    </div>
  );
};

export default CreateTicket;
