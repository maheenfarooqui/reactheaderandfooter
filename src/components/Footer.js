import React from "react";
import Logo from "../aseets/logo.png";

const Footer = () => {
  return (
    <div
      style={{
        backgroundColor: "#21343F",
      }}
    >
      <footer
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "50px 150px",
        }}
      >
        <div>
          <img src={Logo} alt="logo" width={200} />
          <p
            style={{
              color: "white",
              width: "500px",
              marginTop: "-70px",
            }}
          >
            Thank you for visiting our website. We are committed to providing
            high-quality services and support. If you have any questions or
            feedback, feel free to contact us. Stay connected with us through
            our social media channels for the latest updates.
          </p>
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "10px",
          }}
        >
          <h3
            style={{
              color: "white",
            }}
          >
            Quick Links
          </h3>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "10px",
            }}
          >
            <a href="/" style={{ textDecoration: "none", color: "white" }}>
              Home
            </a>
            <a href="/" style={{ textDecoration: "none", color: "white" }}>
              About
            </a>
            <a href="/" style={{ textDecoration: "none", color: "white" }}>
              Project
            </a>
            <a href="/" style={{ textDecoration: "none", color: "white" }}>
              Skills
            </a>
            <a href="/" style={{ textDecoration: "none", color: "white" }}>
              Contact
            </a>
          </div>
        </div>
      </footer>
      <hr />
      <div
        style={{
          padding: "5px",
        }}
      >
        <p
          style={{
            textAlign: "center",
            color: "white",
          }}
        >
          ©2025 Developed By Msocials.
        </p>
      </div>
    </div>
  );
};

export default Footer;
