import React, { useState } from 'react';
import { safetyData } from '../data/appData';
import './SectionPage.css';

export default function Safety() {
  const [selected, setSelected] = useState(null);

  if (selected) {
    const s = selected;
    return (
      <div className="page">
        <div className="page-header">
          <div>
            <button className="back-btn" onClick={() => setSelected(null)}>← Back to Safety</button>
            <h1 className="page-title">{s.title}</h1>
            <p className="page-sub">{s.equipment}</p>
          </div>
          {s.loto && <span className="loto-badge">🔒 LOTO Required</span>}
        </div>

        <div className="detail-grid">
          <div className="detail-card detail-full">
            <div className="detail-card-header"><span className="dch-icon">📋</span><h3>Overview</h3></div>
            <p className="detail-desc">{s.description}</p>
          </div>

          <div className="detail-card">
            <div className="detail-card-header"><span className="dch-icon">✅</span><h3>Safety Procedures</h3></div>
            <ol className="detail-steps">
              {s.procedures.map((p, i) => (
                <li key={i} className="step-item">
                  <span className="step-num">{i + 1}</span>
                  <span className="step-text">{p}</span>
                </li>
              ))}
            </ol>
          </div>

          <div className="detail-card">
            <div className="detail-card-header"><span className="dch-icon">🦺</span><h3>Required PPE</h3></div>
            <div className="tools-grid">
              {s.ppe.map((p, i) => <span key={i} className="ppe-chip">{p}</span>)}
            </div>
            {s.loto && (
              <div className="loto-box">
                <h4>🔒 Lockout/Tagout (LOTO) Procedure</h4>
                <ol className="loto-steps">
                  <li>Notify all affected personnel</li>
                  <li>Identify all energy sources (electrical, hydraulic, pneumatic, gravity)</li>
                  <li>Shut down equipment using normal stopping procedure</li>
                  <li>Isolate all energy sources at the isolation point</li>
                  <li>Apply personal lock and tag to each isolation point</li>
                  <li>Release or restrain all stored energy (bleed pressure, block loads)</li>
                  <li>Verify zero energy state before starting work</li>
                </ol>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <h1 className="page-title">Safety</h1>
          <p className="page-sub">Safety procedures, PPE requirements, and LOTO guidelines for all equipment</p>
        </div>
        <div className="loto-badge">🔒 LOTO Required for All Maintenance</div>
      </div>

      <div className="safety-banner">
        <span className="sb-icon">⚠️</span>
        <div>
          <strong>Safety First — Always Apply LOTO Before Any Maintenance Work</strong>
          <p>Lockout/Tagout (LOTO) procedures must be followed before performing any maintenance, repair, or inspection on industrial equipment. Failure to do so can result in serious injury or death.</p>
        </div>
      </div>

      <div className="section-label">Safety Procedures</div>
      <div className="safety-cards">
        {safetyData.map(s => (
          <div key={s.id} className="safety-card-item" onClick={() => setSelected(s)}>
            <div className="sci-left">
              <span className="sci-icon">{s.icon}</span>
              <div>
                <h3 className="sci-title">{s.equipment}</h3>
                <p className="sci-desc">{s.description}</p>
              </div>
            </div>
            <div className="sci-right">
              {s.loto && <span className="loto-mini">🔒 LOTO</span>}
              <span className="sci-link">View →</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
