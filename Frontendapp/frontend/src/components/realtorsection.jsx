import React from "react";
import aboutMain from "../assets/about_main.png";
import aboutSub1 from "../assets/about_sub1.png";
import aboutSub2 from "../assets/about_sub2.png";

const RealtorSection = () => {
  return (
    <div style={{ padding: "80px 40px", background: "linear-gradient(to right, #f8f9fa, #e9ecef)" }}>
      {/* TOP SECTION */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "40px",
          maxWidth: "1200px",
          margin: "0 auto",
        }}
      >
        {/* LEFT TEXT */}
        <div style={{ flex: "1", minWidth: "300px" }}>
          <h4 style={{ color: "#00a86b", fontWeight: "600", letterSpacing: "1px", marginBottom: "10px" }}>ABOUT FUTURE BUILDERS</h4>
          <h2 style={{ color: "#1e3a8a", fontSize: "36px", fontWeight: "800", lineHeight: "1.2" }}>
            We Build More Than Just <br /> Homes, We Build Trust
          </h2>
          <p style={{ marginTop: "20px", color: "#555", lineHeight: "1.8", fontSize: "16px" }}>
            Future Builders helps you find the perfect property. Our skilled team
            provides design and marketing strategies to maximize your benefits
            and help you secure the ideal home. We believe in sustainable, transparent, and
            efficient construction processes that put your needs first.
          </p>
          <button style={{
            marginTop: "25px",
            padding: "12px 30px",
            background: "#1e3a8a",
            color: "white",
            border: "none",
            borderRadius: "6px",
            fontWeight: "600",
            cursor: "pointer",
            boxShadow: "0 4px 14px rgba(30, 58, 138, 0.3)"
          }}>
            Learn More
          </button>
        </div>

        {/* RIGHT IMAGES */}
        <div
          style={{
            flex: "1",
            minWidth: "300px",
            height: "400px",
            position: "relative",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          {/* LARGE MAIN IMAGE */}
          <img
            src={aboutMain}
            alt="Main Team"
            style={{
              width: "320px",
              height: "320px",
              borderRadius: "20px",
              objectFit: "cover",
              boxShadow: "0 20px 40px rgba(0,0,0,0.15)",
              zIndex: 1,
            }}
          />

          {/* SMALL FLOATING IMAGE 1 (Top Right) */}
          <img
            src={aboutSub1}
            alt="Handshake"
            style={{
              width: "140px",
              height: "140px",
              borderRadius: "50%",
              objectFit: "cover",
              position: "absolute",
              top: "20px",
              right: "40px",
              border: "4px solid white",
              boxShadow: "0 10px 25px rgba(0,0,0,0.15)",
              zIndex: 2,
            }}
          />

          {/* SMALL FLOATING IMAGE 2 (Bottom Left) */}
          <img
            src={aboutSub2}
            alt="Building"
            style={{
              width: "130px",
              height: "130px",
              borderRadius: "50%",
              objectFit: "cover",
              position: "absolute",
              bottom: "40px",
              left: "40px",
              border: "4px solid white",
              boxShadow: "0 10px 25px rgba(0,0,0,0.15)",
              zIndex: 2,
            }}
          />
        </div>
      </div>

      {/* WHY CHOOSE US SECTION */}
      <div style={{ marginTop: "100px", textAlign: "center", maxWidth: "1200px", margin: "100px auto 0" }}>
        <h2 style={{ color: "#1e3a8a", fontSize: "32px", fontWeight: "700" }}>
          Why Choose Future Builders?
        </h2>
        <p style={{ color: "#666", marginTop: "10px" }}>We offer a comprehensive approach to real estate and construction.</p>

        {/* 3 FEATURE BOXES */}
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            marginTop: "50px",
            gap: "30px",
            flexWrap: "wrap",
          }}
        >
          <FeatureBox
            icon="💼"
            title="Potential ROI"
            desc="We provide the best return-on-investment strategies to help you grow your assets effectively."
            color="#fbbf24"
          />

          <FeatureBox
            icon="🎨"
            title="Premium Design"
            desc="Professional and modern design solutions that elevate your property to the next level."
            color="#ec4899"
          />

          <FeatureBox
            icon="📈"
            title="Smart Marketing"
            desc="Advanced marketing techniques to ensure your listings get maximum visibility tailored to your audience."
            color="#3b82f6"
          />
        </div>
      </div>
    </div>
  );
};

// Feature Box Component
const FeatureBox = ({ icon, title, desc, color }) => (
  <div
    style={{
      flex: "1",
      minWidth: "280px",
      maxWidth: "350px",
      background: "white",
      padding: "30px",
      borderRadius: "16px",
      textAlign: "left",
      boxShadow: "0 10px 30px rgba(0,0,0,0.05)",
      transition: "transform 0.3s ease",
      borderTop: `4px solid ${color}`
    }}
  >
    <div style={{
      width: "50px",
      height: "50px",
      background: `${color}20`,
      borderRadius: "10px",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontSize: "24px",
      color: color,
      marginBottom: "20px"
    }}>
      {icon}
    </div>

    <h3 style={{ color: "#1e3a8a", fontSize: "20px", fontWeight: "700" }}>{title}</h3>

    <p style={{ marginTop: "10px", color: "#666", lineHeight: "1.6", fontSize: "14px" }}>
      {desc}
    </p>
  </div>
);

export default RealtorSection;
