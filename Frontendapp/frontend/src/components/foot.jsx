import React from "react";
import footerBg from "../assets/footer_bg_new.png";
import logo from "../assets/logo_future_builders.png";

const FooterSection = () => {
  return (
    <div>
      {/* TOP BANNER */}
      <div
        style={{
          backgroundImage: `url(${footerBg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          padding: "80px 20px",
          textAlign: "center",
          color: "#1e3a8a",
        }}
      >
        <h2 style={{ fontSize: "28px", fontWeight: "700", marginBottom: "20px" }}>
          Learn more about our listing process, as well as our<br />
          additional staging and design work.
        </h2>

        <button
          style={{
            padding: "12px 28px",
            background: "white",
            border: "none",
            borderRadius: "5px",
            color: "#1d4ed8",
            cursor: "pointer",
            fontWeight: "600",
          }}
        >
          LEARN MORE
        </button>
      </div>

      {/* BLUE FOOTER NAVIGATION */}
      <div
        style={{
          background: "#1d4ed8",
          padding: "25px 40px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          color: "white",
        }}
      >
        {/* LEFT NAV LINKS */}
        <div style={{ display: "flex", gap: "25px", fontWeight: "500" }}>
          <a href="#" style={navLinkStyle}>Home</a>
          <a href="#" style={navLinkStyle}>Services</a>
          <a href="#" style={navLinkStyle}>Projects</a>
          <a href="#" style={navLinkStyle}>Testimonials</a>
          <a href="#" style={navLinkStyle}>Contact</a>
        </div>

        {/* SUBSCRIBE SECTION */}
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <span style={{ fontWeight: "500" }}>Subscribe to:</span>

          <input
            type="email"
            placeholder="Enter Email Address"
            style={{
              padding: "10px",
              borderRadius: "5px",
              border: "none",
              width: "200px",
            }}
          />

          <button
            style={{
              padding: "10px 18px",
              background: "#fbbf24",
              border: "none",
              borderRadius: "5px",
              fontWeight: "600",
              cursor: "pointer",
            }}
          >
            Subscribe
          </button>
        </div>
      </div>

      {/* FINAL BLACK FOOTER */}
      <div
        style={{
          background: "#111827",
          padding: "20px 40px",
          color: "white",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
        }}
      >
        {/* COPYRIGHT */}
        <span>All Rights Reserved 2025</span>

        {/* LOGO */}
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <img
            src={logo}
            width="30"
            alt="logo"
          />
          <h3 style={{ margin: 0 }}>
            Future <span style={{ color: "#00a86b" }}>Builders</span>
          </h3>
        </div>

        {/* SOCIAL ICONS */}
        <div style={{ display: "flex", gap: "15px", fontSize: "20px" }}>
          <a href="#" style={iconStyle}>🐦</a>
          <a href="#" style={iconStyle}>📘</a>
          <a href="#" style={iconStyle}>💼</a>
        </div>
      </div>
    </div>
  );
};

const navLinkStyle = {
  color: "white",
  textDecoration: "none",
};

const iconStyle = {
  color: "white",
  textDecoration: "none",
};

export default FooterSection;
