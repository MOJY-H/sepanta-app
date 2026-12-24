import "./globals.css";
import localFont from 'next/font/local'
import { Geist } from "next/font/google";
import { cn } from "@/src/lib/utils";
import Sidebar from "@/src/app/(dashboard)/(stay)/components/Sidebar";
import Header from "@/src/app/(dashboard)/(stay)/components/Header";
const geist = Geist({subsets:['latin'],variable:'--font-sans'});

const IranYekanFN = localFont({
  src: '../../../../public/font/IRANYekanFN.woff'
})


export default function RootLayout({modal , children } : {modal:React.ReactNode ; children:React.ReactNode}) {


  return (
    <html
      lang="fa"
      dir="rtl"
      className={cn("h-full", "bg-(--background)", "text-(--secondary)", IranYekanFN.className, "font-sans", geist.variable)} 
    >
      <body>
        <section className='flex'>
          
          <Sidebar  />

          <div className=" w-full flex flex-col px-[1%] gap-10 ">


            <Header />
              
            {modal}
            {children}

          </div>
        </section>  

      </body>
    </html>
  );
}
