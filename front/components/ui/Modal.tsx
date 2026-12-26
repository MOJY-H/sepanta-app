"use client"
import { useRouter } from "next/navigation";
import { Dialog, DialogContent } from "@/components/ui/dialog"

export function Modal({ children }: { children: React.ReactNode }) {
    const router = useRouter();

    return (
        <Dialog open onOpenChange={(open) => { if (!open) router.back() }}>
            <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-lg" dir="rtl">
                {children}
            </DialogContent>
        </Dialog>
    )
}
