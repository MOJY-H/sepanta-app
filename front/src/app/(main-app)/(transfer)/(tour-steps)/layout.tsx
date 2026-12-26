import type { ReactNode } from "react";
import { getSteps } from "./api/stepper-data";
import BackButton from "./components/BackButton";
import BookingStepper from "./components/BookingStepper";
import Image from "next/image";
import bg from "@/public/pic/bg/mainBg.jpg"

export default async function TourStepsLayout({ children }: { children: ReactNode }) {
  const steps = await getSteps();

  return (
    <div dir="rtl" className="relative isolate min-h-screen bg-black text-white">
      <Image src={bg} alt="" fill priority sizes="100vw" className="-z-10 object-cover" />
      <header className="mx-auto grid max-w-7xl grid-cols-[1fr_auto] items-center gap-4 px-4 py-6 sm:px-8 lg:grid-cols-[3rem_1fr_3rem] lg:py-12">
        <div className="hidden lg:block" />
        <BookingStepper steps={steps} />
        <BackButton />
      </header>
      <main className="mx-auto max-w-6xl px-4 pb-16">{children}</main>
    </div>
  );
}
