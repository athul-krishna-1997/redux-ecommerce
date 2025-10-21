
import React, { useState } from "react";
import { FaEnvelope, FaLock } from "react-icons/fa";

function LoginNew({ onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(false);

  const handleLogin = (e) => {
    e.preventDefault();

    if (!email.endsWith("@gmail.com") || password.trim() === "") {
      alert("Please enter a valid Gmail and password!");
      return;
    }

    onLogin(); 
  };

  return (
    <div 
      className="d-flex justify-content-center align-items-center" 
      style={{ minHeight: '100vh', background: 'linear-gradient(135deg, #667eea, #764ba2)' }}
    >
      <div className="card shadow p-4" style={{ width: '350px', borderRadius: '15px' }}>
        <h2 className="text-center mb-2" style={{ color: '#333' }}>Welcome Back</h2>
        <p className="text-center text-muted mb-4">Login to your account</p>

        <form onSubmit={handleLogin}>
          <div className="mb-3 position-relative">
            <FaEnvelope style={{ position: 'absolute', top: '12px', left: '10px', color: '#667eea' }} />
            <input
              type="email"
              className="form-control ps-5"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="mb-3 position-relative">
            <FaLock style={{ position: 'absolute', top: '12px', left: '10px', color: '#667eea' }} />
            <input
              type="password"
              className="form-control ps-5"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <div className="d-flex justify-content-between align-items-center mb-3">
            <div className="form-check">
              <input 
                type="checkbox" 
                className="form-check-input" 
                id="rememberCheck" 
                checked={remember}
                onChange={(e) => setRemember(e.target.checked)}
              />
              <label className="form-check-label" htmlFor="rememberCheck">
                Remember me
              </label>
            </div>
            <button type="button" className="btn btn-link p-0">Forgot Password?</button>
          </div>

          <button 
            type="submit" 
            className="btn w-100 text-white" 
            style={{ backgroundColor: '#667eea', fontWeight: '600' }}
          >
            Login
          </button>

          <p className="text-center mt-3 text-muted">
            Don't have an account? <button type="button" className="btn btn-link p-0" style={{ color: '#667eea' }}>Sign Up</button>
          </p>
        </form>
      </div>
    </div>
  );
}

export default LoginNew;
