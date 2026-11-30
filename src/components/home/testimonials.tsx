import Image from "next/image";

import { asset } from "@/lib/assets";
import { Container, EyebrowPill, SectionHeading } from "@/components/ui";
import { Marquee } from "@/components/marquee";

const testimonials = [
  {
    title: "From Confusion to Clarity",
    quote:
      "The new design made our platform simpler, more intuitive, and easier to navigate. Our customers can now find what they need with less effort, creating a much smoother experience.",
    name: "Aravind",
    role: "Manager @Zaikhaa",
    avatar: asset.ellipse14,
  },
  {
    title: "From Reach to Real Results",
    quote:
      "Their digital marketing strategy helped us reach the right audience and build stronger engagement. We now have a clearer brand presence and more meaningful customer interactions.",
    name: "Arun",
    role: "Manager @Mukkani",
    avatar: asset.ellipse14,
  },
  {
    title: "From Hidden to Highly Visible",
    quote:
      "Our online visibility has improved with a focused search strategy. We’re connecting with more relevant audiences and attracting better-qualified visitors to our website.",
    name: "Santhiya K",
    role: "MTGI",
    avatar: asset.ellipse15,
  },
  {
    title: "From Idea to Digital Experience",
    quote:
      "The team transformed our vision into a polished, responsive digital product. The experience feels seamless across devices, and the entire development process was well structured.",
    name: "Prabhu",
    role: "Manager @Mukkani",
    avatar: asset.ellipse15,
  },
  {
    title: "From Manual Work to Smart Systems",
    quote:
      "Their custom solution streamlined our everyday operations and reduced repetitive tasks. Our workflows are more efficient, and the system is built to grow alongside our business.",
    name: "Santhiya K",
    role: "Manager @Mukkani",
    avatar: asset.ellipse15,
  },
  {
    title: "From Ordinary to Unforgettable",
    quote:
      "They gave our brand a more distinctive and consistent visual identity. Every design feels purposeful, professional, and aligned with the way we want our business to be perceived.",
    name: "Santhiya K",
    role: "Manager @Mukkani",
    avatar: asset.ellipse15,
  },
];

export function Testimonials() {
  return (
    <section className="py-16" data-node-id="1103:6832">
      <Container className="mb-12">
        <SectionHeading
          eyebrow={<EyebrowPill>Real Experiences</EyebrowPill>}
          title="Client Stories, Real Impact."
          subtitle="Real experiences from clients who partnered with CipherMuteX to transform their digital presence, streamline their operations, and accelerate growth."
          className="mx-auto max-w-[740px] gap-5"
        />
      </Container>

      <Marquee duration={60} gap="gap-5" fadeColor="#ffffff">
        {testimonials.map((item, index) => (
          <figure
            key={`${item.name}-${index}`}
            className="flex w-[400px] shrink-0 flex-col justify-between gap-6 rounded-[32px] border-2 border-[#1c21ac] bg-[#f9f9f9] p-5"
          >
            <div className="flex flex-col gap-5">
              <div className="flex flex-col font-medium text-black">
                <span aria-hidden className="font-manrope h-[65px] text-[72px]">
                  “
                </span>
                <h3 className="text-h6 font-medium">{item.title}</h3>
              </div>
              <blockquote className="text-[15px] text-body">
                {item.quote}
              </blockquote>
            </div>

            <figcaption className="flex items-center gap-3">
              <Image
                src={item.avatar}
                alt=""
                width={46}
                height={46}
                className="size-[46px] rounded-full object-cover"
              />
              <span className="flex flex-col gap-1.5 text-[16px]">
                <span className="font-medium text-black">{item.name}</span>
                <span className="text-body">{item.role}</span>
              </span>
            </figcaption>
          </figure>
        ))}
      </Marquee>
    </section>
  );
}
