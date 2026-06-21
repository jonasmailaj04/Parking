import React, { useEffect, useState } from 'react';
import API from '../services/api';

export default function Dashboard() {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    API.get('/stats').then(r => setStats(r.data)).catch(() => {});
  }, []);

  const cards = stats ? [
    { label: 'Vendet Totale', value: stats.total_vendet, icon: '🅿️', color: '#4f46e5' },
    { label: 'Vendet e Lira', value: stats.vendet_lire, icon: '✅', color: '#10b981' },
    { label: 'Sesione Aktive', value: stats.sesione_aktive, icon: '⏱️', color: '#f59e0b' },
    { label: 'Të Ardhura Sot (€)', value: parseFloat(stats.te_ardhura_sot || 0).toFixed(2), icon: '💰', color: '#06b6d4' },
    { label: 'Incidente Hapur', value: stats.incidente_hapur, icon: '⚠️', color: '#ef4444' },
    { label: 'Klientë Total', value: stats.klientet, icon: '👥', color: '#8b5cf6' },
  ] : [];

  return (
    <div className="page">
      <h1 className="page-title">📊 Dashboard</h1>
      <p className="page-subtitle">Pasqyra e sistemit të parkimit</p>
      {stats ? (
        <div className="stats-grid">
          {cards.map((card, i) => (
            <div key={i} className="stat-card" style={{ borderLeft: `4px solid ${card.color}` }}>
              <div className="stat-icon">{card.icon}</div>
              <div className="stat-info">
                <div className="stat-value" style={{ color: card.color }}>{card.value}</div>
                <div className="stat-label">{card.label}</div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="loading">Duke ngarkuar statistikat...</div>
      )}
      <div className="dashboard-info">
        <h3>ℹ️ Informacion i Sistemit</h3>
        <p>Mirë se vini në sistemin e menaxhimit të parkimit. Përdorni menunë anësore për të naviguar ndër modulet e ndryshme.</p>
      </div>
    </div>
  );
}
