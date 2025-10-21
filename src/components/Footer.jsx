import React from "react";
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedin } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-dark text-light pt-5 pb-3 mt-4" style={{ fontFamily: "Arial, sans-serif" }}>
      <div className="container">
        <div className="row text-center text-md-start">
          
          <div className="col-md-3 mb-4">
            <h5 className="fw-bold mb-3">E-Shop</h5>
            <p style={{ fontSize: "14px", lineHeight: "1.6" }}>
              Your trusted online shopping destination for electronics, fashion,
              home essentials, and more.
            </p>
          </div>

          
          <div className="col-md-3 mb-4">
            <h6 className="fw-bold mb-3">Quick Links</h6>
            <ul className="list-unstyled">
              <li><a href="/" className="text-light text-decoration-none">Home</a></li>
              <li><a href="/about" className="text-light text-decoration-none">About Us</a></li>
              <li><a href="/products" className="text-light text-decoration-none">Products</a></li>
              <li><a href="/contact" className="text-light text-decoration-none">Contact</a></li>
            </ul>
          </div>

          
          <div className="col-md-3 mb-4">
            <h6 className="fw-bold mb-3">Customer Service</h6>
            <ul className="list-unstyled">
              <li><a href="/" className="text-light text-decoration-none">Help Center</a></li>
              <li><a href="/" className="text-light text-decoration-none">Returns</a></li>
              <li><a href="/" className="text-light text-decoration-none">Track Order</a></li>
              <li><a href="/" className="text-light text-decoration-none">FAQs</a></li>
            </ul>
          </div>

          
          <div className="col-md-3 mb-4">
            <h6 className="fw-bold mb-3">Follow Us</h6>
            <div className="d-flex justify-content-center justify-content-md-start gap-3">
              <a href="https://facebook.com" className="text-light fs-5"><FaFacebookF /></a>
              <a href="https://twitter.com" className="text-light fs-5"><FaTwitter /></a>
              <a href="https://instagram.com" className="text-light fs-5"><FaInstagram /></a>
              <a href="https://linkedin.com" className="text-light fs-5"><FaLinkedin /></a>
            </div>
          </div>
        </div>


        <hr className="border-light" />
        <div className="text-center">
          <small>© {new Date().getFullYear()} E-Shop. All rights reserved.</small>
        </div>
      </div>
    </footer>
  );
}
