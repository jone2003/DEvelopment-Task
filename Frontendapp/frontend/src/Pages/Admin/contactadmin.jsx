import React, { useEffect, useState } from "react";
import { getContacts, deleteContact } from "../../Services/api";

export default function ContactsAdmin() {
  const [contacts, setContacts] = useState([]);

  useEffect(() => {
    fetchContacts();
  }, []);

  const fetchContacts = async () => {
    try {
      const { data } = await getContacts();
      setContacts(data);
    } catch (error) {
      console.error("Error fetching contacts:", error);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this contact entry?")) {
      try {
        await deleteContact(id);
        fetchContacts();
      } catch (error) {
        console.error("Error deleting contact:", error);
        alert("Failed to delete contact");
      }
    }
  };

  return (
    <div>
      <h2 style={{ marginBottom: "20px", color: "#1d4ed8" }}>Contact Form Entries</h2>
      <table style={{ width: "100%", borderCollapse: "collapse", background: "white" }}>
        <thead>
          <tr style={{ background: "#f3f4f6", textAlign: "left" }}>
            <th style={thStyle}>Full Name</th>
            <th style={thStyle}>Email</th>
            <th style={thStyle}>Mobile</th>
            <th style={thStyle}>City</th>
            <th style={thStyle}>Date</th>
            <th style={thStyle}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {contacts.map((c) => (
            <tr key={c._id} style={{ borderBottom: "1px solid #ddd" }}>
              <td style={tdStyle}>{c.fullname}</td>
              <td style={tdStyle}>{c.email}</td>
              <td style={tdStyle}>{c.mobile}</td>
              <td style={tdStyle}>{c.city}</td>
              <td style={tdStyle}>{new Date(c.createdAt).toLocaleDateString()}</td>
              <td style={tdStyle}>
                <button
                  onClick={() => handleDelete(c._id)}
                  style={{
                    padding: "6px 12px",
                    background: "#ef4444",
                    color: "white",
                    border: "none",
                    borderRadius: "4px",
                    cursor: "pointer",
                    fontSize: "12px",
                  }}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const thStyle = { padding: "12px", borderBottom: "2px solid #ddd", color: "#666" };
const tdStyle = { padding: "12px", color: "#333" };
