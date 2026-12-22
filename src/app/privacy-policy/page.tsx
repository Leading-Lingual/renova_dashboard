"use client";

import {  Database, FileText, Mail, Share2, ShieldCheck, UserSearch } from "lucide-react";
import LegalDocumentPage, { type LegalSection } from "@/components/Legal/LegalDocumentPage";
import Home from "@iconify-react/tabler/home-filled"
import Pointing from "@iconify-react/streamline-cyber/business-pick-user"

const sections: LegalSection[] = [
  {
    id: "introduction",
    title: "Introduction",
    icon: Home,
    content: (
      <>
        <p>
          Renova Africa (&quot;Renova&quot;, &quot;we&quot;, &quot;our&quot;, or
          &quot;us&quot;) values your privacy and is committed to protecting the
          personal information of everyone who uses our Platform.
        </p>
        <p>
          This Privacy Policy explains how we collect, use, store, disclose,
          and protect your personal information when you access or use the
          Renova Africa website, mobile applications, marketplace, wallet
          services, and other related services (collectively referred to as the
          &quot;Platform&quot;).
        </p>
        <p>
          To provide these services, we may collect information relating to
          your identity, contact details, account activities, transactions,
          payment records, business operations, and interactions with other
          users.
        </p>
        <p>
          We are committed to handling your information responsibly and in
          accordance with applicable data protection laws, including the
          Nigeria Data Protection Act 2023 (NDPA) and applicable regulatory
          directives.
        </p>
        <p>
          By accessing or using Renova, you acknowledge that you have read and
          understood this Privacy Policy.
        </p>
      </>
    ),
  },
  {
    id: "who-we-are",
    title: "Who We Are",
    icon: Pointing,
    content: (
      <>
        <p>
          Renova Africa operates the Platform and determines how and why
          personal information is processed in connection with its services,
          subject to the specific roles of third-party service providers and
          other parties involved in processing.
        </p>
        <p>
          <strong>Data Controller:</strong> Renova Africa<br />
          <strong>Registered Company Name:</strong> [Insert Registered Legal Entity Name]<br />
          <strong>Website:</strong> [Insert Website URL]<br />
          <strong>Email:</strong> [Insert Official Email Address]<br />
          <strong>Business Address:</strong> [Insert Registered Business Address]<br />
          <strong>Data Protection Contact:</strong> [Insert DPO or Privacy Contact Email]
        </p>
        <p>
          For questions, requests, or complaints concerning your personal
          information, you may contact us using the details provided above.
        </p>
      </>
    ),
  },
  {
    id: "information-we-collect",
    title: "Information We Collect",
    icon: Database,
    content: (
      <>
        <p>
          We collect information that you provide directly, information
          generated through your use of the Platform, and information received
          from authorised third parties.
        </p>
        <p>
          <strong>Data Controller:</strong> Renova Africa<br />
          <strong>Registered Company Name:</strong> [Insert Registered Legal Entity Name]<br />
          <strong>Website:</strong> [Insert Website URL]<br />
          <strong>Email:</strong> [Insert Official Email Address]<br />
          <strong>Business Address:</strong> [Insert Registered Business Address]<br />
          <strong>Data Protection Contact:</strong> [Insert DPO or Privacy Contact Email]
        </p>
        <p>
          For questions, requests, or complaints concerning your personal
          information, you may contact us using the details provided above.
        </p>
      </>
    ),
  },
  { id: "use-of-data", title: "Use of Data", icon: FileText },
  { id: "third-party-sharing", title: "Third-Party Service", icon: Share2 },
  { id: "data-collection", title: "Data Collection", icon: Database },
  { id: "user-rights", title: "User Rights", icon: UserSearch },
  { id: "security-measure", title: "Security Measure", icon: ShieldCheck },
  { id: "contact-information", title: "Contact Information", icon: Mail },
];

export default function PrivacyPolicyPage() {
  return <LegalDocumentPage title="Privacy Policy" updatedAt="17 December 2026" sections={sections} />;
}
