"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { CreditCard, Heart, SquarePen } from "lucide-react";

const tabs = [
  { href: "/profile/basket", label: "خرید های من", Icon: CreditCard },
  { href: "/profile/favourites", label: "علاقه مندی ها", Icon: Heart },
  { href: "/profile/edit", label: "ویرایش اطلاعات شخصی", Icon: SquarePen },
];

export const ProfileTabs = () => {
  const pathname = usePathname();
  return (
    <nav className="flex gap-10 px-4 py-6 place-self-center">
      {tabs.map(({ href, label, Icon }) => {
        const active = pathname === href;
        return (
          <Link
            key={href}
            href={href}
            className={`flex items-center gap-2 border-b-2 pb-2 text-[13px] ${
              active ? "border-[#FACD75] text-white" : "border-transparent text-white/80"
            }`}
          >
            <Icon className="h-4 w-4" />
            {label}
          </Link>
        );
      })}
    </nav>
  );
};
