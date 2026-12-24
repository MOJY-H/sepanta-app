import "./globals.css";
import localFont from 'next/font/local'
import { Geist } from "next/font/google";
import { cn } from "@/src/lib/utils";
const geist = Geist({subsets:['latin'],variable:'--font-sans'});

const IranYekanFN = localFont({
  src: '../../../../public/font/IRANYekanFN.woff'
})


export default function RootLayout({ children } : {modal:React.ReactNode ; children:React.ReactNode}) {


  return (
    <html
      lang="fa"
      dir="rtl"
      className={cn("h-full", "bg-background", "text-secondary)", IranYekanFN.className, "font-sans", geist.variable)} 
    >
      <body className="flex flex-col py-10">

        {children}

      </body>
    </html>
  );
}
