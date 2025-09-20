import React, { useState } from 'react';

export default function Login({ setToken }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  async function submit(e) {
    e.preventDefault();
    const res = await fetch('/api/auth/login', {
      method:'POST',
      headers:{'Content-Type':'application/json'},
      body: JSON.stringify({ username, password })
    });
    if(res.ok){
      const data = await res.json();
      localStorage.setItem('token', data.token);
      setToken(data.token);
    } else {
      alert('Login failed');
    }
  }

  return (
    <form onSubmit={submit} style={{padding:20}}>
      <h2>Login CERGAS</h2>
      <input placeholder="Username" value={username} onChange={e=>setUsername(e.target.value)} /><br/>
      <input type="password" placeholder="Password" value={password} onChange={e=>setPassword(e.target.value)} /><br/>
      <button type="submit">Login</button>
    </form>
  );
}
