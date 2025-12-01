import React, { useState } from 'react';
import apiService from '../services/api';
import '../style/auth.css';

const LoginSignup = ({ onLogin }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [showForgotPassword, setShowForgotPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    resetEmail: ''
  });
  const [resetMessage, setResetMessage] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      let result;
      
      if (isLogin) {
        // Login
        result = await apiService.login(formData.email, formData.password);
        
        if (result.success) {
          onLogin(result.user);
          window.location.href = '/dashboard';
        } else {
          alert(result.message || 'Invalid credentials');
        }
      } else {
        // Signup
        result = await apiService.signup(formData);
        
        if (result.success) {
          alert('Signup successful! Please login.');
          setIsLogin(true);
          setFormData({ name: '', email: '', phone: '', password: '', resetEmail: '' });
        } else {
          alert(result.message || 'Signup failed');
        }
      }
    } catch (error) {
      console.error('Auth error:', error);
      alert('Something went wrong. Please check your connection and try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleForgotPassword = async (e) => {
    e.preventDefault();
    if (!formData.resetEmail) {
      alert('Please enter your email address');
      return;
    }

    setLoading(true);
    try {
      // You'll need to implement this function in your apiService
      const result = await apiService.forgotPassword(formData.resetEmail);
      
      if (result.success) {
        setResetMessage('Password reset instructions have been sent to your email.');
        setTimeout(() => {
          setShowForgotPassword(false);
          setResetMessage('');
          setFormData(prev => ({ ...prev, resetEmail: '' }));
        }, 3000);
      } else {
        setResetMessage(result.message || 'Failed to send reset instructions. Please try again.');
      }
    } catch (error) {
      console.error('Forgot password error:', error);
      setResetMessage('Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const toggleAuthMode = () => {
    setIsLogin(!isLogin);
    setShowForgotPassword(false);
    setResetMessage('');
  };

  const toggleForgotPassword = () => {
    setShowForgotPassword(!showForgotPassword);
    setResetMessage('');
    setFormData(prev => ({ ...prev, resetEmail: formData.email })); // Pre-fill with login email
  };

  // Forgot Password Form
  if (showForgotPassword) {
    return (
      <div className="auth-container">
        <div className="auth-box">
          <div className="auth-header">
            <div className="auth-header-content">
              <button 
                type="button"
                className="back-button"
                onClick={toggleForgotPassword}
                style={{
                  background: 'none',
                  border: 'none',
                  fontSize: '1.5rem',
                  cursor: 'pointer',
                  color: 'var(--text)',
                  marginBottom: '1rem',
                  padding: 0
                }}
              >
                ← Back
              </button>
              <h1>Reset Password</h1>
              <p>Enter your email address and we'll send you instructions to reset your password.</p>
            </div>
          </div>
          
          <div className="auth-body">
            <form onSubmit={handleForgotPassword} className="auth-form active">
              <div className="form-group">
                <label>Email Address</label>
                <input
                  type="email"
                  name="resetEmail"
                  className="form-control"
                  value={formData.resetEmail}
                  onChange={handleChange}
                  placeholder="Enter your registered email"
                  required
                />
              </div>
              
              {resetMessage && (
                <div className={`message ${resetMessage.includes('sent') ? 'success' : 'error'}`}>
                  {resetMessage}
                </div>
              )}
              
              <button 
                type="submit" 
                className="btn btn-primary"
                disabled={loading}
              >
                {loading ? 'Sending...' : 'Send Reset Instructions'}
              </button>
            </form>
            
            <div className="form-footer">
              <p>
                Remember your password?{' '}
                <button 
                  type="button" 
                  className="auth-toggle"
                  onClick={toggleForgotPassword}
                  disabled={loading}
                >
                  Back to Login
                </button>
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Main Login/Signup Form
  return (
    <div className="auth-container">
      <div className="auth-box">
        <div className="auth-header">
          <div className="auth-header-content">
            <h1>{isLogin ? 'Login' : 'Sign Up'}</h1>
            <p>{isLogin ? 'Welcome back! Please login to your account.' : 'Create your account to get started.'}</p>
          </div>
        </div>
        
        <div className="auth-body">
          <form onSubmit={handleSubmit} className="auth-form active">
            {!isLogin && (
              <div className="form-group">
                <label>Full Name</label>
                <input
                  type="text"
                  name="name"
                  className="form-control"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>
            )}
            
            {!isLogin && (
              <div className="form-group">
                <label>Phone</label>
                <input
                  type="tel"
                  name="phone"
                  className="form-control"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                />
              </div>
            )}
            
            <div className="form-group">
              <label>Email</label>
              <input
                type="email"
                name="email"
                className="form-control"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>
            
            <div className="form-group">
              <label>Password</label>
              <input
                type="password"
                name="password"
                className="form-control"
                value={formData.password}
                onChange={handleChange}
                required
              />
            </div>
            
            {isLogin && (
              <div className="forgot-password-link">
                <button 
                  type="button"
                  className="forgot-password-btn"
                  onClick={toggleForgotPassword}
                >
                  Forgot your password?
                </button>
              </div>
            )}
            
            <button 
              type="submit" 
              className="btn btn-primary"
              disabled={loading}
            >
              {loading ? 'Processing...' : (isLogin ? 'Login' : 'Sign Up')}
            </button>
          </form>
          
          <div className="form-footer">
            <p>
              {isLogin ? "Don't have an account? " : "Already have an account? "}
              <button 
                type="button" 
                className="auth-toggle"
                onClick={toggleAuthMode}
                disabled={loading}
              >
                {isLogin ? 'Sign up' : 'Login'}
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginSignup;