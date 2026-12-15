'use client'
import Image from "next/image";
import logo from '@/public/pic/logo/SepLogo.png'
import { PhoneCallIcon, User2Icon } from "lucide-react";
import { useState } from "react";
import "@/src/app/(auth)/sign-in/globals.css"
import Link from "next/link";


export default function Home() {
  const [logged , setLogged] = useState(false);
  return (
    <>
      <div className="flex flex-col bg-[url('/pic/bg/mainBg.jpg')] bg-center bg-cover h-screen justify-center">
        <section className="flex w-[90%] place-self-center ">
          <div className="bg-linear-to-t from-[#947945] to-[#FACD75] p-0.25 rounded-[20px]">
            <section className="flex flex-col w-[550px] h-[610px] bg-linear-to-b from-[#866f41af] to-[#000000] rounded-[20px] place-items-center ">
              <div className=" w-[75%] flex flex-col gap-4 ">

                <section className="flex flex-col gap-2">
                  <Image className="place-self-center" src={logo} alt="logo" width={200} height={200} />
                  <h1 className="place-self-center text-[24px]"> تور گردشگری سپنتا </h1>
                  <div className="text-white/50 flex place-content-center gap-4">
                    <span className="bg-[#F5F7F7] w-[15%] h-0.5 place-self-center "></span>
                    <p className="flex text-nowrap"> سفر به دور دنیا </p>
                    <span className="bg-[#F5F7F7] w-[15%] h-0.5 place-self-center"></span>
                  </div>
                </section>

                <section className="flex flex-col gap-4">

                  <div className="flex flex-col gap-4 relative">
                    <section className="flex w-full">
                      <input className="bg-[#FACD7533] pr-11 rounded-[10px] py-3 w-full"  type="text" name="username" id="username" placeholder=" نام و نام خانوادگی خود را وارد کنید " />
                      <User2Icon color="#FACD75" className="absolute right-3 top-3" />
                    </section>
                    <section className="flex relative">
                      <input className="bg-[#FACD7533] pr-11 rounded-[10px] py-3 w-full "  type="number" name="ph-number" id="ph-number" placeholder="شماره موبایل خود را وارد کنید" />
                      <PhoneCallIcon color="#FACD75" className="absolute right-3 top-3" />
                    </section>
                    <Link href={'/sign-in'} onClick={() => setLogged(true)} type="button" className="flex bg-[#FACD75] rounded-[26.5px] text-black place-content-center gap-4 place-items-center py-2 cursor-pointer">
                      <span className="text-[20px]"> ثبت نام </span> 
                    </Link>
                  </div>


                </section>  
  

              </div>  
            </section>
          </div>
        </section>
      </div>
      
    </>
  );
}
