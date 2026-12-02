import Image from "next/image";
import bg from "../../../public/pic/bg/mainBg.jpg";
import { SearchBox } from "@/app/main-app/components/Search-box";
import dash from '../../../public/pic/icons/TitleDash.svg'
import {Cart} from '@/app/main-app/components/hero_card';
import { RecommendedTour } from "@/app/main-app/components/RecommendedTour";
import { FeatureBar } from "@/app/main-app/components/FeatureBar";
// import { Footer } from "./components/Footer";


export default function Home() {
  return (
    <>

      <section className="flex flex-col gap-30">
        <div className=" relative z-0 bg-[#030104] -mt-25">
          <Image
            className=" w-full h-full animate-wiggle" 
            src={bg}
            alt="bg"
            width={1000}
            height={100}
          />
          <div className="flex h-50 absolute bottom-0 w-full animate-wiggle bg-linear-to-b from-[#2A2A2A00] to-[#000000] shadow-2xl z-0"></div>
          <section className="absolute top-[25%] flex flex-col gap-5 place-self-center w-[95%]">
            <p className="flex gap-5">
              <span className="bg-[#FACD75] w-24 h-0.75 flex place-self-center rounded-full "></span>
              <span className="text-(--space-16 )">
                {" "}
                YOUR NEXT <span className="text-[#FACD75]"> DESTINATION </span>
              </span>
            </p>
            <h1 className="text-[32px] pt-6">
              جهان، در انتظار
              <br />
              <span
                className="bg-linear-to-b from-[#EFA000] to-[#FFF1AA]
                text-transparent bg-clip-text"
              >
                امضای توست
              </span>
            </h1>
            <p className="pt-3">
              از زیبایی های کشف نشده ی ایران تا مقصد های رویایی جهان
              <br />
              سفری را انتخاب کن که به داستان زندگی تو تبدیل شود.
            </p>
          </section>

          <SearchBox />
        </div>

        <section className="bg-[url('/pic/bg/second.jpg')] bg-cover flex flex-col gap-30">
          <div className=" px-10 flex gap-(--space-20) flex-col relative">
            <div className="flex h-50 absolute top-0 right-0 w-full bg-linear-to-b from-[#2A2A2A00] rotate-180 to-[#000000] shadow-2xl z-0"></div>
            <section className="flex gap-7">
              <div className="flex gap-5 px-10">
                <Image  
                    className="-mb-4 z-1"
                    src={dash}
                    alt="dashTitle"
                    width={90}
                    height={0}
                />
                <h2 className="text-[24px] z-1"> تور های داخلی و خارجی </h2>
              </div>
            </section>
            <section className=" flex gap-10">
              <div className=" flex flex-1 ">
                <Cart />
              </div>
              <div className="flex flex-1">
                <Cart />
              </div>
            </section>
          </div>

          <RecommendedTour />

          <FeatureBar />

        </section>

      </section>
    </>
  );
}
