import React, { useState } from 'react';
import { toast } from 'react-toastify';
import API from '../services/api';

export default function Login({ onLogin }) {
  const [form, setForm] = useState({ email: '', fjalekalimi: '' });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await API.post('/auth/login', form);
      onLogin(res.data.user, res.data.token);
      toast.success('U kyçët me sukses!');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Gabim gjatë kyçjes');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <div className="login-logo">🅿️</div>
        <h1>ParkSystem</h1>
        <p>Sistemi i Menaxhimit të Parkimit</p>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Email</label>
            <input
              type="email"
              placeholder="admin@parking.com"
              value={form.email}
              onChange={e => setForm({...form, email: e.target.value})}
              required
            />
          </div>
          <div className="form-group">
            <label>Fjalëkalimi</label>
            <input
              type="password"
              placeholder="••••••••"
              value={form.fjalekalimi}
              onChange={e => setForm({...form, fjalekalimi: e.target.value})}
              required
            />
          </div>
          <button type="submit" className="btn-primary full-width" disabled={loading}>
            {loading ? 'Duke u kyçur...' : '🔑 Kyçu'}
          </button>
        </form>
        <p className="login-hint">Demo: admin@parking.com / admin123</p>
      </div>
    </div>
  );
}
