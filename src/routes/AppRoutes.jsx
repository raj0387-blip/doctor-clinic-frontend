import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "../auth/Login";
import DoctorDashboard from "../pages/DoctorDashboard";
import PatientBooking from "../pages/PatientBooking";

export default function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/doctor/dashboard" element={<DoctorDashboard />} />
        <Route path="/clinic/:id/book" element={<PatientBooking />} />
      </Routes>
    </BrowserRouter>
  );
}
