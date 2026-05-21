import React from 'react';
import './Sidebar.css';

const navItems = [
  { id: 'dashboard',    label: 'Dashboard',           icon: '📊' },
  { id: 'equipment',    label: 'Equipment',            icon: '🏗️' },
  { id: 'troubleshoot', label: 'Troubleshooting',      icon: '🔧' },
  { id: 'safety',       label: 'Safety',               icon: '🦺' },
  { id: 'schedule',     label: 'Maintenance Schedule', icon: '📅' },
  { id: 'chatbot',      label: 'AI Chatbot',           icon: '🤖' },
  { id: 'support',      label: 'Live Support',         icon: '🎧' },
  { id: 'settings',     label: 'Settings',             icon: '⚙️' },
];

export default function Sidebar({ active, onNavigate }) {
  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <span className="brand-icon">🔧</span>
        <span className="brand-name">MaintBot</span>
      </div>
      <nav className="sidebar-nav">
        {navItems.map(item => (
          <button
            key={item.id}
            className={`nav-item ${active === item.id ? 'active' : ''}`}
            onClick={() => onNavigate(item.id)}
          >
            <span className="nav-icon">{item.icon}</span>
            <span className="nav-label">{item.label}</span>
            {active === item.id && <span className="nav-indicator" />}
          </button>
        ))}
      </nav>
      <div className="sidebar-bottom">
        <div className="user-card">
          <div className="user-avatar">RA</div>
          <div className="user-info">
            <span className="user-name">R. Anderson</span>
            <span className="user-role">Lead Technician</span>
          </div>
        </div>
      </div>
    </aside>
  );
}
