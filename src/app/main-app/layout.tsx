import "@/src/app/globals.css";
import localFont from 'next/font/local'
import { Header } from "@/src/app/main-app/components/Header";
import { Geist } from "next/font/google";
import { cn } from "@/src/lib/utils";
import { Footer } from "@/src/app/main-app/components/Footer";
import ScrollToTopBtn from "@/src/app/main-app/components/BtnToTop";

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
