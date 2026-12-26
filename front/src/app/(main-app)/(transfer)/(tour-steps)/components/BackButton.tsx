"use client";

import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";

export default function BackButton() {
  const router = useRouter();

  return (
    <button
      type="button"
      onClick={() => router.back()}
      aria-label="بازگشت"
      className="grid size-11 place-items-center rounded-full border border-amber-200/30 bg-amber-200/15 text-[#f7c464] hover:bg-amber-200/25"
    >
      <ArrowLeft className="size-5" />
    </button>
  );
}
