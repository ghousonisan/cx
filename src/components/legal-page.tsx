import Link from "next/link";

import type { LegalDoc } from "@/lib/legal-content";
import { Container } from "@/components/ui";

/** Shared layout for the Privacy Policy, Terms and Cookie Policy pages. */
export function LegalPage({ doc }: { doc: LegalDoc }) {
  return (
    <article className="py-16">
      <Container className="flex max-w-[900px] flex-col gap-10">
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-2 text-[16px] text-body">
            <li>
              <Link href="/" className="transition-colors hover:text-blue">
                Home
              </Link>
            </li>
            <li aria-hidden>/</li>
            <li>Legal</li>
            <li aria-hidden>/</li>
            <li className="text-navy">{doc.title}</li>
          </ol>
        </nav>

        <h1 className="text-[30px] font-medium text-navy md:text-h3">
          {doc.title}
        </h1>

        {doc.intro.map((paragraph) => (
          <p
            key={paragraph.slice(0, 40)}
            className="text-[17px] leading-relaxed text-body"
          >
            {paragraph}
          </p>
        ))}

        {doc.sections.map((section) => (
          <section key={section.heading} className="flex flex-col gap-4">
            <h2 className="text-h5 font-medium text-navy md:text-[28px]">
              {section.heading}
            </h2>
            {section.paragraphs?.map((paragraph) => (
              <p
                key={paragraph.slice(0, 40)}
                className="text-[17px] leading-relaxed text-body"
              >
                {paragraph}
              </p>
            ))}
            {section.bullets ? (
              <ul className="flex list-disc flex-col gap-2 pl-6">
                {section.bullets.map((bullet) => (
                  <li
                    key={bullet.slice(0, 40)}
                    className="text-[17px] leading-relaxed text-body"
                  >
                    {bullet}
                  </li>
                ))}
              </ul>
            ) : null}
          </section>
        ))}
      </Container>
    </article>
  );
}
