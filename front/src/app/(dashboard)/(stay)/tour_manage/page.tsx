import { Table } from "@/src/app/(dashboard)/(stay)/components/Table";
import Link from "next/link";
import { PlusIcon, SearchIcon } from "lucide-react";
import '@/src/app/(dashboard)/(stay)/globals.css'

const page = () => {
  return (
    <>
      <div>
        <section className="flex h-39.25 place-content-between place-items-end pb-6">
          <div className="relative flex">
            <input type="search" className="rounded-[10px] border border-[#FFB931] h-15 w-68 pr-[22%]" placeholder="جستجوی نام تور" />
            <SearchIcon width={30} height={30} className="absolute top-[25%] right-5"/>
          </div>
          <Link href="/add-tour" className="text-[20px] flex bg-[#FFB931] w-50 h-[40%] py-[10px] px-[16px] rounded-[10px] cursor-pointer">
            <PlusIcon width={20} className="place-self-center ml-2" />
            افزودن تور جدید
          </Link>
        </section>
        <Table />
      </div>
    </>
  )
}

export default page