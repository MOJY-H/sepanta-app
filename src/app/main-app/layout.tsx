import "../../app/globals.css";
import localFont from 'next/font/local'
import { Header } from "@/app/main-app/components/Header";
import { Geist } from "next/font/google";
import { cn } from "@/lib/utils";
import { Footer } from "../main-app/components/Footer";
import ScrollToTopBtn from "../main-app/components/BtnToTop";

const geist = Geist({subsets:['latin'],variable:'--font-sans'});

const IranYekanFN = localFont({
  src: '../../../public/font/IRANYekanFN.woff',
})

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="fa"
      dir="rtl"
      className={cn("h-full", "bg-(--background)", "text-(--secondary)", IranYekanFN.className, "font-sans", geist.variable)} 
    >
      <body className='min-h-full flex flex-col'>

        <Header />  

        <div className="flex flex-col gap-30">
          {children}
          <ScrollToTopBtn />
          <Footer />
        </div>

      </body>
    </html>
  );
}
