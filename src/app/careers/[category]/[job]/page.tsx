import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { allJobs, findJob } from "@/lib/careers-content";
import { Container } from "@/components/ui";
import { ApplicationForm } from "@/components/application-form";

type Params = { category: string; job: string };

export function generateStaticParams(): Params[] {
  return allJobs.map(({ category, job }) => ({
    category: category.slug,
    job: job.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { category, job } = await params;
  const found = findJob(category, job);
  if (!found) return {};
  return { title: found.job.title, description: found.job.overview };
}

export default async function JobPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { category: categorySlug, job: jobSlug } = await params;
  const found = findJob(categorySlug, jobSlug);
  if (!found) notFound();

  const { category, job } = found;

  return (
    <article className="py-16">
      <Container className="flex flex-col gap-10 lg:flex-row lg:items-start lg:gap-16">
        <div className="flex flex-1 flex-col gap-8">
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-2 text-[16px] text-body">
              <li>
                <Link href="/" className="transition-colors hover:text-blue">
                  Home
                </Link>
              </li>
              <li aria-hidden>/</li>
              <li>
                <Link
                  href="/careers"
                  className="transition-colors hover:text-blue"
                >
                  Careers
                </Link>
              </li>
              <li aria-hidden>/</li>
              <li className="text-navy">{category.name}</li>
            </ol>
          </nav>

          <div className="flex flex-col gap-4">
            <h1 className="text-[30px] font-medium text-navy md:text-h3">
              {job.title}
            </h1>
            <dl className="flex flex-wrap gap-x-10 gap-y-2 text-[17px] text-body md:text-h6">
              <div className="flex gap-2">
                <dt>Exp</dt>
                <dd>- {job.experience}</dd>
              </div>
              <div className="flex gap-2">
                <dt>Work Mode</dt>
                <dd>- {job.workMode}</dd>
              </div>
              <div className="flex gap-2">
                <dt>Type</dt>
                <dd>- {job.type}</dd>
              </div>
            </dl>
          </div>

          <section className="flex flex-col gap-3">
            <h2 className="text-h5 font-medium text-navy">Job overview</h2>
            <p className="text-[17px] leading-relaxed text-body">
              {job.overview}
            </p>
          </section>

          <section className="flex flex-col gap-3">
            <h2 className="text-h5 font-medium text-navy">
              Roles and responsibilities
            </h2>
            <ul className="flex list-disc flex-col gap-2 pl-6">
              {job.responsibilities.map((item) => (
                <li key={item} className="text-[17px] text-body md:text-h6">
                  {item}
                </li>
              ))}
            </ul>
          </section>

          <section className="flex flex-col gap-3">
            <h2 className="text-h5 font-medium text-navy">
              Must-have qualifications
            </h2>
            <ul className="flex list-disc flex-col gap-2 pl-6">
              {job.qualifications.map((item) => (
                <li key={item} className="text-[17px] text-body md:text-h6">
                  {item}
                </li>
              ))}
            </ul>
          </section>
        </div>

        <div className="lg:sticky lg:top-32">
          <ApplicationForm role={job.title} />
        </div>
      </Container>
    </article>
  );
}
