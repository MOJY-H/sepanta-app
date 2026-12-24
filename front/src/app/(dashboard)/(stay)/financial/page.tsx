import { Calendar, ChevronDown } from "lucide-react"
import "@/src/app/(dashboard)/(stay)/globals.css"
import {mockResponse} from "@/src/app/(dashboard)/(stay)/data"
import { Table } from "../components/Table"
import { ChartLineDefault } from "@/src/app/(dashboard)/(stay)/components/chart"



const page = () => {
  return (
    <>
        <div className="flex flex-col gap-15">
            <section className="flex relative z-0">
               <Calendar className="absolute top-1/4 right-4 pointer-events-none " />    
               <ChevronDown className="absolute translate-y-1/2 top-1/10 w-92 pointer-events-none" />
               <select className="pr-12 py-3 bg-[#FFB931] w-52 text-[20px] rounded-[10px] cursor-pointer focus-visible:ring" name="month" id="month">
                    <option value="آبان ماه"> آبان ماه </option>
                    <option value="آبان ماه"> آذر ماه </option>
                    <option value="آبان ماه"> دی ماه </option>
                    <option value="آبان ماه"> شهریور ماه </option>
                </select>
            </section>
            <section className="flex place-content-center gap-3">
                {
                    mockResponse.data.financeCards.map((items) => {
                         return (
                            <div key={items.id} className="w-65 flex flex-col shadow-[0px_0px_8px_#FFB93166] rounded-[10px] p-4 gap-3">
                                <h2 className="text-[15px] "> {items.title} </h2>
                                <span className=" flex gap-2 place-items-center"> <span className="text-[20px]">{items.value}</span>{items.unit} </span>
                                <span></span>
                                <span></span>
                            </div>
                         )
                    })
                }
            </section>
            <section className="flex flex-col gap-6">
                <h2 className="text-[24px] "> آخرین تراکنش ها </h2>
                <Table />
            </section>
            <section className="flex flex-col gap-6">
                <h2 className="text-[24px] "> نمودار فروش </h2>
                <ChartLineDefault />
                <section className="grid grid-cols-4 place-items-center pb-10">
                    <div className="flex gap-2">
                        <span className="bg-pink-300 w-7 h-7 rounded-full"></span>
                        <h4> رامسر </h4>
                    </div>
                    <div className="flex gap-2">
                        <span className="bg-pink-300/30 w-7 h-7 rounded-full"></span>
                        <h4> رامسر </h4>
                    </div>
                    <div className="flex gap-2">
                        <span className="bg-pink-300/30 w-7 h-7 rounded-full"></span>
                        <h4> رامسر </h4>
                    </div>
                    <div className="flex gap-2">
                        <span className="bg-pink-300/30 w-7 h-7 rounded-full"></span>
                        <h4> رامسر </h4>
                    </div>
                </section>
            </section>
        </div>
    </>
  )
}

export default page;