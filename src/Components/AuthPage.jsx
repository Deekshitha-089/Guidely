import { useState } from "react";
import "../styles/AuthPage.css";

export default function AuthPage() {
  const [mode, setMode] = useState("login");

  return (
    <div className="auth-container">

      {/* LEFT SIDE */}
      <div className="auth-left">
        <div className="auth-overlay">
          <div className="auth-left-content">
            <h1>Guiding students from ideas to confident presentations</h1>

            <ul>
              <li>✨ Buy ready-made & custom student projects</li>
              <li>✨ Notes & presentation-ready PPTs</li>
              <li>✨ Tutors & live guidance sessions</li>
            </ul>
          </div>
        </div>
      </div>

      {/* RIGHT SIDE */}
      <div className="auth-right">
        <div className="auth-card-modern">

          <h2 className="auth-title">Student Project Marketplace</h2>
          <p className="auth-subtitle">Join the community today.</p>

          {/* TABS */}
          <div className="auth-tabs-modern">
            <button
              className={mode === "login" ? "active" : ""}
              onClick={() => setMode("login")}
            >
              Login
            </button>
            <button
              className={mode === "register" ? "active" : ""}
              onClick={() => setMode("register")}
            >
              Register
            </button>
          </div>

          {/* LOGIN FORM */}
          {mode === "login" && (
            <form className="auth-form-modern">
              <label>Email</label>
              <input type="email" placeholder="student@example.com" />

              <label>Password</label>
              <input type="password" placeholder="••••••••" />

              <button className="primary-btn-modern">Login</button>

              <div className="divider-line">
                  <span>OR CONTINUE WITH</span>
              </div>


              <button type="button" className="google-btn-modern">
                <img
                  src="https://ideastudios.de/wp-content/uploads/2024/09/Google__G__logo.svg.png"
                  alt="Google"
                />
                Google
              </button>
            </form>
          )}

          {/* REGISTER FORM */}
          {mode === "register" && (
            <form className="auth-form-modern">
              <label>Full Name</label>
              <input type="text" placeholder="Your full name" />

              <label>Email</label>
              <input type="email" placeholder="student@example.com" />

              <label>Password</label>
              <input type="password" placeholder="Create password" />

              <label>Confirm Password</label>
              <input type="password" placeholder="Confirm password" />

              <button className="primary-btn-modern">Register</button>
                <div className="divider-line">
                  <span>OR CONTINUE WITH</span>
                </div>

              <button type="button" className="google-btn-modern">
                <img
                  src="https://ideastudios.de/wp-content/uploads/2024/09/Google__G__logo.svg.png"
                  alt="Google"
                />
                Google
              </button>
            </form>
          )}

        </div>
      </div>

    </div>
  );
}
