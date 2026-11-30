import type { Metadata } from "next";

import { termsAndConditions } from "@/lib/legal-content";
import { LegalPage } from "@/components/legal-page";

export const metadata: Metadata = {
  title: termsAndConditions.title,
  description:
    "The terms that govern access to and use of Cipher MuteX services and products.",
};

export default function TermsPage() {
  return <LegalPage doc={termsAndConditions} />;
}
