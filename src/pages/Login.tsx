
import { useState } from "react";
import "./Login.css";

import loginBackground from "../assets/images/login-background.jpeg";
import logo from "../assets/images/logo.svg";

function Login() {
  const [loginId, setLoginId] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(false);

  const [isLoading, setIsLoading] = useState(false);
  const [loginMessage, setLoginMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (isLoading) return;

    // Check empty fields
    if (!loginId.trim() || !password.trim()) {
      setLoginMessage("Please enter your Email / Student ID and Password.");
      return;
    }

    setIsLoading(true);
    setLoginMessage("Logging in...");

    try {
      // Temporary loading simulation.
      // This will be replaced with the Backend API request.
      await new Promise((resolve) => setTimeout(resolve, 700));

      setLoginMessage(
        "Login interface is ready. Please connect the Backend to authenticate your account."
      );
    } catch {
      setLoginMessage("Something went wrong. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="login-page">
      <div
        className="login-stage"
        style={{ backgroundImage: `url(${loginBackground})` }}
      >
        {/* Logo */}
        <img src={logo} alt="Smart School" className="login-logo" />

        {/* Login Card */}
        <div className="login-card">
          {/* Sparkle */}
          <svg
            className="login-sparkle"
            viewBox="0 0 30 32"
            fill="none"
            strokeWidth="4.2"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <path d="M5.2 9.8 L6.8 4.2" stroke="#F8D98B" />
            <path d="M12.2 17.8 L22 9" stroke="#F2B233" />
            <path d="M15.2 26 L24.5 26" stroke="#F2B233" />
          </svg>

          <h1 className="login-title">Login to Your Account</h1>

          <p className="login-subtitle">
            Enter your details to access your classes and learning resources.
          </p>

          <form className="login-form" onSubmit={handleSubmit}>
            {/* Email / Student ID */}
            <label
              htmlFor="login-id"
              className="login-label login-label--email"
            >
              <svg
                className="login-label-icon login-label-icon--email"
                viewBox="0 0 26 20"
                aria-hidden="true"
              >
                <rect width="26" height="20" rx="3" fill="#1769B2" />
                <path
                  d="M2 5 L13 13 L24 5"
                  fill="none"
                  stroke="#fff"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span>Email / Student ID</span>
            </label>

            <input
              id="login-id"
              className="login-input"
              type="text"
              placeholder="Enter your email or student ID"
              value={loginId}
              onChange={(e) => {
                setLoginId(e.target.value);
                setLoginMessage("");
              }}
              autoComplete="username"
              required
            />

            {/* Password */}
            <label
              htmlFor="login-password"
              className="login-label login-label--password"
            >
              <svg
                className="login-label-icon login-label-icon--password"
                viewBox="0 0 22 26"
                aria-hidden="true"
              >
                <path
                  d="M6 10 V7 a5 5 0 0 1 10 0 V10"
                  fill="none"
                  stroke="#1769B2"
                  strokeWidth="3"
                />
                <rect y="10" width="22" height="16" rx="3" fill="#1769B2" />
                <circle cx="11" cy="17" r="2" fill="#fff" />
                <path d="M11 17 V21" stroke="#fff" strokeWidth="2" />
              </svg>
              <span>Password</span>
            </label>

            <div className="login-password-wrap">
              <input
                id="login-password"
                className="login-input login-input--password"
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  setLoginMessage("");
                }}
                autoComplete="current-password"
                required
              />

              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowPassword((v) => !v)}
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                <svg
                  viewBox="0 0 22 22"
                  fill="none"
                  stroke="#6B7280"
                  strokeWidth="1.65"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M2 11 C5 5.5 17 5.5 20 11 C17 16.5 5 16.5 2 11 Z" />
                  <circle cx="11" cy="11" r="3" />
                  {!showPassword && (
                    <path d="M3.5 3.5 L18.5 18.5" />
                  )}
                </svg>
              </button>
            </div>

            {/* Remember / Forgot */}
            <div className="login-options">
              <label className="login-remember">
                <input
                  type="checkbox"
                  className="login-checkbox"
                  checked={remember}
                  onChange={(e) => setRemember(e.target.checked)}
                />
                <span>Remember Me</span>
              </label>

              <a href="/forgot-password" className="login-forgot">
                Forgot Password?
              </a>
            </div>

            {/* Login Button */}
            <button
              type="submit"
              className="login-button"
              disabled={isLoading}
            >
              <span>{isLoading ? "Logging in..." : "Login"}</span>

              {!isLoading && (
                <svg
                  viewBox="0 0 24 24"
                  className="login-button-arrow"
                  fill="none"
                  stroke="#fff"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M4 12 H20" />
                  <path d="M13 5 L20 12 L13 19" />
                </svg>
              )}
            </button>

            {/* Login Status Message */}
            {loginMessage && (
              <p className="login-message" role="status" aria-live="polite">
                {loginMessage}
              </p>
            )}

            {/* Sign Up */}
            <p className="login-signup">
              <span>Don't have an account?</span>
              <a href="/signup">Sign Up</a>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Login;
