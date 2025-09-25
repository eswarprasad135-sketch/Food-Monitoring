import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
//import './App.css';

function LoginPage() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    // Handle login logic here
    navigate('/main');
  };

  return (
    <div className="container login-container">
      <h2>Login</h2>
      <form className="form" onSubmit={handleLogin}>
        <input className="input" type="text" value={username} onChange={(e) => setUsername(e.target.value)} placeholder="Username" />
        <input className="input" type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password" />
        <button className="button" type="submit">Login</button>
      </form>
      <p className="register-link" onClick={() => navigate('/register')}>New user? Register here</p>
    </div>
  );
}

export default LoginPage;
