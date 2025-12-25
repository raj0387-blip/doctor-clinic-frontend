import { useParams } from "react-router-dom";

export default function PatientBooking() {
  const { id } = useParams();
  return <h2>Booking for Clinic ID: {id}</h2>;
}
