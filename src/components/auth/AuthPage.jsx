import React, { useMemo, useState } from 'react';
import { toast } from 'react-toastify';
import './AuthPage.css';

// Full-page login & registration for Smart Governance Portal
const API_BASE =
  (typeof import.meta !== 'undefined' &&
    import.meta.env &&
    import.meta.env.VITE_API_BASE_URL) ||
  'http://localhost:5000/api';

function AuthPage({ onAuthSuccess }) {
  const [activeTab, setActiveTab] = useState('login'); // 'login' | 'register'
  const [portalTypeLogin, setPortalTypeLogin] = useState('user'); // 'admin' | 'user'
  const [portalTypeRegister, setPortalTypeRegister] = useState('user'); // 'admin' | 'user'

  // Login form state
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [loginTouched, setLoginTouched] = useState({
    email: false,
    password: false
  });

  // Registration form state
  const [regName, setRegName] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regPassword, setRegPassword] = useState('');
  const [regConfirm, setRegConfirm] = useState('');
  const [regTouched, setRegTouched] = useState({
    name: false,
    email: false,
    password: false,
    confirm: false
  });

  const emailRegex = useMemo(
    () => /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    []
  );

  const loginErrors = useMemo(() => {
    const errors = {};
    if (loginTouched.email) {
      if (!loginEmail.trim()) {
        errors.email = 'Email is required';
      } else if (!emailRegex.test(loginEmail.trim())) {
        errors.email = 'Enter a valid email address';
      }
    }
    if (loginTouched.password) {
      if (!loginPassword) {
        errors.password = 'Password is required';
      } else if (loginPassword.length < 8) {
        errors.password = 'Password too short (min 8 characters)';
      }
    }
    return errors;
  }, [loginEmail, loginPassword, loginTouched, emailRegex]);

  const registerErrors = useMemo(() => {
    const errors = {};
    if (regTouched.name && !regName.trim()) {
      errors.name = 'Name is required';
    }
    if (regTouched.email) {
      if (!regEmail.trim()) {
        errors.email = 'Email is required';
      } else if (!emailRegex.test(regEmail.trim())) {
        errors.email = 'Enter a valid email address';
      }
    }
    if (regTouched.password) {
      if (!regPassword) {
        errors.password = 'Password is required';
      } else if (regPassword.length < 8) {
        errors.password = 'Password too short (min 8 characters)';
      }
    }
    if (regTouched.confirm) {
      if (!regConfirm) {
        errors.confirm = 'Confirm your password';
      } else if (regConfirm !== regPassword) {
        errors.confirm = 'Passwords do not match';
      }
    }
    return errors;
  }, [regName, regEmail, regPassword, regConfirm, regTouched, emailRegex]);

  const isLoginValid =
    loginEmail.trim() &&
    emailRegex.test(loginEmail.trim()) &&
    loginPassword &&
    loginPassword.length >= 8;

  const isRegisterValid =
    regName.trim() &&
    regEmail.trim() &&
    emailRegex.test(regEmail.trim()) &&
    regPassword &&
    regPassword.length >= 8 &&
    regConfirm === regPassword;

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    setLoginTouched({ email: true, password: true });
    if (!isLoginValid) return;

    const portal = portalTypeLogin === 'admin' ? 'admin' : 'user';

    const endpoint =
      portal === 'admin' ? '/auth/admin/login' : '/auth/login';

    try {
      const res = await fetch(`${API_BASE}${endpoint}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: loginEmail.trim(),
          password: loginPassword
        })
      });
      if (!res.ok) {
        const errBody = await res.json().catch(() => ({}));
        const msg =
          errBody.message || 'Invalid email or password';
        toast.error(msg);
        return;
      }
      const data = await res.json();

      onAuthSuccess({
        mode: 'login',
        portal,
        token: data.token,
        user: data.user
      });
    } catch (err) {
      // eslint-disable-next-line no-console
      console.error('Login failed', err);
      // Soft failure without changing UI layout
      toast.error('Invalid email or password');
    }
  };

  const handleRegisterSubmit = async (e) => {
    e.preventDefault();
    setRegTouched({
      name: true,
      email: true,
      password: true,
      confirm: true
    });
    if (!isRegisterValid) return;

    const portal = portalTypeRegister === 'admin' ? 'admin' : 'user';

    try {
      const res = await fetch(`${API_BASE}/auth/register`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          name: regName.trim(),
          email: regEmail.trim(),
          password: regPassword,
          role: portal === "admin" ? "admin" : "user"
        })
      });
      if (!res.ok) {
        const errBody = await res.json().catch(() => ({}));
        if (res.status === 409) {
          toast.error('User already exists');
        } else {
          toast.error(errBody.message || 'Registration failed');
        }
        return;
      }
      await res.json();

      toast.success('Registration successful. Please login.');
      // After successful registration, switch to login tab
      setActiveTab('login');
    } catch (err) {
      // eslint-disable-next-line no-console
      console.error('Registration failed', err);
      toast.error(
        'Registration failed. Please ensure the server is running on http://localhost:5000 and try again.'
      );
    }
  };

  const isLoginTabActive = activeTab === 'login';

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-header">
          <div className="auth-logo">🏛️</div>
          <div className="auth-header-text">
            <h1 className="auth-title">Smart Governance Portal</h1>
            <p className="auth-subtitle">
              Sign in or create an account to continue
            </p>
          </div>
        </div>

        {/* Tabs */}
        <div className="auth-tabs" role="tablist">
          <button
            type="button"
            role="tab"
            className={`auth-tab ${isLoginTabActive ? 'active' : ''}`}
            onClick={() => setActiveTab('login')}
            aria-selected={isLoginTabActive}
            title="Switch to login form"
          >
            Login
          </button>
          <button
            type="button"
            role="tab"
            className={`auth-tab ${!isLoginTabActive ? 'active' : ''}`}
            onClick={() => setActiveTab('register')}
            aria-selected={!isLoginTabActive}
            title="Switch to registration form"
          >
            Register
          </button>
        </div>

        {/* Forms */}
        <div className="auth-body">
          {isLoginTabActive ? (
            <form
              className="auth-form"
              onSubmit={handleLoginSubmit}
              aria-label="Login form"
            >
              <div className="auth-field">
                <label className="auth-label" htmlFor="login-email">
                  Email
                </label>
                <input
                  id="login-email"
                  type="email"
                  className="auth-input"
                  value={loginEmail}
                  onChange={(e) => setLoginEmail(e.target.value)}
                  onBlur={() =>
                    setLoginTouched((prev) => ({ ...prev, email: true }))
                  }
                  placeholder="you@example.com"
                  title="Enter your registered email address"
                />
                {loginErrors.email && (
                  <p className="auth-error">{loginErrors.email}</p>
                )}
              </div>

              <div className="auth-field">
                <label className="auth-label" htmlFor="login-password">
                  Password
                </label>
                <input
                  id="login-password"
                  type="password"
                  className="auth-input"
                  value={loginPassword}
                  onChange={(e) => setLoginPassword(e.target.value)}
                  onBlur={() =>
                    setLoginTouched((prev) => ({
                      ...prev,
                      password: true
                    }))
                  }
                  placeholder="Enter your password"
                  title="Enter your account password"
                />
                {loginErrors.password && (
                  <p className="auth-error">{loginErrors.password}</p>
                )}
              </div>

              <div className="auth-field">
                <label className="auth-label" htmlFor="login-portal">
                  Portal type
                </label>
                <select
                  id="login-portal"
                  className="auth-input auth-select"
                  value={portalTypeLogin}
                  onChange={(e) => setPortalTypeLogin(e.target.value)}
                  title="Choose which portal to log in to"
                >
                  <option value="admin">Admin Portal</option>
                  <option value="user">User Portal</option>
                </select>
              </div>

              <div className="auth-actions">
                <button
                  type="submit"
                  className="auth-button auth-button-primary"
                  disabled={!isLoginValid}
                  title="Login to selected portal"
                >
                  Login
                </button>
                <button
                  type="button"
                  className="auth-link"
                  title="Reset your password"
                  onClick={() => {
                    // Placeholder: in a real app, navigate to reset flow
                    alert('Password reset flow is not implemented in this demo.');
                  }}
                >
                  Forgot Password?
                </button>
              </div>
            </form>
          ) : (
            <form
              className="auth-form"
              onSubmit={handleRegisterSubmit}
              aria-label="Registration form"
            >
              <div className="auth-field">
                <label className="auth-label" htmlFor="reg-name">
                  Name
                </label>
                <input
                  id="reg-name"
                  type="text"
                  className="auth-input"
                  value={regName}
                  onChange={(e) => setRegName(e.target.value)}
                  onBlur={() =>
                    setRegTouched((prev) => ({ ...prev, name: true }))
                  }
                  placeholder="Full name"
                  title="Enter your full name"
                />
                {registerErrors.name && (
                  <p className="auth-error">{registerErrors.name}</p>
                )}
              </div>

              <div className="auth-field">
                <label className="auth-label" htmlFor="reg-email">
                  Email
                </label>
                <input
                  id="reg-email"
                  type="email"
                  className="auth-input"
                  value={regEmail}
                  onChange={(e) => setRegEmail(e.target.value)}
                  onBlur={() =>
                    setRegTouched((prev) => ({ ...prev, email: true }))
                  }
                  placeholder="you@example.com"
                  title="Enter your email for account creation"
                />
                {registerErrors.email && (
                  <p className="auth-error">{registerErrors.email}</p>
                )}
              </div>

              <div className="auth-field">
                <label className="auth-label" htmlFor="reg-password">
                  Password
                </label>
                <input
                  id="reg-password"
                  type="password"
                  className="auth-input"
                  value={regPassword}
                  onChange={(e) => setRegPassword(e.target.value)}
                  onBlur={() =>
                    setRegTouched((prev) => ({
                      ...prev,
                      password: true
                    }))
                  }
                  placeholder="Create a password (min 8 characters)"
                  title="Create a strong password (at least 8 characters)"
                />
                {registerErrors.password && (
                  <p className="auth-error">{registerErrors.password}</p>
                )}
              </div>

              <div className="auth-field">
                <label className="auth-label" htmlFor="reg-confirm">
                  Confirm Password
                </label>
                <input
                  id="reg-confirm"
                  type="password"
                  className="auth-input"
                  value={regConfirm}
                  onChange={(e) => setRegConfirm(e.target.value)}
                  onBlur={() =>
                    setRegTouched((prev) => ({
                      ...prev,
                      confirm: true
                    }))
                  }
                  placeholder="Re-enter your password"
                  title="Re-enter your password to confirm"
                />
                {registerErrors.confirm && (
                  <p className="auth-error">{registerErrors.confirm}</p>
                )}
              </div>

              <div className="auth-field">
                <label className="auth-label" htmlFor="reg-portal">
                  Portal type
                </label>
                <select
                  id="reg-portal"
                  className="auth-input auth-select"
                  value={portalTypeRegister}
                  onChange={(e) => setPortalTypeRegister(e.target.value)}
                  title="Choose which portal this account will use"
                >
                  <option value="admin">Admin</option>
                  <option value="user">User</option>
                </select>
              </div>

              <div className="auth-actions">
                <button
                  type="submit"
                  className="auth-button auth-button-success"
                  disabled={!isRegisterValid}
                  title="Create new account"
                >
                  Sign Up
                </button>
              </div>
            </form>
          )}
        </div>

        <p className="auth-footer-hint">
          All interactive elements show a pointer cursor, and inputs use a text
          cursor to guide you through the process.
        </p>
      </div>
    </div>
  );
}

export default AuthPage;

