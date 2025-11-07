import React, { useState } from "react";
import './NextStep.css'; // ✅ Import CSS for placeholders

export default function NextStep() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Thank you for your participation 💜");
    window.location.href = "/"; // Redirect to main page
  };

  return (
    <div
      style={{
        height: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        background: "rgba(36, 4, 48, 0.8)",
        fontFamily: "'Poppins', sans-serif",
        textAlign: "center",
        padding: "20px",
      }}
    >
      {/* Thank you message */}
      <h1
        style={{
          fontSize: "2.2rem",
          color: "#c99aff",
          textShadow: "0 0 15px rgba(150, 94, 206, 0.8)",
          marginBottom: "10px",
        }}
      >
        💜 Thank you for taking the time to experience this with us! 💜
      </h1>
      <p
        style={{
          fontSize: "1.1rem",
          color: "rgba(255,255,255,0.9)",
          marginBottom: "30px",
          maxWidth: "650px",
        }}
      >
        Before finishing, please provide your information so we can contact you or gather your feedback ✨
      </p>

      {/* Form */}
      <form
        onSubmit={handleSubmit}
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          backgroundColor: "rgba(255, 255, 255, 0.1)",
          padding: "30px 50px",
          borderRadius: "20px",
          backdropFilter: "blur(8px)",
          boxShadow: "0 0 25px rgba(150, 94, 206, 0.3)",
        }}
      >
        <input
          type="text"
          name="lastName"
          placeholder="Last Name"
          value={formData.lastName}
          onChange={handleChange}
          required
          style={inputStyle}
        />

        <input
          type="text"
          name="firstName"
          placeholder="First Name"
          value={formData.firstName}
          onChange={handleChange}
          required
          style={inputStyle}
        />

        <input
          type="email"
          name="email"
          placeholder="Email Address"
          value={formData.email}
          onChange={handleChange}
          required
          style={inputStyle}
        />

        <button
          type="submit"
          style={{
            marginTop: "20px",
            padding: "12px 40px",
            borderRadius: "25px",
            border: "none",
            backgroundColor: "#965eceff",
            color: "white",
            fontSize: "1rem",
            fontWeight: 600,
            cursor: "pointer",
            transition: "0.3s",
          }}
        >
          Submit
        </button>
      </form>
    </div>
  );
}

// Common input style
const inputStyle: React.CSSProperties = {
  width: "300px",
  marginBottom: "15px",
  padding: "12px 20px",
  borderRadius: "25px",
  border: "none",
  outline: "none",
  backgroundColor: "rgba(255, 255, 255, 0.25)", // semi-transparent
  color: "#ffffff", // pure white text
  fontSize: "1rem",
  textAlign: "center",
  transition: "0.3s",
  boxShadow: "0 0 10px rgba(255, 255, 255, 0.2)",
};
