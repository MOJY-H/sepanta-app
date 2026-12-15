import Image from "next/image";
import bg1 from "@/public/pic/bg/Esfahanblur.svg";
import bg2 from "@/public/pic/bg/EsfahanLight.png";
import bg3 from "@/public/pic/bg/takhtJ.png"
import { SearchBox } from "@/src/app/(main-app)/components/Search-box";
import ScrollToTopBtn from "@/src/app/(main-app)/components/BtnToTop";
import Tours_card from "@/src/shared/components/tours_card";
import "@/src/app/(main-app)/(stay)/Inside-tour/globals.css"


export default function Home() {
  return (
    <>
      <ScrollToTopBtn />

      <section className=" flex flex-col gap-30 ">
        <div className=" relative z-0 bg-[#030104] -mt-25 ">
          <Image
            className=" w-full h-full " 
            src={bg1}
            alt="bg"
            width={1000}
            height={100}
          />
          <div className="flex absolute top-0 -left-[12%] h-full w-[50%]">
            <Image
              src={bg2}
              alt="bg"
              width={1000}
              height={100}
            />
            <Image
            className="rotate-180"
              src={bg3}
              alt="bg"
              width={1000}
              height={100}
            />
          </div>
          <div className="flex h-50 absolute bottom-0 w-full animate-wiggle bg-linear-to-b from-[#2A2A2A00] to-[#000000] shadow-2xl z-0"></div>
          <section className="absolute top-[14%] flex flex-col place-self-center w-[95%]">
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
            
          </div>

        </section>
        <section className=" grid grid-cols-4 gap-x-6 gap-y-10 h-[853px]">
            <Tours_card />
            <Tours_card />
            <Tours_card />
            <Tours_card />
            <Tours_card />
            <Tours_card />
            <Tours_card />
            <Tours_card />
          </section>

      </section>
    </>
  );
}
