import { lazy, Suspense, useEffect } from "react";
import { Navigate, Outlet, Route, Routes, useLocation } from "react-router-dom";

import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Chatbot } from "@/components/chatbot";
import { ScheduleCallProvider } from "@/components/schedule-call";
import { StartProjectProvider } from "@/components/start-project-modal";
import HomePage from "@/pages/home";
import AboutPage from "@/pages/about";
import ContactPage from "@/pages/contact";
import ServicesPage from "@/pages/services";
import ServiceDetailPage from "@/pages/service-detail";
// import CaseStudiesPage from "@/pages/case-studies";
// import CaseStudyDetailPage from "@/pages/case-study-detail";
// import CareersPage from "@/pages/careers";
// import JobDetailPage from "@/pages/job-detail";
import {
  PrivacyPolicyPage,
  TermsPage,
} from "@/pages/legal";
import NotFoundPage from "@/pages/not-found";

// The project pages behind the home page's portfolio, loaded on demand.
const CaseStudyPage = lazy(() => import("@/pages/case-study"));

/**
 * Browsers restore the previous scroll position on a client-side navigation,
 * so reset it whenever the path changes. An in-page #hash is left alone.
 */
function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      document.getElementById(hash.slice(1))?.scrollIntoView();
      return;
    }
    // "instant" overrides the site-wide `scroll-behavior: smooth`, which would
    // otherwise glide up from the footer and stop part-way on the new page.
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [pathname, hash]);

  return null;
}

/** `bare` leaves out the site header, for pages that draw their own. */
function Layout({ bare = false }) {
  return (
    <StartProjectProvider>
      <ScrollToTop />
      {bare ? null : <Header />}
      <main>
        <Suspense fallback={<div style={{ minHeight: "100vh" }} />}>
          <Outlet />
        </Suspense>
      </main>
      {/* Keeps the footer above a bare page that runs on behind its corners. */}
      {bare ? (
        <div style={{ position: "relative" }}>
          <Footer />
        </div>
      ) : (
        <Footer />
      )}
      <Chatbot />
    </StartProjectProvider>
  );
}

export default function App() {
  return (
    <ScheduleCallProvider>
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="about" element={<AboutPage />} />
        <Route path="contact" element={<ContactPage />} />

        <Route path="services">
          <Route index element={<ServicesPage />} />
          <Route path=":slug" element={<ServiceDetailPage />} />
        </Route>

        {/* <Route path="case-studies">
          <Route index element={<CaseStudiesPage />} />
          <Route path=":slug" element={<CaseStudyDetailPage />} />
        </Route> */}

        {/* TEMPORARILY HIDDEN - to show Careers again, restore this block, its two
            imports and the links in lib/site.js, and remove the redirect below.
        <Route path="careers">
          <Route index element={<CareersPage />} />
          <Route path=":category/:job" element={<JobDetailPage />} />
        </Route> */}
        <Route path="careers/*" element={<Navigate to="/" replace />} />

        <Route path="case-studies" element={<Navigate to="/" replace />} />

        <Route path="privacy-policy" element={<PrivacyPolicyPage />} />
        <Route path="terms-and-conditions" element={<TermsPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
      <Route element={<Layout bare />}>
        <Route path="case-studies/:slug" element={<CaseStudyPage />} />
      </Route>
    </Routes>
    </ScheduleCallProvider>
  );
}
