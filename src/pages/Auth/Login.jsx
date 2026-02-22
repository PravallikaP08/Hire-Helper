import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import logo from '../../assets/logo.png';
import { EnvelopeSimple, LockKey, ArrowRight, GoogleLogo, GithubLogo, CheckCircle, Sparkle, Wrench, Truck, Flower } from 'phosphor-react';
import '../../index.css';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    if (email && password) {
      navigate('/dashboard');
    }
  };

  const categories = [
    { name: 'Cleaning', icon: <Sparkle size={32} weight="duotone" color="#2563eb" /> },
    { name: 'Handyman', icon: <Wrench size={32} weight="duotone" color="#ea580c" /> },
    { name: 'Moving', icon: <Truck size={32} weight="duotone" color="#ca8a04" /> },
    { name: 'Gardening', icon: <Flower size={32} weight="duotone" color="#16a34a" /> },
  ];

  return (
    <div className="auth-grid">
      {/* Left Side - Hero & Categories */}
      <div className="hero-section">
        <div style={{ position: 'absolute', top: '2rem', left: '2rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white' }}>
            <CheckCircle size={20} weight="fill" />
          </div>
          <span style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--text-main)' }}>Hire helper</span>
        </div>

        <div style={{ maxWidth: '600px', margin: '0 0 0 2rem' }}>
          <h1 style={{ fontSize: '3.5rem', fontWeight: 800, lineHeight: 1.1, marginBottom: '1.5rem', color: 'var(--text-main)' }}>
            Find Trusted Helpers<br />
            for Every Task
          </h1>
          <p style={{ fontSize: '1.15rem', color: 'var(--text-muted)', lineHeight: 1.6, marginBottom: '2rem', maxWidth: '500px' }}>
            Connect with verified professionals for cleaning, repairs, moving, and more. Book instantly and get the help you need, when you need it.
          </p>

          <div style={{ display: 'flex', gap: '1.5rem', marginBottom: '4rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-muted)', fontSize: '0.9rem', fontWeight: 500 }}>
              <CheckCircle size={18} color="var(--success)" weight="fill" />
              Background Checked
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-muted)', fontSize: '0.9rem', fontWeight: 500 }}>
              <CheckCircle size={18} color="var(--success)" weight="fill" />
              Insured & Bonded
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-muted)', fontSize: '0.9rem', fontWeight: 500 }}>
              <CheckCircle size={18} color="var(--success)" weight="fill" />
              5-Star Rated
            </div>
          </div>

          <div className="category-grid">
            {categories.map((cat, index) => (
              <div key={index} className="category-card">
                {/* Replaced Image Placeholder with Icon for now since generation failed */}
                <div className="category-image-placeholder" style={{ background: '#f1f5f9' }}>
                  {cat.icon}
                </div>
                <span style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--text-main)' }}>{cat.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right Side - Login Form */}
      <div className="login-section">
        <div className="login-card">
          <img src={logo} alt="HireHelper Logo" style={{ height: '80px', display: 'block', margin: '0 auto 1.5rem', objectFit: 'contain' }} />
          <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
            <h2 style={{ fontSize: '2rem', fontWeight: 700, color: 'var(--text-main)', marginBottom: '0.5rem' }}>Login</h2>
            <p style={{ color: 'var(--text-muted)' }}>Sign in to your account</p>
          </div>

          <form onSubmit={handleLogin}>
            <div className="input-group">
              <label className="input-label">Email Address</label>
              <div style={{ position: 'relative' }}>
                <EnvelopeSimple
                  size={20}
                  color="var(--text-muted)"
                  style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)' }}
                />
                <input
                  type="email"
                  className="input-field"
                  placeholder="you@example.com"
                  style={{ paddingLeft: '2.75rem' }}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="input-group">
              <label className="input-label" style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                Password
              </label>
              <div style={{ position: 'relative' }}>
                <LockKey
                  size={20}
                  color="var(--text-muted)"
                  style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)' }}
                />
                <input
                  type="password"
                  className="input-field"
                  placeholder="••••••••"
                  style={{ paddingLeft: '2.75rem' }}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
              <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.9rem', color: 'var(--text-main)', cursor: 'pointer' }}>
                <input type="checkbox" style={{ accentColor: 'var(--primary)', width: '16px', height: '16px' }} />
                Remember me
              </label>
              <Link to="/forgot-password" style={{ color: 'var(--primary)', fontSize: '0.9rem', fontWeight: 600 }}>
                Forgot password?
              </Link>
            </div>

            <button type="submit" className="btn btn-primary" style={{ width: '100%', marginBottom: '2rem', padding: '1rem' }}>
              Sign In
            </button>

            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2rem' }}>
              <div style={{ flex: 1, height: '1px', background: 'var(--border)' }}></div>
              <span style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>Or continue with</span>
              <div style={{ flex: 1, height: '1px', background: 'var(--border)' }}></div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '2rem' }}>
              <button type="button" className="social-btn">
                <GoogleLogo size={20} weight="bold" />
                Google
              </button>
              <button type="button" className="social-btn">
                <GithubLogo size={20} weight="fill" />
                GitHub
              </button>
            </div>

            <p style={{ textAlign: 'center', fontSize: '0.9rem', color: 'var(--text-muted)' }}>
              Don't have an account?{' '}
              <Link to="/register" style={{ color: 'var(--primary)', fontWeight: 600 }}>Sign up</Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;
