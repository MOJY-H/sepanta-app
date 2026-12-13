import Link from "next/link";
import { ChevronLeft, Luggage } from "lucide-react";
import { glassCard } from "./glass";

export const EmptyState = ({ title, text }: { title: string; text: string }) => (
  <section className={`${glassCard} flex min-h-90 flex-col items-center justify-center gap-3 px-6 py-12`}>
    <Luggage className="h-20 w-20 text-[#FACD75]" strokeWidth={1} />
    <h2 className="text-[14px]">{title}</h2>
    <p className="text-[12px] text-white/80">{text}</p>
    <Link
      href="/home"
      className="mt-2 flex items-center gap-8 rounded-full border border-[#FACD75] px-6 py-2.5 text-[12px] text-[#FACD75]"
    >
      مشاهده تور
      <ChevronLeft className="h-4 w-4" />
    </Link>
  </section>
);
