import React, { useState } from "react";
import "./loginform.css";
import { GraduationCap, Mail, ArrowRight } from "lucide-react";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!email) {
      alert("Please enter your email.");
      return;
    }

    console.log("Password reset requested for:", email);

    setSubmitted(true);
  };

  return (
    <div className="login-page">
      <div className="login-card">
        {/* Logo */}
        <div className="login-logo">
          <GraduationCap size={28} color="#ffffff" />
        </div>

        {/* Title */}
        <h1 className="login-title">
          <span className="login-title-accent">IIS</span> Education ERP
        </h1>
        <h2 className="login-subtitle">Forgot Password</h2>
        <p className="login-description">
          Enter your email to receive a password reset link.
        </p>

        {submitted ? (
          <p className="login-description">
            If an account exists for <strong>{email}</strong>, a reset link has been sent.
          </p>
        ) : (
          <form onSubmit={handleSubmit} className="login-form">
            <div className="input-group">
              <Mail size={18} className="input-icon" />
              <input
                type="email"
                placeholder="Enter your registered email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <button type="submit" className="sign-in-btn">
              Send Reset Link <ArrowRight size={16} />
            </button>
          </form>
        )}

        <p className="help-text">
          Remembered your password? <a href="/login">Back to Sign In</a>
        </p>
      </div>
    </div>
  );
}