import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import Dashboard from './pages/Dashboard';
import Equipment from './pages/Equipment';
import Troubleshooting from './pages/Troubleshooting';
import Safety from './pages/Safety';
import Schedule from './pages/Schedule';
import Chatbot from './pages/Chatbot';
import Support from './pages/Support';
import Settings from './pages/Settings';
import './App.css';

const pages = {
  dashboard:    Dashboard,
  equipment:    Equipment,
  troubleshoot: Troubleshooting,
  safety:       Safety,
  schedule:     Schedule,
  chatbot:      Chatbot,
  support:      Support,
  settings:     Settings,
};

function getStoredTheme() {
  try {
    const s = localStorage.getItem('maintbot_settings');
    return s ? (JSON.parse(s).theme || 'light') : 'light';
  } catch { return 'light'; }
}

export default function App() {
  const [page, setPage]   = useState('dashboard');
  const [theme, setTheme] = useState(getStoredTheme);
  const Page = pages[page] || Dashboard;

  // Apply theme to <html> whenever it changes
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  // Listen for settings saves from the Settings page
  useEffect(() => {
    const onStorage = () => setTheme(getStoredTheme());
    window.addEventListener('maintbot-theme-change', onStorage);
    window.addEventListener('storage', onStorage);
    return () => {
      window.removeEventListener('maintbot-theme-change', onStorage);
      window.removeEventListener('storage', onStorage);
    };
  }, []);

  return (
    <div className="app-shell">
      <Sidebar active={page} onNavigate={setPage} />
      <div className="main-content">
        <Page onNavigate={setPage} />
      </div>
    </div>
  );
}
