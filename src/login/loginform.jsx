import React from "react";
import "./loginform.css";
import { useLoginActions } from "./loginaction";
import { GraduationCap, User, Lock, Eye, EyeOff, ArrowRight } from "lucide-react";

export default function LoginForm({ onForgotPassword }) {
  const {
    userId,
    password,
    showPassword,
    rememberMe,
    userIdError,
    passwordError,
    setUserId,
    setPassword,
    setRememberMe,
    togglePasswordVisibility,
    handleSubmit,
  } = useLoginActions();

  return (
    <div className="login-page">
      <div className="login-card">
        <div className="login-logo">
          <GraduationCap size={28} color="#ffffff" />
        </div>

        <h1 className="login-title">
          <span className="login-title-accent">IIS</span> Education ERP
        </h1>
        <h2 className="login-subtitle">Welcome Back</h2>
        <p className="login-description">Sign in to continue to your workspace.</p>

        <form onSubmit={handleSubmit} className="login-form">
          <div className="field-wrapper">
            <div className="input-group">
              <User size={18} className="input-icon" />
              <input
                type="text"
                placeholder="Enter your User ID or Email"
                value={userId}
                onChange={(e) => setUserId(e.target.value)}
              />
            </div>
            {userIdError && <p className="field-error">{userIdError}</p>}
          </div>

          <div className="field-wrapper">
            <div className="input-group">
              <Lock size={18} className="input-icon" />
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              <span className="toggle-icon" onClick={togglePasswordVisibility}>
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </span>
            </div>
            {passwordError && <p className="field-error">{passwordError}</p>}
          </div>

          <div className="login-row">
            <label className="remember-me">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
              />
              Remember Me
            </label>
            <button type="button" className="forgot-link" onClick={onForgotPassword}>
              Forgot Password?
            </button>
          </div>

          <button type="submit" className="sign-in-btn">
            Sign In <ArrowRight size={16} />
          </button>
        </form>

        <p className="help-text">
          Need help? <a href="#contact">Contact Administrator</a>
        </p>
      </div>
    </div>
  );
}