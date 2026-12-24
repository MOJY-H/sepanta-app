"use client"
import { useRouter } from "next/navigation";
import {
  Dialog,
  DialogOverlay,
  DialogContent
} from "@/components/ui/dialog"




export function Modal({children}:{children:React.ReactNode}){

    const router = useRouter();

    const handleOpen = () => router.back() ;

    return(
        <Dialog defaultOpen={true} open={true} onOpenChange={handleOpen}>
            <DialogOverlay>
                <DialogContent className={`overflow-y-hidden`}>
                    {children}
                </DialogContent>
            </DialogOverlay>
        </Dialog>
    )

}



