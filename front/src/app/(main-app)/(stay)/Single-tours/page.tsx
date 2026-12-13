import {
  BookOpen,
  Building2,
  CalendarDays,
  Check,
  ChartNoAxesColumn,
  ShoppingBag,
  Star,
  TreePine,
  Umbrella,
  Users,
  Waves,
} from "lucide-react";
import type { ComponentType } from "react";

type Icon = ComponentType<{ className?: string; strokeWidth?: number }>;

// Static content until the tour detail API is wired in.
const tour = {
  title: "تور کیش، جایی که دریا رویایی می شود",
  subtitle: "تجربه ای متفاوت از سفر، آرامش در ساحل و ماجراجویی در قلب خلیج فارس",
  price: "۶۰,۰۰۰,۰۰۰",
  date: "۱۵ تا ۲۰ مهر",
  duration: "۵ روز و ۴ شب",
  capacity: "ظرفیت: ۱۴ نفر",
  rating: "۴.۸",
  about:
    "جزیره کیش نگین خلیج فارس و یکی از محبوب ترین مقاصد گردشگری ایران است. در این تور از سواحل زیبای مرجانی، تفریحات آبی هیجان انگیز، مراکز خرید مدرن و جاذبه های دیدنی کیش لذت ببرید و سفری خاطره انگیز را تجربه کنید.",
  services: [
    "بلیط رفت و برگشت",
    "ترانسفر فرودگاهی",
    "بیمه مسافرتی",
    "اقامت در هتل ۴ ستاره",
    "گشت شهری کیش",
  ],
};

const infoCards: { label: string; value: string; Icon: Icon }[] = [
  { label: "سطح سختی", value: "متوسط", Icon: ChartNoAxesColumn },
  { label: "ظرفیت", value: "۱۴ نفر", Icon: Users },
  { label: "اقامت در هتل", value: "۴ شب", Icon: Building2 },
  { label: "مدت سفر", value: "۵ روز", Icon: CalendarDays },
];

const chips: { label: string; Icon: Icon }[] = [
  { label: "ساحل", Icon: Umbrella },
  { label: "تفریحات آبی", Icon: Waves },
  { label: "خرید", Icon: ShoppingBag },
  { label: "آرامش", Icon: TreePine },
];

const days = [
  { n: "روز اول", title: "رسیدن به کیش", items: ["استراحت در هتل", "قدم زدن در ساحل"] },
  { n: "روز دوم", title: "گشت و تفریح در کیش", items: ["بازدید از مراکز خرید", "تفریحات دریایی"] },
  { n: "روز سوم", title: "بازدید از جاذبه های کیش", items: ["پارک دلفین ها", "شهر باستانی حریر"] },
  { n: "روز چهارم", title: "بازگشت به تهران", items: [] as string[] },
];

const gallery = ["/pic/bg/cards/jamshid.jpg", "/pic/bg/33bridge.jpg", "/pic/bg/mountain.jpg"];

const glass = "border border-[#FACD75]/30 bg-linear-to-b from-[#FACD75]/15 to-black/30 backdrop-blur-md rounded-2xl";

