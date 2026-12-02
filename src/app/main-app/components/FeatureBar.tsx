import Image from "next/image"
import { LiquidGlass } from "./ui/liquid-glass"
import discount from "../../../../public/pic/icons/discount.svg"



export const FeatureBar = () => {
  return (
    <>
        <LiquidGlass
        radius={19}
        bevelDepth={300}
        tint={0.13} 
        className="flex bg-[#B271001A] w-[75%] h-[169px] border-t border-b rounded-sm  border-white/25 justify-between place-self-center px-8"
      > 
        <section className="flex flex-1 h-10 place-self-center gap-8">  
          <Image src={discount} alt="search-bar" width={24} height={24} ></Image>
          <p className="flex place-self-center"> قیمت مناسب </p>
        </section>
        <span className=" flex flex-col place-self-center rounded-full w-0.75 h-14 bg-[#FFFFFF7A] ml-8"></span>
        <section className="flex flex-1 h-10 place-self-center gap-8">
          <Image src={discount} alt="search-bar" width={24} height={24} ></Image>
          <p className="flex place-self-center"> راهنما حرفه ای </p>
        </section>
        <span className=" flex flex-col place-self-center rounded-full w-0.75 h-14 bg-[#FFFFFF7A] ml-8"></span>
        <section className="flex flex-1 gap-8">
          <Image src={discount} alt="search-bar" width={24} height={24} ></Image>
          <p className="flex place-self-center"> بیمه مسافرتی </p>
        </section>
        <span className=" flex flex-col place-self-center rounded-full w-0.75 h-14 bg-[#FFFFFF7A] ml-8"></span>
        <section className="flex flex-1 gap-8">
          <Image src={discount} alt="search-bar" width={24} height={24} ></Image>
          <p className="flex place-self-center"> پشتیبانی ۲۴ ساعته </p>
        </section>
      </LiquidGlass>
    </>
  )
}