import Image from "next/image"
import Towel from '@/public/pic/icons/Towel.svg'
import logo from '@/public/pic/logo/SepLogo.png'
import { LiquidGlass } from "./ui/liquid-glass"
import arrowUp from "@/public/pic/icons/arrowUp.svg"
import { usePathname } from "next/navigation"

export const Footer = () => {
  const path = usePathname();
  return (
    path == '/home' ?

    <section className="">
        <div className="relative bg-linear-90 from-[#FACD75] to-[#000000] w-[95%] flex place-self-center py-0.5 z-10">
          <section className=" w-full flex ">
            <div className='flex w-full bg-black py-6 gap-10 '>

              <div className=" flex flex-2 flex-col border-l border-amber-50">
                  <section className="flex flex-1">
                    <Image src={logo} alt="logo" width={100} height={50}/>
                    <div className="flex flex-col place-content-center">
                      <h6 className="text-[16px]"> سپنتا </h6>
                      <p className="text-[10px]"> دنیا در انتظار توست </p>
                    </div>
                  </section>
                  <section className="flex flex-1 place-items-center relative">
                    <button className=" absolute rounded-[25.5px] h-12.75 text-[16px] bg-[#FACD75] py-3 px-8 text-black" type="button"> عضویت </button>
                    <input className='text-[10px] text-black pr-31 bg-white h-12.75 w-[95%] rounded-full focus:outline-none' type="number" placeholder=" شماره تلفن خود را وارد کنید " />
                    <Image className="absolute left-5" src={Towel} alt="icone" width={24} height={24} />
                  </section>
              </div>

              <div className="flex flex-1 flex-col border-l border-amber-50">
                  <section>
                    <h4> خدمات ما </h4>
                    <div>
                      <Image src={Towel} alt="" width={10} height={10}/>
                      <span> بیمه مسافرتی </span>
                    </div>
                    <div>
                      <Image src={Towel} alt="" width={10} height={10}/>
                      <span> پشتیبانی ۲۴ ساعته </span>
                    </div>
                    <div>
                      <Image src={Towel} alt="" width={10} height={10}/>
                      <span> پرداخت ایمن </span>
                    </div>
                  </section>
              </div>

              <div className="flex flex-1 flex-col border-l border-amber-50">
                  <section>
                    <h4> خدمات ما </h4>
                    <div>
                      <Image src={Towel} alt="" width={10} height={10}/>
                      <span> بیمه مسافرتی </span>
                    </div>
                    <div>
                      <Image src={Towel} alt="" width={10} height={10}/>
                      <span> پشتیبانی ۲۴ ساعته </span>
                    </div>
                    <div>
                      <Image src={Towel} alt="" width={10} height={10}/>
                      <span> پرداخت ایمن </span>
                    </div>
                  </section>
              </div>

              <div className="flex flex-1 flex-col border-l border-amber-50">
                  <section>
                    <h4> خدمات ما </h4>
                    <div>
                      <Image src={Towel} alt="" width={10} height={10}/>
                      <span> بیمه مسافرتی </span>
                    </div>
                    <div>
                      <Image src={Towel} alt="" width={10} height={10}/>
                      <span> پشتیبانی ۲۴ ساعته </span>
                    </div>
                    <div>
                      <Image src={Towel} alt="" width={10} height={10}/>
                      <span> پرداخت ایمن </span>
                    </div>
                  </section>
              </div>

              <div className="flex flex-2  pl-3">
                <section className="flex flex-col flex-8">
                  <div>
                    <Image src={Towel} alt="icon" width={24} height={24} />
                    <span> با ما در ارتباط باشید </span> 
                  </div>
                  <div>
                    <Image src={Towel} alt="icon" width={24} height={24} />
                    <span> ۰۲۱-۵۶۴۲۳۴۶۴ </span> 
                  </div>
                  <div>
                    <Image src={Towel} alt="icon" width={24} height={24} />
                    <span> hanerikow@gmail.com </span> 
                  </div>
                  <div>
                    <Image src={Towel} alt="icon" width={24} height={24} />
                    <span> تهران، خیابان ولی عصر، ولاک ۱۳۴ </span> 
                  </div>
                </section>
                <section className="flex flex-col place-self-center gap-8 p-3 flex-2">
                  <LiquidGlass>
                      <button
                      className="bg-[#D9D9D933] p-3 rounded-full cursor-pointer"
                      >
                      <Image src={arrowUp} alt="arrowUp" width={24} height={24}></Image>
                      </button>
                  </LiquidGlass>
                  <LiquidGlass>
                      <button
                      className="bg-[#D9D9D933] p-3 rounded-full cursor-pointer"
                      >
                      <Image src={arrowUp} alt="arrowUp" width={24} height={24}></Image>
                      </button>
                  </LiquidGlass>
                </section>
              </div>

            </div>

          </section>  

          
          <section>

          </section>

        </div>
      </section>
    
    :

    <section className="bg-tra">
          <section className=" w-full flex ">
            <div className='flex w-full py-6 gap-10 '>

              <div className=" flex flex-2 flex-col border-l border-amber-50">
                  <section className="flex flex-1">
                    <Image src={logo} alt="logo" width={100} height={50}/>
                    <div className="flex flex-col place-content-center">
                      <h6 className="text-[16px]"> سپنتا </h6>
                      <p className="text-[10px]"> دنیا در انتظار توست </p>
                    </div>
                  </section>
                  <section className="flex flex-1 place-items-center relative">
                    <button className=" absolute rounded-[25.5px] h-12.75 text-[16px] bg-[#FACD75] py-3 px-8 text-black" type="button"> عضویت </button>
                    <input className='text-[10px] text-black pr-31 bg-white h-12.75 w-[95%] rounded-full focus:outline-none' type="number" placeholder=" شماره تلفن خود را وارد کنید " />
                    <Image className="absolute left-5" src={Towel} alt="icone" width={24} height={24} />
                  </section>
              </div>

              <div className="flex flex-1 flex-col border-l border-amber-50">
                  <section>
                    <h4> خدمات ما </h4>
                    <div>
                      <Image src={Towel} alt="" width={10} height={10}/>
                      <span> بیمه مسافرتی </span>
                    </div>
                    <div>
                      <Image src={Towel} alt="" width={10} height={10}/>
                      <span> پشتیبانی ۲۴ ساعته </span>
                    </div>
                    <div>
                      <Image src={Towel} alt="" width={10} height={10}/>
                      <span> پرداخت ایمن </span>
                    </div>
                  </section>
              </div>

              <div className="flex flex-1 flex-col border-l border-amber-50">
                  <section>
                    <h4> خدمات ما </h4>
                    <div>
                      <Image src={Towel} alt="" width={10} height={10}/>
                      <span> بیمه مسافرتی </span>
                    </div>
                    <div>
                      <Image src={Towel} alt="" width={10} height={10}/>
                      <span> پشتیبانی ۲۴ ساعته </span>
                    </div>
                    <div>
                      <Image src={Towel} alt="" width={10} height={10}/>
                      <span> پرداخت ایمن </span>
                    </div>
                  </section>
              </div>

              <div className="flex flex-1 flex-col border-l border-amber-50">
                  <section>
                    <h4> خدمات ما </h4>
                    <div>
                      <Image src={Towel} alt="" width={10} height={10}/>
                      <span> بیمه مسافرتی </span>
                    </div>
                    <div>
                      <Image src={Towel} alt="" width={10} height={10}/>
                      <span> پشتیبانی ۲۴ ساعته </span>
                    </div>
                    <div>
                      <Image src={Towel} alt="" width={10} height={10}/>
                      <span> پرداخت ایمن </span>
                    </div>
                  </section>
              </div>

              <div className="flex flex-2  pl-3">
                <section className="flex flex-col flex-8">
                  <div>
                    <Image src={Towel} alt="icon" width={24} height={24} />
                    <span> با ما در ارتباط باشید </span> 
                  </div>
                  <div>
                    <Image src={Towel} alt="icon" width={24} height={24} />
                    <span> ۰۲۱-۵۶۴۲۳۴۶۴ </span> 
                  </div>
                  <div>
                    <Image src={Towel} alt="icon" width={24} height={24} />
                    <span> hanerikow@gmail.com </span> 
                  </div>
                  <div>
                    <Image src={Towel} alt="icon" width={24} height={24} />
                    <span> تهران، خیابان ولی عصر، ولاک ۱۳۴ </span> 
                  </div>
                </section>
                <section className="flex flex-col place-self-center gap-8 p-3 flex-2">
                  <LiquidGlass>
                      <button
                      className="bg-[#D9D9D933] p-3 rounded-full cursor-pointer"
                      >
                      <Image src={arrowUp} alt="arrowUp" width={24} height={24}></Image>
                      </button>
                  </LiquidGlass>
                  <LiquidGlass>
                      <button
                      className="bg-[#D9D9D933] p-3 rounded-full cursor-pointer"
                      >
                      <Image src={arrowUp} alt="arrowUp" width={24} height={24}></Image>
                      </button>
                  </LiquidGlass>
                </section>
              </div>

            </div>

          </section>  

          
          <section>

          </section>
    </section>

    
  )
}
