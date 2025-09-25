import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
//import './App.css';

function RegisterPage() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleRegister = (e) => {
    e.preventDefault();
    // Handle registration logic here
    navigate('/');
  };

  return (
    <div className="container register-container">
      <h2>Register</h2>
      <form className="form" onSubmit={handleRegister}>
        <input className="input" type="text" value={username} onChange={(e) => setUsername(e.target.value)} placeholder="Username" />
        <input className="input" type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password" />
        <button className="button" type="submit">Register</button>
      </form>
      <p className="login-redirect" onClick={() => navigate('/')}>Already have an account? Login</p>
    </div>
  );
}

export default RegisterPage;
