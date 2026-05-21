import React, { useState } from 'react';
import { maintenanceSchedule } from '../data/appData';
import './SectionPage.css';

const priColor = { Critical:'#ef4444', High:'#f59e0b', Medium:'#3b82f6', Low:'#22c55e' };
const priBg    = { Critical:'#fff5f5', High:'#fffbeb', Medium:'#eff6ff', Low:'#f0fdf4' };

export default function Schedule() {
  const [filter, setFilter] = useState('All');
  const statuses = ['All', 'Overdue', 'Upcoming', 'Scheduled'];
  const filtered = filter === 'All' ? maintenanceSchedule : maintenanceSchedule.filter(m => m.status === filter);

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <h1 className="page-title">Maintenance Schedule</h1>
          <p className="page-sub">Planned preventive and predictive maintenance tasks across all equipment</p>
        </div>
        <div className="filter-tabs">
          {statuses.map(s => (
            <button key={s} className={`filter-tab ${filter === s ? 'active' : ''}`} onClick={() => setFilter(s)}>{s}</button>
          ))}
        </div>
      </div>

      <div className="schedule-table-wrap">
        <table className="schedule-table">
          <thead>
            <tr>
              <th>Equipment</th>
              <th>Task Description</th>
              <th>Type</th>
              <th>Frequency</th>
              <th>Next Due</th>
              <th>Assignee</th>
              <th>Priority</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(m => (
              <tr key={m.id} className={m.status === 'Overdue' ? 'row-overdue' : ''}>
                <td>
                  <div className="td-equip">
                    <span className="td-icon">{m.icon}</span>
                    <span className="td-name">{m.equipment}</span>
                  </div>
                </td>
                <td className="td-task">{m.task}</td>
                <td><span className={`type-badge type-${m.type.toLowerCase().replace(' ','-')}`}>{m.type}</span></td>
                <td className="td-freq">{m.frequency}</td>
                <td className={`td-due ${m.status === 'Overdue' ? 'due-overdue' : ''}`}>{m.nextDue}</td>
                <td className="td-assign">{m.assignee}</td>
                <td><span className="pri-badge" style={{ background: priBg[m.priority], color: priColor[m.priority], border: `1px solid ${priColor[m.priority]}44` }}>{m.priority}</span></td>
                <td><span className={`status-badge st-${m.status.toLowerCase()}`}>{m.status}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="pm-legend">
        <h3 className="legend-title">📋 Standard PM Intervals by Equipment</h3>
        <div className="legend-grid">
          {[
            { icon:'💧', name:'Pumps',       daily:'Check seals & pressure', weekly:'Grease bearings', monthly:'Alignment & vibration', annual:'Impeller & seal replacement' },
            { icon:'⚡', name:'Motors',      daily:'Temp & current check',   weekly:'Clean ventilation', monthly:'Insulation test',      annual:'Bearing & winding overhaul' },
            { icon:'🔩', name:'Hydraulics',  daily:'Oil level & leaks',      weekly:'Filter indicators', monthly:'Oil sample analysis',  annual:'Full oil change & flush' },
            { icon:'💨', name:'Pneumatics',  daily:'Drain condensate',       weekly:'Filter elements',   monthly:'Leak survey',          annual:'Compressor valve overhaul' },
          ].map(p => (
            <div key={p.name} className="legend-card">
              <div className="lc-header"><span>{p.icon}</span><strong>{p.name}</strong></div>
              <div className="lc-row"><span className="lc-freq">Daily</span><span>{p.daily}</span></div>
              <div className="lc-row"><span className="lc-freq">Weekly</span><span>{p.weekly}</span></div>
              <div className="lc-row"><span className="lc-freq">Monthly</span><span>{p.monthly}</span></div>
              <div className="lc-row"><span className="lc-freq">Annual</span><span>{p.annual}</span></div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
