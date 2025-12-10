import React from "react";

const ClientCard = ({ client }) => {
  if (!client) return null;
  return (
    <div style={{ border: "1px solid #ddd", padding: 12, width: 180, textAlign: "center" }}>
      <img src={client.image} alt={client.name} style={{ width: 80, height: 80, borderRadius: "50%", objectFit: "cover" }} />
      <h4 style={{ margin: "8px 0" }}>{client.name}</h4>
      <div style={{ fontSize: 12, color: "#666" }}>{client.designation}</div>
      <p style={{ fontSize: 13 }}>{client.description}</p>
    </div>
  );
};

export default ClientCard;
