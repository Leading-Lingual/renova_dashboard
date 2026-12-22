"use client";

import {
  BookText,
  FileText,
  Mail,
  ShoppingBag,
  Star,
  Store,
} from "lucide-react";
import LegalDocumentPage, {
  type LegalSection,
} from "@/components/Legal/LegalDocumentPage";
import Home from "@iconify-react/tabler/home-filled";
import Pointing from "@iconify-react/streamline-cyber/business-pick-user"

const sections: LegalSection[] = [
  {
    id: "introduction",
    title: "Introduction",
    icon: Home,
    content: (
      <>
        <p>
          Welcome to Renova Africa (&quot;Renova&quot;, &quot;we&quot;,
          &quot;our&quot;, or &quot;us&quot;).
        </p>
        <p>
          These Terms and Conditions (&quot;Terms&quot;) govern your access to and use of
          the Renova Africa website, mobile applications, marketplace, wallet
          services, and other related services (collectively referred to as the
          &quot;Platform&quot;).
        </p>
        <p>
          Renova Africa is a circular-economy marketplace designed to connect
          individuals, businesses, recyclers, and organisations to facilitate
          the buying, selling, recovery, and responsible management of
          recyclable and reusable materials.
        </p>
        <p>
          By creating an account, accessing, browsing, or using the Platform,
          you acknowledge that you have read, understood, and agreed to be bound
          by these Terms.
        </p>
        <p>
          If you do not agree with these Terms, you must discontinue using the
          Platform.
        </p>
      </>
    ),
  },
  {
    id: "definitions",
    title: "Definitions",
    icon: BookText,
    content: (
      <div className="space-y-4">
        <p>For the purpose of these Terms:</p>
        <dl className="space-y-4">
          <div><dt className="inline font-bold text-black-700">Renova Africa: </dt><dd className="inline">Refers to the platform and its operating entity.</dd></div>
          <div><dt className="inline font-bold text-black-700">User: </dt><dd className="inline">Any individual, business, organisation, or other entity that accesses or uses the Platform.</dd></div>
          <div><dt className="inline font-bold text-black-700">Buyer: </dt><dd className="inline">A registered user who purchases or bids on materials listed on the Platform.</dd></div>
          <div><dt className="inline font-bold text-black-700">Seller: </dt><dd className="inline">A registered user who lists materials for sale on the Platform.</dd></div>
          <div><dt className="inline font-bold text-black-700">Recycler: </dt><dd className="inline">A registered user or business involved in processing, recovering, or recycling materials.</dd></div>
          <div><dt className="inline font-bold text-black-700">NGO: </dt><dd className="inline">A registered non-governmental organisation using Renova&apos;s dedicated organisational features.</dd></div>
          <div><dt className="inline font-bold text-black-700">Marketplace: </dt><dd className="inline">The digital environment where users discover, list, bid on, and transact recyclable and reusable materials.</dd></div>
          <div><dt className="inline font-bold text-black-700">Material: </dt><dd className="inline">Any recyclable, reusable, or recoverable item listed on the Platform.</dd></div>
          <div><dt className="inline font-bold text-black-700">Listing: </dt><dd className="inline">A material advertisement created by a Seller, containing its description, quantity, condition, images, reference price, and other relevant information.</dd></div>
          <div><dt className="inline font-bold text-black-700">Bid: </dt><dd className="inline">An offer submitted by a Buyer indicating the amount they are willing to pay for a listed material.</dd></div>
          <div><dt className="inline font-bold text-black-700">Transaction: </dt><dd className="inline">An agreement between a Buyer and Seller facilitated through the Platform.</dd></div>
          <div><dt className="inline font-bold text-black-700">Wallet: </dt><dd className="inline">The digital account interface through which users view and manage eligible funds, balances, and transactions on Renova.</dd></div>
          <div><dt className="inline font-bold text-black-700">Payment Partner: </dt><dd className="inline">A licensed financial institution or payment service provider engaged to facilitate payment processing and the holding or settlement of customer funds.</dd></div>
          <div><dt className="inline font-bold text-black-700">Fulfilment: </dt><dd className="inline">The process of preparing, dispatching, delivering, receiving, and verifying materials involved in a transaction.</dd></div>
        </dl>
      </div>
    ),
  },
  {
    id: "account-registration-eligibility",
    title: "Account Registration Eligibility",
    icon: FileText,
  },
  {
    id: "account-types-&-roles",
    title: "Account Types & Roles",
    icon: Pointing,
  },
  {
    id: "use-of-the-marketplace",
    title: "Use of the Marketplace ",
    icon: Star,
  },
  {
    id: "seller-responsibilities",
    title: "Seller Responsibilities",
    icon: Store,
  },

  {
    id: "buyer-responsibilities",
    title: "Buyer Responsibilities",
    icon: ShoppingBag,
  },
  {
    id: "contact-information",
    title: "Contact Information",
    icon: Mail,
    content: (
      <p>
        For questions about these Terms and Conditions, contact Renova through
        the{" "}
        <a
          className="text-brand-600 underline"
          href="/help-and-support/create-ticket"
        >
          Help &amp; Support
        </a>{" "}
        page.
      </p>
    ),
  },
];

export default function TermsAndConditionsPage() {
  return (
    <LegalDocumentPage
      title="Terms & Conditions"
      updatedAt="17 December 2026"
      sections={sections}
    />
  );
}
