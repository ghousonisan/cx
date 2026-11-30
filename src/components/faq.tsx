"use client";

import Image from "next/image";
import { useState } from "react";

import { asset } from "@/lib/assets";
import { cx } from "@/components/ui";

/** Figma "DROPDOWN" component — an accordion list of questions. */
export function Faq({
  items,
}: {
  items: { question: string; answer: string }[];
}) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <ul className="flex w-full max-w-[640px] flex-col">
      {items.map((item, index) => {
        const expanded = open === index;
        return (
          <li key={item.question} className="border-b border-grey-1">
            <h3>
              <button
                type="button"
                aria-expanded={expanded}
                onClick={() => setOpen(expanded ? null : index)}
                className="flex w-full items-center justify-between gap-4 px-4 py-5 text-left"
              >
                <span className="text-[16px] font-medium text-heading">
                  {item.question}
                </span>
                <Image
                  src={asset.arrowDown01}
                  alt=""
                  width={20}
                  height={20}
                  className={cx(
                    "size-5 shrink-0 transition-transform",
                    expanded && "rotate-180",
                  )}
                />
              </button>
            </h3>
            {expanded ? (
              <p className="px-4 pb-5 text-[15px] text-body">{item.answer}</p>
            ) : null}
          </li>
        );
      })}
    </ul>
  );
}
