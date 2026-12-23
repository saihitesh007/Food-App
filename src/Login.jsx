import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import "./Login.css";

function Login() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [authError, setAuthError] = useState("");

  let loginLogics = (userdata) => {
    setAuthError("");
    let registerdUsers = JSON.parse(localStorage.getItem("users")) || [];

    let userFound = registerdUsers.find(
      (user) =>
        user.email === userdata.UserEmail && user.password === userdata.password
    );

    if (userFound) {
      alert("Login successful!");
      localStorage.setItem("LoggedInUser", JSON.stringify(userFound));
      navigate("/home");
      reset();
      window.location.reload();
    } else {
      setAuthError("Invalid email or password. Please try again.");
    }
  };

  return (
    <section className="login-page">
      <div className="login-shell">
        <aside className="login-visual-panel">
          <div className="login-brand-badge">
            <span aria-hidden="true">✦</span>
            <span>Saffron &amp; Ember</span>
          </div>

          <div className="login-visual-copy">
            <h2>
              Welcome back to the <em>table.</em>
            </h2>
            <p>
              Sign in to pick up your order, revisit your favorite wood-fired
              dishes, and breeze through checkout.
            </p>
          </div>

          <ul className="login-highlights">
            <li>
              <span className="login-highlight-icon" aria-hidden="true">🔥</span>
              <span>Freshly plated to order in 20–30 minutes</span>
            </li>
            <li>
              <span className="login-highlight-icon" aria-hidden="true">🌿</span>
              <span>Curated pure veg &amp; charcoal grill menus</span>
            </li>
            <li>
              <span className="login-highlight-icon" aria-hidden="true">⚡</span>
              <span>Saved guest details &amp; instant UPI checkout</span>
            </li>
          </ul>
        </aside>

        <div className="login-form-panel">
          <div className="login-form-header">
            <span className="section-kicker">GUEST SIGN IN</span>
            <h1>Login to Your Account</h1>
            <p>Enter your registered email and password to continue.</p>
          </div>

          {authError && (
            <div className="login-error-banner" role="alert">
              <span aria-hidden="true">!</span>
              <span>{authError}</span>
            </div>
          )}

          <form
            className="login-form"
            onSubmit={handleSubmit(loginLogics)}
            noValidate
          >
            <div className="login-field">
              <label htmlFor="login-email">Email Address</label>
              <input
                id="login-email"
                type="email"
                autoComplete="email"
                placeholder="Enter your email"
                className={errors.UserEmail ? "is-invalid" : ""}
                {...register("UserEmail", {
                  required: "Please enter your email address.",
                })}
              />
              {errors.UserEmail && (
                <span className="login-field-error">
                  {errors.UserEmail.message}
                </span>
              )}
            </div>

            <div className="login-field">
              <label htmlFor="login-password">Password</label>
              <div className="login-input-wrap">
                <input
                  id="login-password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  placeholder="Enter your password"
                  className={errors.password ? "is-invalid" : ""}
                  {...register("password", {
                    required: "Please enter your password.",
                  })}
                />
                <button
                  type="button"
                  className="login-password-toggle"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? (
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94" />
                      <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19" />
                      <line x1="1" y1="1" x2="23" y2="23" />
                      <path d="M14.12 14.12a3 3 0 1 1-4.24-4.24" />
                    </svg>
                  ) : (
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                      <circle cx="12" cy="12" r="3" />
                    </svg>
                  )}
                </button>
              </div>
              {errors.password && (
                <span className="login-field-error">
                  {errors.password.message}
                </span>
              )}
            </div>

            <button type="submit" className="login-submit-btn">
              Login
            </button>
          </form>

          <div className="login-divider">
            <span>or</span>
          </div>

          <p className="login-switch-prompt">
            New to Saffron &amp; Ember?
            <Link to="/signup" className="login-switch-link">
              Sign Up Here
            </Link>
          </p>

          <p className="login-footnote">
            Crafted fresh daily · Saffron &amp; Ember Kitchen &amp; Fine Dining
          </p>
        </div>
      </div>
    </section>
  );
}

export default Login;
