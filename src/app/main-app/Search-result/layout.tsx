import "../app/globals.css";
import localFont from 'next/font/local'
import { Header } from "@/app/main-app/components/Header";
import { cn } from "@/lib/utils";


const IranYekanFN = localFont({
  src: '../../public/font/IRANYekanFN.woff',
})

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="fa"
      dir="rtl"
      className={cn("h-full", "bg-(--background)", "text-(--secondary)")} 
    >
      <body className='min-h-full flex flex-col'>

        <Header />  

        {children}

      </body>
    </html>
  );
}
