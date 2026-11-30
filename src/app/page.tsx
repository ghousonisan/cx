import { Hero } from "@/components/home/hero";
import { Clients } from "@/components/home/clients";
import { Impact, WhyChooseUs } from "@/components/home/impact";
import { Services } from "@/components/home/services";
import { AiStack, ClosingCta, TechStack } from "@/components/home/stacks";
import { Testimonials } from "@/components/home/testimonials";

export default function HomePage() {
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
