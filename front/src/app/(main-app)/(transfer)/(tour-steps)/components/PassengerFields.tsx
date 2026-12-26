import { memo, type ReactNode } from "react";
import type { Errors, FieldName, PassengerFormData } from "../types";

export const control =
  "h-12 w-full rounded-lg border border-amber-100/30 bg-amber-200/25 px-4 text-white outline-none focus:border-[#f7c464] aria-[invalid=true]:border-red-400";

const Message = ({ text }: { text?: string }) => <p role="alert" className="mt-1 min-h-5 text-xs text-red-300">{text}</p>;

type Props = {
  index: number;
  fields: PassengerFormData["fields"];
  genders: PassengerFormData["genders"];
  errors?: Errors;
  children?: ReactNode;
};

function PassengerFields({ index, fields, genders, errors, children }: Props) {
  const input = (name: FieldName) => {
    const { label, error: _, ...props } = fields[name];
    const id = `${index}.${name}`;

    return (
      <div>
        <label htmlFor={id} className="mb-2 block text-sm">{label}</label>
        <input {...props} id={id} name={id} aria-invalid={!!errors?.[name]} className={control} />
        <Message text={errors?.[name]} />
      </div>
    );
  };

  return (
    <div className="grid gap-x-40 gap-y-3 md:grid-cols-2 lg:gap-x-72">
      <div className="grid content-start gap-3">
        {children}
        {input("fullName")}
        {input("birthDate")}
      </div>
      <div className="grid content-start gap-3">
        <fieldset>
          <legend className="mb-2 text-sm">{fields.gender.label}</legend>
          <div className="grid h-10 grid-cols-2 overflow-hidden rounded-full border border-[#f7c464]">
            {genders.map(({ value, label }) => (
              <label key={value} className="grid cursor-pointer place-items-center text-sm font-bold text-[#f7c464] has-[:checked]:bg-[#f7c464] has-[:checked]:text-black has-[:focus-visible]:underline">
                <input type="radio" name={`${index}.gender`} value={value} className="sr-only" />
                {label}
              </label>
            ))}
          </div>
          <Message text={errors?.gender} />
        </fieldset>
        {input("nationalCode")}
        {input("passport")}
      </div>
    </div>
  );
}

export default memo(PassengerFields);
