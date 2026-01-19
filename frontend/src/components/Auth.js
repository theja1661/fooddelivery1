import { useState } from 'react';
import { styles } from '../styles/styles';

const API_URL = "http://localhost:8080";

export function Auth({ onLoginSuccess, showMessage }) {
  const [authForm, setAuthForm] = useState({ name: '', email: '', password: '' });
  const [isRegister, setIsRegister] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleAuthChange = (e) => {
    setAuthForm({ ...authForm, [e.target.name]: e.target.value });
  };

  const validateEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const handleRegister = async (e) => {
    e.preventDefault();
    if (!authForm.name || !authForm.email || !authForm.password) {
      showMessage('All fields are required', 'error');
      return;
    }
    if (!validateEmail(authForm.email)) {
      showMessage('Invalid email format', 'error');
      return;
    }
    if (authForm.password.length < 6) {
      showMessage('Password must be at least 6 characters', 'error');
      return;
    }

    setLoading(true);
    try {
      const res = await fetch(`${API_URL}/auth/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: authForm.name,
          email: authForm.email,
          password: authForm.password
        })
      });
      
      if (!res.ok) throw new Error('Registration failed');
      await res.json();
      showMessage('Registration successful! Please login.');
      setAuthForm({ name: '', email: '', password: '' });
      setIsRegister(false);
    } catch (e) {
      showMessage('' + (e.message || 'Registration failed'), 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    if (!authForm.email || !authForm.password) {
      showMessage('Email and password are required', 'error');
      return;
    }

    setLoading(true);
    try {
      const res = await fetch(`${API_URL}/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: authForm.email,
          password: authForm.password
        })
      });
      
      if (!res.ok) throw new Error('Login failed');
      const userData = await res.json();
      
      onLoginSuccess(userData);
      setAuthForm({ name: '', email: '', password: '' });
      showMessage(' Login successful!');
    } catch (e) {
      showMessage(' ' + (e.message || 'Login failed'), 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.authContainer}>
      <div style={styles.authBox}>
        <h2>{isRegister ? 'Register' : 'Login'}</h2>
        <form onSubmit={isRegister ? handleRegister : handleLogin}>
          {isRegister && (
            <input
              type="text"
              name="name"
              placeholder="Full Name"
              value={authForm.name}
              onChange={handleAuthChange}
              style={styles.input}
            />
          )}
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={authForm.email}
            onChange={handleAuthChange}
            style={styles.input}
          />
          <input
            type="password"
            name="password"
            placeholder="Password"
            value={authForm.password}
            onChange={handleAuthChange}
            style={styles.input}
          />
          <button className="teja" type="submit" style={styles.button} disabled={loading}>
            {isRegister ? 'Register' : 'Login'}
          </button>
        </form>
        <p style={styles.toggle}>
          {isRegister ? 'Already have an account? ' : "Don't have an account? "}
          <span onClick={() => {setIsRegister(!isRegister); setAuthForm({ name: '', email: '', password: '' });}} style={styles.link}>
            {isRegister ? 'Login' : 'Register'}
          </span>
        </p>
      </div>
    </div>
  );
}
