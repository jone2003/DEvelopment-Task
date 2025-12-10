import React, { useState } from "react";
import { submitContact } from "../Services/api";

const ContactForm = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    city: "",
  });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await submitContact({
        fullname: form.name,
        email: form.email,
        mobile: form.phone,
        city: form.city
      });
      alert("Form Submitted!");
      setForm({ name: "", email: "", phone: "", city: "" });
    } catch (error) {
      console.error("Error submitting contact:", error);
      alert("Error submitting form");
    }
  };

  return (
    <div
      style={{
        width: "320px",
        padding: "30px 25px",
        background: "#3b4d66",
        borderRadius: "12px",
        color: "#e6f3e6",
      }}
    >
      <h2
        style={{
          textAlign: "center",
          marginBottom: "25px",
          fontSize: "24px",
          fontWeight: "700",
          lineHeight: "28px",
        }}
      >
        Get a Free <br /> Consultation
      </h2>

      {/* FORM */}
      <form
        onSubmit={handleSubmit}
        style={{ display: "flex", flexDirection: "column", gap: "15px" }}
      >
        <input
          type="text"
          name="name"
          placeholder="Full Name"
          value={form.name}
          onChange={handleChange}
          style={inputStyle}
          required
        />

        <input
          type="email"
          name="email"
          placeholder="Enter Email Address"
          value={form.email}
          onChange={handleChange}
          style={inputStyle}
          required
        />

        <input
          type="text"
          name="phone"
          placeholder="Mobile Number"
          value={form.phone}
          onChange={handleChange}
          style={inputStyle}
          required
        />

        <input
          type="text"
          name="city"
          placeholder="Area, City"
          value={form.city}
          onChange={handleChange}
          style={inputStyle}
          required
        />

        <button
          type="submit"
          style={{
            background: "#d9681e",
            padding: "12px 0",
            borderRadius: "8px",
            border: "none",
            color: "white",
            fontSize: "16px",
            fontWeight: "600",
            cursor: "pointer",
            marginTop: "10px",
          }}
        >
          Get Quick Quote
        </button>
      </form>
    </div>
  );
};

// INPUT STYLE
const inputStyle = {
  padding: "12px 14px",
  borderRadius: "8px",
  border: "1px solid #b0bccc",
  background: "transparent",
  color: "white",
  fontSize: "14px",
  outline: "none",
};

export default ContactForm;
