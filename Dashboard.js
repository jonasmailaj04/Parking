import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, Link, useLocation } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import './App.css';

import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import CRUDPage from './pages/CRUDPage';

const navItems = [
  { path: '/dashboard', label: '🏠 Dashboard', icon: '📊' },
  { path: '/users', label: '👤 Përdoruesit', icon: '👥' },
  { path: '/levels', label: '🏢 Nivelet', icon: '🏢' },
  { path: '/spots', label: '🅿️ Vendet', icon: '🅿️' },
  { path: '/customers', label: '👨 Klientët', icon: '👨' },
  { path: '/vehicles', label: '🚗 Automjetet', icon: '🚗' },
  { path: '/sessions', label: '⏱️ Sesijonet', icon: '⏱️' },
  { path: '/subscriptions', label: '📋 Abonimet', icon: '📋' },
  { path: '/invoices', label: '🧾 Faturat', icon: '🧾' },
  { path: '/payments', label: '💳 Pagesat', icon: '💳' },
  { path: '/tariffs', label: '💰 Tarifat', icon: '💰' },
  { path: '/barriers', label: '🚧 Barrierat', icon: '🚧' },
  { path: '/incidents', label: '⚠️ Incidentet', icon: '⚠️' },
];

function Sidebar({ user, onLogout }) {
  const location = useLocation();
  return (
    <div className="sidebar">
      <div className="sidebar-header">
        <h2>🅿️ ParkSystem</h2>
        <p className="user-info">{user?.emri}</p>
        <span className="user-role">{user?.roli}</span>
      </div>
      <nav>
        {navItems.map(item => (
          <Link
            key={item.path}
            to={item.path}
            className={`nav-item ${location.pathname === item.path ? 'active' : ''}`}
          >
            {item.label}
          </Link>
        ))}
      </nav>
      <button className="logout-btn" onClick={onLogout}>🚪 Dilni</button>
    </div>
  );
}

function Layout({ children, user, onLogout }) {
  return (
    <div className="layout">
      <Sidebar user={user} onLogout={onLogout} />
      <main className="main-content">{children}</main>
    </div>
  );
}

function PrivateRoute({ children, user, onLogout }) {
  if (!user) return <Navigate to="/login" />;
  return <Layout user={user} onLogout={onLogout}>{children}</Layout>;
}

export default function App() {
  const [user, setUser] = useState(() => {
    const u = localStorage.getItem('user');
    return u ? JSON.parse(u) : null;
  });

  const handleLogin = (userData, token) => {
    localStorage.setItem('token', token);
    localStorage.setItem('user', JSON.stringify(userData));
    setUser(userData);
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
  };

  return (
    <Router>
      <ToastContainer position="top-right" autoClose={3000} />
      <Routes>
        <Route path="/login" element={!user ? <Login onLogin={handleLogin} /> : <Navigate to="/dashboard" />} />
        <Route path="/dashboard" element={
          <PrivateRoute user={user} onLogout={handleLogout}>
            <Dashboard />
          </PrivateRoute>
        } />
        {['users','levels','spots','customers','vehicles','sessions','subscriptions','invoices','payments','tariffs','barriers','incidents'].map(entity => (
          <Route key={entity} path={`/${entity}`} element={
            <PrivateRoute user={user} onLogout={handleLogout}>
              <CRUDPage entity={entity} />
            </PrivateRoute>
          } />
        ))}
        <Route path="*" element={<Navigate to={user ? "/dashboard" : "/login"} />} />
      </Routes>
    </Router>
  );
}
