import type { Metadata } from "next";

import { cookiePolicy } from "@/lib/legal-content";
import { LegalPage } from "@/components/legal-page";

export const metadata: Metadata = {
  title: cookiePolicy.title,
  description:
    "How Cipher MuteX uses cookies and similar technologies on this website.",
};

export default function CookiePolicyPage() {
  return <LegalPage doc={cookiePolicy} />;
}
