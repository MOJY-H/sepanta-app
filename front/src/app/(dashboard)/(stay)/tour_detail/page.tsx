import { Upload } from "lucide-react"



const page = () => {
  return (
    <>
        <div>
            <section className="flex flex-col gap-10">
                <h2 className="text-[20px]"> اطلاعات اصلی تور </h2>
                <div className="grid grid-cols-12 gap-15">

                    <section className="flex flex-col gap-3 col-span-4">
                        <label htmlFor="title"> عنوان تور </label>
                        <input className=" bg-[#F9F9F9] shadow-[0px_0px_8px_0px_#FFB93133] h-15 rounded-[10px] pr-5 " type="text" name="title" id="title" />
                    </section>
                    <section className="col-span-8"></section>

                    <section className="flex flex-col gap-3 col-span-4">
                        <label htmlFor="title"> دسته بندی </label>
                        <input className=" bg-[#F9F9F9] shadow-[0px_0px_8px_0px_#FFB93133] h-15 rounded-[10px] pr-5 " type="text" name="title" id="title" />
                    </section>
                    <section className="flex flex-col gap-3 col-span-4">
                        <label htmlFor="title"> مبدا </label>
                        <input className=" bg-[#F9F9F9] shadow-[0px_0px_8px_0px_#FFB93133] h-15 rounded-[10px] pr-5 " type="text" name="title" id="title" />
                    </section>
                    <section className="flex flex-col gap-3 col-span-4">
                        <label htmlFor="title"> مقصد </label>
                        <input className=" bg-[#F9F9F9] shadow-[0px_0px_8px_0px_#FFB93133] h-15 rounded-[10px] pr-5 " type="text" name="title" id="title" />
                    </section>
                    <section className="flex flex-col gap-3 col-span-4">
                        <label htmlFor="title"> مدت سفر </label>
                        <input className=" bg-[#F9F9F9] shadow-[0px_0px_8px_0px_#FFB93133] h-15 rounded-[10px] pr-5 " type="text" name="title" id="title" />
                    </section>
                    <section className="flex flex-col gap-3 col-span-5">
                        <label htmlFor="title"> ظرفیت تور </label>
                        <input className=" bg-[#F9F9F9] shadow-[0px_0px_8px_0px_#FFB93133] h-15 rounded-[10px] pr-5 " type="text" name="title" id="title" />
                    </section>

                </div>

                <hr className="text-[#FACD75]" />

                <div className="flex flex-col gap-6">
                    <h2 className="text-[20px]"> اطلاعات اصلی تور </h2>
                    <section className="flex flex-col gap-9">
                        <div className="flex flex-col w-[95%] gap-4 place-self-center">
                            <label htmlFor="summary"> توضیحات کامل </label>
                            <textarea className="bg-[#F9F9F9] border border-[#FACD75] rounded-[20px] h-50" name="summary" id="summary"></textarea>
                        </div>
                        <div className="flex flex-col w-[95%] gap-4 place-self-center">
                            <label htmlFor="travel_program"> برنامه سفر </label>
                            <textarea className="bg-[#F9F9F9] border border-[#FACD75] rounded-[20px] h-50" name="travel_program" id="travel_program"></textarea>
                        </div>
                        <div className="flex flex-col w-[95%] gap-4 place-self-center">
                            <label htmlFor="rules"> قوانین و مقررات سفر </label>
                            <textarea className="bg-[#F9F9F9] border border-[#FACD75] rounded-[20px] h-50" name="rules" id="rules"></textarea>
                        </div>
                    </section>

                    <h2 className="text-[20px] pt-10"> جزئیات وامکانات تور </h2>
                    <section className="grid grid-cols-2 gap-y-9">
                        <div className="flex flex-col w-[95%] gap-4 place-self-center">
                            <label htmlFor="hotel"> هتل و اقامت </label>
                            <textarea className="bg-[#F9F9F9] border border-[#FACD75] rounded-[20px] h-30" name="hotel" id="hotel"></textarea>
                        </div>
                        <div className="flex flex-col w-[95%] gap-4 place-self-center">
                            <label htmlFor=""> حمل و نقل </label>
                            <textarea className="bg-[#F9F9F9] border border-[#FACD75] rounded-[20px] h-30" name="rules" id="rules"></textarea>
                        </div>
                        <div className="flex flex-col w-[95%] gap-4 place-self-center">
                            <label htmlFor=""> وعده های غذایی </label>
                            <textarea className="bg-[#F9F9F9] border border-[#FACD75] rounded-[20px] h-30" name="rules" id="rules"></textarea>
                        </div>
                        <div className="flex flex-col w-[95%] gap-4 place-self-center">
                            <label htmlFor=""> راهنمای تور  </label>
                            <textarea className="bg-[#F9F9F9] border border-[#FACD75] rounded-[20px] h-30" name="rules" id="rules"></textarea>
                        </div>
                    </section>

                    <hr className="text-[#FACD75]" />

                    <h2 className="text-[20px]"> قیمت و زمان بندی </h2>
                    <section className="grid grid-cols-2">
                        <div className="flex flex-col gap-2 w-[95%] place-self-center">
                            <label htmlFor="price_for_each"> قیمت هر نفر </label>
                            <textarea className="bg-[#F9F9F9] border border-[#FACD75] rounded-[20px] h-30" name="price_for_each" id="price_for_each"></textarea>
                        </div>
                        <div className="flex flex-col gap-2 w-[95%] place-self-center">
                            <label htmlFor="move_date"> تاریخ حرکت  </label>
                            <textarea className="bg-[#F9F9F9] border border-[#FACD75] rounded-[20px] h-30" name="move_date" id="move_date"></textarea>
                        </div>
                    </section>

                    <hr className="text-[#FACD75]" />
                    
                    <h2 className="text-[20px]"> گالری تصاویر </h2>
                    <section className="grid grid-cols-5 h-100 gap-7 w-[98%] place-self-center">
                        <div className="bg-[#F9F9F9] border border-[#FACD75] rounded-[10px] row-span-2 col-span-2 relative"> 
                            <input type="file" id="hero" className="hidden"/>
                            <label className=" flex h-full w-full place-content-center " htmlFor="hero"><Upload className="flex place-self-center" /> </label>
                        </div>
                        <div className="bg-[#F9F9F9] border border-[#FACD75] rounded-[10px] relative"> 
                            <input type="file" id="hero" className="hidden"/>
                            <label className=" flex h-full w-full place-content-center " htmlFor="hero"><Upload className="flex place-self-center" /> </label>
                        </div>
                        <div className="bg-[#F9F9F9] border border-[#FACD75] rounded-[10px] relative"> 
                            <input type="file" id="hero" className="hidden"/>
                            <label className=" flex h-full w-full place-content-center " htmlFor="hero"><Upload className="flex place-self-center" /> </label>
                        </div>
                        <div className="bg-[#F9F9F9] border border-[#FACD75] rounded-[10px] relative"> 
                            <input type="file" id="hero" className="hidden"/>
                            <label className=" flex h-full w-full place-content-center " htmlFor="hero"><Upload className="flex place-self-center" /> </label>
                        </div>
                        <div className="bg-[#F9F9F9] border border-[#FACD75] rounded-[10px] relative"> 
                            <input type="file" id="hero" className="hidden"/>
                            <label className=" flex h-full w-full place-content-center " htmlFor="hero"><Upload className="flex place-self-center" /> </label>
                        </div>
                        <div className="bg-[#F9F9F9] border border-[#FACD75] rounded-[10px] relative"> 
                            <input type="file" id="hero" className="hidden"/>
                            <label className=" flex h-full w-full place-content-center " htmlFor="hero"><Upload className="flex place-self-center" /> </label>
                        </div>
                        <div className="bg-[#F9F9F9] border border-[#FACD75] rounded-[10px] relative"> 
                            <input type="file" id="hero" className="hidden"/>
                            <label className=" flex h-full w-full place-content-center " htmlFor="hero"><Upload className="flex place-self-center" /> </label>
                        </div>
                    </section>

                    <hr className="text-[#FACD75]" />

                    <button className="bg-[#FACD75] py-5 w-[25%] place-self-center rounded-[50.5px]" type="submit"> ذخیره جزئیات تور </button>
                    <span></span>

                </div>
            </section>      
        </div>
    </>
  )
}

export default page