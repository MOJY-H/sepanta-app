export const mockResponse = {
  data: {
    cards: [
      { id: 1, title: "درامد کل(تومان)", value: 48620000, icon: "dollar" },
      { id: 2, title: "تور فعال", value: 10, icon: "briefcase" },
      { id: 3, title: "رزرو انجام شده", value: 1806, icon: "calendar" },
      { id: 4, title: "کاربر ثبت نام شده", value: 2040, icon: "users" },
    ],
    tableHeaders_main: [
      { id: 1, title: "عنوان تور" },
      { id: 2, title: "مقصد" },
      { id: 3, title: "قیمت" },
      { id: 4, title: "ظرفیت" },
      { id: 5, title: "وضعیت" },
      { id: 6, title: "عملیات" },
    ],
    tours: [
      { id: 1, title: "تور استانبول", destination: "ترکیه", price: 25990000, capacity: 20, status: "فعال" },
      { id: 2, title: "تور دبی", destination: "امارات", price: 32500000, capacity: 15, status: "فعال" },
      { id: 3, title: "تور آنتالیا", destination: "ترکیه", price: 28900000, capacity: 25, status: "تکمیل ظرفیت" },
      { id: 4, title: "تور کیش", destination: "ایران", price: 9800000, capacity: 30, status: "غیرفعال" },
    ],
    tableHeaders_schedule: [
      { id: 1, title: "ردیف" },
      { id: 2, title: "نام تور" },
      { id: 3, title: "تاریخ رفت" },
      { id: 4, title: "تاریخ برگشت" },
      { id: 5, title: "کد تور" },
      { id: 6, title: "ظرفیت" },
      { id: 7, title: "وضعیت" },
      { id: 8, title: "عملیات" },
    ],
    tourSchedules: [
      { id: 1, title: "تور کیش", departureDate: "1405/07/20", returnDate: "1405/07/25", code: "TR-1024", capacity: 12, status: "فعال" },
      { id: 2, title: "تور استانبول", departureDate: "1405/07/22", returnDate: "1405/07/24", code: "TR-1025", capacity: 8, status: "فعال" },
      { id: 3, title: "تور شیراز", departureDate: "1405/07/28", returnDate: "1405/08/02", code: "TR-1028", capacity: 15, status: "فعال" },
      { id: 4, title: "تور رامسر", departureDate: "1405/08/05", returnDate: "1405/08/08", code: "TR-1029", capacity: 10, status: "فعال" },
    ],
    financeCards: [
      { id: 1, title: "تعداد تور", value: 16, unit: "" },
      { id: 2, title: "تعداد تراکنش ها", value: 284, unit: "" },
      { id: 3, title: "در آمد کل", value: 125460000, unit: "تومان" },
    ],
    financeMonth: "آبان ماه",
    tableHeaders_finance: [
      { id: 1, title: "ردیف" },
      { id: 2, title: "تاریخ" },
      { id: 3, title: "عنوان" },
      { id: 4, title: "شرح" },
      { id: 5, title: "مبلغ" },
      { id: 6, title: "وضعیت" },
    ],
    transactions: [
      { id: 1, date: "1405/07/28", title: "تور استانبول", description: "پرداخت", amount: 12500000, status: "تایید شده" },
      { id: 2, date: "1405/07/29", title: "تور رامسر", description: "پرداخت", amount: 3200000, status: "تایید شده" },
      { id: 3, date: "1405/07/26", title: "تور شیراز", description: "پرداخت", amount: 9800000, status: "تایید شده" },
    ],
    salesChart: {
      xAxis: [0, 10, 20, 30, 40, 50, 60, 70, 80, 90],
      yAxis: [0, 10, 20, 30, 40, 50, 60, 70, 80],
      series: [
        {
          id: 1,
          name: "رامسر",
          color: "#FF8BA0",
          active: true,
          points: [
            { x: 10, y: 54 },
            { x: 30, y: 60 },
            { x: 48, y: 65 },
            { x: 70, y: 68 },
            { x: 88, y: 70 },
          ],
        },
        { id: 2, name: "شیراز", color: "#D1D1D1", active: false, points: [] as { x: number; y: number }[] },
        { id: 3, name: "اصفهان", color: "#D1D1D1", active: false, points: [] as { x: number; y: number }[] },
        { id: 4, name: "کیش", color: "#D1D1D1", active: false, points: [] as { x: number; y: number }[] },
      ],
    },
    Users : {
      tableHeaders_passengers: [
        { id: 1, title: "ردیف" },
        { id: 2, title: "نام مسافرین" },
        { id: 3, title: "تعداد رزرو تور" },
        { id: 4, title: "آخرین رزرو" },
        { id: 5, title: "عنوان" },
        { id: 6, title: "" },
      ],
      passengers: [
        { id: 1, name: "هانا عبداللهی", reserveCount: 2, lastReserve: "1405/6/20", title: "ارمنستان" },
        { id: 2, name: "محمد صادقی کیا", reserveCount: 3, lastReserve: "1405/6/25", title: "دبی" },
        { id: 3, name: "مهرنوش آرست", reserveCount: 1, lastReserve: "1405/4/4", title: "ترکیه" },
        { id: 4, name: "معصومه آقچه لو", reserveCount: 1, lastReserve: "1405/3/10", title: "رامسر" },
        { id: 5, name: "لیندا حسینی", reserveCount: 4, lastReserve: "1405/7/10", title: "لاهیجان" },
        { id: 6, name: "مهدی عبداللهی", reserveCount: 2, lastReserve: "1405/7/21", title: "اصفهان" },
      ],
    }
  },
};