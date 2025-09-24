import React from "react";

const Form = () => {
  return (
    <div
      style={{
        marginTop: "50px",
        backgroundColor: "#B2EBF2",
        borderRadius: "10px",
        boxShadow: "0 4px 15px rgba(0, 0, 0, 0.1)",
        display: "flex,",
        alignItems: "center",
        justifyContent: "center",
        width: "100%",
      }}
    >
      <form
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: "25px",
          padding: "50px 30px",
        }}
      ><div>
        <h1
          style={{
            color: "#21343F",
            fontWeight: "bold",
            fontSize: "40px",
            textAlign: "center",
          }}
        >
          Get In Touch
        </h1>
      </div>
        <input
          type="text"
          name="name"
          id="name"
          required
          placeholder="Enter your full name*"
          style={{
            width: "350px",
            height: "40px",
            border: "none",
            borderRadius: "10px",
            backgroundColor: "white",
            paddingLeft: "20px",
            fontSize: "16px",
          }}
        />

        <input
          type="number"
          name="number"
          id="number"
          required
          placeholder="Enter your phone number*"
          style={{
            width: "350px",
            height: "40px",
            border: "none",
            borderRadius: "10px",
            backgroundColor: "white",
            paddingLeft: "20px",
            fontSize: "16px",
          }}
        />

        <input
          type="email"
          name="email"
          id="email"
          required
          placeholder="Enter your email*"
          style={{
            width: "350px",
            height: "40px",
            border: "none",
            borderRadius: "10px",
            backgroundColor: "white",
            paddingLeft: "20px",
            fontSize: "16px",
          }}
        />

        <textarea
          name="message"
          id="message"
          placeholder="Type your message"
          style={{
            height: "200px",
            border: "none",
            borderRadius: "10px",
            backgroundColor: "white",
            paddingLeft: "20px",
            fontSize: "16px",
             width: "350px",
          }}
        ></textarea>

        <button
          type="submit"
          style={{
            backgroundColor: "#00BCD4",
            color: "white",
            fontWeight: "bold",
            fontSize: "18px",
            borderRadius: "10px",
            marginTop: "40px",
            border: "none",
            outline: "none",
            width: "350px",
            height: "40px",
          }}
        >
          Request a Quote
        </button>
      </form>
    </div>
  );
};

export default Form;
