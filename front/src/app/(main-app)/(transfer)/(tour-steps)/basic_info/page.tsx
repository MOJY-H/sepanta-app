import { getPassengerForm } from "../api/stepper-data";
import PassengerForm from "../components/PassengerForm";

export default async function BasicInfoPage() {
  const data = await getPassengerForm();
  return <PassengerForm data={data} />;
}
