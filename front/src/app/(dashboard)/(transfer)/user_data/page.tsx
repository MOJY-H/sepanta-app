"use client"
import { ArrowLeft, CircleCheckBigIcon, CircleCheckIcon, CreditCardIcon, Edit2Icon, EyeIcon, PackageIcon, Users2Icon } from "lucide-react"
import { useRouter } from "next/navigation"

const Page = () => {
    const router = useRouter();
  return (
    <main className="flex w-full h-full place-content-center place-items-center">
        <div className="flex flex-col w-[83%] h-[90%] gap-10">
            <section className="flex place-content-between">
                <h1 className="text-[24px] flex place-items-center gap-4"> <Users2Icon width={40} height={40} /> کاربران </h1>
                <ArrowLeft width={30} height={30} color="#FACD75" className="cursor-pointer" onClick={() => router.push('/users')} />
            </section>

            <section className="flex max-md:flex-col max-md:gap-10 flex-1 border-3 border-[#FACD75] rounded-[20px] p-6 ">
                <div className="flex flex-8 gap-3">
                    <section className="flex bg-[#FACD7533] rounded-full p-5 place-self-center">
                        <Users2Icon className="place-self-center" width={50} height={50} />
                    </section>
                    <section className="flex flex-col place-self-center gap-5">
                        <span className="text-[20px]"> هانا عبداللهی </span>
                        <span className="text-[#00000080]"> 09120909090 </span>
                    </section>
                </div> 
                <div className="flex max-md:hidden flex-1">
                    <span className="bg-[#FACD75] w-0.25 h-30" />    
                </div>   
                <div className="flex flex-col max-md:gap-4 flex-8 place-content-between">
                    <h2 className="text-[24px] -mt-3"> اطلاعات مسافر </h2>
                    <section className="flex place-content-between">
                        <h3> ایمیل </h3>
                        <span> hana@gmail.com </span>
                    </section>
                    <section className="flex place-content-between">
                        <h3> ایمیل </h3>
                        <span> hana@gmail.com </span>
                    </section>
                </div>    
            </section>   
            <section className="flex flex-6 gap-6 max-md:flex-col">
                <div className="flex flex-1 flex-col gap-5">
                    <section className="flex flex-col flex-2 gap-10 border-3 border-[#FACD75] rounded-[20px] p-6">
                            <div className="flex place-content-between">
                                <h2 className="text-[24px]"> اطلاعات تور </h2>
                                <span className="place-self-end"> ارمنستان </span>
                            </div>
                            <section className="flex flex-col gap-6">
                                <div className="flex place-content-between">
                                    <h2 className="text-[20px]"> نوع تور </h2>
                                    <span className="place-self-end text-[#00000080]"> خارجی </span>
                                </div>
                                <div className="flex place-content-between">
                                    <h2 className="text-[20px]"> تاریخ رفت و برگشت </h2>
                                    <span className="place-self-end text-[#00000080]"> 20مهر-25مهر 1405 </span>
                                </div>
                                <div className="flex place-content-between">
                                    <h2 className="text-[20px]"> خدمات انتخاب شده </h2>
                                    <span className="place-self-end text-[#00000080]"> پرواز+اقامت+ترانسفر+بیمه </span>
                                </div>
                            </section>
                    </section>
                    <section className="flex flex-col flex-5 gap-6 border-3 border-[#FACD75] rounded-[20px] p-6">
                            <div className="flex flex-col gap-6 place-content-between">
                                <h2 className="text-[24px]"> اطلاعات مالی </h2>
                                <hr className="text-[#FACD75]" />
                            </div>
                            <section className="flex flex-col gap-6">
                                <div className="flex place-content-between">
                                    <h2 className="text-[20px]"> مبلغ کل </h2>
                                    <section>
                                        <span className="place-self-end"> 25.000.000 </span>
                                        تومان
                                    </section>
                                </div>
                                <div className="flex place-content-between">
                                    <h2 className="text-[20px]"> مبلغ پرداخت شده  </h2>
                                    <section>
                                        <span className="place-self-end"> 0 </span>
                                        تومان
                                    </section>
                                </div>
                                <div className="flex place-content-between">
                                    <h2 className="text-[20px]"> وضعیت پرداخت </h2>
                                    <span className="text-[#595959] text-[15px] py-2 px-6 bg-[#FACD75] rounded-[26.5px]"> وضعیت پرداخت  </span>
                                </div>
                                <div className="flex flex-col gap-6 place-content-between">
                                    <h2 className="text-[24px]"> وضعیت پرداخت </h2>
                                    <section className="flex place-content-evenly relative">
                                        <div className="bg-[#FFECC8] rounded-full p-2 z-1">
                                            <EyeIcon width={39} height={39} />
                                        </div>
                                        <div className="bg-[#FFECC8] rounded-full p-2 z-1">
                                            <CircleCheckIcon width={39} height={39} />
                                        </div>
                                        <div className="bg-[#FFECC8] rounded-full p-2 z-1">
                                            <CreditCardIcon width={39} height={39} />
                                        </div>
                                        <div className="bg-[#FFECC8] rounded-full p-2 z-1">
                                            <CircleCheckBigIcon width={39} height={39} />
                                        </div>
                                        <hr className="w-[80%] z-0 absolute top-[50%] text-[#0000002B]" />
                                    </section>
                                </div>
                                <div className="w-[75%] flex flex-col gap-3 place-self-center ">
                                    <section className="flex gap-4">
                                        <div className="flex gap-2 py-2 border border-[#FACD75] rounded-[27.5px] w-full place-content-center place-items-center">
                                            <CircleCheckBigIcon />
                                            <span className="text-[20px]"> ثبت پرداخت </span>
                                        </div>
                                        <div className="flex gap-2 py-2 border border-[#FACD75] rounded-[27.5px] w-full place-content-center place-items-center">
                                            <Edit2Icon />
                                            <span className="text-[20px]"> ویرایش </span>
                                        </div>
                                    </section>
                                    <section className="flex gap-2 py-2 bg-[#FACD75] rounded-[27.5px] w-full place-content-center place-items-center">
                                        <PackageIcon />
                                        <span className="text-[20px]"> چاپ/دانلود فاکتور </span>
                                    </section>
                                </div>
                            </section>
                    </section>
                </div>    
                <div className="flex flex-col gap-10 flex-1 h-[50%] border-3 border-[#FACD75] rounded-[20px] py-10 px-6">
                    <div className="flex flex-col gap-10 w-[90%] place-self-center">
                        <section className="flex place-content-between">
                            <h3 className="text-[24px]"> کل رزرو ها </h3>
                            <span className="text-[24px]"> 2 </span>
                        </section>
                        <hr className="text-[#FACD75]" />
                        <section className="flex place-content-between">
                            <h3 className="text-[24px]"> کل رزرو ها </h3>
                            <span className="text-[24px]"> 2 </span>
                        </section>
                        <hr className="text-[#FACD75]" />
                        <section className="flex place-content-between">
                            <h3 className="text-[24px]"> کل رزرو ها </h3>
                            <span className="text-[24px]"> 2 </span>
                        </section>
                        <hr className="text-[#FACD75]" />
                        <section className="flex place-content-between">
                            <h3 className="text-[24px]"> کل رزرو ها </h3>
                            <span className="text-[24px]"> 2 </span>
                        </section>
                    </div>    
                </div>    
            </section>   
         </div>
    </main>
  )
}

export default Page