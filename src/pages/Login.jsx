import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import '../styles/Login.css';

export default function Login() {
  const { login, error } = useAuth();
  const navigate = useNavigate();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitting(true);
    setTimeout(() => {
      const ok = login(username, password);
      setSubmitting(false);
      if (ok) navigate('/home');
    }, 350);
  };

  return (
    <div className="login-page">
      <div className="login-visual">
        <div className="login-visual-tag">
          <span className="eyebrow" style={{ color: 'rgba(247,246,242,0.7)' }}>
            EST. 2026 / NO. 014
          </span>
          <h1>
            WEAR
            <br />
            YOUR
            <br />
            STORY
          </h1>
          <p>
            Three racks, one line. Menswear, womenswear and kidswear, curated on a single thread.
          </p>
        </div>
        <div className="login-visual-grid">
          <span></span>
          <span></span>
          <span></span>
        </div>
      </div>

      <div className="login-form-panel">
        <div className="login-form-wrap">
          <div className="login-brand">THREADLINE</div>
          <h2>Sign in to shop</h2>
          <p className="login-sub">Use your account to browse Men, Women &amp; Kids collections.</p>

          <form onSubmit={handleSubmit} className="login-form">
            <label className="field">
              <span>Username</span>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="abcd"
                autoComplete="username"
                required
              />
            </label>
            <label className="field">
              <span>Password</span>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••"
                autoComplete="current-password"
                required
              />
            </label>

            {error && <div className="login-error">{error}</div>}

            <button type="submit" className="btn btn-accent btn-block" disabled={submitting}>
              {submitting ? <span className="spinner" style={{ borderTopColor: 'white' }} /> : 'Sign in'}
            </button>
          </form>

          <div className="login-hint">
            <span className="eyebrow">Demo credentials</span>
            <p>
              Username <code>abcd</code> &nbsp;·&nbsp; Password <code>1234</code>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
