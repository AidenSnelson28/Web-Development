import React from "react";
import logo from "./logo.svg";
import "./App.css";
import Image from "./Image"; // Import the custom Image component

function App() {
  return (
    <div className="app-background">
      {}
      <div style={{ textAlign: "center" }}>
        <h1>Dragon Ball-Z Characters</h1>
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "20px",
            flexWrap: "wrap",
          }}
        >
          {/* Now use your Image component, passing image paths as src */}
          <Image src={require("./images/goku2.jpg")} alt="Goku" width="150px" />
          <Image
            src={require("./images/vegeta3.jpg")}
            alt="Vegeta"
            width="150px"
          />
          <Image
            src={require("./images/piccolo2.jpg")}
            alt="Piccolo"
            width="150px"
          />
          <Image
            src={require("./images/frieza2.jpg")}
            alt="Frieza"
            width="150px"
          />
        </div>
      </div>
    </div>
  );
}

export default App;
