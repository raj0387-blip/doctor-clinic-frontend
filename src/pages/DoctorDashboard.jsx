import { useEffect } from "react";
import apiClient from "../api/apiClient";

export default function DoctorDashboard() {
  useEffect(() => {
    apiClient.get("/health").then(res => {
      console.log("Backend response:", res.data);
    });
  }, []);

  return <h2>Doctor Dashboard</h2>;
}
