import React, { useState } from 'react';
import apiService from '../services/api';
import '../style/auth.css';

const LoginSignup = ({ onLogin }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    password: ''
  });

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
          setFormData({ name: '', email: '', phone: '', password: '' });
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

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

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
                style={{ background: 'none', border: 'none', color: 'var(--primary)', cursor: 'pointer', fontWeight: 'var(--font-weight-semibold)' }}
                onClick={() => setIsLogin(!isLogin)}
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