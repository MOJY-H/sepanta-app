import { ArrowLeftIcon, ChevronLeftIcon } from "lucide-react"



const Stepper = () => {
  return (
    <main className="flex w-full place-content-center">
        <div className="flex w-[70%] ">
            <section className="flex w-full place-items-center gap-6">
                <span className="border border-[#FACD75] rounded-[10px] flex flex-1 place-self-center place-content-center py-3 px-2"> 1 </span>
                <h2 className="flex flex-4"> مشاهده بلیط </h2>
            </section>

            <section>
                <div></div> */ flex with flex-1 , flex-5 , ... with black and orange color /*
                <div></div>
                <div></div>
                <div></div>
                <div></div>
                <div></div>
                <ChevronLeftIcon color="#FACD75" />
            </section>

            <section className="flex w-full place-items-center gap-6">
                <span className="border border-[#FACD75] rounded-[10px] flex flex-1 place-self-center place-content-center py-3 px-2"> 2 </span>
                <h2 className="flex flex-4"> مشاهده بلیط </h2>
            </section>

            

            <section className="flex w-full place-items-center gap-6">
                <span className="border border-[#FACD75] rounded-[10px] flex flex-1 place-self-center place-content-center py-3 px-2"> 3 </span>
                <h2 className="flex flex-4"> مشاهده بلیط </h2>
            </section>
        </div>
        <div className="bg-[#FACD7533] rounded-full p-3">
            <ArrowLeftIcon color="#FACD75" />
        </div>
    </main>
  )
}

export default Stepper