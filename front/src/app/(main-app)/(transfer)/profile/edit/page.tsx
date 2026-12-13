"use client";
import { Calendar, Mail, Phone, SquarePen, User } from "lucide-react";
import { glassCard } from "../_components/glass";

const fields = [
  { name: "fullName", label: "نام و نام خانوادگی", Icon: User, type: "text" },
  { name: "phone", label: "شماره موبایل", Icon: Phone, type: "tel" },
  { name: "birthDate", label: "تاریخ تولد (شمسی)", Icon: Calendar, type: "text" },
  { name: "email", label: "ایمیل", Icon: Mail, type: "email" },
];

export default function EditPage() {
  return (
    <section className={`${glassCard} flex min-h-90 items-center gap-10 px-10 py-10`}>
      <form
        onSubmit={(e) => e.preventDefault()}
        className="flex flex-1 flex-col gap-5 border-l border-[#FACD75] pl-10"
      >
        <header className="flex flex-col gap-1">
          <h2 className="text-[16px]">ویرایش اطلاعات شخصی</h2>
          <p className="text-[11px] text-white/80">اطلاعات شخصی خود را به روز کنید</p>
        </header>
        <div className="grid grid-cols-2 gap-4">
          {fields.map(({ name, label, Icon, type }) => (
            <label
              key={name}
              className="flex items-center gap-2 rounded-lg border border-[#FACD75]/40 bg-[#FACD75]/20 px-3 py-2.5"
            >
              <Icon className="h-4 w-4 shrink-0 text-[#FACD75]" />
              <input
                name={name}
                type={type}
                placeholder={label}
                className="w-full bg-transparent text-[11px] outline-none placeholder:text-white/80"
              />
            </label>
          ))}
        </div>
        <button
          type="submit"
          className="w-fit rounded-full bg-[#FACD75] px-8 py-2.5 text-[12px] text-black"
        >
          ذخیره تغییرات
        </button>
      </form>
      <div className="flex w-64 flex-col items-center gap-4">
        <div className="flex h-40 w-40 items-center justify-center rounded-full border border-[#FACD75]/50 bg-white/10">
          <User className="h-24 w-24 text-[#FACD75]" strokeWidth={1.1} />
        </div>
        <button type="button" className="flex items-center gap-2 text-[14px]">
          هانا عبدالهی
          <SquarePen className="h-4 w-4 text-[#FACD75]" />
        </button>
      </div>
    </section>
  );
}
