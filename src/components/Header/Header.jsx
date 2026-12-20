import React from "react";
import { assets } from "../../assets/assets";
import "./Header.css";

const Header = () => {
  return (
    <div className="header">
      <img src={assets.bg}></img>
      <div className="header-content">
        <h1>Discover Your Style</h1>

        <p>
          Explore the latest fashion trends and find your perfect style with
          ShopForge.
        </p>

        <button className="btn btn-danger rounded-pill px-4 py-2">
          Shop Now
        </button>
      </div>
    </div>
  );
};

export default Header;
