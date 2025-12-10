import React from "react";
import aboutImg from "../assets/big.jpg"; // replace with your real image

const AboutUs = () => {
  return (
    <div
      style={{
        padding: "60px 40px",
        background: "#f3f9f4",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        flexWrap: "wrap",
        gap: "40px",
      }}
    >
      {/* LEFT TEXT SECTION */}
      <div style={{ width: "45%", minWidth: "300px" }}>
        <h2
          style={{
            fontSize: "32px",
            fontWeight: "700",
            color: "#1d4ed8",
            marginBottom: "15px",
          }}
        >
          About Our Company
        </h2>

        <p style={{ color: "#444", lineHeight: "1.7", marginBottom: "20px" }}>
          We are a dedicated team focused on delivering innovative solutions for
          real estate consulting, design, and marketing. Our approach combines
          creativity with data-driven strategies to ensure maximum client
          satisfaction.
        </p>

        <ul style={{ listStyle: "none", padding: 0, color: "#333" }}>
          <li style={listItem}>✔ 10+ Years of industry experience</li>
          <li style={listItem}>✔ Professional design & marketing experts</li>
          <li style={listItem}>✔ Trusted by hundreds of clients worldwide</li>
          <li style={listItem}>✔ We deliver results — not just promises</li>
        </ul>
      </div>

      {/* RIGHT IMAGE SECTION */}
      <div
        style={{
          width: "45%",
          minWidth: "300px",
          position: "relative",
        }}
      >
        {/* BACKGROUND CIRCLE */}
        <div
          style={{
            position: "absolute",
            width: "320px",
            height: "320px",
            borderRadius: "50%",
            background: "#d3e6d3",
            top: "-30px",
            left: "-30px",
            zIndex: 0,
          }}
        />

        {/* MAIN IMAGE */}
        <img
          src={aboutImg}
          alt="About Us"
          style={{
            width: "100%",
            borderRadius: "12px",
            objectFit: "cover",
            position: "relative",
            zIndex: 2,
            boxShadow: "0 4px 16px rgba(0,0,0,0.15)",
          }}
        />

        {/* SMALL DECORATIVE DOT */}
        <div
          style={{
            width: "18px",
            height: "18px",
            borderRadius: "50%",
            background: "#1d4ed8",
            position: "absolute",
            bottom: "20px",
            right: "20px",
            zIndex: 3,
          }}
        />
      </div>
    </div>
  );
};

const listItem = {
  marginBottom: "12px",
  fontSize: "16px",
  lineHeight: "1.5",
};

export default AboutUs;
