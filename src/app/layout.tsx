
import { cn } from 'cn'
import localFont from 'next/font/local'

const IranYekanFN = localFont({
  src: '../../public/font/IRANYekanFN.woff',
})

export default function RootLayout({children}: LayoutProps<'/main-app'>){
    return(
        <>
            <html
                lang="fa"
                dir="rtl"
                className={cn(`h-full bg-(--background)` , ` text-(--secondary)` , IranYekanFN.className)}
            >
                <body>
                    {children}
                </body>
            </html>
        </>
    )
}