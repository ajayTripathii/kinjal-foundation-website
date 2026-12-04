import React from 'react';
import { Link } from 'react-router-dom';
import PageBanner from '../../components/PageBanner/PageBanner';
import './AuthPage.css';

const AuthPage = ({ mode = 'login' }) => {
  const isLogin = mode === 'login';
  const [form, setForm] = React.useState({ name: '', email: '', password: '', confirm: '' });
  const [submitted, setSubmitted] = React.useState(false);

  const handleChange = (e) => setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="auth-page">
      <PageBanner
        eyebrow={isLogin ? 'Welcome Back' : 'Join Us'}
        title={isLogin ? 'Login to Your Account' : 'Create an Account'}
        subtitle={
          isLogin
            ? 'Sign in to track your donations, 80G receipts, and volunteering activities.'
            : 'Register to manage your donations, memberships, and get tax-benefit receipts.'
        }
      />

      <section className="auth-body">
        <div className="container">
          <div className="auth-card">
            {submitted ? (
              <div className="auth-success">
                <i className="las la-check-circle" aria-hidden="true"></i>
                <h3>{isLogin ? 'Logged in successfully!' : 'Registration successful!'}</h3>
                <p>
                  {isLogin
                    ? 'Welcome back! You can now track your donations and 80G receipts.'
                    : 'Your account has been created. Please check your email for verification.'}
                </p>
                <Link to="/" className="btn-green">
                  Return to Home
                </Link>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="auth-form">
                <h2>{isLogin ? 'Sign In' : 'Create Account'}</h2>

                {!isLogin && (
                  <div className="form-group">
                    <label htmlFor="auth-name">Full Name *</label>
                    <input
                      id="auth-name"
                      type="text"
                      name="name"
                      required
                      placeholder="Your full name"
                      value={form.name}
                      onChange={handleChange}
                    />
                  </div>
                )}

                <div className="form-group">
                  <label htmlFor="auth-email">Email Address *</label>
                  <input
                    id="auth-email"
                    type="email"
                    name="email"
                    required
                    placeholder="your@email.com"
                    value={form.email}
                    onChange={handleChange}
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="auth-password">Password *</label>
                  <input
                    id="auth-password"
                    type="password"
                    name="password"
                    required
                    placeholder="••••••••"
                    value={form.password}
                    onChange={handleChange}
                  />
                </div>

                {!isLogin && (
                  <div className="form-group">
                    <label htmlFor="auth-confirm">Confirm Password *</label>
                    <input
                      id="auth-confirm"
                      type="password"
                      name="confirm"
                      required
                      placeholder="••••••••"
                      value={form.confirm}
                      onChange={handleChange}
                    />
                  </div>
                )}

                <button type="submit" className="btn-orange auth-submit-btn">
                  {isLogin ? 'Sign In' : 'Create Account'}
                </button>

                <p className="auth-switch">
                  {isLogin ? (
                    <>
                      Don&apos;t have an account?{' '}
                      <Link to="/register">Register here</Link>
                    </>
                  ) : (
                    <>
                      Already have an account?{' '}
                      <Link to="/login">Sign in here</Link>
                    </>
                  )}
                </p>

                <div className="auth-divider">Or</div>

                <Link to="/donate-now" className="btn-outline-green auth-guest-link">
                  Donate without an account (80G Tax Benefit)
                </Link>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};

export default AuthPage;
