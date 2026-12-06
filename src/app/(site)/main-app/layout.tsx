'use client'
import "@/src/app/globals.css";
import localFont from 'next/font/local'
import { Header } from "@/src/app/(site)/main-app/components/Header";
import { cn } from "@/src/lib/utils";
import { Footer } from "@/src/app/(site)/main-app/components/Footer";
import ScrollToTopBtn from "@/src/app/(site)/main-app/components/BtnToTop";

const IranYekanFN = localFont({
  src: '../../../../public/font/IRANYekanFN.woff',
})

export default function RootLayout({ children }: LayoutProps<"/main-app">) {
  return (
    <html
      lang="fa"
      dir="rtl"
      className={cn("h-full", "bg-(--background)", "text-(--secondary)", IranYekanFN.className )} 
    >
      <body>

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
