// داده‌های ماک؛ وقتی API آماده شد فقط بدنه توابع پایین را عوض کنید
import type { PassengerFormData, PaymentData, Step, TicketData } from "../types";

const steps: Step[] = [
  { href: "/basic_info", title: "اطلاعات اولیه" },
  { href: "/payment", title: "پرداخت مبلغ" },
  { href: "/ticket_export", title: "مشاهده بلیط" },
];

const passengerForm: PassengerFormData = {
  title: "لطفاً اطلاعات مسافران را وارد کنید",
  countLabel: "تعداد مسافران",
  passengerLabel: "مسافر",
  maxPassengers: 10,
  genders: [
    { value: "male", label: "آقا" },
    { value: "female", label: "خانم" },
  ],
  fields: {
    fullName: { label: "نام و نام خانوادگی", error: "نام و نام خانوادگی را وارد کنید", autoComplete: "name" },
    birthDate: { label: "تاریخ تولد", error: "تاریخ را به شکل 1375/05/20 وارد کنید", placeholder: "1375/05/20", inputMode: "numeric", dir: "ltr" },
    gender: { label: "جنسیت", error: "جنسیت را انتخاب کنید" },
    nationalCode: { label: "کد ملی", error: "کد ملی معتبر نیست", maxLength: 10, inputMode: "numeric", dir: "ltr" },
    passport: { label: "شماره پاسپورت", error: "شماره پاسپورت معتبر نیست", maxLength: 9, dir: "ltr" },
  },
  terms: {
    label: "تأیید می‌کنم که قوانین و مقررات را خوانده‌ام و قبول دارم",
    error: "برای ادامه، قوانین را تأیید کنید",
  },
  submitLabel: "پرداخت",
  cancelLabel: "انصراف",
  nextHref: "/payment",
};

const payment: PaymentData = {
  details: {
    title: "جزئیات پرداخت",
    columns: ["مرحله های پرداخت", "مبلغ", "وضعیت", "مهلت پرداخت", "تاریخ پرداخت"],
    rows: [{ id: "final", stage: "پرداخت نهایی", amount: 60_000_000, status: "در انتظار پرداخت", deadline: "۱۴۰۵/۰۷/۲۱" }],
    payLabel: "پرداخت",
    payHref: "/ticket_export",
  },
  passengers: {
    title: "اطلاعات مسافران",
    list: [
      {
        id: "1",
        items: [
          { label: "نام و نام خانوادگی", value: "هانا عبداللهی" },
          { label: "کد ملی", value: "۶۶۶۰۶۳۸۷۴۱" },
          { label: "شماره تماس", value: "۰۹۹۳۹۰۴۱۰۹۹" },
          { label: "نوع بلیط", value: "بزرگسال" },
        ],
      },
    ],
  },
  order: {
    title: "مراحل رزرو تور",
    items: [
      { label: "شماره سفارش", value: "TR-۲۸۴۷۳۶" },
      { label: "کد پیگیری پرداخت", value: "۸۵۴۹۲۱۷۶۳" },
      { label: "تاریخ ثبت سفارش", value: "۱۴۰۵/۰۷/۲۱" },
      { label: "تاریخ و ساعت پرداخت", value: "۱۴۰۵/۰۷/۲۵" },
      { label: "روش پرداخت", value: "درگاه آنلاین" },
    ],
    totals: [
      { label: "مبلغ کل سفارش", amount: 60_000_000 },
      { label: "مبلغ پرداخت شده", amount: 60_000_000 },
    ],
    currency: "تومان",
  },
};

const ticket: TicketData = {
  heading: "بلیط تور گردشگری",
  tourName: "تور شیراز",
  tagline: "شهر شعر تاریخ و باغ های بهشتی",
  summary: [
    { label: "تعداد نفرات", values: ["۲ نفر"] },
    { label: "مدت تور", values: ["۳ روز و ۲ شب"] },
    { label: "تاریخ حرکت", values: ["۱۴۰۵/۰۵/۲۵"] },
  ],
  details: [
    { label: "خدمات", values: ["اقامت", "ترانسفر", "راهنما", "بیمه مسافرتی"] },
    { label: "نوع وسیله نقلیه", values: ["اتوبوس VIP"] },
    { label: "مبدا", values: ["تهران"] },
  ],
  wish: "سفری بی خطر برایتان آرزو مندیم",
  brand: "سپنتا",
  // مسیر عکس‌ها را اینجا بگذارید، مثلاً "/images/shiraz.jpg"
  images: { cover: "", qr: "", logo: "" },
};

export async function getPayment(): Promise<PaymentData> {
  return payment;
}

export async function getTicket(): Promise<TicketData> {
  return ticket;
}

export async function getSteps(): Promise<Step[]> {
  return steps;
}

export async function getPassengerForm(): Promise<PassengerFormData> {
  return passengerForm;
}
