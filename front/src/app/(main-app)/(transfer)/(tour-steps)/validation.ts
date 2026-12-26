import type { Errors, FieldName, Passenger, PassengerFormData } from "./types";

// ارقام فارسی و عربی را به انگلیسی تبدیل می‌کند
const toEnglishDigits = (value: string) =>
  value.replace(/[۰-۹٠-٩]/g, (d) => String(d.charCodeAt(0) & 0xf));

function isNationalCode(code: string) {
  if (!/^\d{10}$/.test(code) || /^(\d)\1{9}$/.test(code)) return false;
  const rest = [...code.slice(0, 9)].reduce((sum, d, i) => sum + Number(d) * (10 - i), 0) % 11;
  return Number(code[9]) === (rest < 2 ? rest : 11 - rest);
}

const jalali = new Intl.DateTimeFormat("en-US-u-ca-persian", {
  year: "numeric", month: "2-digit", day: "2-digit",
});

function isBirthDate(value: string) {
  const match = value.match(/^(1[34]\d{2})\/(\d{1,2})\/(\d{1,2})$/);
  if (!match) return false;
  const [year, month, day] = match.slice(1).map(Number);
  if (month < 1 || month > 12 || day < 1 || day > (month <= 6 ? 31 : 30)) return false;

  const parts = Object.fromEntries(jalali.formatToParts(new Date()).map((p) => [p.type, p.value]));
  return year * 10000 + month * 100 + day <= Number(parts.year + parts.month + parts.day);
}

const rules: Record<FieldName, (value: string) => boolean> = {
  fullName: (v) => v.length >= 3,
  birthDate: isBirthDate,
  gender: Boolean,
  nationalCode: isNationalCode,
  passport: (v) => /^[A-Z0-9]{6,9}$/i.test(v),
};

export function parseForm(data: FormData, count: number, config: PassengerFormData) {
  const passengers: Passenger[] = [];
  const errors: Errors[] = [];
  let isValid = data.has("terms");

  for (let i = 0; i < count; i++) {
    const passenger = {} as Passenger;
    const error: Errors = {};

    for (const name of Object.keys(rules) as FieldName[]) {
      const value = toEnglishDigits(String(data.get(`${i}.${name}`) ?? "").trim());
      passenger[name] = value;
      if (!rules[name](value)) {
        error[name] = config.fields[name].error;
        isValid = false;
      }
    }
    passengers.push(passenger);
    errors.push(error);
  }

  const termsError = data.has("terms") ? "" : config.terms.error;
  return { passengers, errors, termsError, isValid };
}
