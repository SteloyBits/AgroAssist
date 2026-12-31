"use client";

import { useState } from "react";
import Link from "next/link";
import AuthLayout from "../components/AuthLayout";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [forgotNotice, setForgotNotice] = useState(false);
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();
    setError("");
    setForgotNotice(false);

    if (!email.trim() || !email.includes("@")) {
      setError("Please enter a valid email address.");
      return;
    }
    if (password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }

    setSubmitted(true);
  };

  return (
    <AuthLayout
      eyebrow="WELCOME BACK"
      title="Log in to AgroAssist"
      subtitle="Continue to your agricultural advisory workspace, saved crop diagnoses, and verified research archive."
      visualImage="/images/disc-advisory.jpg"
      visualAlt="Twilight botanical research conservatory with specimens and brass magnifying glass"
      visualCaptionTitle="Return to calm, research-backed field guidance."
      visualCaptionBody="Pick up your tomato leaf diagnoses, seasonal planting calendars, and saved agricultural manuals—anytime you need them."
      switchPrompt="New to AgroAssist?"
      switchLabel="Sign up"
      switchHref="/signup"
    >
      {!submitted ? (
        <form className="auth-form" onSubmit={handleSubmit} noValidate>
          <div className="auth-field">
            <label htmlFor="login-email" className="auth-label">
              Email address
            </label>
            <input
              id="login-email"
              className="auth-input"
              type="email"
              name="email"
              autoComplete="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="auth-field">
            <div className="auth-label-row">
              <label htmlFor="login-password" className="auth-label">
                Password
              </label>
              <button
                type="button"
                className="auth-inline-link"
                onClick={() => setForgotNotice((prev) => !prev)}
              >
                Forgot password?
              </button>
            </div>
            <div className="auth-password-wrap">
              <input
                id="login-password"
                className="auth-input auth-input-pw"
                type={showPassword ? "text" : "password"}
                name="password"
                autoComplete="current-password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <button
                type="button"
                className="auth-pw-toggle"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>
          </div>

          <label className="auth-checkbox-row">
            <input
              type="checkbox"
              checked={remember}
              onChange={(e) => setRemember(e.target.checked)}
            />
            <span>Keep me signed in on this device</span>
          </label>

          {forgotNotice && (
            <div className="auth-notice" role="status">
              Password reset emails are handled once the FastAPI authentication
              backend is connected. You can create a fresh account via{" "}
              <Link href="/signup" className="auth-switch-link">
                Sign up
              </Link>
              .
            </div>
          )}

          {error && (
            <div className="auth-error" role="alert">
              {error}
            </div>
          )}

          <button type="submit" className="auth-submit-btn">
            <span>Log in</span>
            <span aria-hidden="true">→</span>
          </button>
        </form>
      ) : (
        <div className="auth-success" role="status">
          <span className="auth-success-badge">READY</span>
          <h2 className="auth-success-title">Signed in as {email}</h2>
          <p className="auth-success-body">
            Your AgroAssist front-end session is ready. Connect the FastAPI auth
            endpoint to persist tokens and saved diagnoses.
          </p>
          <Link href="/" className="auth-submit-btn" style={{ textDecoration: "none" }}>
            <span>Return to AgroAssist</span>
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      )}
    </AuthLayout>
  );
}
