"use client";

import { Fragment } from "react";
import { usePathname } from "next/navigation";
import { ChevronLeft, Dot, Minus } from "lucide-react";
import type { Step } from "../types";

export default function BookingStepper({ steps }: { steps: Step[] }) {
  const pathname = usePathname();
  const activeIndex = steps.findIndex((step) => pathname.startsWith(step.href));

  return (
    <nav aria-label="مراحل رزرو">
      <ol className="flex items-center justify-center gap-2 text-[#f7c464] sm:gap-4">
        {steps.map(({ href, title }, index) => {
          const isActive = index === activeIndex;
          const isReached = index <= activeIndex;

          return (
            <Fragment key={href}>
              {index > 0 && (
                <li aria-hidden className="flex items-center">
                  <Dot className="hidden size-5 md:block" />
                  <Minus className="hidden size-6 md:block" />
                  <ChevronLeft className="-ms-1 size-5" />
                </li>
              )}
              <li aria-current={isActive ? "step" : undefined} className="flex items-center gap-3">
                <span className={`grid size-10 shrink-0 place-items-center rounded-lg text-lg sm:size-13 ${isReached ? "bg-[#f7c464] text-black" : "border border-white/15 bg-white/10 text-white"}`}>
                  {(index + 1).toLocaleString("fa-IR")}
                </span>
                <span className={`sr-only whitespace-nowrap md:not-sr-only ${isActive ? "font-bold" : ""}`}>{title}</span>
              </li>
            </Fragment>
          );
        })}
      </ol>
    </nav>
  );
}
