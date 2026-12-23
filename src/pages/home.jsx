import { usePageMeta } from "@/lib/use-page-meta";
import { PortfolioClients } from "@/components/home/portfolio/clients";
import { Explorer } from "@/components/home/portfolio/explorer";
import { PortfolioHero } from "@/components/home/portfolio/hero";
import { WhatWeBuild } from "@/components/home/portfolio/what-we-build";
import shared from "@/components/home/portfolio/shared.module.css";

export default function HomePage() {
  usePageMeta(
    null,
    "From first impression to final conversion, we build digital experiences that attract attention, create engagement, and move your business forward.",
  );

  return (
    <div className={shared.page}>
      <PortfolioHero />
      <PortfolioClients />
      <WhatWeBuild />
      <Explorer />
    </div>
  );
}
