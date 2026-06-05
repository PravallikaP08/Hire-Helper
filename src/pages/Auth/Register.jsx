import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { User, EnvelopeSimple, LockKey, ArrowRight, GoogleLogo } from 'phosphor-react';
import { createUserWithEmailAndPassword, signInWithPopup } from 'firebase/auth';
import { doc, setDoc, getDoc, serverTimestamp } from 'firebase/firestore';
import { auth, db, googleProvider } from '../../firebase/firebase';
import '../../index.css';

const Register = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleRegister = async (e) => {
        e.preventDefault();
        setError(null);

        if (!name || !email || !password || !confirmPassword) {
            setError("Please fill all fields.");
            return;
        }

        if (password !== confirmPassword) {
            setError("Passwords do not match.");
            return;
        }

        // Password constraints
        const passwordRegex = /^(?=.*[A-Z]).{6,}$/;
        if (!passwordRegex.test(password)) {
            setError("Password must be at least 6 characters long and contain at least one uppercase letter.");
            return;
        }

        try {
            setLoading(true);
            const userCredential = await createUserWithEmailAndPassword(auth, email, password);
            const user = userCredential.user;

            // Save additional user info to Firestore
            const timeoutPromise = new Promise((_, reject) =>
                setTimeout(() => reject(new Error("Database operation timed out. Please ensure Firestore Database is created in your Firebase Console.")), 5000)
            );

            await Promise.race([
                setDoc(doc(db, "users", user.uid), {
                    uid: user.uid,
                    name: name,
                    email: email,
                    role: "User", // Default role
                    createdAt: serverTimestamp()
                }),
                timeoutPromise
            ]);

            navigate('/dashboard');
        } catch (err) {
            console.error(err);
            if (err.code === 'auth/email-already-in-use') {
                setError("User already exists with this email address.");
            } else {
                setError(err.message);
            }
        } finally {
            setLoading(false);
        }
    };

    const handleGoogleSignIn = async () => {
        try {
            setLoading(true);
            setError(null);

            const result = await signInWithPopup(auth, googleProvider);
            const user = result.user;

            const userDocRef = doc(db, "users", user.uid);
            const timeoutPromise = new Promise((_, reject) =>
                setTimeout(() => reject(new Error("Database operation timed out. Please ensure Firestore Database is created in your Firebase Console.")), 5000)
            );

            const userDoc = await Promise.race([getDoc(userDocRef), timeoutPromise]);

            if (!userDoc.exists()) {
                await Promise.race([
                    setDoc(userDocRef, {
                        uid: user.uid,
                        name: user.displayName || 'Google User',
                        email: user.email,
                        role: "User",
                        createdAt: serverTimestamp()
                    }),
                    timeoutPromise
                ]);
            }
            navigate('/dashboard');
        } catch (err) {
            console.error(err);
            setError(err.message);
        } finally {
            setLoading(false);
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

                    {error && (
                        <div style={{
                            padding: '1rem',
                            marginBottom: '1.5rem',
                            backgroundColor: 'rgba(239, 68, 68, 0.1)',
                            border: '1px solid var(--danger)',
                            borderRadius: '8px',
                            color: 'var(--danger)',
                            fontSize: '0.9rem'
                        }}>
                            {error}
                        </div>
                    )}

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

                        <button type="submit" className="btn btn-primary" style={{ width: '100%', marginBottom: '1.5rem', opacity: loading ? 0.7 : 1 }} disabled={loading}>
                            {loading ? 'Signing Up...' : <>Sign Up <ArrowRight size={18} weight="bold" /></>}
                        </button>

                        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
                            <div style={{ flex: 1, height: '1px', background: 'var(--border)' }}></div>
                            <span style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>Or continue with</span>
                            <div style={{ flex: 1, height: '1px', background: 'var(--border)' }}></div>
                        </div>

                        <button type="button" className="btn btn-secondary" onClick={handleGoogleSignIn} disabled={loading} style={{ width: '100%', marginBottom: '2rem', opacity: loading ? 0.7 : 1 }}>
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
