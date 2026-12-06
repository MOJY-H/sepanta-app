import Image from "next/image";
import bg from '../../../../public/pic/bg/sun.svg'
import dash from '../../../../public/pic/icons/TitleDash.svg'
import line1 from '../../../../public/pic/lines/line1.svg'
import line2 from '../../../../public/pic/lines/line2.svg'
import line3 from '../../../../public/pic/lines/line3.svg'
import line4 from '../../../../public/pic/lines/line4.svg'
// import nature from '../../../../public/pic/bg/londonNature.svg'
import natureCard from '../../../../public/pic/bg/cards/nature-card.svg'
import perspolis from '../../../../public/pic/bg/cards/perspolis.svg'
import eifel from '../../../../public/pic/bg/cards/eifel.svg'
import locbdg from '../../../../public/pic/icons/badge/locBadge.svg'
import starbdg from '../../../../public/pic/icons/badge/starBadge.svg'
import sprtbdg from '../../../../public/pic/icons/badge/supportBgBadge.svg'
import securbdg from '../../../../public/pic/icons/badge/securityBadge.svg'
import arrowL from '../../../../public/pic/icons/arrowL.svg'



export default function Home() {
  return (
    <>
      <section className="flex flex-col gap-20">
        <div className=" relative z-0 bg-[#030104] -mt-25">

            <Image
              className=" w-full h-full" 
              src={bg}
              alt="bg"
              width={1000}
              height={100}
            />

            <div className="flex h-50 absolute bottom-0 w-full bg-linear-to-b from-[#2A2A2A00] to-[#000000] shadow-2xl z-0"></div>
            <section className="absolute top-[14%] flex flex-col gap-7 h-[35%] place-self-center place-content-center w-[95%]">
              <h1 className="text-black text-[22px]">
                درباره ما
              </h1>
              <p className="text-[22px]">
                ما فقط تور نمی فروشیم <br />
                تجربه می سازیم
              </p>
            </section>   

            <Image className="absolute top-0" src={line1} alt="line1" />

            <div className="">  
              <Image className="absolute top-[65%]" src={line2} alt="line2" />
              <Image className="absolute top-[72%]" src={line3} alt="line3" />
            </div>

        </div>

        <div className="flex px-10 relative">
          <section className="flex flex-col gap-10 flex-1">

            <div className="flex gap-6">
              <Image  
                  className="-mb-4 z-1"
                  src={dash}
                  alt="dashTitle"
                  width={90}
                  height={0}
              />
              <h2 className="text-[24px] z-1"> داستان ما </h2>
            </div>
            <p className="text-[14px] leading-6">
              از یک عشق ساده به سفر آغا، عشق به کشف مکان های جدید <br />
              آشنایی با فرهنگ های متفاوت و تماشایی زیبایی های بی پایان دنیا <br />
              ما با سال عا تجربه در صنعت در گردشگریتیمی حرفه ای و پرانرژی را <br />
              کنار هم حمع کرده ایم نتا بهترین و مطمئن ترین خدمات سفر را به شما ارائه دهیم <br />
              هدف ما ساده است: سفر های راحت، امن و فراموش نشدنی برای شما.
            </p>

          </section>
          <section className="flex flex-1 h-70">
            <div className="grid grid-cols-2 gap-7">
              <section className="relative flex flex-col translate-x-15 translate-y-10">
                <Image className='absolute z-1' src={perspolis} alt="nature" width={211} height={211} />
                <Image className='absolute  -translate-x-24 -translate-y-5 z-0' src={natureCard} alt="nature"  />
              </section>
              <section>
                <Image src={eifel} alt="eifel"/>
              </section>  
            </div>

            <div className="absolute flex gap-1 overflow-hidden -bottom-10 left-0 place-content-end">
              <span className="text-[#FACD75] text-[24px] font-extrabold"> Sepanta </span>
              <Image className="w-[85%]" src={line4} alt="lines" />
            </div>
          </section>
        </div>

        <section>

          <div className="flex bg-[url('/pic/bg/london.svg')] bg-cover bg-center ">

            {/* <Image src={} alt="gradient" /> */}

            <div className="flex flex-4"></div>
            <div className="flex flex-6">
              <section className="flex flex-col flex-1 justify-center">
                <div className="flex flex-col place-self-center ">
                  <h3 className="text-[24px]" > چند دلیل برای انتخاب ما </h3>
                  <span className="flex place-self-end bg-[#FACD75] w-[42%] h-1  "></span>
                </div>
              </section>
              <div className="flex flex-1 place-content-end py-9 pl-10">
                <section className="grid grid-cols-2 gap-10">

                  <div className="flex flex-col place-items-center gap-3">
                    <Image src={locbdg} alt="badgeIcon" />
                    <h4> تنوع تور ها </h4>
                    <p className="text-[12px] text-center" > از سفر های داخلی تا <br /> گردشگری بین المللی </p>
                  </div>

                  <div className="flex flex-col place-items-center gap-3">
                    <Image className="py-2.5 aspect-square" width={100} src={starbdg} alt="badgeIcon" />
                    <h4> تنوع تور ها </h4>
                    <p className="text-[12px] text-center" > از سفر های داخلی تا <br /> گردشگری بین المللی </p>
                  </div>

                  <div className="flex flex-col place-items-center gap-3">
                    <Image src={sprtbdg} alt="badgeIcon" />
                    <h4> تنوع تور ها </h4>
                    <p className="text-[12px] text-center" > از سفر های داخلی تا <br /> گردشگری بین المللی </p>
                  </div>

                  <div className="flex flex-col place-items-center gap-3">
                    <Image src={securbdg} alt="badgeIcon" />
                    <h4> تنوع تور ها </h4>
                    <p className="text-[12px] text-center" > از سفر های داخلی تا <br /> گردشگری بین المللی </p>
                  </div>

                </section>
              </div>
            </div>

          </div>

          <div className="flex bg-[url('/pic/bg/londonNature.svg')] relative flex-col gap-20 p-10 h-screen bg-no-repeat">
            <div className="flex flex-col gap-4">
              <div className="flex gap-6">
                <Image  
                    className="-mb-4 z-1"
                    src={dash}
                    alt="dashTitle"
                    width={90}
                    height={0}
                />
                <h2 className="text-[24px] z-1"> ارزش های ما </h2>
              </div>
              <p className="text-[16px]">
                ما به چیزی فراتر از از مقصد فکر میکنیم <br />
                به حس خوب ، به آرامش به لحظه هایی که تا همیشه <br />
                در ذهن شما می ماند، رضایت شما بزرگترین انگیزه ماست.
              </p>
            </div>  
            <div className="flex place-self-center absolute bottom-21 gap-15 text-[#FACD75]">

              <section className="flex flex-col place-content-center bg-[#FACD7533] backdrop-blur-xs rounded-full w-40 h-40 gap-2">
                  <span className="text-center text-[24px]"> ۱۵+ </span>
                  <span className="text-center text-[16px]"> سال تجربه </span>
              </section>

              <section className="flex flex-col place-content-center bg-[#FACD7533] backdrop-blur-xs rounded-full w-40 h-40 gap-2">
                  <span className="text-center text-[24px]"> ۱۰+ </span>
                  <span className="text-center text-[16px]"> سال تجربه </span>
              </section>

              <section className="flex flex-col place-content-center bg-[#FACD7533] backdrop-blur-xs rounded-full w-40 h-40 gap-2">
                  <span className="text-center text-[24px]"> ۱۰۰۰+ </span>
                  <span className="text-center text-[16px]"> سال تجربه </span>
              </section>

              <section className="flex flex-col place-content-center bg-[#FACD7533] backdrop-blur-xs rounded-full w-40 h-40 gap-2">
                  <span className="text-center text-[24px]"> ۵۰+ </span>
                  <span className="text-center text-[16px]"> سال تجربه </span>
              </section>

            </div>

          </div>
        </section>
        
        <div className="flex flex-col gap-6 place-items-center">
          <button className="bg-[#FACD75] flex gap-15 px-10 py-5 rounded-[50px] " type="button"> 
            <p className="text-black text-[20px]"> مشاهده تورها </p>
            <Image src={arrowL} alt="arrow" width={20} />
          </button>
          <h4 className="text-[24px]"> آیا آماده اید به دنیای جدیدی سفر کنید ؟ </h4>
          <p className="text-[16px]"> با ما،هر مقصد یک داستان جدید است. </p>
        </div>

      </section>
    </>
  );
}
