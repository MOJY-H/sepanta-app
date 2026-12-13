'use client'
import "@/src/app/globals.css";
import { Header } from "@/src/app/(main-app)/components/Header";
import { Footer } from "@/src/app/(main-app)/components/Footer";
import ScrollToTopBtn from "@/src/app/(main-app)/components/BtnToTop";
import { usePathname } from "next/navigation";


export default function RootLayout({ children }: LayoutProps<"/">) {
  const path = usePathname();
  console.log(path);
  return (

    <>
      <Header />  

      <div className={`flex flex-col gap-30 ${ path === `/Single-tours` ? `bg-[url('/pic/bg/second.jpg')] bg-cover bg-[20%] bg-no-repeat bg-fixed ` : `bg-black`} `}>
        {children}
        <ScrollToTopBtn />
        <Footer />
      </div>

    </>

  );
}