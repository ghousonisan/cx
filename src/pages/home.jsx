import { usePageMeta } from "@/lib/use-page-meta";
import { Hero } from "@/components/home/hero";
import { Clients } from "@/components/home/clients";
import { Impact, WhyChooseUs } from "@/components/home/impact";
import { Services } from "@/components/home/services";
import { AiStack, ClosingCta, TechStack } from "@/components/home/stacks";
import { Testimonials } from "@/components/home/testimonials";

export default function HomePage() {
  usePageMeta(
    null,
    "From first impression to final conversion, we build digital experiences that attract attention, create engagement, and move your business forward.",
  );

  return (
    <>
      <Hero />
      <Clients />
      <Impact />
      <WhyChooseUs />
      <Services />
      <AiStack />
      <TechStack />
      <Testimonials />
      <ClosingCta />
    </>
  );
}
