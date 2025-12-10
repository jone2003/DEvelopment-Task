import React from "react";
import ContactForm from "./contactform";
import heroBg from "../assets/hero_bg.png";

const Hero = () => {
  return (
    <div
      style={{
        display: "flex",
        padding: "40px",
        alignItems: "center",
        justifyContent: "space-between",
        backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url(${heroBg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        minHeight: "400px",
        borderRadius: "10px",
        position: "relative",
      }}
    >
      {/* LEFT TEXT */}
      <div style={{ color: "white", fontSize: "35px", fontWeight: "bold", maxWidth: "40%" }}>
        Consultation, <br />
        Design, & <br />
        Marketing
      </div>

      {/* RIGHT FORM BOX */}
      {/* REMOVE THE HEADING FROM HERE */}
      <div style={{ marginRight: "20px" }}>
        <ContactForm />
      </div>
    </div>
  );
};

export default Hero;
