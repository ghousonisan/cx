import type { Metadata } from "next";

import { privacyPolicy } from "@/lib/legal-content";
import { LegalPage } from "@/components/legal-page";

export const metadata: Metadata = {
  title: privacyPolicy.title,
  description:
    "How Cipher MuteX collects, uses, and safeguards the information you share with us.",
};

export default function PrivacyPolicyPage() {
  return <LegalPage doc={privacyPolicy} />;
}
