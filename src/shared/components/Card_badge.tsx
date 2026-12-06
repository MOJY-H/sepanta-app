import { LiquidGlass } from "@/src/app/(site)/main-app/components/ui/liquid-glass";
import Image from "next/image";
import location from '@/public/pic/icons/loaction.svg'

export const Card_badge = () => {
  return (
    <>
      <section className="border border-white/20 rounded-full rounded-tr-4xl rounded-bl-4xl rounded-tl-3xl rounded-br-3xl ">
        <div className="flex place-self-center ">
          <LiquidGlass
            radius={20}
            bevelDepth={8}
            scale={36}
            tint={0.22} 
            className="flex place-self-center px-6 py-2"
          >        
            <div className="flex gap-2">
              <Image src={location} alt="icon" width={25} height={25}/>
              <span> تور داخلی </span>
            </div>
          </LiquidGlass>
        </div> 
      </section>  
    </>
  )
}