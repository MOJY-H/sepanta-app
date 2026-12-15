'use client'
import Image from "next/image";
import logo from '@/public/pic/logo/SepLogo.png'
import { LogOutIcon, PhoneCallIcon } from "lucide-react";
import { useState } from "react";
import "@/src/app/(auth)/sign-in/globals.css"
import Link from "next/link";
import { redirect } from "next/navigation";


export default function Home() {
  const [logged , setLogged] = useState(false);
  const [role , setRole] = useState('admin');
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

                <section className="flex flex-col gap-4 relative">
                  { logged === false ?
                   (
                      <div className="flex flex-col gap-4">
                        <input className="bg-[#FACD7533] pr-11 rounded-[10px] py-3"  type="number" name="ph-number" id="ph-number" placeholder="شماره موبایل خود را وارد کنید" />
                        <PhoneCallIcon color="#FACD75" className="absolute right-3 top-3" />
                        <button onClick={() => setLogged(true)} type="button" className="flex bg-[#FACD75] rounded-[26.5px] text-[24px] text-black place-content-center gap-4 place-items-center py-2 cursor-pointer">
                          <LogOutIcon />
                          <span> ورود </span> 
                        </button>
                      </div>
                    ) : (
                      <div className="flex flex-col gap-4">
                        <p className="text-center"> کد تایید را وارد کنید </p>
                        <div className="grid grid-cols-4 w-[60%] place-self-center gap-6">
                          <input pattern="^[1-9]\d*$" className="bg-[#FACD7533] text-center border border-[#FACD75] text-[#FACD75] rounded-[5px] py-1.5" type="number" name="number" id="number" min="0" max="2" inputMode="none" />
                          <input pattern="^[1-9]\d*$" className="bg-[#FACD7533] text-center border border-[#FACD75] text-[#FACD75] rounded-[5px] py-1.5" type="number" name="number" id="number" min="0" max="2" inputMode="none" />
                          <input pattern="^[1-9]\d*$" className="bg-[#FACD7533] text-center border border-[#FACD75] text-[#FACD75] rounded-[5px] py-1.5" type="number" name="number" id="number" min="0" max="2" inputMode="none" />
                          <input pattern="^[1-9]\d*$" className="bg-[#FACD7533] text-center border border-[#FACD75] text-[#FACD75] rounded-[5px] py-1.5" type="number" name="number" id="number" min="0" max="2" inputMode="none" />
                        </div>
                        { role == 'admin' ? 
                          (
                            <button onClick={() => redirect('/admin')} type="submit" className="flex bg-[#FACD75] rounded-[26.5px] text-[24px] text-black place-content-center gap-4 place-items-center py-2 cursor-pointer">
                              <LogOutIcon />
                              <span> ورود </span> 
                            </button>
                          ) : (
                            <button onClick={() => redirect('/home')} type="submit" className="flex bg-[#FACD75] rounded-[26.5px] text-[24px] text-black place-content-center gap-4 place-items-center py-2 cursor-pointer">
                              <LogOutIcon />
                              <span> ورود </span> 
                            </button>
                          ) 
                        }
                      </div>
                    ) 
                  }
                </section>  

                <div className="flex gap-4 py-[4%]">
                  <span className="bg-[#FACD75] w-full h-0.5 place-self-center"></span>
                    یا
                  <span className="bg-[#FACD75] w-full h-0.5 place-self-center"></span>
                </div>
                
                <section className="">
                  <div className="flex place-content-evenly place-items-center ">
                    <Link href={'/sign-up'} className="text-[#D9D9D980] cursor-pointer"> حساب کاربری ندارید؟ </Link>
                    <Link href={'/sign-up'} className="cursor-pointer text-center border border-[#FACD75] rounded-[22px] py-2 w-[40%]" >
                      <button className="cursor-pointer" type="button">
                        ثبت نام کنید 
                      </button> 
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
