import { User } from "lucide-react";
import { glassCard } from "./glass";

export const WelcomeCard = ({ name }: { name: string }) => (
  <section className={`${glassCard} flex items-center gap-5 px-6 py-5`}>
    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-[#FACD75] bg-white/10">
      <User className="h-8 w-8 text-[#FACD75]" strokeWidth={1.25} />
    </div>
    <div className="flex flex-col gap-1">
      <h1 className="text-[16px]">{name} خوش آمدید!</h1>
      <p className="text-[12px] text-white/80">
        از اینجا می‌توانی سفرهات رو مدیریت کنی و برای ماجراجویی بعدی آماده بشی.
      </p>
    </div>
  </section>
);
