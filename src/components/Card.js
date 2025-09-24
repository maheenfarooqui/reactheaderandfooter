import React from "react";
import Button from "./Button";

const Card = () => {
  return (
    <div
      style={{
        display: "flex",
        gap: "20px",
        alignItems: "center",
        justifyContent: "center",
        marginTop: "30px",
      }}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          width: "300px",
          border: "1px solid #00BCD4",
          borderRadius: "5px",
          padding: "40px 20px",
          boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)",
        }}
      >
        <h1 style={{ color: "#00BCD4", fontWeight: "normal" }}>
          Graphic Design
        </h1>
        <p>Creative branding and visual designs tailored to your business.</p>
        <Button />
      </div>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          width: "300px",
          border: "1px solid #00BCD4",
          borderRadius: "5px",
          padding: "40px 20px",
          boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)",
        }}
      >
        <h1 style={{ color: "#00BCD4", fontWeight: "normal" }}>Web Design</h1>
        <p>Responsive and user-friendly websites built with clean code.</p>
        <Button />
      </div>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          width: "300px",
          border: "1px solid #00BCD4",
          borderRadius: "5px",
          padding: "40px 20px",
          boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)",
        }}
      >
        <h1 style={{ color: "#00BCD4", fontWeight: "normal" }}>SEO Services</h1>
        <p>Boost your visibility with expert SEO optimization strategies.</p>
        <Button />
      </div>
    </div>
  );
};

export default Card;
