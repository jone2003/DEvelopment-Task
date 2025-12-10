import React, { useEffect, useState } from "react";
import { getProjects, createProject, deleteProject } from "../../Services/api";

export default function ProjectsAdmin() {
  const [projects, setProjects] = useState([]);
  const [form, setForm] = useState({ name: "", description: "", imageURL: "" });

  useEffect(() => {
    fetchProjects();
  }, []);

  const fetchProjects = async () => {
    try {
      const { data } = await getProjects();
      setProjects(data);
    } catch (error) {
      console.error("Error fetching projects:", error);
    }
  };

  const handleCreate = async (e) => {
    e.preventDefault();
    try {
      await createProject(form);
      alert("Project created!");
      setForm({ name: "", description: "", imageURL: "" });
      fetchProjects();
    } catch (error) {
      console.error("Error creating project:", error);
      alert("Error creating project");
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure?")) {
      try {
        await deleteProject(id);
        fetchProjects();
      } catch (error) {
        console.error("Error deleting project:", error);
      }
    }
  };

  return (
    <div>
      <h2 style={{ color: "#1d4ed8", marginBottom: "20px" }}>Manage Projects</h2>

      {/* CREATE FORM */}
      <div style={{ background: "white", padding: "20px", borderRadius: "8px", marginBottom: "30px", boxShadow: "0 2px 5px rgba(0,0,0,0.1)" }}>
        <h3 style={{ marginBottom: "15px" }}>Add New Project</h3>
        <form onSubmit={handleCreate} style={{ display: "flex", flexDirection: "column", gap: "10px", maxWidth: "500px" }}>
          <input
            type="text"
            placeholder="Project Name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            style={inputStyle}
            required
          />
          <textarea
            placeholder="Description"
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            style={{ ...inputStyle, minHeight: "80px" }}
            required
          />
          <input
            type="text"
            placeholder="Image URL"
            value={form.imageURL}
            onChange={(e) => setForm({ ...form, imageURL: e.target.value })}
            style={inputStyle}
            required
          />
          <button type="submit" style={btnStyle}>Add Project</button>
        </form>
      </div>

      {/* LIST */}
      <div style={{ display: "flex", flexWrap: "wrap", gap: "20px" }}>
        {projects.map((p) => (
          <div key={p._id} style={{ background: "white", padding: "15px", borderRadius: "8px", width: "250px", boxShadow: "0 2px 5px rgba(0,0,0,0.1)" }}>
            <img src={p.imageURL} alt={p.name} style={{ width: "100%", height: "150px", objectFit: "cover", borderRadius: "4px" }} />
            <h4 style={{ margin: "10px 0 5px", color: "#333" }}>{p.name}</h4>
            <p style={{ fontSize: "13px", color: "#666", marginBottom: "10px" }}>{p.description}</p>
            <button onClick={() => handleDelete(p._id)} style={{ ...btnStyle, background: "#dc2626", padding: "6px 12px", fontSize: "12px" }}>Delete</button>
          </div>
        ))}
      </div>
    </div>
  );
}

const inputStyle = { padding: "10px", borderRadius: "4px", border: "1px solid #ddd" };
const btnStyle = { padding: "10px", borderRadius: "4px", border: "none", background: "#1d4ed8", color: "white", cursor: "pointer", fontWeight: "600" };
