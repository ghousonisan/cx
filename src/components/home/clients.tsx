import Image from "next/image";

import { asset } from "@/lib/assets";
import { Container } from "@/components/ui";
import { Marquee } from "@/components/marquee";

/**
 * Figma "Component 48" — the client logo strip. Each brand is exported as a
 * monochrome mask plus its colour artwork; the design tints both to #747474,
 * which is reproduced here with the same mask-image technique.
 */
function MonochromeLogo({
  mask,
  art,
  width,
  height,
  label,
}: {
  mask: string;
  art: string;
  width: number;
  height: number;
  label: string;
}) {
  return (
    <span
      role="img"
      aria-label={label}
      className="relative block shrink-0"
      style={{
        width,
        height,
        maskImage: `url("${mask}")`,
        WebkitMaskImage: `url("${mask}")`,
        maskSize: `${width}px ${height}px`,
        WebkitMaskSize: `${width}px ${height}px`,
        maskRepeat: "no-repeat",
        WebkitMaskRepeat: "no-repeat",
      }}
    >
      <Image src={art} alt="" fill sizes={`${width}px`} className="object-contain" />
      <span className="absolute inset-0 bg-[#747474] mix-blend-lighten" />
    </span>
  );
}

type Client = {
  label: string;
  mask: string;
  art: string;
  width: number;
  height: number;
  /** Wordmark rendered next to the symbol, as in the design. */
  name?: string;
  sub?: string;
  note?: string;
};

const clients: Client[] = [
  {
    label: "Mother Terasa Group of Institutions",
    mask: asset.logoColor747474,
    art: asset.logoColor747475,
    width: 152.58,
    height: 44,
  },
  {
    label: "Mother Terasa Group of Institutions",
    mask: asset.logoColor747476,
    art: asset.logoColor747477,
    width: 44,
    height: 44,
    name: "Mother Terasa",
    sub: "Group of Institutions",
    note: "Run by Mother Terasa Educational and Charitable Trust",
  },
  {
    label: "Mother Terasa Naturopathy and Yoga Medical College",
    mask: asset.logoColor747478,
    art: asset.logoColor747479,
    width: 40.62,
    height: 39.65,
    name: "Mother Terasa Naturopathy",
    sub: "and Yoga Medical College",
    note: "Affiliated to The Tamilnadu Dr. M. G. R Medical University",
  },
  {
    label: "Mother Terasa College of Physiotherapy",
    mask: asset.logoColor747480,
    art: asset.logoColor747481,
    width: 41.16,
    height: 41.71,
    name: "Mother Terasa",
    sub: "College of Physiotherapy",
    note: "Affiliated to The Tamilnadu Dr. M. G. R Medical University",
  },
  {
    label: "SK Cabs",
    mask: asset.logoColor747482,
    art: asset.logoColor747483,
    width: 46.71,
    height: 44,
    name: "SK Cabs",
    sub: "Trusted Travelling Partner",
  },
  {
    label: "AK57 Mens World",
    mask: asset.logoColor747484,
    art: asset.logoColor747485,
    width: 38.5,
    height: 44,
    name: "AK57",
    sub: "Mens World · Dindigul",
  },
  {
    label: "Mother Terasa College of Nursing",
    mask: asset.logoColor747486,
    art: asset.logoColor747487,
    width: 40.42,
    height: 40.42,
    name: "Mother Terasa",
    sub: "College of Nursing",
    note: "Affiliated to The Tamilnadu Dr. M.G.R Medical University",
  },
  {
    label: "Mother Terasa College of Pharmacy",
    mask: asset.logoColor747488,
    art: asset.logoColor747489,
    width: 40.7,
    height: 41.2,
    name: "Mother Terasa",
    sub: "College of Pharmacy",
    note: "Affiliated to The Tamilnadu Dr. M.G.R Medical University",
  },
  {
    label: "Mother Terasa College of Engineering and Technology",
    mask: asset.logoColor747490,
    art: asset.logoColor747491,
    width: 44,
    height: 44,
    name: "Mother Terasa",
    sub: "College of Engineering and Technology",
  },
  {
    label: "Mother Terasa Institutions",
    mask: asset.logoColor747492,
    art: asset.logoColor747493,
    width: 45.45,
    height: 44,
    name: "Mother Terasa",
  },
  {
    label: "Mother Teresa College of Education",
    mask: asset.logoColor747494,
    art: asset.logoColor747495,
    width: 44,
    height: 44,
    name: "Mother Teresa",
    sub: "College of Education",
  },
  {
    label: "Mother Terasa College of Agriculture & Horticulture",
    mask: asset.logoColor747496,
    art: asset.logoColor747497,
    width: 48.19,
    height: 44,
    name: "Mother Terasa",
    sub: "College of Agriculture & Horticulture",
    note: "Affiliated to the Tamil Nadu Agricultural University, Coimbatore",
  },
];

export function Clients() {
  return (
    <section
      aria-labelledby="clients-heading"
      className="py-12"
      data-node-id="515:1495"
    >
      <Container className="flex flex-col items-start gap-8 lg:flex-row lg:items-center lg:gap-[86px]">
        <div className="shrink-0">
          <h2
            id="clients-heading"
            className="text-h5 leading-[1.1] font-medium text-navy"
          >
            Clients we Worked with
          </h2>
          <p className="text-[18px] leading-[1.1] font-light text-body">
            Enhancing User Experience
          </p>
        </div>

        <Marquee
          duration={55}
          gap="gap-[79px]"
          className="w-full min-w-0"
          fadeColor="#ffffff"
        >
          {/* Vyess FMS ships as a vector mark plus a DM Sans wordmark. */}
          <span className="flex h-11 shrink-0 items-center gap-1">
            <Image
              src={asset.group30}
              alt=""
              width={47}
              height={44}
              className="h-11 w-[46.93px]"
            />
            <span className="font-dmsans text-[23.46px] leading-[32.85px] font-bold text-[#181d25]">
              Vyess FMS
            </span>
          </span>

          {clients.map((client, index) => (
            <span
              key={`${client.label}-${index}`}
              className="flex h-11 shrink-0 items-center gap-2"
            >
              <MonochromeLogo {...client} />
              {client.name ? (
                <span className="flex flex-col whitespace-nowrap text-[#747474]">
                  <span className="text-[13px] font-semibold tracking-[0.3px] uppercase">
                    {client.name}
                  </span>
                  {client.sub ? (
                    <span className="text-[8.5px] tracking-[0.5px] uppercase">
                      {client.sub}
                    </span>
                  ) : null}
                  {client.note ? (
                    <span className="text-[5px] tracking-[0.2px]">
                      {client.note}
                    </span>
                  ) : null}
                </span>
              ) : null}
            </span>
          ))}
        </Marquee>
      </Container>
    </section>
  );
}
