import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom'; // 👈 Import Link

const LoginPage = () => {
  // ... (keep existing state and logic) ...
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    // ... (keep existing logic) ...
    e.preventDefault();
    try {
        const res = await axios.post('http://localhost:8080/api/auth/login', { email, password });
        localStorage.setItem('token', res.data.token);
        navigate('/dashboard'); 
    } catch (err) {
        setError('Invalid email or password');
    }
  };

  return (
    <div className="container" style={{ marginTop: '50px', maxWidth: '400px' }}>
      <h2>Login to Health Wallet</h2>
      {error && <p style={{ color: 'red' }}>{error}</p>}
      
      <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
        <input 
          type="email" 
          placeholder="Email" 
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required 
          style={{ padding: '10px' }}
        />
        <input 
          type="password" 
          placeholder="Password" 
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required 
          style={{ padding: '10px' }}
        />
        <button type="submit" style={{ padding: '10px', backgroundColor: '#3b82f6', color: 'white', border: 'none', borderRadius: '5px' }}>
          Login
        </button>
      </form>

      {/* 👇 ADD THIS SECTION */}
      <p style={{ marginTop: '15px', textAlign: 'center' }}>
        Don't have an account? <Link to="/register">Register here</Link>
      </p>
    </div>
  );
};

export default LoginPage;