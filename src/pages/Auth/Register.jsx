import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { User, EnvelopeSimple, LockKey, ArrowRight, GoogleLogo } from 'phosphor-react';
import '../../index.css';

const Register = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const navigate = useNavigate();

    const handleRegister = (e) => {
        e.preventDefault();
        // Simulate registration for now
        if (name && email && password && password === confirmPassword) {
            navigate('/dashboard');
        } else {
            alert("Please fill all fields and make sure passwords match.");
        }
    };

    return (
        <div style={{ minHeight: '100vh', display: 'flex' }}>
            {/* Left Side - Visual (Swapped for variety) */}
            <div style={{
                flex: 1,
                background: 'linear-gradient(135deg, var(--secondary) 0%, var(--primary) 100%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '3rem',
                position: 'relative',
                overflow: 'hidden'
            }} className="hidden-mobile">
                {/* Decorative Circles */}
                <div style={{
                    position: 'absolute',
                    top: '-10%',
                    left: '-10%',
                    width: '400px',
                    height: '400px',
                    borderRadius: '50%',
                    background: 'rgba(255, 255, 255, 0.1)',
                    backdropFilter: 'blur(10px)',
                }}></div>
                <div style={{
                    position: 'absolute',
                    bottom: '-5%',
                    right: '-5%',
                    width: '300px',
                    height: '300px',
                    borderRadius: '50%',
                    background: 'rgba(255, 255, 255, 0.1)',
                    backdropFilter: 'blur(10px)',
                }}></div>

                <div style={{
                    color: 'white',
                    maxWidth: '480px',
                    position: 'relative',
                    zIndex: 1,
                    textAlign: 'center'
                }}>
                    <h2 style={{ fontSize: '2.5rem', fontWeight: 800, marginBottom: '1.5rem', lineHeight: '1.2' }}>
                        Join the community.<br />Start achieving more.
                    </h2>
                    <p style={{ fontSize: '1.125rem', opacity: 0.9, lineHeight: '1.6' }}>
                        Create an account to access exclusive features and connect with the best helpers in your area.
                    </p>
                </div>
            </div>

            {/* Right Side - Form */}
            <div style={{
                flex: 1,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                padding: '3rem',
                background: 'var(--surface)'
            }}>
                <div style={{ maxWidth: '440px', margin: '0 auto', width: '100%' }}>
                    <div style={{ marginBottom: '2.5rem' }}>
                        <h1 className="text-gradient" style={{ fontSize: '2rem', fontWeight: 800, marginBottom: '0.5rem' }}>
                            Create Account
                        </h1>
                        <p style={{ color: 'var(--text-muted)' }}>
                            Sign up to get started with HireHelper.
                        </p>
                    </div>

                    <form onSubmit={handleRegister}>
                        <div className="input-group">
                            <label className="input-label">Full Name</label>
                            <div style={{ position: 'relative' }}>
                                <User
                                    size={20}
                                    color="var(--text-muted)"
                                    style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)' }}
                                />
                                <input
                                    type="text"
                                    className="input-field"
                                    placeholder="John Doe"
                                    style={{ paddingLeft: '2.75rem' }}
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    required
                                />
                            </div>
                        </div>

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
                                    placeholder="name@example.com"
                                    style={{ paddingLeft: '2.75rem' }}
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    required
                                />
                            </div>
                        </div>

                        <div className="input-group">
                            <label className="input-label">Password</label>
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

                        <div className="input-group">
                            <label className="input-label">Confirm Password</label>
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
                                    value={confirmPassword}
                                    onChange={(e) => setConfirmPassword(e.target.value)}
                                    required
                                />
                            </div>
                        </div>

                        <button type="submit" className="btn btn-primary" style={{ width: '100%', marginBottom: '1.5rem' }}>
                            Sign Up <ArrowRight size={18} weight="bold" />
                        </button>

                        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
                            <div style={{ flex: 1, height: '1px', background: 'var(--border)' }}></div>
                            <span style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>Or continue with</span>
                            <div style={{ flex: 1, height: '1px', background: 'var(--border)' }}></div>
                        </div>

                        <button type="button" className="btn btn-secondary" style={{ width: '100%', marginBottom: '2rem' }}>
                            <GoogleLogo size={20} weight="bold" style={{ marginRight: '0.5rem' }} />
                            Sign up with Google
                        </button>

                        <div style={{ textAlign: 'center', fontSize: '0.9rem', color: 'var(--text-muted)' }}>
                            Already have an account?{' '}
                            <Link to="/login" style={{ color: 'var(--primary)', fontWeight: 600 }}>Sign in</Link>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default Register;
