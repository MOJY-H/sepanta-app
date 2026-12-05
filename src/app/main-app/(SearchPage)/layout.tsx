import "@/src/app/globals.css";
import localFont from 'next/font/local'
import { cn } from "@/src/lib/utils";


const IranYekanFN = localFont({
  src: '../../../../public/font/IRANYekanFN.woff',
})

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="fa"
      dir="rtl"
      className={cn("h-full", "bg-(--background)", "text-(--secondary)", IranYekanFN.className, "font-sans")} 
    >
      <body className='min-h-full'>

        {children}

      </body>
    </html>
  );
}
