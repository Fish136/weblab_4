import React, { useState, useEffect } from 'react';
import './LoginForm.css'; 

const LoginForm = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({ email: '', password: '' });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const newErrors = { email: '', password: '' };

    if (email && !email.includes('@')) {
      newErrors.email = 'Email must contain "@" symbol';
    }

    if (password && password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }

    setErrors(newErrors);
  }, [email, password]);

  const isValid = email.includes('@') && password.length >= 6;

  const handleSubmit = (e) => {
    e.preventDefault();

    if (isValid) {
      setSubmitted(true);
    }
  };

  return (
    <div className="login-container">
      <h2>Login Form</h2>

      {submitted ? (
        <p className="success">Login successful!</p>
      ) : (
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Email:</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            {errors.email && <p className="error">{errors.email}</p>}
          </div>

          <div className="form-group">
            <label>Password:</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            {errors.password && <p className="error">{errors.password}</p>}
          </div>

          <button type="submit" disabled={!isValid}>
            Login
          </button>
        </form>
      )}
    </div>
  );
};

export default LoginForm;
