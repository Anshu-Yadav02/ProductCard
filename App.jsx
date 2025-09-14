import React from "react";
import ProductCard from "./ProductCard";

const App = () => {
  return (
    <div style={{
      border: "2px solid black",
      padding: "20px",
      textAlign: "center",
      maxWidth: "800px",
      margin: "40px auto"
    }}>
      <h2 style={{ fontWeight: "bold", marginBottom: "20px" }}>Products List</h2>
      <div style={{ display: "flex", justifyContent: "center" }}>
        <ProductCard name="Wireless Mouse" price={25.99} inStock={true} />
        <ProductCard name="Keyboard" price={45.5} inStock={false} />
        <ProductCard name="Monitor" price={199.99} inStock={true} />
      </div>
    </div>
  );
};

export default App;
