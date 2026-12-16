import { BriefcaseIcon, Calendar1Icon, DollarSignIcon, PlusIcon, Users2Icon } from "lucide-react";
import { MenuIcon } from "lucide-react";
import "@/src/app/(dashboard)/main/globals.css"


const card_data = [
  {
    id : 1,
    title : "درامد کل(تومان)",
    infoNumber : 48620000 ,
    icon : <DollarSignIcon width={15} height={15}/>
  },
  {
    id : 2,
    title : " تور فعال ",
    infoNumber : 10 ,
    icon : <BriefcaseIcon width={15} height={15}/>
  },
  {
    id : 3,
    title : " رزرو انجام شده ",
    infoNumber : 1.806 ,
    icon : <Calendar1Icon width={15} height={15}/>
  },
  {
    id : 4,
    title : " کاربر ثبت نام شده ",
    infoNumber : 2.040 ,
    icon : <Users2Icon width={15} height={15}/>
  }
];

const dashboardTable = [
  {
    id: 1,
    title: "تور استانبول",
    destination: "ترکیه",
    price: 25990000,
    capacity: 20,
    status: "فعال",
    icon: <MenuIcon />
  },
  {
    id: 2,
    title: "تور دبی",
    destination: "امارات",
    price: 32500000,
    capacity: 15,
    status: "فعال",
    icon: <MenuIcon />
  },
  {
    id: 3,
    title: "تور آنتالیا",
    destination: "ترکیه",
    price: 28900000,
    capacity: 25,
    status: "تکمیل ظرفیت",
    icon: <MenuIcon />
  },
  {
    id: 4,
    title: "تور کیش",
    destination: "ایران",
    price: 9800000,
    capacity: 30,
    status: "غیرفعال",
    icon: <MenuIcon />
  },
];

const headerItems = [
  {
    id: 1,
    title: ' عنوان تور ',
  },
  {
    id: 2,
    title: ' مقصد ',
  },
  {
    id: 3,
    title: ' قیمت ',
  },
  {
    id: 4,
    title: ' ظرفیت ',
  },
  {
    id: 5,
    title: ' وضعیت ',
  },
  {
    id: 6,
    title: ' عملیات ',
  }
]

const counterHead = [1];

export default function Home() {
  return (
    <>
      <div className="flex flex-col gap-12 h-full">
          <div className={` grid grid-cols-4 gap-3 max-md:grid-cols-2 max-sm:grid-cols-1`}>
            {
              card_data.map((item , i) => (
                <div key={i} className=" flex border border-[#FACD75] rounded-[20px] place-content-between place-items-center p-5"> 
                    <section className="flex flex-col gap-2">
                      <span>{item.title}</span>
                      <span>{item.infoNumber}</span>
                    </section>
                    <span className="bg-[#FACD7533] rounded-full p-1"> {item.icon} </span>
                </div>
              ) )
            }
          </div>

          <div className="flex flex-col gap-6">
            <h2 className="text-[20px] pr-2">
              مدیریت تورها
            </h2>
            <table className=" w-full border-spacing-10">

              <thead>
                {
                  counterHead.map((item , i) => (
                    <tr key={i} className="bg-[#FACD754D] rounded-[20px]  ">
                      {
                        headerItems.map((items , i)=>(
                          <th key={i} className="py-2"> 
                            {items.title}
                          </th>
                        ))
                      }
                    </tr>
                  ))
                }
              </thead>
              <tbody>
                 
                {
                  dashboardTable.map((items , i)=>(
                    <tr className="text-center tableFix" key={i}>
                      <td className="py-8"> {items.title} </td>
                      <td> {items.destination} </td>
                      <td> {items.price} </td>
                      <td> {items.capacity} </td>
                      <td> {items.status} </td>
                      <td className="flex place-self-center py-8"> <MenuIcon /> </td>
                    </tr>
                  ))
                }

              </tbody>

            </table>
            <button className="text-[20px] flex bg-[#FFB931] w-50 py-[10px] px-[16px] rounded-[10px] cursor-pointer" type="button">
              <PlusIcon width={20} className="place-self-center ml-2" />
              افزودن تور جدید
            </button>
            <div></div>
            <div></div>
            <div></div>
            <div></div>
          </div>
      </div>
    </>
  );
}
