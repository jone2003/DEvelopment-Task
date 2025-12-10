import logo from "../assets/logo_future_builders.png";

const Navbar = () => {
  return (
    <nav
      style={{
        width: "100%",
        padding: "15px 20px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        backgroundColor: "white",
        boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
        position: "sticky",
        top: 0,
        zIndex: 100,
        overflow: "hidden",    // prevents children from expanding width
      }}
    >
      {/* LOGO */}
      <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
        <img
          src={logo}
          alt="logo"
          width="35"
          height="35"
          style={{ flexShrink: 0 }}
        />

        <h2
          style={{
            margin: 0,
            color: "#1e3a8a",
            fontWeight: "700",
            whiteSpace: "nowrap",  // prevents breaking text
          }}
        >
          Future<span style={{ color: "#00a86b" }}> Builders</span>
        </h2>
      </div>


      <a
        href="/admin"
        style={{
          textDecoration: "none",
          color: "#333",
          fontWeight: "600",
          whiteSpace: "nowrap"
        }}
      >
        Admin Panel
      </a>

      {/* NAV LINKS */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "20px",
          flexShrink: 1,         // shrinks if needed
          overflow: "hidden",
        }}
      >
        <a href="#home" style={navLinkStyle}>Home</a>
        <a href="#services" style={navLinkStyle}>Services</a>
        <a href="#projects" style={navLinkStyle}>Projects</a>
        <a href="#testimonials" style={navLinkStyle}>Testimonials</a>
        <a href="#about" style={navLinkStyle}>About</a>

        {/* CONTACT BUTTON */}
        <a
          href="#contact"
          style={{
            padding: "10px 16px",
            backgroundColor: "#fb923c",
            color: "white",
            textDecoration: "none",
            borderRadius: "6px",
            fontWeight: "600",
            whiteSpace: "nowrap",
            flexShrink: 0,
          }}
        >
          Contact
        </a>
      </div>
    </nav>
  );
};

const navLinkStyle = {
  textDecoration: "none",
  color: "#333",
  fontWeight: "500",
  whiteSpace: "nowrap",
};

export default Navbar;
