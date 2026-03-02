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

import { signInWithPopup } from "firebase/auth";
import { auth, googleProvider, githubProvider } from "../../firebase/firebase";

import "../../index.css";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  /* ================= EMAIL LOGIN ================= */
  const handleLogin = (e) => {
    e.preventDefault();
    if (email && password) {
      navigate("/dashboard");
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
          photo: user.photoURL,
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
          photo: user.photoURL,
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
        <div style={{ position: "absolute", top: "2rem", left: "2rem", display: "flex", alignItems: "center", gap: "0.5rem" }}>
          <img src={logo} alt="HireHelper Logo" style={{ height: "40px" }} />
        </div>

        <div style={{ maxWidth: "600px", margin: "0 0 0 2rem" }}>
          <h1 style={{ fontSize: "3.5rem", fontWeight: 800, marginBottom: "1.5rem" }}>
            Find Trusted Helpers <br /> for Every Task
          </h1>

          <p style={{ marginBottom: "2rem", maxWidth: "500px" }}>
            Connect with verified professionals for cleaning, repairs, moving, and more.
          </p>

          <div style={{ display: "flex", gap: "1.5rem", marginBottom: "4rem" }}>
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
          <img src={logo} alt="HireHelper Logo" style={{ height: "80px", display: "block", margin: "0 auto 1.5rem" }} />

          <div style={{ textAlign: "center", marginBottom: "2rem" }}>
            <h2>Login</h2>
            <p>Sign in to your account</p>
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

            <button type="submit" className="btn btn-primary" style={{ width: "100%", marginBottom: "2rem" }}>
              Sign In
            </button>

            <div style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: "2rem" }}>
              <div style={{ flex: 1, height: "1px", background: "#e5e7eb" }}></div>
              <span>Or continue with</span>
              <div style={{ flex: 1, height: "1px", background: "#e5e7eb" }}></div>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
              <button type="button" className="social-btn" onClick={handleGoogleLogin}>
                <GoogleLogo size={20} weight="bold" />
                Google
              </button>

              <button type="button" className="social-btn" onClick={handleGithubLogin}>
                <GithubLogo size={20} weight="fill" />
                GitHub
              </button>
            </div>

            <p style={{ textAlign: "center", marginTop: "2rem" }}>
              Don't have an account? <Link to="/register">Sign up</Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;