export default function SingleTourPage() {
  return (
    <>
      <section className="relative -mt-25 h-205 bg-[url('/pic/bg/singleBg.svg')] bg-cover bg-center">
        <div className="absolute inset-x-0 bottom-0 h-60 bg-linear-to-b from-transparent to-black" />

        <aside className="absolute bottom-24 left-[3%] z-10 flex w-72 flex-col gap-3 rounded-2xl border border-white/20 bg-black/40 p-4 backdrop-blur-md">
          <p className="flex items-baseline gap-2 text-[12px]">
            <span className="text-[20px] font-bold">{tour.price}</span>
            تومان
            <span className="text-[10px] text-white/70">(به ازای هر نفر)</span>
          </p>
          <button type="button" className="flex items-center justify-center gap-2 rounded-full bg-[#FACD75] py-2.5 text-[13px] text-black">
            <CalendarDays className="h-4 w-4" />
            رزرو تور
          </button>
        </aside>

        <header className="absolute bottom-24 right-[3%] z-10 flex w-[48%] flex-col gap-3">
          <h1 className="text-[20px]">{tour.title}</h1>
          <p className="text-[12px] text-white/90">{tour.subtitle}</p>
          <div className="mt-1 flex items-center gap-4 border-t border-white/30 pt-3 text-[11px]">
            <span>{tour.date}</span>
            <span className="h-3 w-px bg-white/40" />
            <span>{tour.duration}</span>
            <span className="h-3 w-px bg-white/40" />
            <span>{tour.capacity}</span>
            <span className="h-3 w-px bg-white/40" />
            <span className="flex items-center gap-1">
              <Star className="h-3 w-3 fill-[#FACD75] text-[#FACD75]" />
              {tour.rating}
            </span>
          </div>
        </header>
      </section>

      <div className="flex flex-col gap-14 bg-black px-[3%]">
        <section className="grid grid-cols-4 gap-6">
          {infoCards.map(({ label, value, Icon }) => (
            <div key={label} className={`${glass} flex items-center justify-between px-5 py-6`}>
              <div className="flex flex-col gap-2 text-[12px]">
                <span>{label}</span>
                <span className="text-white/80">{value}</span>
              </div>
              <Icon className="h-6 w-6 text-[#FACD75]" strokeWidth={1.25} />
            </div>
          ))}
        </section>

        <section className="grid grid-cols-2 gap-10">
          <div className="flex flex-col gap-3">
            <h2 className="flex items-center gap-2 text-[14px]">
              <BookOpen className="h-6 w-6 text-[#FACD75]" strokeWidth={1.25} />
              درباره تور
            </h2>
            <p className="text-[12px] leading-7 text-white/90">{tour.about}</p>
          </div>
          <div className="flex flex-col gap-4">
            <h2 className="text-[14px]">خدمات تور</h2>
            <ul className="flex flex-wrap gap-x-8 gap-y-4 text-[11px]">
              {tour.services.map((s) => (
                <li key={s} className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-[#FACD75]" />
                  {s}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="flex gap-6">
          {chips.map(({ label, Icon }) => (
            <span key={label} className="flex items-center justify-between gap-8 rounded-full border border-[#FACD75]/40 bg-[#FACD75]/10 px-6 py-3 text-[12px]">
              {label}
              <Icon className="h-5 w-5 text-[#FACD75]" />
            </span>
          ))}
        </section>

        <section className="grid grid-cols-[1fr_1.2fr] gap-10">
          <div className="flex flex-col gap-4">
            <h2 className="text-[14px]">موقعیت و مکان های سفر</h2>
            <div className="aspect-3/2 w-full rounded-2xl bg-[url('/pic/bg/map.svg')] bg-cover bg-center" />
            <h2 className="mt-4 text-[14px]">اقامتگاه</h2>
            <div className="aspect-3/2 w-full rounded-2xl bg-[url('/pic/bg/cards/nature-card.svg')] bg-cover bg-center" />
          </div>

          <div className="flex flex-col gap-6">
            <h2 className="text-[14px]">برنامه سفر</h2>
            <ol className="relative flex flex-col gap-10 pr-12">
              <span className="absolute bottom-4 right-3.5 top-4 w-px bg-[#FACD75]/50" />
              {days.map((d, i) => (
                <li key={d.n} className="relative flex flex-col gap-2">
                  <span className="absolute -right-12 top-0 flex h-7 w-7 items-center justify-center rounded-full bg-[#FACD75] text-[11px] text-black">
                    {i + 1}
                  </span>
                  <h3 className="text-[13px]">
                    {d.n} <span className="text-white/80">{d.title}</span>
                  </h3>
                  <ul className="flex flex-col gap-1.5 text-[11px] text-white/90">
                    {d.items.map((it) => (
                      <li key={it} className="flex items-center gap-2">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#FACD75]" />
                        {it}
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="flex gap-4">
          {gallery.map((src) => (
            <div key={src} className="h-40 flex-1 rounded-2xl bg-cover bg-center" style={{ backgroundImage: `url('${src}')` }} />
          ))}
        </section>
      </div>
    </>
  );
}
