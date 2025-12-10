import React from "react";

const ProjectCard = ({ project }) => {
  if (!project) return null;
  return (
    <div style={{ border: "1px solid #ddd", padding: 12, width: 220 }}>
      <img src={project.image} alt={project.name} style={{ width: "100%", height: 120, objectFit: "cover" }} />
      <h3 style={{ margin: "8px 0" }}>{project.name}</h3>
      <p style={{ fontSize: 14 }}>{project.description}</p>
    </div>
  );
};

export default ProjectCard;
