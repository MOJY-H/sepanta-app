import type { ReactNode } from "react";
import { ProfileTabs } from "./_components/ProfileTabs";
import { WelcomeCard } from "./_components/WelcomeCard";

export default function ProfileLayout({ children }: { children: ReactNode }) {
  return (
    <main className="flex min-h-screen flex-col gap-6 bg-[url('/pic/bg/profBg.svg')] bg-cover bg-center px-[6%] py-8">
      <WelcomeCard name="هانا عبدالهی" />
      <ProfileTabs />
      {children}
    </main>
  );
}
