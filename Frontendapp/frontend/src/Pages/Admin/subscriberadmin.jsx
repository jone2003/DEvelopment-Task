import React, { useEffect, useState } from "react";
import { getSubscribers } from "../../Services/api";

export default function SubscribersAdmin() {
  const [subscribers, setSubscribers] = useState([]);

  useEffect(() => {
    fetchSubscribers();
  }, []);

  const fetchSubscribers = async () => {
    try {
      const { data } = await getSubscribers();
      setSubscribers(data);
    } catch (error) {
      console.error("Error fetching subscribers:", error);
    }
  };

  return (
    <div>
      <h2 style={{ marginBottom: "20px", color: "#1d4ed8" }}>Newsletter Subscribers</h2>
      <table style={{ width: "100%", borderCollapse: "collapse", background: "white" }}>
        <thead>
          <tr style={{ background: "#f3f4f6", textAlign: "left" }}>
            <th style={thStyle}>Email</th>
            <th style={thStyle}>Subscribed Date</th>
          </tr>
        </thead>
        <tbody>
          {subscribers.map((s) => (
            <tr key={s._id} style={{ borderBottom: "1px solid #ddd" }}>
              <td style={tdStyle}>{s.email}</td>
              <td style={tdStyle}>{new Date(s.createdAt).toLocaleDateString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const thStyle = { padding: "12px", borderBottom: "2px solid #ddd", color: "#666" };
const tdStyle = { padding: "12px", color: "#333" };
