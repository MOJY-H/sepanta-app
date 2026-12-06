import CoverflowSlider from "@/src/app/(site)/main-app/components/Swipper";
// import dynamic from "next/dynamic";
// const CoverflowSlider = dynamic(() => import("@/app/main-app/components/Swipper"))
import { DashTitle } from "@/src/shared/components/DashTitle";



export const RecommendedTour = () => {
  return (
    <main className="py-10">

      <section className="flex gap-7">
        <DashTitle />
      </section>

      <CoverflowSlider />
    </main>
  );
}
        