import { useState, useEffect } from "react";
import DoctorCard from "./DoctorCard";
import API from "../api";

export default function Appointments() {
  const [doctors, setDoctors] = useState([]);
  const user = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    fetchDoctors();
  }, []);

  // ✅ Fetch doctors correctly using Axios
  const fetchDoctors = async () => {
    try {
      const res = await API.get("/api/doctors");
      setDoctors(res.data); // Axios stores response data in res.data
    } catch (err) {
      console.error("Error fetching doctors:", err);
      alert("Failed to load doctors.");
    }
  };

  // ✅ Book doctor correctly
  const handleBook = async (doctorId) => {
    const date = document.getElementById(`date-${doctorId}`).value;
    const time = document.getElementById(`time-${doctorId}`).value;

    if (!date || !time) {
      alert("Select date and time");
      return;
    }

    try {
      const res = await API.post("/api/doctors/book", {
        userId: user._id,
        doctorId,
        date,
        time,
      });

      if (res.status === 200) {
        alert("Doctor booked!");
        user.bookedDoctors.push({ doctorId, date, time });
        localStorage.setItem("user", JSON.stringify(user));
      }
    } catch (err) {
      console.error("Error booking doctor:", err);
      alert("Failed to book doctor.");
    }
  };

  // ✅ Unbook doctor correctly
  const handleUnbook = async (doctorId) => {
    try {
      const res = await API.post("/api/doctors/unbook", {
        userId: user._id,
        doctorId,
      });

      if (res.status === 200) {
        alert("Doctor unbooked!");
        user.bookedDoctors = user.bookedDoctors.filter(
          (d) => d.doctorId !== doctorId
        );
        localStorage.setItem("user", JSON.stringify(user));
      }
    } catch (err) {
      console.error("Error unbooking doctor:", err);
      alert("Failed to unbook doctor.");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Book Doctor</h2>
      <div style={{ display: "flex", flexWrap: "wrap" }}>
        {doctors.map((doc) => {
          const booked = user.bookedDoctors.find(
            (b) => b.doctorId === doc._id
          );
          return (
            <DoctorCard
              key={doc._id}
              doctor={doc}
              booked={booked}
              onBook={handleBook}
              onUnbook={handleUnbook}
            />
          );
        })}
      </div>
    </div>
  );
}