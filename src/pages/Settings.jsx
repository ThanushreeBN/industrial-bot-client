import React, { useState, useEffect } from 'react';
import './SectionPage.css';

const DEFAULTS = {
  plantName: 'Plant A — Main Facility',
  timezone: 'UTC-5 (Eastern)',
  language: 'English',
  defaultAssignee: '',
  workOrderPrefix: 'WO-2026-',
  notifications: true,
  emailAlerts: true,
  smsAlerts: false,
  overdueAlerts: true,
  criticalAlerts: true,
  pmReminder: '7',
  theme: 'light',
};

function loadSettings() {
  try {
    const stored = localStorage.getItem('maintbot_settings');
    return stored ? { ...DEFAULTS, ...JSON.parse(stored) } : { ...DEFAULTS };
  } catch { return { ...DEFAULTS }; }
}

export default function Settings() {
  const [settings, setSettings] = useState(loadSettings);
  const [saveState, setSaveState] = useState('idle'); // idle | saving | saved | error
  const [hasChanges, setHasChanges] = useState(false);

  const update = (k, v) => {
    setSettings(s => ({ ...s, [k]: v }));
    setHasChanges(true);
    // Apply theme immediately so user sees it live
    if (k === 'theme') {
      document.documentElement.setAttribute('data-theme', v);
    }
  };

  const save = () => {
    setSaveState('saving');
    try {
      localStorage.setItem('maintbot_settings', JSON.stringify(settings));
      // Notify App.jsx to sync theme
      window.dispatchEvent(new Event('maintbot-theme-change'));
      setTimeout(() => {
        setSaveState('saved');
        setHasChanges(false);
        setTimeout(() => setSaveState('idle'), 3000);
      }, 600);
    } catch {
      setSaveState('error');
      setTimeout(() => setSaveState('idle'), 3000);
    }
  };

  const reset = () => {
    setSettings({ ...DEFAULTS });
    localStorage.removeItem('maintbot_settings');
    setHasChanges(false);
    setSaveState('idle');
  };

  // Warn on unsaved changes
  useEffect(() => {
    const handler = (e) => {
      if (hasChanges) { e.preventDefault(); e.returnValue = ''; }
    };
    window.addEventListener('beforeunload', handler);
    return () => window.removeEventListener('beforeunload', handler);
  }, [hasChanges]);

  const toastMap = {
    saving: { bg: '#eff6ff', color: '#1a56db', border: '#bfdbfe', text: '⏳ Saving...' },
    saved:  { bg: '#dcfce7', color: '#16a34a', border: '#bbf7d0', text: '✅ Settings saved successfully' },
    error:  { bg: '#fee2e2', color: '#dc2626', border: '#fecaca', text: '❌ Failed to save. Please try again.' },
  };

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <h1 className="page-title">Settings</h1>
          <p className="page-sub">Configure plant information, notifications, and preferences</p>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          {hasChanges && saveState === 'idle' && (
            <span style={{ fontSize: 12, color: '#f59e0b', fontWeight: 600 }}>● Unsaved changes</span>
          )}
          {saveState !== 'idle' && (
            <div className="save-toast" style={{ background: toastMap[saveState].bg, color: toastMap[saveState].color, border: `1px solid ${toastMap[saveState].border}` }}>
              {toastMap[saveState].text}
            </div>
          )}
        </div>
      </div>

      <div className="settings-grid">
        {/* Plant Info */}
        <div className="settings-card">
          <h3 className="sc-title">🏭 Plant Information</h3>
          <div className="form-group">
            <label>Plant Name</label>
            <input value={settings.plantName} onChange={e => update('plantName', e.target.value)} placeholder="e.g. Plant A — Main Facility" />
          </div>
          <div className="form-group">
            <label>Timezone</label>
            <select value={settings.timezone} onChange={e => update('timezone', e.target.value)}>
              <option>UTC-8 (Pacific)</option><option>UTC-7 (Mountain)</option>
              <option>UTC-6 (Central)</option><option>UTC-5 (Eastern)</option>
              <option>UTC+0 (GMT)</option><option>UTC+1 (CET)</option>
              <option>UTC+5:30 (IST)</option><option>UTC+8 (CST)</option>
            </select>
          </div>
          <div className="form-group">
            <label>Language</label>
            <select value={settings.language} onChange={e => update('language', e.target.value)}>
              <option>English</option><option>Spanish</option><option>French</option><option>German</option><option>Arabic</option>
            </select>
          </div>
        </div>

        {/* Notifications */}
        <div className="settings-card">
          <h3 className="sc-title">🔔 Notifications</h3>
          {[
            { key: 'notifications',  label: 'Enable Notifications',      desc: 'Receive in-app alerts for equipment issues' },
            { key: 'emailAlerts',    label: 'Email Alerts',              desc: 'Send alerts to registered email address' },
            { key: 'smsAlerts',      label: 'SMS Alerts',                desc: 'Send critical alerts via SMS' },
            { key: 'overdueAlerts',  label: 'Overdue Task Alerts',       desc: 'Alert when maintenance tasks are overdue' },
            { key: 'criticalAlerts', label: 'Critical Equipment Alerts', desc: 'Immediate alert for critical equipment status' },
          ].map(n => (
            <div key={n.key} className="toggle-row">
              <div>
                <span className="toggle-label">{n.label}</span>
                <span className="toggle-desc">{n.desc}</span>
              </div>
              <button
                className={`toggle-btn ${settings[n.key] ? 'on' : 'off'}`}
                onClick={() => update(n.key, !settings[n.key])}
                aria-label={n.label}
                style={{
                  width: 48,
                  height: 26,
                  borderRadius: 13,
                  position: 'relative',
                  border: 'none',
                  cursor: 'pointer',
                  flexShrink: 0,
                  padding: 0,
                  background: settings[n.key] ? '#1a56db' : '#cbd5e1',
                  transition: 'background 0.25s ease',
                  display: 'inline-block',
                }}
              >
                <span
                  className="toggle-knob"
                  style={{
                    display: 'block',
                    position: 'absolute',
                    top: 3,
                    left: settings[n.key] ? 25 : 3,
                    width: 20,
                    height: 20,
                    borderRadius: '50%',
                    background: '#ffffff',
                    boxShadow: '0 1px 4px rgba(0,0,0,0.3)',
                    transition: 'left 0.25s ease',
                    pointerEvents: 'none',
                  }}
                />
              </button>
            </div>
          ))}
        </div>

        {/* Maintenance Preferences */}
        <div className="settings-card">
          <h3 className="sc-title">📅 Maintenance Preferences</h3>
          <div className="form-group">
            <label>PM Reminder (days before due)</label>
            <select value={settings.pmReminder} onChange={e => update('pmReminder', e.target.value)}>
              <option value="1">1 day</option>
              <option value="3">3 days</option>
              <option value="7">7 days</option>
              <option value="14">14 days</option>
              <option value="30">30 days</option>
            </select>
          </div>
          <div className="form-group">
            <label>Default Assignee</label>
            <input
              value={settings.defaultAssignee}
              onChange={e => update('defaultAssignee', e.target.value)}
              placeholder="e.g. Tech A"
            />
          </div>
          <div className="form-group">
            <label>Work Order Prefix</label>
            <input
              value={settings.workOrderPrefix}
              onChange={e => update('workOrderPrefix', e.target.value)}
              placeholder="e.g. WO-2026-"
            />
          </div>
        </div>

        {/* Appearance */}
        <div className="settings-card">
          <h3 className="sc-title">🎨 Appearance</h3>
          <p style={{ fontSize: 12, color: '#94a3b8', marginBottom: 14 }}>Choose your preferred interface theme</p>
          <div className="theme-options">
            {[
              { key: 'light',      label: 'Light',      emoji: '☀️', desc: 'Clean white' },
              { key: 'dark',       label: 'Dark',       emoji: '🌙', desc: 'Dark mode' },
              { key: 'industrial', label: 'Industrial', emoji: '🏭', desc: 'Deep blue' },
            ].map(t => (
              <button
                key={t.key}
                className={`theme-btn ${settings.theme === t.key ? 'active' : ''}`}
                onClick={() => update('theme', t.key)}
              >
                <span className="theme-preview" data-theme={t.key} />
                <span style={{ fontSize: 18 }}>{t.emoji}</span>
                <span style={{ fontWeight: 700 }}>{t.label}</span>
                <span style={{ fontSize: 10, color: settings.theme === t.key ? 'inherit' : '#94a3b8' }}>{t.desc}</span>
              </button>
            ))}
          </div>

          <div style={{ marginTop: 20 }}>
            <h4 style={{ fontSize: 13, fontWeight: 700, color: '#374151', marginBottom: 10 }}>📊 Current Configuration</h4>
            <div className="settings-summary">
              <div className="ss-row"><span>Plant</span><strong>{settings.plantName}</strong></div>
              <div className="ss-row"><span>Timezone</span><strong>{settings.timezone}</strong></div>
              <div className="ss-row"><span>PM Reminder</span><strong>{settings.pmReminder} days before</strong></div>
              <div className="ss-row"><span>Notifications</span><strong>{settings.notifications ? '✅ On' : '❌ Off'}</strong></div>
              <div className="ss-row"><span>Email Alerts</span><strong>{settings.emailAlerts ? '✅ On' : '❌ Off'}</strong></div>
            </div>
          </div>
        </div>
      </div>

      <div className="settings-actions">
        <button
          className={`save-btn ${saveState === 'saving' ? 'saving' : ''}`}
          onClick={save}
          disabled={saveState === 'saving'}
        >
          {saveState === 'saving' ? '⏳ Saving...' : '💾 Save Settings'}
        </button>
        <button className="reset-btn" onClick={reset}>↺ Reset to Defaults</button>
        {hasChanges && (
          <span style={{ fontSize: 12, color: '#94a3b8', alignSelf: 'center' }}>
            Changes will be lost if you navigate away without saving.
          </span>
        )}
      </div>
    </div>
  );
}
