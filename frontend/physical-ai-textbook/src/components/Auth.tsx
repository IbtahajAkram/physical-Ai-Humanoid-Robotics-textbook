import React, { useState } from 'react';
import { User, Mail, Lock, Eye, EyeOff } from 'lucide-react';

interface AuthProps {
  onAuthSuccess: (token: string) => void;
  onClose: () => void;
}

export default function Auth({ onAuthSuccess, onClose }: AuthProps) {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [background, setBackground] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    try {
      const endpoint = isLogin ? '/signin' : '/signup';
      const body = isLogin
        ? { email, password }
        : { email, password, background: { description: background } };

      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data.detail || 'Authentication failed');

      localStorage.setItem('authToken', data.access_token);
      onAuthSuccess(data.access_token);
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div style={styles.overlay}>
      <div style={styles.modal}>
        {/* Close button */}
        <button onClick={onClose} style={styles.closeButton}>
          ✕
        </button>

        {/* Header */}
        <div style={styles.header}>
          <div style={styles.avatar}>
            <User style={{ width: '32px', height: '32px', color: 'white' }} />
          </div>
          <h2 style={styles.title}>{isLogin ? 'Welcome Back' : 'Create Account'}</h2>
          <p style={styles.subtitle}>
            {isLogin
              ? 'Sign in to access the AI assistant'
              : 'Join to explore the textbook with AI'}
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} style={styles.form}>
          {/* Email */}
          <div style={styles.inputGroup}>
            <Mail style={styles.icon} />
            <input
              type="email"
              placeholder="your@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              style={styles.input}
              required
            />
          </div>

          {/* Password */}
          <div style={styles.inputGroup}>
            <Lock style={styles.icon} />
            <input
              type={showPassword ? 'text' : 'password'}
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              style={{ ...styles.input, paddingRight: '40px' }}
              required
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              style={styles.eyeButton}
            >
              {showPassword ? <EyeOff style={{ width: '20px', height: '20px' }} /> : <Eye style={{ width: '20px', height: '20px' }} />}
            </button>
          </div>

          {/* Background */}
          {!isLogin && (
            <textarea
              placeholder="Tell us about your background in robotics/AI..."
              value={background}
              onChange={(e) => setBackground(e.target.value)}
              rows={3}
              style={styles.textarea}
            />
          )}

          {/* Error */}
          {error && <div style={styles.error}>{error}</div>}

          {/* Submit */}
          <button type="submit" disabled={isLoading} style={styles.submit}>
            {isLoading ? 'Please wait...' : isLogin ? 'Sign In' : 'Create Account'}
          </button>
        </form>

        {/* Toggle login/signup */}
        <button onClick={() => setIsLogin(!isLogin)} style={styles.toggle}>
          {isLogin ? "Don't have an account? Sign up" : 'Already have an account? Sign in'}
        </button>
      </div>

      {/* Animations */}
      <style>
        {`
          @keyframes fadeInModal {
            from {opacity: 0;}
            to {opacity: 1;}
          }
          @keyframes slideUpModal {
            from {transform: translateY(50px) scale(0.95); opacity: 0;}
            to {transform: translateY(0) scale(1); opacity: 1;}
          }
        `}
      </style>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  overlay: {
    position: 'fixed',
    inset: 0,
    backgroundColor: 'rgba(0,0,0,0.7)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1000,
    animation: 'fadeInModal 0.3s ease forwards',
  },
  modal: {
    width: '400px',
    backgroundColor: '#fff',
    borderRadius: '24px',
    padding: '32px 24px',
    boxShadow: '0 12px 36px rgba(0,0,0,0.5)',
    position: 'relative',
    animation: 'slideUpModal 0.4s ease forwards',
    display: 'flex',
    flexDirection: 'column',
    gap: '16px',
    fontFamily: 'sans-serif',
  },
  closeButton: {
    position: 'absolute',
    top: '16px',
    right: '16px',
    background: 'transparent',
    border: 'none',
    fontSize: '18px',
    cursor: 'pointer',
    color: '#555',
  },
  header: { textAlign: 'center', marginBottom: '16px' },
  avatar: {
    width: '64px',
    height: '64px',
    borderRadius: '50%',
    margin: '0 auto 12px',
    background: 'linear-gradient(45deg,#2e8555,#303846,#303846)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    boxShadow: '0 6px 12px rgba(0,0,0,0.3)',
  },
  title: { fontSize: '22px', fontWeight: 'bold', margin: 0 },
  subtitle: { fontSize: '14px', color: '#555', marginTop: '4px' },
  form: { display: 'flex', flexDirection: 'column', gap: '16px' },
  inputGroup: { position: 'relative' },
  icon: { position: 'absolute', top: '12px', left: '12px', color: '#aaa' },
  input: {
    width: '100%',
    padding: '12px 12px 12px 40px',
    borderRadius: '12px',
    border: '1px solid #ccc',
    outline: 'none',
    fontSize: '14px',
    transition: 'all 0.2s',
  },
  eyeButton: {
    position: 'absolute',
    right: '12px',
    top: '10px',
    background: 'transparent',
    border: 'none',
    cursor: 'pointer',
    color: '#555',
  },
  textarea: {
    width: '100%',
    padding: '12px',
    borderRadius: '12px',
    border: '1px solid #ccc',
    fontSize: '14px',
    resize: 'none',
  },
  error: { color: '#f43f5e', textAlign: 'center', fontSize: '13px' },
  submit: {
    padding: '12px',
    background: 'linear-gradient(45deg,#8b5cf6,#ec4899)',
    color: 'white',
    fontWeight: 'bold',
    border: 'none',
    borderRadius: '12px',
    cursor: 'pointer',
    transition: 'all 0.2s',
  },
  toggle: {
    marginTop: '8px',
    textAlign: 'center',
    background: 'transparent',
    border: 'none',
    color: '#8b5cf6',
    cursor: 'pointer',
    fontSize: '13px',
  },
};
