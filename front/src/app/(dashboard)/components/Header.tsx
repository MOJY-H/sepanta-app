'use client'
import { BriefcaseBusinessIcon, LayoutDashboardIcon, Map, Monitor, TicketIcon, UserRound, Wallet } from "lucide-react";
import { usePathname } from "next/navigation";



const SidebarItems = [
      {
          title: " داشبورد ",
          rout: '/main',
          default_icon: <LayoutDashboardIcon />
      },
      {
          title: " مدیریت تور ",
          rout: '/tour_manage',
          default_icon: <BriefcaseBusinessIcon />
      },
      {
          title: " تورها ",
          rout: '/tour',
          default_icon: <TicketIcon />
      },
      {
          title: " مالی ",
          rout: '/financial',
          default_icon: <Wallet />
      },
      {
          title: " کاربران ",
          rout: '/users',
          default_icon: <UserRound />
      },
      {
          title: " سایت ",
          rout: '/site',
          default_icon: <Monitor />
      },
      {
          title: " جزییات تور ",
          rout: '/tour_detail',
          default_icon: <Map />
      }
  ]


const Header = () => {

    const path = usePathname(); 

  return (
    <>
        {
            SidebarItems.map((items , i) => (
                items.rout == path ?
                <div key={i} className="flex gap-3 place-items-center py-9.5 ">
                    {items.default_icon}
                    <h1 className="text-[24px]"> 
                        {items.title}
                    </h1>
                </div>
                :
                null
            ))
        }
    </>
  )
}

export default Header