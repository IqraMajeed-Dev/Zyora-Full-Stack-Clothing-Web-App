import React from "react";
import { Link } from "react-router-dom";


const Home = () => {
  return (
    <div className="home">
      <h1>Welcome to Bareeze Clothing</h1>
      <p>Your destination for premium clothing.</p>
      <Link to="/products" className="shop-now-button">Shop Now</Link>
    </div>
  );
};

export default Home;
