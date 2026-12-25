import { useRef } from "react";

import { cx } from "@/lib/cx";
import { usePageMeta } from "@/lib/use-page-meta";
import { useScenes } from "@/lib/use-scenes";
import { PortfolioClients } from "@/components/home/portfolio/clients";
import { Explorer } from "@/components/home/portfolio/explorer";
import { PortfolioHero } from "@/components/home/portfolio/hero";
import { WhatWeBuild } from "@/components/home/portfolio/what-we-build";
import shared from "@/components/home/portfolio/shared.module.css";
import "@/components/home/portfolio/motion.css";

export default function HomePage() {
  usePageMeta(
    null,
    "From first impression to final conversion, we build digital experiences that attract attention, create engagement, and move your business forward.",
  );

  const pageRef = useRef(null);
  useScenes(pageRef);

  return (
    <div ref={pageRef} className={cx(shared.page, "homeMotion")}>
      <PortfolioHero />
      <PortfolioClients />
      <WhatWeBuild />
      <Explorer />
    </div>
  );
}
