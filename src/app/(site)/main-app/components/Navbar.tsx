'use client'
import { useState } from "react"
import { LiquidGlass } from "@/src/app/(site)/main-app/components/ui/liquid-glass"
import Link from "next/link"

export const Navbar = () => {

  const [active , setActive] = useState(0);

  return (
    <>
       
      <div className="flex place-self-center gap-16 border border-white/40 rounded-[20px] rounded-tr-3xl rounded-bl-3xl ">
        <LiquidGlass
          radius={20} 
          bevelDepth={8}
          scale={36}
          tint={0.22}   
          className="flex place-self-center px-6 py-4 gap-16"
        >        
            <Link href={'../../main-app'} onClick={() => {setActive(1)}} className={active == 1 ?`text-[14px] text-white` : `text-[14px] text-white/70`}> صفحه اصلی </Link>  
            <Link href={'../../main-app/Inside-tour'} onClick={() => {setActive(2)}} className={active == 2 ?`text-[14px] text-white` : `text-[14px] text-white/70`}> تور داخلی </Link>
            <Link href={'../../main-app/Outside_tour'} onClick={() => {setActive(3)}} className={active == 3 ?`text-[14px] text-white` : `text-[14px] text-white/70`}> تور خارجی </Link>
            <Link href={'../../main-app/About_us'} onClick={() => {setActive(4)}} className={active == 4 ?`text-[14px] text-white` : `text-[14px] text-white/70`}>  درباره ما </Link>
        </LiquidGlass>
      </div>

    </>
  )
}




