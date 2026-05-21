import React, { useState } from 'react';
import { troubleshootingData } from '../data/appData';
import './SectionPage.css';

const sevColor = { Critical: '#ef4444', High: '#f59e0b', Medium: '#3b82f6', Low: '#22c55e' };
const sevBg    = { Critical: '#fff5f5', High: '#fffbeb', Medium: '#eff6ff', Low: '#f0fdf4' };

export default function Troubleshooting() {
  const [selected, setSelected] = useState(null);
  const [filter, setFilter] = useState('All');
  const severities = ['All', 'Critical', 'High', 'Medium', 'Low'];
  const filtered = filter === 'All' ? troubleshootingData : troubleshootingData.filter(t => t.severity === filter);

  if (selected) {
    const t = selected;
    return (
      <div className="page">
        <div className="page-header">
          <div>
            <button className="back-btn" onClick={() => setSelected(null)}>← Back to Troubleshooting</button>
            <h1 className="page-title">{t.problem}</h1>
            <p className="page-sub">{t.equipment} · {t.category}</p>
          </div>
          <span className="sev-pill" style={{ background: sevBg[t.severity], color: sevColor[t.severity], border: `1px solid ${sevColor[t.severity]}44` }}>{t.severity}</span>
        </div>

        <div className="detail-grid">
          {/* Description */}
          <div className="detail-card detail-full">
            <div className="detail-card-header"><span className="dch-icon">📋</span><h3>Problem Description</h3></div>
            <p className="detail-desc">{t.description}</p>
          </div>

          {/* Safety Warning */}
          <div className="detail-card safety-card">
            <div className="detail-card-header"><span className="dch-icon">⚠️</span><h3>Safety Warning — LOTO Required</h3></div>
            <p className="detail-desc">{t.safety}</p>
          </div>

          {/* Causes */}
          <div className="detail-card">
            <div className="detail-card-header"><span className="dch-icon">🔍</span><h3>Possible Causes</h3></div>
            <ul className="detail-list">
              {t.causes.map((c, i) => <li key={i}><span className="list-num">{i + 1}</span>{c}</li>)}
            </ul>
          </div>

          {/* Steps */}
          <div className="detail-card">
            <div className="detail-card-header"><span className="dch-icon">🔧</span><h3>Step-by-Step Repair</h3></div>
            <ol className="detail-steps">
              {t.steps.map((s, i) => (
                <li key={i} className="step-item">
                  <span className="step-num">{i + 1}</span>
                  <span className="step-text">{s}</span>
                </li>
              ))}
            </ol>
          </div>

          {/* Tools */}
          <div className="detail-card">
            <div className="detail-card-header"><span className="dch-icon">🛠️</span><h3>Required Tools</h3></div>
            <div className="tools-grid">
              {t.tools.map((tool, i) => <span key={i} className="tool-chip">{tool}</span>)}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <h1 className="page-title">Troubleshooting</h1>
          <p className="page-sub">Step-by-step fault diagnosis and repair guidance for all equipment</p>
        </div>
        <div className="filter-tabs">
          {severities.map(s => (
            <button key={s} className={`filter-tab ${filter === s ? 'active' : ''}`} onClick={() => setFilter(s)}>{s}</button>
          ))}
        </div>
      </div>

      <div className="cards-grid">
        {filtered.map(t => (
          <div key={t.id} className="trouble-card" onClick={() => setSelected(t)}>
            <div className="tc-top">
              <span className="tc-icon">{t.icon}</span>
              <span className="tc-sev" style={{ background: sevBg[t.severity], color: sevColor[t.severity], border: `1px solid ${sevColor[t.severity]}44` }}>{t.severity}</span>
            </div>
            <h3 className="tc-problem">{t.problem}</h3>
            <p className="tc-equip">{t.equipment} · {t.category}</p>
            <p className="tc-desc">{t.description}</p>
            <div className="tc-footer">
              <span className="tc-steps">{t.steps.length} steps</span>
              <span className="tc-link">View Guide →</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
