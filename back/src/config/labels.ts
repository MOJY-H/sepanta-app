// Persian labels (Figma). Keep every user-facing status/message text here.
export const bookingStatusLabels = {
  pending_review: 'در انتظار بررسی',
  approved: 'تایید شده',
  awaiting_payment: 'در انتظار پرداخت',
  completed: 'تکمیل شد',
  cancelled: 'لغو شده',
} as const;

export const paymentStatusLabels = {
  unpaid: 'پرداخت نشده',
  partial: 'پرداخت بخشی',
  paid: 'پرداخت شده',
} as const;

export const stageStatusLabels = {
  pending: 'در انتظار پرداخت',
  paid: 'پرداخت شده',
  overdue: 'سررسید گذشته',
} as const;

export const paymentRecordStatusLabels = {
  pending: 'در انتظار تایید پرداخت',
  confirmed: 'تایید شده',
  rejected: 'رد شده',
} as const;

export const tourStatusLabels = {
  active: 'فعال',
  draft: 'پیش نویس',
  inactive: 'غیرفعال',
  full: 'تکمیل ظرفیت',
} as const;

export const cancellationStatusLabels = {
  under_review: 'درحال بررسی',
  approved: 'تایید شده',
  rejected: 'رد شده',
} as const;

export const tourTypeLabels = { domestic: 'داخلی', foreign: 'خارجی' } as const;

export const bookingSteps = [
  { key: 'pending_review', label: 'در انتظار بررسی' },
  { key: 'approved', label: 'تایید شده' },
  { key: 'awaiting_payment', label: 'در انتظار پرداخت' },
  { key: 'completed', label: 'تکمیل شد' },
] as const;

export const messages = {
  serverError: 'خطایی در سرور رخ داد',
  notFound: 'مورد درخواستی یافت نشد',
  unauthorized: 'لطفا ابتدا وارد حساب کاربری شوید',
  forbidden: 'شما به این بخش دسترسی ندارید',
  validation: 'اطلاعات واردشده معتبر نیست',
  tooManyRequests: 'تعداد درخواست‌ها زیاد است، کمی بعد دوباره تلاش کنید',
  phoneExists: 'این شماره موبایل قبلا ثبت نام کرده است',
  userNotFound: 'حساب کاربری با این شماره یافت نشد، ثبت نام کنید',
  otpTooMany: 'تعداد درخواست کد تایید بیش از حد مجاز است، بعدا تلاش کنید',
  otpInvalid: 'کد تایید نادرست یا منقضی شده است',
  otpLocked: 'تعداد تلاش‌های ناموفق بیش از حد مجاز است، کد جدید دریافت کنید',
  invalidToken: 'نشست شما منقضی شده است، دوباره وارد شوید',
  fileType: 'فرمت فایل مجاز نیست (فقط JPG و PNG)',
  fileTooLarge: 'حجم فایل بیش از حد مجاز است',
  fileRequired: 'فایل ارسال نشده است',
  seatsUnavailable: 'ظرفیت کافی برای این تاریخ وجود ندارد',
  tourUnavailable: 'این تور در حال حاضر قابل رزرو نیست',
  termsRequired: 'پذیرش قوانین و مقررات الزامی است',
  bookingNotEditable: 'این رزرو در وضعیت فعلی قابل ویرایش نیست',
  ticketNotAvailable: 'بلیط پس از پرداخت کامل صادر می‌شود',
  paymentNotAllowed: 'ثبت پرداخت برای این رزرو در وضعیت فعلی ممکن نیست',
  paymentExceeds: 'مبلغ پرداخت بیشتر از مبلغ باقیمانده است',
  paymentPending: 'یک پرداخت در انتظار تایید برای این مرحله وجود دارد',
  cancellationExists: 'برای این رزرو درخواست کنسلی در حال بررسی وجود دارد',
  cancellationNotAllowed: 'این رزرو قابل کنسلی نیست',
  alreadyDecided: 'درباره این مورد قبلا تصمیم‌گیری شده است',
  dateHasBookings: 'برای این تاریخ رزرو فعال وجود دارد',
  imageLimit: 'حداکثر ۶ تصویر برای هر تور مجاز است',
  reviewExists: 'شما قبلا برای این تور نظر ثبت کرده‌اید',
  scheduleMismatch: 'جمع مبلغ مراحل پرداخت باید برابر مبلغ کل باشد',
  totalBelowPaid: 'مبلغ کل نمی‌تواند کمتر از مبلغ پرداخت‌شده باشد',
  smsApproved: (code: string) => `رزرو شما با کد ${code} تایید شد. لطفا مبلغ را پرداخت کنید.`,
  smsPaymentConfirmed: (code: string) => `پرداخت شما برای رزرو ${code} تایید شد.`,
  smsPaymentRejected: (code: string) => `پرداخت شما برای رزرو ${code} تایید نشد. لطفا دوباره تلاش کنید.`,
  smsCancellation: (code: string, status: string) => `درخواست کنسلی رزرو ${code}: ${status}`,
  smsEmergency: (code: string) => `متاسفانه تور رزرو ${code} به صورت اضطراری لغو شد.`,
} as const;
