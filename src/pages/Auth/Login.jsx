import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import logo from "../../assets/logo1.png";
import {
  EnvelopeSimple,
  LockKey,
  GoogleLogo,
  GithubLogo,
  CheckCircle,
  Sparkle,
  Wrench,
  Truck,
  Flower,
} from "phosphor-react";

import { signInWithPopup, signInWithEmailAndPassword } from "firebase/auth";
import { auth, googleProvider, githubProvider } from "../../firebase/firebase";

import "../../index.css";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("User"); // "User" or "Helper"
  const navigate = useNavigate();

  /* ================= EMAIL LOGIN ================= */
  const handleLogin = async (e) => {
    e.preventDefault();
    if (email && password) {
      try {
        const result = await signInWithEmailAndPassword(auth, email, password);
        const user = result.user;
        localStorage.setItem(
          "user",
          JSON.stringify({
            name: user.displayName || email.split('@')[0],
            email: user.email,
            photo: user.photoURL || "",
            role,
          })
        );
        navigate("/dashboard");
      } catch (error) {
        console.error("Login Error:", error);
        alert("Invalid email or password. Please try again.");
      }
    }
  };

  /* ================= GOOGLE LOGIN ================= */
  const handleGoogleLogin = async () => {
    try {
      const result = await signInWithPopup(auth, googleProvider);
      const user = result.user;

      localStorage.setItem(
        "user",
        JSON.stringify({
          name: user.displayName,
          email: user.email,
          photo: "",
          role
        })
      );

      navigate("/dashboard");
    } catch (error) {
      console.error("Google Login Error:", error);
      alert("Google Login Failed");
    }
  };

  /* ================= GITHUB LOGIN ================= */
  const handleGithubLogin = async () => {
    try {
      const result = await signInWithPopup(auth, githubProvider);
      const user = result.user;

      localStorage.setItem(
        "user",
        JSON.stringify({
          name: user.displayName,
          email: user.email,
          photo: "",
          role
        })
      );

      navigate("/dashboard");
    } catch (error) {
      console.error("GitHub Login Error:", error);
      alert("GitHub Login Failed");
    }
  };

  const categories = [
    { name: "Cleaning", icon: <Sparkle size={32} weight="duotone" color="#2563eb" /> },
    { name: "Handyman", icon: <Wrench size={32} weight="duotone" color="#ea580c" /> },
    { name: "Moving", icon: <Truck size={32} weight="duotone" color="#ca8a04" /> },
    { name: "Gardening", icon: <Flower size={32} weight="duotone" color="#16a34a" /> },
  ];

  return (
    <div className="auth-grid">
      {/* LEFT SECTION */}
      <div className="hero-section">
        <div style={{ position: "absolute", top: "1.5rem", left: "2rem", display: "flex", alignItems: "center", gap: "0.5rem" }}>
          <img src={logo} alt="HireHelper Logo" style={{ height: "30px" }} />
        </div>

        <div style={{ maxWidth: "600px", margin: "0 0 0 2rem", marginTop: "-3rem" }}>
          <h1 style={{ fontSize: "2.4rem", fontWeight: 800, marginBottom: "0.5rem", lineHeight: "1.2" }}>
            Find Trusted Helpers <br /> for Every Task
          </h1>

          <p style={{ marginBottom: "1rem", maxWidth: "500px", fontSize: "0.95rem" }}>
            Connect with verified professionals for cleaning, repairs, moving, and more.
          </p>

          <div style={{ display: "flex", gap: "1rem", marginBottom: "1.5rem", fontSize: "0.85rem" }}>
            <div><CheckCircle size={18} weight="fill" /> Background Checked</div>
            <div><CheckCircle size={18} weight="fill" /> Insured & Bonded</div>
            <div><CheckCircle size={18} weight="fill" /> 5-Star Rated</div>
          </div>

          <div className="category-grid">
            {categories.map((cat, index) => (
              <div key={index} className="category-card">
                <div className="category-image-placeholder">{cat.icon}</div>
                <span>{cat.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* RIGHT SECTION */}
      <div className="login-section">
        <div className="login-card">
          <img src={logo} alt="HireHelper Logo" style={{ height: "48px", display: "block", margin: "0 auto 0.5rem" }} />

          <div style={{ textAlign: "center", marginBottom: "1rem" }}>
            <h2 style={{ fontSize: "1.25rem", marginBottom: "0.25rem" }}>Login</h2>
            <p style={{ fontSize: "0.85rem", color: "var(--text-muted)" }}>Sign in to your account</p>
          </div>

          <form onSubmit={handleLogin}>
            <div className="input-group">
              <label>Email Address</label>
              <div style={{ position: "relative" }}>
                <EnvelopeSimple size={20} style={{ position: "absolute", left: "1rem", top: "50%", transform: "translateY(-50%)" }} />
                <input
                  type="email"
                  className="input-field"
                  style={{ paddingLeft: "2.75rem" }}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="input-group">
              <label>Password</label>
              <div style={{ position: "relative" }}>
                <LockKey size={20} style={{ position: "absolute", left: "1rem", top: "50%", transform: "translateY(-50%)" }} />
                <input
                  type="password"
                  className="input-field"
                  style={{ paddingLeft: "2.75rem" }}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="input-group" style={{ marginBottom: "0.75rem" }}>
              <label className="input-label" style={{ marginBottom: "0.25rem" }}>Role</label>
              <div style={{ display: "flex", gap: "0.75rem" }}>
                <label style={{ flex: 1, display: "flex", alignItems: "center", gap: "0.5rem", padding: "0.5rem", border: "1px solid var(--border)", borderRadius: "8px", cursor: "pointer", background: role === "User" ? "var(--hh-slate-100)" : "white", fontSize: "0.9rem" }}>
                  <input type="radio" name="role" value="User" checked={role === "User"} onChange={(e) => setRole(e.target.value)} style={{ margin: 0 }} />
                  I'm a User
                </label>
                <label style={{ flex: 1, display: "flex", alignItems: "center", gap: "0.5rem", padding: "0.5rem", border: "1px solid var(--border)", borderRadius: "8px", cursor: "pointer", background: role === "Helper" ? "var(--hh-slate-100)" : "white", fontSize: "0.9rem" }}>
                  <input type="radio" name="role" value="Helper" checked={role === "Helper"} onChange={(e) => setRole(e.target.value)} style={{ margin: 0 }} />
                  I'm a Helper
                </label>
              </div>
            </div>

            <button type="submit" className="btn btn-primary" style={{ width: "100%", marginBottom: "0.75rem", padding: "0.5rem", fontSize: "0.9rem" }}>
              Sign In
            </button>

            <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "0.75rem", fontSize: "0.8rem", color: "var(--text-muted)" }}>
              <div style={{ flex: 1, height: "1px", background: "#e5e7eb" }}></div>
              <span>Or continue with</span>
              <div style={{ flex: 1, height: "1px", background: "#e5e7eb" }}></div>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.75rem" }}>
              <button type="button" className="social-btn" onClick={handleGoogleLogin} style={{ padding: "0.5rem", fontSize: "0.9rem" }}>
                <GoogleLogo size={18} weight="bold" />
                Google
              </button>

              <button type="button" className="social-btn" onClick={handleGithubLogin} style={{ padding: "0.5rem", fontSize: "0.9rem" }}>
                <GithubLogo size={18} weight="fill" />
                GitHub
              </button>
            </div>

            <p style={{ textAlign: "center", marginTop: "0.75rem", fontSize: "0.85rem", marginBottom: 0 }}>
              Don't have an account? <Link to="/register" style={{ color: "var(--primary)", fontWeight: "600" }}>Sign up</Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;