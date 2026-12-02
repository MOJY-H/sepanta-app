import Image from "next/image"
import location from '../../../public/pic/icons/loaction.svg'
import time from '../../../public/pic/icons/globe.svg'
import star from '../../../public/pic/icons/heart.svg'


export const Card_text = () => {
  return (
    <>
        <div className="flex flex-col gap-3">
            <section className="grid grid-cols-2 gap-x-5 gap-y-2">
                <div> تخت جمشید </div>
                <div className="flex gap-3 place-self-end">
                    <span className="text-[12px]"> از ۵ | ۴.۸ </span>
                    <Image src={star} alt="icon" />
                </div>
                <div className="flex gap-3">
                    <Image src={time} alt="icon" />
                    <span className="text-[12px]"> مدت تور :۲روز و۱شب </span>
                </div>
                <div className="flex gap-3">
                    <Image src={location} alt="icon" />
                    <span className="text-[12px]"> مقصد: شیراز، ایران </span>
                </div>
            </section>
            <span className="w-full bg-black/80 h-0.5"></span>

            <section className="grid grid-cols-3">

                <div className="flex gap-4 ">  
                    <Image src={location} alt="icon" width={24} height={24} />
                    <section className="flex flex-col">
                        <span className="text-[10px]"> وسیله نقلیه </span>
                        <span className="text-[8px]"> اوتوبوس vip </span>
                    </section>
                </div> 
                {/* <span className="bg-black w-0.5 h-full"></span> */}
                <div className="flex gap-4 border-x  border-black pr-2.5">  
                    <Image src={location} alt="icon" width={24} height={24} />
                    <section className="flex flex-col">
                        <span className="text-[10px]"> وسیله نقلیه </span>
                        <span className="text-[8px]"> اوتوبوس vip </span>
                    </section>
                </div> 
                {/* <span className="bg-black w-0.5 h-full"></span> */}
                <div className="flex gap-4 pr-2.5">  
                    <Image src={location} alt="icon" width={24} height={24} />
                    <section className="flex flex-col">
                        <span className="text-[10px]"> وسیله نقلیه </span>
                        <span className="text-[8px]"> اوتوبوس vip </span>
                    </section>
                </div> 

            </section> 
        </div>
    </>
  )
}