import React, { useEffect, useState } from "react";
import { getClients } from "../Services/api";

const ClientsSection = () => {
  const [clients, setClients] = useState([]);

  useEffect(() => {
    fetchClients();
  }, []);

  const fetchClients = async () => {
    try {
      const { data } = await getClients();
      setClients(data);
    } catch (error) {
      console.error("Error fetching clients:", error);
    }
  };

  return (
    <div style={{ padding: "60px 40px", background: "#f3f9f4" }}>
      {/* Heading */}
      <h2
        style={{
          textAlign: "center",
          color: "#1d4ed8",
          fontSize: "30px",
          fontWeight: "700",
          marginBottom: "40px",
        }}
      >
        Happy Clients
      </h2>

      {/* Cards Container */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: "20px",
        }}
      >
        {clients.map((c) => (
          <ClientCard key={c._id} data={c} />
        ))}
      </div>
    </div>
  );
};

// ⭐ Testimonial Card Component
const ClientCard = ({ data }) => {
  return (
    <div
      style={{
        width: "220px",
        background: "white",
        padding: "20px",
        borderRadius: "12px",
        boxShadow: "0 4px 15px rgba(0,0,0,0.08)",
        textAlign: "center",
      }}
    >
      {/* Client Image */}
      <img
        src={data.imageURL}
        alt={data.name}
        style={{
          width: "60px",
          height: "60px",
          borderRadius: "50%",
          objectFit: "cover",
          marginBottom: "15px",
        }}
      />

      {/* Review Text */}
      <p
        style={{
          fontSize: "13px",
          color: "#555",
          lineHeight: "1.5",
          marginBottom: "10px",
        }}
      >
        {data.description}
      </p>

      {/* Client Name */}
      <h4 style={{ color: "#1d4ed8", marginBottom: "4px" }}>{data.name}</h4>

      {/* Role */}
      <small style={{ color: "#666" }}>{data.designation}</small>
    </div>
  );
};

export default ClientsSection;
