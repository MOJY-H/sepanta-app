'use client'
import "@/src/app/globals.css";
import { Header } from "@/src/app/(main-app)/components/Header";
import { Footer } from "@/src/app/(main-app)/components/Footer";
import ScrollToTopBtn from "@/src/app/(main-app)/components/BtnToTop";


export default function RootLayout({ children }: LayoutProps<"/">) {
  return (

    <>
      <Header />  

      <div className="flex flex-col gap-30">
        {children}
        <ScrollToTopBtn />
        <Footer />
      </div>

    </>

  );
}