import React, { useState } from 'react';
import './Login.css';
import { FaGoogle, FaGithub, FaLinkedin } from 'react-icons/fa';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

function LoginPage() {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: ''
  });
  const navigate = useNavigate();

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Basic validation
    if (!formData.email || !formData.password) {
      alert('Please fill in all required fields');
      return;
    }
    
    if (!isLogin && !formData.name) {
      alert('Please enter your name');
      return;
    }
    
    // Here you would typically send the data to your backend
    console.log(isLogin ? 'Login attempt:' : 'Sign up attempt:', formData);
    
    // For demo purposes, we'll just redirect to dashboard
    // In a real app, you would check authentication first
    navigate('/dashboard');
  };

  return (
    <div className="login-page">
      <motion.div 
        className="login-box"
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="toggle-tabs">
          <button 
            className={isLogin ? 'active' : ''}
            onClick={() => setIsLogin(true)}
          >
            Login
          </button>
          <button 
            className={!isLogin ? 'active' : ''}
            onClick={() => setIsLogin(false)}
          >
            Sign Up
          </button>
        </div>

        <h2>{isLogin ? 'Welcome Back' : 'Create Your Account'}</h2>
        <p>{isLogin ? 'Login to continue' : 'Sign up to get started'}</p>

        <form onSubmit={handleSubmit}>
          {!isLogin && (
            <input 
              type="text" 
              name="name"
              placeholder="Full Name" 
              value={formData.name}
              onChange={handleInputChange}
              required 
            />
          )}
          <input 
            type="email" 
            name="email"
            placeholder="Email Address" 
            value={formData.email}
            onChange={handleInputChange}
            required 
          />
          <input 
            type="password" 
            name="password"
            placeholder="Password" 
            value={formData.password}
            onChange={handleInputChange}
            required 
          />
          <button type="submit">{isLogin ? 'Login' : 'Sign Up'}</button>
        </form>

        {/* Add Forgot Password link for login mode */}
        {isLogin && (
          <div className="auth-links">
            <a href="/forgot-password">Forgot Password?</a>
          </div>
        )}

        <div className="divider">or continue with</div>

        <div className="social-icons">
          <FaGoogle className="icon" />
          <FaGithub className="icon" />
          <FaLinkedin className="icon" />
        </div>
      </motion.div>
    </div>
  );
}

export default LoginPage;