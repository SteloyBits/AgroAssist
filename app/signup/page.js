"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import AuthLayout from "../components/AuthLayout";

const ROLES = [
  "Farmer",
  "Agricultural Student",
  "Farm Manager",
  "Extension Worker",
];

const NIGERIAN_STATES = [
  "Ogun State",
  "Lagos State",
  "Oyo State",
  "Osun State",
  "Ondo State",
  "Kano State",
  "Kaduna State",
  "Benue State",
  "Abuja (FCT)",
  "Enugu State",
  "Rivers State",
  "Other State",
];

function getPasswordStrength(pw) {
  let score = 0;
  if (pw.length >= 8) score += 1;
  if (/[A-Z]/.test(pw)) score += 1;
  if (/[0-9]/.test(pw)) score += 1;
  if (/[^A-Za-z0-9]/.test(pw)) score += 1;
  const labels = ["", "Weak", "Fair", "Good", "Strong"];
  return { score, label: labels[score] || "" };
}

export default function SignupPage() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("Farmer");
  const [region, setRegion] = useState("Ogun State");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [agreed, setAgreed] = useState(false);
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const strength = useMemo(() => getPasswordStrength(password), [password]);

  const handleSubmit = (event) => {
    event.preventDefault();
    setError("");

    if (fullName.trim().length < 2) {
      setError("Please enter your full name.");
      return;
    }
    if (!email.trim() || !email.includes("@")) {
      setError("Please enter a valid email address.");
      return;
    }
    if (password.length < 8) {
      setError("Password must be at least 8 characters long.");
      return;
    }
    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }
    if (!agreed) {
      setError("Please accept the AgroAssist terms to create your account.");
      return;
    }

    setSubmitted(true);
  };

  return (
    <AuthLayout
      eyebrow="JOIN THE ARCHIVE"
      title="Create your account"
      subtitle="Get instant first-point agricultural advisory tailored to your role, crop cycles, and region."
      visualImage="/images/disc-almanac.jpg"
      visualAlt="Heirloom tomatoes, dark fertile soil, and seedlings illuminated by morning light"
      visualCaptionTitle="First-point guidance when the field can’t wait."
      visualCaptionBody="Whether you notice yellowing tomato leaves in Ogun State or study crop health in the classroom, AgroAssist keeps verified answers close."
      switchPrompt="Already have an account?"
      switchLabel="Log in"
      switchHref="/login"
    >
      {!submitted ? (
        <form className="auth-form" onSubmit={handleSubmit} noValidate>
          <div className="auth-field">
            <label htmlFor="signup-name" className="auth-label">
              Full name
            </label>
            <input
              id="signup-name"
              className="auth-input"
              type="text"
              name="fullName"
              autoComplete="name"
              placeholder="e.g., Adebayo Ogunleye"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              required
            />
          </div>

          <div className="auth-field">
            <label htmlFor="signup-email" className="auth-label">
              Email address
            </label>
            <input
              id="signup-email"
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
            <span className="auth-label">Your role</span>
            <div className="auth-role-grid" role="group" aria-label="Select your role">
              {ROLES.map((item) => (
                <button
                  key={item}
                  type="button"
                  className={`auth-role-btn ${role === item ? "is-active" : ""}`}
                  onClick={() => setRole(item)}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          <div className="auth-field">
            <label htmlFor="signup-state" className="auth-label">
              Location (State)
            </label>
            <select
              id="signup-state"
              className="auth-input"
              value={region}
              onChange={(e) => setRegion(e.target.value)}
            >
              {NIGERIAN_STATES.map((st) => (
                <option key={st} value={st}>
                  {st}
                </option>
              ))}
            </select>
          </div>

          <div className="auth-field">
            <label htmlFor="signup-password" className="auth-label">
              Password
            </label>
            <div className="auth-password-wrap">
              <input
                id="signup-password"
                className="auth-input auth-input-pw"
                type={showPassword ? "text" : "password"}
                name="password"
                autoComplete="new-password"
                placeholder="At least 8 characters"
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
            {password && (
              <div className="auth-strength">
                <div className="auth-strength-bars" aria-hidden="true">
                  {[1, 2, 3, 4].map((lvl) => (
                    <span
                      key={lvl}
                      className={`auth-strength-bar ${
                        strength.score >= lvl ? `level-${strength.score}` : ""
                      }`}
                    />
                  ))}
                </div>
                <span className="auth-strength-label">{strength.label}</span>
              </div>
            )}
          </div>

          <div className="auth-field">
            <label htmlFor="signup-confirm" className="auth-label">
              Confirm password
            </label>
            <input
              id="signup-confirm"
              className="auth-input"
              type={showPassword ? "text" : "password"}
              name="confirmPassword"
              autoComplete="new-password"
              placeholder="Re-enter password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
            />
          </div>

          <label className="auth-checkbox-row">
            <input
              type="checkbox"
              checked={agreed}
              onChange={(e) => setAgreed(e.target.checked)}
            />
            <span>
              I agree to AgroAssist’s advisory disclaimer and privacy terms.
            </span>
          </label>

          {error && (
            <div className="auth-error" role="alert">
              {error}
            </div>
          )}

          <button type="submit" className="auth-submit-btn">
            <span>Create account</span>
            <span aria-hidden="true">→</span>
          </button>
        </form>
      ) : (
        <div className="auth-success" role="status">
          <span className="auth-success-badge">ACCOUNT CREATED</span>
          <h2 className="auth-success-title">Welcome, {fullName}</h2>
          <p className="auth-success-body">
            Profile configured as <strong>{role}</strong> in{" "}
            <strong>{region}</strong> ({email}). Connect your FastAPI backend
            endpoint to persist accounts.
          </p>
          <div className="auth-success-actions">
            <Link href="/login" className="auth-submit-btn" style={{ textDecoration: "none" }}>
              <span>Go to Log in</span>
              <span aria-hidden="true">→</span>
            </Link>
            <Link href="/" className="auth-secondary-link">
              Return to AgroAssist
            </Link>
          </div>
        </div>
      )}
    </AuthLayout>
  );
}
