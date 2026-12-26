import { Modal } from "@/components/ui/Modal";
import { AddTourForm } from "@/src/app/(dashboard)/(stay)/components/AddTourForm";

export default function Page() {
  return (
    <Modal>
      <AddTourForm asModal />
    </Modal>
  );
}
