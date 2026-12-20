'use client'
import { MenuIcon } from "lucide-react";
import "@/src/app/(dashboard)/globals.css"
import { mockResponse } from "@/src/app/(dashboard)/data";
import { usePathname } from "next/navigation";


export const Table = () => {

    const path = usePathname();

  return (
    <>
        <table className=" w-full border-spacing-10 ">

            <thead>
            
                <tr className="bg-[#FACD754D] rounded-[20px] ">
                    {
                      path == '/main' ? 
                        mockResponse.data.tableHeaders_main.map((items , i)=>(
                            <th key={i} className="py-2"> 
                                {items.title}
                            </th>
                        ))
                    : path == '/tour_manage' ?
                        mockResponse.data.tableHeaders_schedule.map((items , i)=>(
                            <th key={i} className="py-2"> 
                                {items.title}
                            </th>
                        ))
                    : path == '/financial' ?
                        mockResponse.data.tableHeaders_finance.map((items , i)=>(
                            <th key={i} className="py-2">
                                {items.title}
                            </th>
                        ))
                    :
                        <span>nothing</span>
                    }
                </tr>
                
            </thead>
            <tbody>
                
                {
                    path == '/main' ? 
                        mockResponse.data.tours.map((items , i)=>(
                            <tr className="text-center" key={i}>
                                <td className="py-8"> {items.title} </td>
                                <td> {items.destination} </td>
                                <td> {items.price} </td>
                                <td> {items.capacity} </td>
                                <td> {items.status} </td>
                                <td className="flex place-self-center py-8"> <MenuIcon /> </td>
                            </tr>
                        ))
                    : path == '/tour_manage' ?
                        mockResponse.data.tourSchedules.map((items , i)=>(
                            <tr className="text-center" key={i}>
                                <td className="py-8"> {items.id} </td>
                                <td> {items.title} </td>
                                <td> {items.departureDate} </td>
                                <td> {items.returnDate} </td>
                                <td> {items.code} </td>
                                <td> {items.capacity} </td>
                                <td> {items.status} </td>
                                <td className="flex place-self-center py-8"> <MenuIcon /> </td>
                            </tr>
                        )) 
                    : path == '/financial' ?
                        mockResponse.data.transactions.map((items , i)=>(
                            <tr className="text-center" key={i}>
                                <td className="py-8"> {items.id} </td>
                                <td> {items.date} </td>
                                <td> {items.title} </td>
                                <td> {items.description} </td>
                                <td> {items.amount} </td>
                                <td> {items.status} </td>
                            </tr>
                        )) 
                    : 
                    mockResponse.data.tourSchedules.map((items , i)=>(
                        <tr className="text-center" key={i}>
                            <td className="py-8"> {items.id} </td>
                            <td> {items.title} </td>
                            <td> {items.departureDate} </td>
                            <td> {items.returnDate} </td>
                            <td> {items.code} </td>
                            <td> {items.capacity} </td>
                            <td> {items.status} </td>
                            <td className="flex place-self-center py-8"> <MenuIcon /> </td>
                        </tr>
                    ))     
                }   

            </tbody>

        </table>
    </>
  )
}

