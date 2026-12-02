import Image from "next/image"
import Bg from "../../../../public/pic/icons/arrowUp.svg"
import { LiquidGlass } from "./ui/liquid-glass"

export const Cart = () => {
  return (
    <div className="bg-[url('/pic/bg/33bridge.jpg')] w-full h-[343] bg-cover bg-center rounded-xl border border-white relative py-[30px] px-[20px]">
      <div className="flex place-self-start gap-16 h-[48] border border-white/40 rounded-[20px] rounded-tr-3xl rounded-bl-3xl ">
        <LiquidGlass
          radius={20}
          bevelDepth={8}
          scale={36}
          tint={0.22} 
          className="flex place-self-center px-6 py-4 gap-16"
        > 
          <span> تور های داخلی </span>
        </LiquidGlass>
      </div>
      <p className="pt-[19px]"> زیبایی های سرزمین خودمان  </p>
      <button className="flex place-content-center absolute left-[24px] bottom-[24px] w-[48px] h-[48px] rounded-full -rotate-90 border border-white" type="button"> <Image className="flex" src={Bg} alt="arrow" width={20} height={20}/> </button>
    </div>
  )
}
