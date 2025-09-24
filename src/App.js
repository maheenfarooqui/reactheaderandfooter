import "./App.css";
import Header from "./components/Header";
import Button from "./components/Button";
import Card from "./components/Card";
import Form from "./components/Form";
import Footer from "./components/Footer";

function App() {
  return (
    <div>
      <Header />
      <div>
        <p
          style={{
            color: "black",
            fontWeight: "bold",
            margin: "150px 0px -20px 140px",
          }}
        >
          Hello Welcome To
        </p>
        <h1
          style={{
            color: "#00BCD4",
            fontWeight: "bold",
            fontSize: "70px",
            margin: "0px 0px 0px 130px",
          }}
        >
          Msocials.
        </h1>
        <p style={{ width: "400px", margin: "0px 0px 0px 130px" }}>
          Welcome to our website – where innovation meets excellence. Discover
          our services, explore new ideas, and let's build something amazing
          together.
        </p>
      </div>
      <Button />
      <div>
        <h1
          style={{
            color: "#21343F",
            fontWeight: "bold",
            fontSize: "40px",
            textAlign: "center",
            marginTop: "40px",
          }}
        >
          Our Services
        </h1>
      </div>
      <Card />
      <div>
        <h1
          style={{
            color: "#21343F",
            fontWeight: "bold",
            fontSize: "40px",
            textAlign: "center",
            marginTop: "40px",
          }}
        >
          Get In Touch
        </h1>
      </div>
      <Form />
      <Footer />
    </div>
  );
}

export default App;
