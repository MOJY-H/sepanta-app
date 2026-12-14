import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, CalendarDays, Plane, Search } from "lucide-react";
import map from '@/public/pic/bg/map.svg'

const SearchPage = () => {
  return (
    <main className="min-h-screen bg-black text-white" dir="rtl">

      <section className="relative flex h-[90px] items-center justify-center rounded-b-[24px] bg-[#F3D283] px-6 text-black">
        <div className="flex items-center gap-10">
          <div className="flex items-center gap-3 text-[22px] font-bold">
            <Plane className="h-7 w-7" />
            <span>تورهای تهران به کاشان</span>
          </div>

          <div className="flex items-center gap-3 text-[22px] font-bold">
            <CalendarDays className="h-7 w-7" />
            <span>۳ آذر تا ۲۳ دی</span>
          </div>

          <span className="text-[14px]">۱ مسافر، ۱ اتاق</span>

          <button
            type="button"
            aria-label="جستجو"
            className="flex h-[54px] w-[54px] items-center justify-center rounded-full bg-black text-[#F3D283]"
          >
            <Search className="h-6 w-6" />
          </button>
        </div>

        <Link
          href="/"
          aria-label="بازگشت"
          className="absolute left-6 top-1/2 -translate-y-1/2"
        >
          <ArrowLeft className="h-6 w-6" />
        </Link>
      </section>

      <section className=" flex flex-col items-center px-4 text-center">
        <Image
          src={map}
          alt="توری پیدا نشد"
          width={520}
          height={420}
          priority
        />
        <h1 className="mt-2 text-[22px] font-bold">
          در تاریخ ۳ آذر تا ۲۳ دی ، توری برای تهران به کیش وجود ندارد
        </h1>
        <p className="mt-12 text-[18px] text-white/90">
          اما در تاریخ های زیر که نزدیک به جستجوی شماست، تور وجود دارد
        </p>
      </section>

      <section className="mt-6 flex justify-center pb-16">
        <Link
          href="#"
          className="flex w-[304px] items-center justify-between rounded-2xl border border-[#FACD75]/40 bg-[#FACD75]/50 px-5 py-3 transition hover:bg-[#FACD75]/60"
        >
          <div className="flex flex-col gap-1">
            <span className="text-[16px] font-bold">۴ تا ۸ آذر</span>
            <span className="text-[13px] text-white/80">۳ شب</span>
            <div className="flex items-center gap-3 text-[16px]">
              <span>قیمت</span>
              <span className="font-bold">
                ۶۰.۰۰۰.۰۰۰{" "}
                <span className="text-[12px] font-normal text-white/70">
                  تومان
                </span>
              </span>
            </div>
          </div>

          <ArrowLeft className="h-6 w-6" />
        </Link>
      </section>
    </main>
  );
};

export default SearchPage;