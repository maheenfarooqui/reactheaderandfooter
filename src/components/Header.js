import React from "react";
import Logo from "../aseets/logo.png";

const Header = () => {
  return (
    <nav
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        height: "55px",
        padding: "20px 100px",
        boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)",
        backgroundColor: "#21343F",
      }}
    >
      <div>
        <img src={Logo} alt="logo" width="150" />
      </div>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "25px",
        }}
      >
        <a
          href="/"
          style={{
            textDecoration: "none",
            color: "#00BCD4",
            fontSize: "18px",
            fontWeight: "bold",
          }}
        >
          Home
        </a>
        <a
          href="/"
          style={{
            textDecoration: "none",
            color: "#00BCD4",
            fontSize: "18px",
            fontWeight: "bold",
          }}
        >
          About
        </a>
        <a
          href="/"
          style={{
            textDecoration: "none",
            color: "#00BCD4",
            fontSize: "18px",
            fontWeight: "bold",
          }}
        >
          Project
        </a>
        <a
          href="/"
          style={{
            textDecoration: "none",
            color: "#00BCD4",
            fontSize: "18px",
            fontWeight: "bold",
          }}
        >
          Skills
        </a>
        <a
          href="/"
          style={{
            textDecoration: "none",
            color: "#00BCD4",
            fontSize: "18px",
            fontWeight: "bold",
          }}
        >
          Contact
        </a>
      </div>
    </nav>
  );
};

export default Header;
