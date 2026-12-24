'use client'
import { BriefcaseBusinessIcon, LayoutDashboardIcon, Map, Monitor, TicketIcon, UserRound, Wallet } from "lucide-react";
import { usePathname } from "next/navigation";
import ScrollToTopBtn from "@/src/app/(main-app)/components/BtnToTop";


const SidebarItems = [
      {
          title: " داشبورد ",
          rout: '/main',
          default_icon: <LayoutDashboardIcon width={40} height={40} />
      },
      {
          title: " مدیریت تور ",
          rout: '/tour_manage',
          default_icon: <BriefcaseBusinessIcon width={40} height={40} />
      },
      {
          title: " تورها ",
          rout: '/tours',
          default_icon: <TicketIcon width={40} height={40} />
      },
      {
          title: " مالی ",
          rout: '/financial',
          default_icon: <Wallet width={40} height={40} />
      },
      {
          title: " کاربران ",
          rout: '/users',
          default_icon: <UserRound width={40} height={40} />
      },
      {
          title: " سایت ",
          rout: '/site',
          default_icon: <Monitor width={40} height={40} />
      },
      {
          title: " جزییات تور ",
          rout: '/tour_detail',
          default_icon: <Map width={40} height={40} />
      },
      {
          title: " مودال داشبورد ",
          rout: '/(.)main',
          default_icon: <LayoutDashboardIcon width={40} height={40} />
      },
  ]


const Header = () => {

    const path = usePathname(); 

  return (
    <>
        <ScrollToTopBtn />
        {
            SidebarItems.map((items , i) => (
                items.rout == path ?
                <div key={i} className={`sticky bg-fixed bg-white top-0 pb-5 z-500 ${ items.rout == '/tours' ? `border-b border-[#FACD75]` : null } ${ items.rout == '/tour_detail' ? `border-b border-[#FACD75]` : null } `}>
                    <section className="flex gap-3 place-items-center pt-9.5">
                        {items.default_icon}
                        <h1 className="text-[24px]"> 
                            {items.rout == '/tours' ? <> مدیریت تور های گردشگری(پیشنهادی) </> : items.title}
                        </h1>
                    </section>
                    {items.rout == '/tours'  ? <p className="text-[#A4A4A4] pt-3 pr-14" > آپلود و مدیریت تصاویر تور های گردشگری </p> : null }
                    {items.rout == '/tour_detail'  ? <p className="text-[#A4A4A4] pt-3 pr-14" > آپلود و مدیریت تصاویر تور های گردشگری </p> : null }
                </div>
                :
                null
            ))
        }
    </>
  )
}

export default Header