import { useParams } from "react-router-dom";

import Ak57Study from "@/components/case-study/ak57";
import Ak57AdsStudy from "@/components/case-study/ak57-ads";
import AkashvaniStudy from "@/components/case-study/akashvani";
import ArtGoldStudy from "@/components/case-study/art-gold";
import InilaxaStudy from "@/components/case-study/inilaxa";
import InilaxaBrandingStudy from "@/components/case-study/inilaxa-branding";
import MarsForceStudy from "@/components/case-study/mars-force";
import MotherTerasaStudy from "@/components/case-study/mother-terasa";
import MukkaniStudy from "@/components/case-study/mukkani";
import NesswaStudy from "@/components/case-study/nesswa";
import SkStudy from "@/components/case-study/sk-one-way-cabs";
import TheRoyStudy from "@/components/case-study/the-roy";
import VyessStudy from "@/components/case-study/vyess";
import ZaikhaaStudy from "@/components/case-study/zaikhaa";
import { usePageMeta } from "@/lib/use-page-meta";
import NotFoundPage from "@/pages/not-found";

const STUDIES = {
  mukkani: { Study: MukkaniStudy, title: "Mukkani case study", description: "One system to run the daily work behind Mukkani's fresh-cut fruit and salad breakfast subscriptions." },
  ak57: { Study: Ak57Study, title: "AK57 case study", description: "An online store for men's shirts and veshtis, with a store admin and a wholesale module." },
  "ak57-meta-ads": { Study: Ak57AdsStudy, title: "AK57 Meta ads results", description: "What Meta ads did for AK57 Mens World in 2026: from 94 chats in February to 1,330 in November." },
  "akashvani-trichy": { Study: AkashvaniStudy, title: "Akashvani Trichy results", description: "How a Tamil radio station's Instagram grew from 939 followers to 17,652." },
  "sk-one-way-cabs": { Study: SkStudy, title: "SK One Way Cabs case study", description: "A cab booking website, with an assistant that answers the call and a dashboard for every trip." },
  nesswa: { Study: NesswaStudy, title: "Nesswa case study", description: "An online store for masalas, powders and pickles." },
  inilaxa: { Study: InilaxaStudy, title: "Inilaxa case study", description: "A jewellery and ethnic wear store that reads like a lookbook." },
  "inilaxa-branding": { Study: InilaxaBrandingStudy, title: "Inilaxa branding case study", description: "The logo, colours, type and packaging for Inilaxa, a jewellery and clothing brand." },
  "art-gold": { Study: ArtGoldStudy, title: "ART Gold case study", description: "Website and app for a gold buying and valuation business." },
  "mother-terasa": { Study: MotherTerasaStudy, title: "Mother Terasa Group case study", description: "One parent website that leads students to every college in the group." },
  "the-roy": { Study: TheRoyStudy, title: "The Roy case study", description: "A website for a fine dine restaurant in Trichy." },
  "vyess-fms": { Study: VyessStudy, title: "Vyess FMS case study", description: "A booking platform where customers choose a home service and a time, and an expert vendor comes to do the work." },
  zaikhaa: { Study: ZaikhaaStudy, title: "Zaikhaa Restaurants case study", description: "Website design and development for Zaikhaa Restaurants." },
  "mars-force": { Study: MarsForceStudy, title: "Mars Force case study", description: "One website that explains smart refill prediction and automated delivery for oil and gas distributors." },
};

function CaseStudy({ Study, title, description }) {
  usePageMeta(title, description);

  return <Study />;
}

export default function CaseStudyPage() {
  const { slug } = useParams();
  const study = Object.hasOwn(STUDIES, slug) ? STUDIES[slug] : null;

  return study ? <CaseStudy key={slug} {...study} /> : <NotFoundPage />;
}
