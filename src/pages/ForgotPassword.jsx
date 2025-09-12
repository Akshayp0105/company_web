import React from 'react';
import './Login.css'; // Reuse the same styles
import { motion } from 'framer-motion';

function ForgotPassword() {
  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle password reset logic here
    alert('Password reset instructions sent to your email!');
  };

  return (
    <div className="login-page">
      <motion.div 
        className="login-box"
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h2>Reset Your Password</h2>
        <p>Enter your email to receive reset instructions</p>

        <form onSubmit={handleSubmit}>
          <input 
            type="email" 
            placeholder="Email Address" 
            required 
          />
          <button type="submit">Send Reset Instructions</button>
        </form>

        <div className="auth-links">
          <a href="/login">Back to Login</a>
        </div>
      </motion.div>
    </div>
  );
}

export default ForgotPassword;