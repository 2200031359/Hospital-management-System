import React from 'react';
import { Link } from 'react-router-dom';

export default function Sidebar() {
  return (
    <div style={{
      width: '240px',
      padding: '20px',
      background: '#fff',
      boxShadow: '2px 0 5px rgba(0,0,0,0.05)',
      display: 'flex',
      flexDirection: 'column',
      gap: '16px'
    }}>
      <h2 style={{ marginBottom: '20px' }}>HMS</h2>
      
      <nav style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <Link to="/dashboard">Dashboard</Link>
        <Link to="/patients">Patients</Link>
        <Link to="/appointments">Appointments</Link>
      </nav>
    </div>
  );
}
