import React from 'react';
export default function ContactUs() {
  return (
    <div className="container my-4">
      <h2>Contact Us</h2>
      <p>Email: demo@eshop.com | Phone: +91 99999 99999</p>
      <form>
        <div className="mb-2">
          <label className="form-label">Name</label>
          <input className="form-control" />
        </div>
        <div className="mb-2">
          <label className="form-label">Message</label>
          <textarea className="form-control" rows="4"></textarea>
        </div>
        <button className="btn btn-primary">Send</button>
      </form>
    </div>
  );
}
