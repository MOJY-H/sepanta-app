import Image from "next/image"
import Towel from '../../public/pic/icons/Towel.svg'


export const Footer = () => {
  return (
    <>
        <div className="relative bg-linear-90 from-[#FACD75] to-[#000000] w-[95%] flex place-self-center py-0.5 ">
            <section className='grid grid-cols-5 w-full bg-black py-6 gap-10 '>

              <div className="border-l border-amber-50">
                  <section>
                    <Image src={Towel} alt="" width={10} height={10}/>
                  </section>
                  <section></section>
              </div>

              <div className="border-l border-amber-50">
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

              <div className="border-l border-amber-50">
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

              <div className="border-l border-amber-50">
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

              <div>
                asf
              </div>

            </section>
        </div>
    </>
  )
}
