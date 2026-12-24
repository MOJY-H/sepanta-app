'use client'
import Image from "next/image"
import Link from "next/link";
import logo from "@/public/pic/logo/SepLogo.png"
import { BriefcaseBusinessIcon,  LayoutDashboardIcon, Map, Monitor, SquareChevronLeftIcon, TicketIcon, UserRound, Wallet, X } from "lucide-react";
import { usePathname } from "next/navigation";
import { useState } from "react";

const Sidebar = () => {
    const Sidebar = [
        {
            title: " داشبورد ",
            rout: '/main',
            default_icon: <LayoutDashboardIcon />,
            trigger_icon: <LayoutDashboardIcon color="#FFB931"/>
        },
        {
            title: " مدیریت تور ",
            rout: '/tour_manage',
            default_icon: <BriefcaseBusinessIcon />,
            trigger_icon: <BriefcaseBusinessIcon color="#FFB931"/>
        },
        {
            title: " تورها ",
            rout: '/tours',
            default_icon: <TicketIcon />,
            trigger_icon: <TicketIcon color="#FFB931"/>
        },
        {
            title: " مالی ",
            rout: '/financial',
            default_icon: <Wallet />,
            trigger_icon: <Wallet color="#FFB931"/>
        },
        {
            title: " کاربران ",
            rout: '/users',
            default_icon: <UserRound />,
            trigger_icon: <UserRound color="#FFB931"/>
        },
        {
            title: " سایت ",
            rout: '/site',
            default_icon: <Monitor />,
            trigger_icon: <Monitor color="#FFB931"/>
        },
        {
            title: " جزییات تور ",
            rout: '/tour_detail',
            default_icon: <Map />,
            trigger_icon: <Map color="#FFB931"/>
        },
    ] 

    const path = usePathname();
    const [open , setOpen] = useState(false);

  return (
        <div className="relative">

            <aside className="bg-[#D9D9D933] w-53 h-full max-md:hidden ">
                <section className=" flex flex-col place-items-center sticky top-0">
                    <div className="place-items-center place-content-center">
                        <Image  src={logo} alt="logo" width={130} height={130}/>
                    </div>
                    <div className="flex flex-col place-self-start gap-6">
                        {
                        Sidebar.map((item , i) => (
                            <Link href={item.rout} key={i}>
                                <div className={`flex gap-4 place-items-center `} >
                                    <section className="pr-6 gap-3 flex place-items-center">
                                    { path === item.rout ? (<span className="bg-[#FFB931] w-1 h-10 rounded-full"></span>) : (<span className=" w-1 h-10 ">  </span>) }
                                    { path === item.rout ? item.trigger_icon : item.default_icon }
                                    </section>
                                    {item.title}
                                </div>    
                            </Link>
                        ))
                        }
                    </div>
                </section>    
            </aside>
            {
                open == true ?
                    <aside className="relative bg-[#D9D9D933] w-53 h-full flex-col place-items-center hidden max-md:flex ">
                        <X onClick={() => setOpen(false) } className="absolute left-2 top-2 max-md:flex hidden "/>
                        <Image src={logo} alt="logo" width={130} height={130}/>
                        <div className="flex flex-col place-self-start gap-11">
                            {
                            Sidebar.map((item , i) => (
                                <Link href={item.rout} key={i}>
                                    <div className={`flex gap-4 place-items-center `} >
                                        <section className="pr-6 gap-3 flex place-items-center">
                                        { path === item.rout ? (<span className="bg-[#FFB931] w-1 h-10 rounded-full"></span>) : (<span className="w-1 h-10">  </span>) }
                                        { path === item.rout ? item.trigger_icon : item.default_icon }
                                        </section>
                                        {item.title}
                                    </div>    
                                </Link>
                            ))
                            }
                        </div>
                    </aside>    
                :
                    <div>
                        <SquareChevronLeftIcon onClick={() => setOpen(true)} className="absolute top-2 right-3 hidden max-md:flex" />
                    </div>

            }
        </div>
  )
}

export default Sidebar