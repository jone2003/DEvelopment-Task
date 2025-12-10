import React, { useEffect, useState } from "react";
import { getClients, createClient, deleteClient } from "../../Services/api";

export default function ClientsAdmin() {
  const [clients, setClients] = useState([]);
  const [form, setForm] = useState({ name: "", description: "", designation: "", imageURL: "" });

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

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setForm({ ...form, imageURL: reader.result });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleCreate = async (e) => {
    e.preventDefault();
    try {
      await createClient(form);
      alert("Client added!");
      setForm({ name: "", description: "", designation: "", imageURL: "" });
      // Reset file input manually if needed, or rely on form reset
      document.getElementById("clientImageInput").value = "";
      fetchClients();
    } catch (error) {
      console.error("Error creating client:", error);
      alert("Error creating client");
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure?")) {
      try {
        await deleteClient(id);
        fetchClients();
      } catch (error) {
        console.error("Error deleting client:", error);
      }
    }
  };

  return (
    <div>
      <h2 style={{ color: "#1d4ed8", marginBottom: "20px" }}>Manage Clients</h2>

      {/* CREATE FORM */}
      <div style={{ background: "white", padding: "20px", borderRadius: "8px", marginBottom: "30px", boxShadow: "0 2px 5px rgba(0,0,0,0.1)" }}>
        <h3 style={{ marginBottom: "15px" }}>Add New Client</h3>
        <form onSubmit={handleCreate} style={{ display: "flex", flexDirection: "column", gap: "10px", maxWidth: "500px" }}>
          <input
            type="text"
            placeholder="Client Name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            style={inputStyle}
            required
          />
          <input
            type="text"
            placeholder="Designation (e.g. CEO)"
            value={form.designation}
            onChange={(e) => setForm({ ...form, designation: e.target.value })}
            style={inputStyle}
            required
          />
          <textarea
            placeholder="Description / Review"
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            style={{ ...inputStyle, minHeight: "80px" }}
            required
          />

          {/* File Input */}
          <div style={{ display: "flex", flexDirection: "column", gap: "5px" }}>
            <label style={{ fontSize: "14px", color: "#555" }}>Client Image</label>
            <input
              id="clientImageInput"
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              style={inputStyle}
              required
            />
          </div>

          <button type="submit" style={btnStyle}>Add Client</button>
        </form>
      </div>

      {/* LIST */}
      <div style={{ display: "flex", flexWrap: "wrap", gap: "20px" }}>
        {clients.map((c) => (
          <div key={c._id} style={{ background: "white", padding: "15px", borderRadius: "8px", width: "250px", boxShadow: "0 2px 5px rgba(0,0,0,0.1)", textAlign: "center" }}>
            <img src={c.imageURL} alt={c.name} style={{ width: "80px", height: "80px", borderRadius: "50%", objectFit: "cover", marginBottom: "10px" }} />
            <h4 style={{ margin: "5px 0", color: "#333" }}>{c.name}</h4>
            <small style={{ color: "#1d4ed8", fontWeight: "600", display: "block", marginBottom: "8px" }}>{c.designation}</small>
            <p style={{ fontSize: "12px", color: "#666", marginBottom: "10px" }}>{c.description}</p>
            <button onClick={() => handleDelete(c._id)} style={{ ...btnStyle, background: "#dc2626", padding: "6px 12px", fontSize: "12px" }}>Delete</button>
          </div>
        ))}
      </div>
    </div>
  );
}

const inputStyle = { padding: "10px", borderRadius: "4px", border: "1px solid #ddd" };
const btnStyle = { padding: "10px", borderRadius: "4px", border: "none", background: "#1d4ed8", color: "white", cursor: "pointer", fontWeight: "600" };
