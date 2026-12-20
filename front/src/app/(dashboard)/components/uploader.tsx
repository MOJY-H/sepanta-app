import { Upload } from "lucide-react"



export const Uploader = () => {
  return (
    <>
        <div className="grid grid-cols-2 gap-6 pb-5">
            <section className="flex flex-col gap-4">
                <h2> هیرو </h2>
                <form className=" flex flex-col h-65 relative rounded-[20px] bg-[#F2F2F2]">
                    <input type="file" id="hero" className="hidden"/>
                    <label className="place-self-center h-full w-full place-content-center" htmlFor="hero"><Upload className="flex place-self-center" /> <span className=" flex place-self-center">برای آپلود عکس کلیک کنید </span></label>
                </form>
            </section>
            <section className="flex flex-col gap-4">
                <h2> تور داخلی </h2>
                <form className=" flex flex-col place-content-center h-65 relative rounded-[20px] bg-[#F2F2F2]">
                    <input type="file" id="inside" className="hidden"/>
                    <label className="place-self-center h-full w-full place-content-center" htmlFor="inside"><Upload className="flex place-self-center" /> <span className=" flex place-self-center">برای آپلود عکس کلیک کنید </span></label>
                </form>
            </section>        
            <section className="flex flex-col gap-4">
                <h2> تور خارجی </h2>
                <form className=" flex flex-col gap-10 place-content-center h-65 relative rounded-[20px] bg-[#F2F2F2]">
                    <input type="file" id="outside" className="hidden"/>
                    <label className="place-self-center h-full w-full place-content-center" htmlFor="outside"><Upload className="flex place-self-center" /> <span className=" flex place-self-center">برای آپلود عکس کلیک کنید </span></label>
                </form>
            </section>    
        </div>    
    </>
  )
}
