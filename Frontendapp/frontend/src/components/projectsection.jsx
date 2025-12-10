import React, { useEffect, useState } from "react";
import { getProjects } from "../Services/api";

const ProjectsSection = () => {
  const [projects, setProjects] = useState([]);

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

  return (
    <div style={{ padding: "60px 40px", background: "#f3f9f4" }}>
      {/* Heading */}
      <h2
        style={{
          textAlign: "center",
          color: "#1d4ed8",
          fontSize: "30px",
          fontWeight: "700",
        }}
      >
        Our Projects
      </h2>

      <p
        style={{
          textAlign: "center",
          maxWidth: "700px",
          margin: "10px auto 40px",
          color: "#555",
          lineHeight: "1.6",
        }}
      >
        We know what buyers are looking for and suggest projects that will bring
        clients top dollar for the sale of their homes.
      </p>

      {/* Project Cards List */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: "25px",
        }}
      >
        {projects.map((p) => (
          <ProjectCard key={p._id} data={p} />
        ))}
      </div>
    </div>
  );
};

// ★ PROJECT CARD COMPONENT
const ProjectCard = ({ data }) => {
  return (
    <div
      style={{
        width: "220px",
        background: "white",
        borderRadius: "10px",
        boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
        overflow: "hidden",
      }}
    >
      <img
        src={data.imageURL}
        alt={data.name}
        style={{
          width: "100%",
          height: "140px",
          objectFit: "cover",
        }}
      />

      <div style={{ padding: "15px" }}>
        <h3
          style={{
            color: "#1d4ed8",
            fontSize: "16px",
            marginBottom: "6px",
          }}
        >
          {data.name}
        </h3>

        <p style={{ fontSize: "13px", color: "#555" }}>{data.description}</p>

        <button
          style={{
            marginTop: "15px",
            width: "100%",
            padding: "10px",
            border: "none",
            background: "#d9681e",
            color: "white",
            borderRadius: "6px",
            cursor: "pointer",
            fontWeight: "600",
            fontSize: "14px",
          }}
        >
          READ MORE
        </button>
      </div>
    </div>
  );
};

export default ProjectsSection;
