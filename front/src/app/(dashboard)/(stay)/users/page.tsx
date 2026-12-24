import { Users2Icon } from "lucide-react"
import { Table } from "@/src/app/(dashboard)/(stay)/components/Table"

const page = () => {
  return (
    <>
        <h2 className="flex gap-6"> <Users2Icon /> لیست مسافرین </h2>
        <Table />   
        <section></section>
    </>
  )
}

export default page