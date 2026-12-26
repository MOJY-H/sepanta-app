import { DialogTitle } from "@/components/ui/dialog"

const fields = [
  { name: "title", label: "نام تور", type: "text" },
  { name: "destination", label: "مقصد", type: "text" },
  { name: "price", label: "قیمت (تومان)", type: "number" },
  { name: "date", label: "تاریخ حرکت", type: "date" },
]

export function AddTourForm({ asModal = false }: { asModal?: boolean }) {
  const Title = asModal ? DialogTitle : "h2"

  return (
    <form className="flex flex-col gap-4">
      <Title className="text-[20px]">افزودن تور جدید</Title>
      {fields.map((f) => (
        <label key={f.name} className="flex flex-col gap-2">
          <span>{f.label}</span>
          <input name={f.name} type={f.type} className="rounded-[10px] border border-[#FFB931] h-12 px-3" />
        </label>
      ))}
      <button type="submit" className="bg-[#FFB931] py-[10px] px-[16px] rounded-[10px] cursor-pointer">
        ثبت تور
      </button>
    </form>
  )
}
