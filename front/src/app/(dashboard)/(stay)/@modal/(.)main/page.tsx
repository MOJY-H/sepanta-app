// import { BriefcaseIcon, Calendar1Icon, DollarSignIcon, PlusIcon, Users2Icon } from "lucide-react";
// import '@/src/app/(dashboard)/(stay)/globals.css'
// import { Table } from "@/src/app/(dashboard)/(stay)/components/Table";
// import { mockResponse } from "@/src/app/(dashboard)/(stay)/data";
// import { Modal } from "@/components/ui/Modal";

// export const icons: Record< string , React.ElementType > = {
//   dollar : DollarSignIcon ,
//   briefcase : BriefcaseIcon,
//   calendar : Calendar1Icon,
//   users : Users2Icon
// }

// export default function Home() {

  

//   return (
//     <>
//       <Modal>
//         <div className="flex flex-col gap-12 h-full">
//             <div className={` grid grid-cols-4 gap-3 max-lg:grid-cols-3 max-md:grid-cols-2 max-sm:grid-cols-1`}>
//                 {
//                 mockResponse.data.cards.map((item , i) => {
                    
//                     const Icon = icons[item.icon] ;
//                     console.log(Icon)

//                     return(
//                     <div key={i} className=" flex border border-[#FACD75] rounded-[20px] place-content-between place-items-center p-5"> 
//                         <section className="flex flex-col gap-2">
//                             <span>{item.title}</span>
//                             <span>{item.value}</span>
//                         </section>
//                         <span className="bg-[#FACD7533] rounded-full p-1 "> <Icon width={15} height={15} /> </span>
//                     </div>
//                     )
//                 })
//                 }
//             </div>

//             <div className="flex flex-col gap-6">
//                 <h2 className="text-[20px] pr-2">
//                 مدیریت تورها
//                 </h2> 
//                 <section className="overflow-auto">
//                 <Table />
//                 </section>  
//                 <button className="text-[20px] flex bg-[#FFB931] w-50 py-[10px] px-[16px] rounded-[10px] cursor-pointer" type="button">
//                 <PlusIcon width={20} className="place-self-center ml-2" />
//                 افزودن تور جدید
//                 </button>
//                 <div></div>
//                 <div></div>
//                 <div></div>
//                 <div></div>
//             </div>
//         </div>
//       </Modal>  
//     </>
//   );
// }
