import React from "react";

export default function AboutUs() {
  return (
    <div className="container my-5" style={{ fontFamily: "Arial, sans-serif" }}>
      <h2 className="text-center mb-4 fw-bold">About Us</h2>

      <div className="row align-items-center">
        
        <div className="col-md-6 mb-4 mb-md-0 text-center">
          <img
            src="https://img.freepik.com/free-vector/e-commerce-concept-illustration_114360-2275.jpg"
            alt="About Us"
            className="img-fluid rounded shadow"
            style={{ maxHeight: "350px", objectFit: "cover" }}
          />
        </div>

        
        <div className="col-md-6">
          <p style={{ fontSize: "16px", lineHeight: "1.8", color: "#555" }}>
            Welcome to our demo <strong>e-commerce store</strong>!  
            This project is built as part of an assignment to simulate a real shopping experience.
          </p>
          <p style={{ fontSize: "16px", lineHeight: "1.8", color: "#555" }}>
            We showcase products from{" "}
            <span className="fw-semibold text-primary">FakeStoreAPI</span>, 
            covering categories like <em>electronics, fashion, home,</em> and <em>beauty</em>.
          </p>
          <p style={{ fontSize: "16px", lineHeight: "1.8", color: "#555" }}>
            Our goal is to provide a realistic environment where developers
            can practice building full-fledged online shopping apps.
          </p>
        </div>
      </div>
    </div>
  );
}
