'use client'
import { useState } from "react"
import { LiquidGlass } from "@/src/app/(main-app)/components/ui/liquid-glass"
import Link from "next/link"
import { useParams, usePathname } from "next/navigation"

export const Navbar = () => {

  const path = usePathname();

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
            <Link href={'../..'} className={ path == "/home" ?`text-[14px] text-white` : `text-[14px] text-white/70`}> صفحه اصلی </Link>  
            <Link href={'../../Inside-tour'} className={ path == "/Inside-tour" ?`text-[14px] text-white` : `text-[14px] text-white/70`}> تور داخلی </Link>
            <Link href={'../../Outside_tour'} className={ path == "/Outside_tour" ?`text-[14px] text-white` : `text-[14px] text-white/70`}> تور خارجی </Link>
            <Link href={'../../About_us'} className={ path == "/About_us" ?`text-[14px] text-white` : `text-[14px] text-white/70`}>  درباره ما </Link>
        </LiquidGlass>
      </div>

    </>
  )
}




