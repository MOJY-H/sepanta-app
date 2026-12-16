'use client'
import "./globals.css";
import localFont from 'next/font/local'
import { Geist } from "next/font/google";
import { cn } from "@/src/lib/utils";
import { BriefcaseBusinessIcon, HomeIcon, LayoutDashboardIcon, Map, Monitor, Ticket, TicketCheckIcon, TicketIcon, UserRound, Wallet } from "lucide-react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import logo from "@/public/pic/logo/SepLogo.png"

const geist = Geist({subsets:['latin'],variable:'--font-sans'});

const IranYekanFN = localFont({
  src: '../../../../public/font/IRANYekanFN.woff'
})

const Sidebar = [
  {
    title: " داشبورد ",
    rout: '/main',
    default_icon: <LayoutDashboardIcon />,
    trigger_icon: <LayoutDashboardIcon color="#FFB931"/>
  },
  {
    title: " مدیریت تور ",
    rout: '/#',
    default_icon: <BriefcaseBusinessIcon />,
    trigger_icon: <BriefcaseBusinessIcon color="#FFB931"/>
  },
  {
    title: " تورها ",
    rout: '/#',
    default_icon: <TicketIcon />,
    trigger_icon: <TicketIcon color="#FFB931"/>
  },
  {
    title: " مالی ",
    rout: '/#',
    default_icon: <Wallet />,
    trigger_icon: <Wallet color="#FFB931"/>
  },
  {
    title: " کاربران ",
    rout: '/#',
    default_icon: <UserRound />,
    trigger_icon: <UserRound color="#FFB931"/>
  },
  {
    title: " سایت ",
    rout: '/#',
    default_icon: <Monitor />,
    trigger_icon: <Monitor color="#FFB931"/>
  },
  {
    title: " جزییات تور ",
    rout: '/#',
    default_icon: <Map />,
    trigger_icon: <Map color="#FFB931"/>
  },
]  

export default function RootLayout({ children }: LayoutProps<"/">) {

  const path = usePathname();

  return (
    <html
      lang="fa"
      dir="rtl"
      className={cn("h-full", "bg-(--background)", "text-(--secondary)", IranYekanFN.className, "font-sans", geist.variable)} 
    >
      <body>

        <section className=' flex '>
          <aside className=" bg-[#D9D9D933] w-[16.5%] flex flex-col place-items-center">
            <Image src={logo} alt="logo" width={130} height={130}/>
            <div className="flex flex-col place-self-start gap-11">
              {
                Sidebar.map((item , i) => (
                  <Link href={item.rout} key={i}>
                    <div className={`flex gap-4 text-[20px] place-items-center `} >
                      <section className="pr-1 gap-3 flex place-items-center">
                        { path === item.rout ? (<span className="bg-[#FFB931] w-1 h-10 rounded-full"></span>) : (<span className="w-1">  </span>) }
                        { path === item.rout ? item.trigger_icon : item.default_icon }
                      </section>
                      {item.title}
                    </div>  
                  </Link>
                ))
              }
            </div>
          </aside>

          <div className=" w-full flex flex-col px-[1%]">

            <section className="flex gap-3 place-items-center py-9.5 ">
                <HomeIcon width={30} height={30}/>
              <h1 className="text-[24px]"> 
                داشبورد
              </h1>
            </section>

            {children}

          </div>
        </section>  

      </body>
    </html>
  );
}
