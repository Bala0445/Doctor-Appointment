import React, { useContext, useEffect, useState } from "react";
import { AppContext } from "../context/AppContext";
import API from "../api"; // ✅ Centralized Axios instance

export default function MyProfile() {
  const { user } = useContext(AppContext); // ✅ Logged-in user context
  const [bookedAppointments, setBookedAppointments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;

    const fetchBookedAppointments = async () => {
      try {
        const res = await API.get(`/api/users/${user._id}/bookedDoctors`);
        setBookedAppointments(res.data || []);
      } catch (err) {
        console.error("❌ Error fetching booked appointments:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchBookedAppointments();
  }, [user]);

  if (!user) {
    return (
      <div
        style={{
          color: "#fff",
          backgroundColor: "#121212",
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexDirection: "column",
        }}
      >
        <h2>You are not logged in.</h2>
        <p>Please log in to view your profile.</p>
      </div>
    );
  }

  return (
    <div
      style={{
        padding: "40px 20px",
        minHeight: "100vh",
        backgroundColor: "#121212",
        color: "#fff",
      }}
    >
      <h1 style={{ marginBottom: "10px" }}>My Profile</h1>
      <p>
        <strong>Username:</strong> {user.username}
      </p>
      <p>
        <strong>Email:</strong> {user.email}
      </p>

      <h2 style={{ marginTop: "40px" }}>Booked Appointments</h2>

      {loading ? (
        <p>Loading your appointments...</p>
      ) : bookedAppointments.length === 0 ? (
        <p>No appointments booked yet.</p>
      ) : (
        <table
          style={{
            width: "100%",
            marginTop: "15px",
            borderCollapse: "collapse",
            textAlign: "left",
          }}
        >
          <thead>
            <tr>
              <th
                style={{
                  borderBottom: "1px solid #fff",
                  padding: "10px",
                }}
              >
                Doctor Name
              </th>
              <th
                style={{
                  borderBottom: "1px solid #fff",
                  padding: "10px",
                }}
              >
                Date
              </th>
              <th
                style={{
                  borderBottom: "1px solid #fff",
                  padding: "10px",
                }}
              >
                Time
              </th>
            </tr>
          </thead>
          <tbody>
            {bookedAppointments.map((appointment) => (
              <tr key={appointment._id}>
                <td style={{ padding: "10px" }}>
                  {appointment.doctorName || "N/A"}
                </td>
                <td style={{ padding: "10px" }}>
                  {appointment.date || "Not specified"}
                </td>
                <td style={{ padding: "10px" }}>
                  {appointment.time || "Not specified"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}