import React from "react";
import { assets } from "../../assets/assets";
import "./Navbar.css";

const Navbar = () => {
  return (
    <nav className="navbar navbar-expand-lg bg-white shadow-sm px-3 py-3">
      <div className="container-fluid">
        <img src={assets.logo} width="70" className="logo "></img>

        {/* Mobile Menu Button */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarMenu"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Menu */}
        <div className="collapse navbar-collapse" id="navbarMenu">
          <ul className="navbar-nav mx-auto gap-lg-3">
            <li className="nav-item">
              <a className="nav-link" href="/">
                Home
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="/products">
                All Products
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="/men">
                Men
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="/women">
                Women
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="/electronics">
                Electronics
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="/accessories">
                Accessories
              </a>
            </li>
          </ul>

          <div className="d-flex align-items-center gap-3">
            <img src={assets.searchicon} width="23" alt="Search" />
            <img src={assets.wishlist} width="23" alt="Wishlist" />
            <img src={assets.carticon} width="23" alt="Cart" />
            <img src={assets.profile} width="23" alt="Profile" />
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
