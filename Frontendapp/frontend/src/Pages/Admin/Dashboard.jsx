import React from "react";
import { Link, Outlet } from "react-router-dom";

const Dashboard = () => {
  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>
      
      {/* Sidebar */}
      <div
        style={{
          width: "230px",
          backgroundColor: "#1d4ed8",
          padding: "20px",
          color: "white"
        }}
      >
        <h2>Admin Panel</h2>
           
        <ul style={{ listStyle: "none", padding: 0, marginTop: "20px" }}>
            <li style={{ marginTop: "20px" }}>
  <a
    href="/"
    style={{
      display: "block",
      padding: "10px 15px",
      background: "white",
      color: "#1d4ed8",
      borderRadius: "6px",
      textAlign: "center",
      fontWeight: "600",
      textDecoration: "none"
    }}
  >
    ← Back to Landing page
  </a>
</li>

          <li><Link to="/admin/projects" style={link}>Manage Projects</Link></li>
          <li><Link to="/admin/clients" style={link}>Manage Clients</Link></li>
          <li><Link to="/admin/contacts" style={link}>Contact Forms</Link></li>
          <li><Link to="/admin/subscribers" style={link}>Subscribers</Link></li>
        </ul>
      </div>

      {/* Dynamic Page Area */}
      <div style={{ flexGrow: 1, padding: "30px" }}>
        <Outlet />
      </div>
    </div>
  );
};

const link = {
  color: "white",
  textDecoration: "none",
  fontSize: "16px",
  lineHeight: "2.4"
};

export default Dashboard;
