"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { ChevronDown, Circle, CircleCheck } from "lucide-react";
import type { Errors, FieldName, PassengerFormData } from "../types";
import { parseForm } from "../validation";
import PassengerFields, { control } from "./PassengerFields";

const button = "h-10 w-36 rounded-full border border-[#f7c464] text-sm font-bold";

export default function PassengerForm({ data }: { data: PassengerFormData }) {
  const router = useRouter();
  const [count, setCount] = useState(1);
  const [errors, setErrors] = useState<Errors[]>([]);
  const [termsError, setTermsError] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const result = parseForm(new FormData(event.currentTarget), count, data);
    setErrors(result.errors);
    setTermsError(result.termsError);
    // TODO: قبل از انتقال، result.passengers را به API بفرستید
    if (result.isValid) router.push(data.nextHref);
  }

  // با تغییر هر فیلد فقط خطای همان فیلد پاک می‌شود
  function handleChange(event: FormEvent<HTMLFormElement>) {
    const { name } = event.target as HTMLInputElement;
    if (name === "terms") return setTermsError("");

    const [index, field] = name.split(".") as [string, FieldName];
    setErrors((list) =>
      list[Number(index)]?.[field]
        ? list.map((e, i) => (i === Number(index) ? { ...e, [field]: undefined } : e))
        : list,
    );
  }

  const countSelect = (
    <div className="pb-5">
      <label htmlFor="count" className="mb-2 block text-sm">{data.countLabel}</label>
      <div className="relative">
        <select id="count" value={count} onChange={(e) => setCount(Number(e.target.value))} className={`${control} appearance-none`}>
          {Array.from({ length: data.maxPassengers }, (_, i) => (
            <option key={i} value={i + 1} className="text-black">{(i + 1).toLocaleString("fa-IR")}</option>
          ))}
        </select>
        <ChevronDown className="pointer-events-none absolute left-4 top-3.5 size-5" />
      </div>
    </div>
  );

  return (
    <form onSubmit={handleSubmit} onChange={handleChange} noValidate className="rounded-xl border border-white/20 bg-neutral-800/60 p-5 backdrop-blur-xl sm:p-6 lg:pb-32">
      <h1 className="mb-8 text-xl">{data.title}</h1>

      <div className="grid gap-8">
        {Array.from({ length: count }, (_, i) => (
          <section key={i}>
            {count > 1 && (
              <h2 className="mb-4 border-b border-white/15 pb-2 text-[#f7c464]">
                {data.passengerLabel} {(i + 1).toLocaleString("fa-IR")}
              </h2>
            )}
            <PassengerFields index={i} fields={data.fields} genders={data.genders} errors={errors[i]}>
              {i === 0 && countSelect}
            </PassengerFields>
          </section>
        ))}
      </div>

      <label className="mt-8 flex w-fit cursor-pointer items-center gap-3 text-xs text-[#f7c464] has-[:focus-visible]:underline">
        <input type="checkbox" name="terms" className="peer sr-only" />
        <Circle className="size-5 shrink-0 peer-checked:hidden" />
        <CircleCheck className="hidden size-5 shrink-0 peer-checked:block" />
        {data.terms.label}
      </label>
      <p role="alert" className="mt-1 min-h-5 text-xs text-red-300">{termsError}</p>

      <div className="mt-2 flex gap-6">
        <button type="submit" className={`${button} bg-[#f7c464] text-black`}>{data.submitLabel}</button>
        <button type="button" onClick={() => router.back()} className={`${button} text-[#f7c464]`}>{data.cancelLabel}</button>
      </div>
    </form>
  );
}
