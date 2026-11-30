import { PrimaryButton } from "@/components/ui";

/**
 * The navy gradient call-to-action panel that closes most pages in the design.
 */
export function CtaPanel({
  title,
  body,
  action = "Start a Project",
  href = "/contact",
}: {
  title: string;
  body: string;
  action?: string;
  href?: string;
}) {
  return (
    <section className="px-6 pt-10 lg:px-25">
      <div className="mx-auto flex w-full max-w-[1240px] flex-col items-center justify-center overflow-hidden rounded-[40px] bg-linear-to-r from-navy to-royal px-8 py-16 lg:px-18 lg:py-20">
        <div className="flex max-w-[977px] flex-col items-center gap-8">
          <div className="flex flex-col items-center gap-4 text-center text-white">
            <h2 className="text-[28px] font-medium md:text-h3">{title}</h2>
            <p className="max-w-[732px] text-[17px] md:text-h6">{body}</p>
          </div>
          <PrimaryButton href={href}>{action}</PrimaryButton>
        </div>
      </div>
    </section>
  );
}
