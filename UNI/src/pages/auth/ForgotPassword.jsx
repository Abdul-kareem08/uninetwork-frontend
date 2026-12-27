
import React, { useState } from 'react';
import './ForgotPassword.css';

function ForgotPassword({ onLogin }) {

  const [email, setEmail] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();

    alert('Password reset link has been requested for: ' + email);

    console.log('Reset email:', email);
  };

  return (
    <div className="forgot-page">

      <div className="forgot-container">

        {/* LOGO */}
        <div className="text-center mb-4">

          <h2 className="forgot-logo">
            UNI <span>NETWORK</span>
          </h2>

        </div>

        {/* FORGOT PASSWORD CARD */}
        <div className="card border-0 shadow-sm">

          <div className="card-body p-4 p-md-5 text-center">

            <div className="forgot-icon mb-3">
              <i className="bi bi-lock"></i>
            </div>

            <h3 className="fw-bold mb-2">
              Forgot Password?
            </h3>

            <p className="text-muted mb-4">
              Don't worry! Enter your registered email address
              and we will help you reset your password.
            </p>

            <form onSubmit={handleSubmit}>

              <div className="text-start mb-4">

                <label className="form-label fw-semibold">
                  Email Address
                </label>

                <input
                  type="email"
                  className="form-control form-control-lg"
                  placeholder="Enter your registered email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />

              </div>

              <button
                type="submit"
                className="btn btn-primary btn-lg w-100"
              >
                Send Reset Link
              </button>

            </form>

            <div className="mt-4">

              <a
                href="#"
                className="back-login"
                onClick={(e) => {
                  e.preventDefault();
                  onLogin();
                }}
              >
                <i className="bi bi-arrow-left me-2"></i>
                Back to Login
              </a>

            </div>

          </div>
        </div>

        <p className="text-center text-muted small mt-4">
          © 2026 UNI NETWORK. All rights reserved.
        </p>

      </div>
    </div>
  );
}

export default ForgotPassword;
