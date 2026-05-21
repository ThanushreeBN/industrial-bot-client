import React, { useState } from 'react';
import { equipment } from '../data/appData';
import './SectionPage.css';

const statusColor = { Running: '#22c55e', Warning: '#f59e0b', Critical: '#ef4444', Offline: '#94a3b8' };
const statusBg    = { Running: '#f0fdf4', Warning: '#fffbeb', Critical: '#fff5f5', Offline: '#f8fafc' };

export default function Equipment() {
  const [filter, setFilter] = useState('All');
  const categories = ['All', ...new Set(equipment.map(e => e.category))];
  const filtered = filter === 'All' ? equipment : equipment.filter(e => e.category === filter);

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <h1 className="page-title">Equipment</h1>
          <p className="page-sub">Monitor and manage all plant equipment — {equipment.length} assets registered</p>
        </div>
        <div className="filter-tabs">
          {categories.map(c => (
            <button key={c} className={`filter-tab ${filter === c ? 'active' : ''}`} onClick={() => setFilter(c)}>{c}</button>
          ))}
        </div>
      </div>

      <div className="cards-grid">
        {filtered.map(e => (
          <div key={e.id} className="equip-card" style={{ '--sc': statusColor[e.status], '--sb': statusBg[e.status] }}>
            <div className="ec-top">
              <span className="ec-icon">{e.icon}</span>
              <span className="ec-status" style={{ background: statusBg[e.status], color: statusColor[e.status], border: `1px solid ${statusColor[e.status]}33` }}>{e.status}</span>
            </div>
            <h3 className="ec-name">{e.name}</h3>
            <p className="ec-desc">{e.category} · {e.location}</p>

            <div className="ec-health-row">
              <span className="ec-health-label">Health Score</span>
              <span className="ec-health-val" style={{ color: e.health > 75 ? '#22c55e' : e.health > 50 ? '#f59e0b' : '#ef4444' }}>{e.health}%</span>
            </div>
            <div className="ec-health-track">
              <div className="ec-health-fill" style={{ width: e.health + '%', background: e.health > 75 ? '#22c55e' : e.health > 50 ? '#f59e0b' : '#ef4444' }} />
            </div>

            <div className="ec-meta">
              <div className="ec-meta-item"><span className="ec-meta-label">Last Service</span><span className="ec-meta-val">{e.lastService}</span></div>
              <div className="ec-meta-item"><span className="ec-meta-label">Next Service</span><span className="ec-meta-val">{e.nextService}</span></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
