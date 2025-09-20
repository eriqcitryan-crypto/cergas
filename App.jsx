import React, { useState } from 'react';
import Dashboard from './Dashboard';
import Login from './Login';

export default function App() {
  const [token, setToken] = useState(localStorage.getItem('token'));

  if (!token) return <Login setToken={setToken} />;

  return (
    <div style={{padding:20}}>
      <h1>CERGAS Dashboard</h1>
      <button onClick={() => { localStorage.removeItem('token'); setToken(null); }}>
        Logout
      </button>
      <Dashboard />
      <div style={{marginTop:20}}>
        <h3>Documents</h3>
        <a href="/api/invoice/1001" target="_blank" rel="noreferrer">Download Invoice #1001</a><br/>
        <a href="/api/delivery-note/2001" target="_blank" rel="noreferrer">Download Delivery Note #2001</a>
      </div>
    </div>
  );
}
