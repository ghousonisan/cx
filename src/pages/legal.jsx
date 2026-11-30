import { cookiePolicy, privacyPolicy, termsAndConditions } from "@/lib/legal-content";
import { usePageMeta } from "@/lib/use-page-meta";
import { LegalPage } from "@/components/legal-page";

export function PrivacyPolicyPage() {
  usePageMeta(
    privacyPolicy.title,
    "How Cipher MuteX collects, uses, and safeguards the information you share with us.",
  );
  return <LegalPage doc={privacyPolicy} />;
}

export function TermsPage() {
  usePageMeta(
    termsAndConditions.title,
    "The terms that govern access to and use of Cipher MuteX services and products.",
  );
  return <LegalPage doc={termsAndConditions} />;
}

export function CookiePolicyPage() {
  usePageMeta(
    cookiePolicy.title,
    "How Cipher MuteX uses cookies and similar technologies on this website.",
  );
  return <LegalPage doc={cookiePolicy} />;
}
