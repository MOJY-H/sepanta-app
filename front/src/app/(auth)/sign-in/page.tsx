import Image from "next/image";
import logo from '@/public/pic/logo/SepLogo.png'


export default function Home() {
  return (
    <>
      <div className="flex flex-col bg-[url('/pic/bg/mainBg.jpg')] bg-center bg-cover h-screen justify-center">
        <section className="flex w-[90%] place-self-center ">
          <div className="bg-linear-to-t from-[#947945] to-[#FACD75] p-0.25 rounded-[20px]">
            <section className="flex flex-col w-[550px] h-[610px] bg-linear-to-b from-[#866f41af] to-[#000000] rounded-[20px] ">
              <Image src={logo} alt="logo" />
              <h1> تور گردشگری سپنتا </h1>
              <div className="text-white/50">
                <span className="bg-[#F5F7F7] w-[50%] h-0.5"></span>
                سفر به دور دنیا
                <span className="bg-[#F5F7F7] w-[50%] h-0.5"></span>
              </div>
            </section>
          </div>
        </section>
      </div>
      
    </>
  );
}
