import React from 'react';
import { equipment, maintenanceSchedule, troubleshootingData } from '../data/appData';
import './Dashboard.css';

const statusColor = { Running: '#22c55e', Warning: '#f59e0b', Critical: '#ef4444', Offline: '#94a3b8' };

export default function Dashboard({ onNavigate }) {
  const critical = equipment.filter(e => e.status === 'Critical').length;
  const warning  = equipment.filter(e => e.status === 'Warning').length;
  const overdue  = maintenanceSchedule.filter(m => m.status === 'Overdue').length;
  const avgHealth = Math.round(equipment.reduce((s, e) => s + e.health, 0) / equipment.length);

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <h1 className="page-title">Dashboard</h1>
          <p className="page-sub">Plant overview — {new Date().toLocaleDateString('en-US', { weekday:'long', year:'numeric', month:'long', day:'numeric' })}</p>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="kpi-grid">
        <div className="kpi-card kpi-blue">
          <div className="kpi-icon">🏗️</div>
          <div className="kpi-value">{equipment.length}</div>
          <div className="kpi-label">Total Equipment</div>
        </div>
        <div className="kpi-card kpi-green">
          <div className="kpi-icon">💚</div>
          <div className="kpi-value">{avgHealth}%</div>
          <div className="kpi-label">Avg. Health Score</div>
        </div>
        <div className="kpi-card kpi-orange">
          <div className="kpi-icon">⚠️</div>
          <div className="kpi-value">{warning + critical}</div>
          <div className="kpi-label">Alerts Active</div>
        </div>
        <div className="kpi-card kpi-red">
          <div className="kpi-icon">📅</div>
          <div className="kpi-value">{overdue}</div>
          <div className="kpi-label">Overdue Tasks</div>
        </div>
      </div>

      <div className="dash-grid">
        {/* Equipment Status */}
        <div className="dash-card">
          <div className="card-header">
            <h2 className="card-title">🏗️ Equipment Status</h2>
            <button className="card-link" onClick={() => onNavigate('equipment')}>View All →</button>
          </div>
          <div className="equip-list">
            {equipment.map(e => (
              <div key={e.id} className="equip-row">
                <span className="equip-icon">{e.icon}</span>
                <div className="equip-info">
                  <span className="equip-name">{e.name}</span>
                  <span className="equip-loc">{e.location}</span>
                </div>
                <div className="health-bar-wrap">
                  <div className="health-bar" style={{ width: e.health + '%', background: e.health > 75 ? '#22c55e' : e.health > 50 ? '#f59e0b' : '#ef4444' }} />
                  <span className="health-pct">{e.health}%</span>
                </div>
                <span className="status-dot" style={{ background: statusColor[e.status] || '#94a3b8' }} title={e.status} />
              </div>
            ))}
          </div>
        </div>

        {/* Upcoming Maintenance */}
        <div className="dash-card">
          <div className="card-header">
            <h2 className="card-title">📅 Upcoming Maintenance</h2>
            <button className="card-link" onClick={() => onNavigate('schedule')}>View All →</button>
          </div>
          <div className="sched-list">
            {maintenanceSchedule.slice(0, 5).map(m => (
              <div key={m.id} className="sched-row">
                <span className="sched-icon">{m.icon}</span>
                <div className="sched-info">
                  <span className="sched-equip">{m.equipment}</span>
                  <span className="sched-task">{m.task}</span>
                </div>
                <span className={`sched-badge badge-${m.status.toLowerCase()}`}>{m.status}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Alerts */}
        <div className="dash-card">
          <div className="card-header">
            <h2 className="card-title">🚨 Active Alerts</h2>
            <button className="card-link" onClick={() => onNavigate('troubleshoot')}>Troubleshoot →</button>
          </div>
          <div className="alert-list">
            {troubleshootingData.filter(t => t.severity === 'Critical' || t.severity === 'High').map(t => (
              <div key={t.id} className={`alert-row alert-${t.severity.toLowerCase()}`}>
                <span className="alert-icon">{t.icon}</span>
                <div className="alert-info">
                  <span className="alert-equip">{t.equipment}</span>
                  <span className="alert-prob">{t.problem}</span>
                </div>
                <span className={`severity-badge sev-${t.severity.toLowerCase()}`}>{t.severity}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="dash-card">
          <div className="card-header"><h2 className="card-title">⚡ Quick Actions</h2></div>
          <div className="quick-actions">
            {[
              { label: 'Troubleshoot Equipment', icon: '🔧', page: 'troubleshoot', color: '#3b82f6' },
              { label: 'View Safety Procedures', icon: '🦺', page: 'safety', color: '#f59e0b' },
              { label: 'Schedule Maintenance', icon: '📅', page: 'schedule', color: '#22c55e' },
              { label: 'Ask AI Chatbot', icon: '🤖', page: 'chatbot', color: '#8b5cf6' },
            ].map(a => (
              <button key={a.page} className="quick-action-btn" style={{ '--ac': a.color }} onClick={() => onNavigate(a.page)}>
                <span className="qa-icon">{a.icon}</span>
                <span>{a.label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
