import React from "react";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="bg-dark text-white pt-5 pb-3 mt-5">
      <div className="container">
        <div className="row g-4">
          {/* Company */}
          <div className="col-lg-3 col-md-6">
            <h3 className="text-primary fw-bold">SHOPFORGE</h3>
            <p className="text-secondary">
              Discover Your Style. Shop Your Way.
            </p>
          </div>

          {/* Quick Links */}
          <div className="col-lg-3 col-md-6">
            <h5 className="fw-bold mb-3">Quick Links</h5>
            <p>Home</p>
            <p>All Products</p>
            <p>About Us</p>
            <p>Contact Us</p>
          </div>

          {/* Customer Service */}
          <div className="col-lg-3 col-md-6">
            <h5 className="fw-bold mb-3">Customer Service</h5>
            <p>My Account</p>
            <p>My Orders</p>
            <p>Returns</p>
            <p>FAQs</p>
          </div>

          {/* Contact */}
          <div className="col-lg-3 col-md-6">
            <h5 className="fw-bold mb-3">Contact Us</h5>
            <p>Email: support@shopforge.com</p>
            <p>Phone: +91 12345678</p>
            <p>Mumbai, India</p>
          </div>
        </div>

        <hr className="border-secondary mt-4" />

        <p className="text-center text-secondary mb-0">
          © 2026 ShopForge. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
