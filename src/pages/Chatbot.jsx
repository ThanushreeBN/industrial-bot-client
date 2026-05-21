import React, { useState, useRef, useEffect, useCallback } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { v4 as uuidv4 } from 'uuid';
import { sendMessage } from '../api';
import './Chatbot.css';

const WELCOME = {
  id: 'w', role: 'bot', timestamp: new Date().toISOString(),
  content: `## 👋 Industrial Maintenance AI Assistant

Ask me anything about equipment troubleshooting and preventive maintenance.

**Quick examples:**
- *"Motor is overheating and tripping on thermal overload"*
- *"Show me the PM schedule for hydraulic systems"*
- *"Pump cavitation — what are the causes and fixes?"*
- *"Boiler low water level emergency procedure"*

⚠️ Always apply **LOTO** before any maintenance work.`
};

const CHIPS = [
  'Motor overheating diagnosis','Pump cavitation fix','Hydraulic cylinder drift',
  'PM schedule for motors','Air compressor not building pressure','Conveyor belt mistracking',
  'Gearbox oil leak','Boiler low water level','PLC I/O fault diagnosis'
];

export default function Chatbot() {
  const [messages, setMessages] = useState([WELCOME]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [sessionId] = useState(() => uuidv4());
  const endRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => { endRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [messages, loading]);

  const send = useCallback(async (text) => {
    const msg = (text || input).trim();
    if (!msg || loading) return;
    setInput('');
    setMessages(prev => [...prev, { id: uuidv4(), role: 'user', content: msg, timestamp: new Date().toISOString() }]);
    setLoading(true);
    try {
      const data = await sendMessage(msg, sessionId);
      setMessages(prev => [...prev, { id: uuidv4(), role: 'bot', content: data.reply, timestamp: new Date().toISOString() }]);
    } catch {
      setMessages(prev => [...prev, { id: uuidv4(), role: 'error', content: '❌ Server error. Ensure backend is running on port 3001.', timestamp: new Date().toISOString() }]);
    } finally {
      setLoading(false);
      inputRef.current?.focus();
    }
  }, [input, loading, sessionId]);

  const handleKey = (e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send(); } };

  return (
    <div className="page chatbot-page">
      <div className="page-header">
        <div>
          <h1 className="page-title">AI Chatbot</h1>
          <p className="page-sub">Instant troubleshooting and maintenance guidance — powered by built-in knowledge base</p>
        </div>
        <div className="bot-status"><span className="bot-dot" />AI Engine Online</div>
      </div>

      <div className="chat-layout">
        {/* Sidebar quick topics */}
        <div className="chat-topics">
          <h3 className="ct-title">Quick Topics</h3>
          {[
            { label:'⚡ Motors & Drives', prompts:['Motor overheating diagnosis','Motor vibration analysis','Motor not starting'] },
            { label:'💧 Pumps',           prompts:['Pump cavitation fix','Mechanical seal failure','Pump not priming'] },
            { label:'🔩 Hydraulics',      prompts:['Hydraulic cylinder drift','Hydraulic overheating','Hydraulic pump noise'] },
            { label:'💨 Pneumatics',      prompts:['Air compressor not building pressure','Pneumatic cylinder not moving','Air leaks diagnosis'] },
            { label:'⚙️ Gearboxes',       prompts:['Gearbox oil leak','Gearbox noise diagnosis','PM schedule for gearbox'] },
            { label:'🔥 Boilers',         prompts:['Boiler low water level','Burner not igniting','PM schedule for boiler'] },
          ].map(g => (
            <div key={g.label} className="ct-group">
              <div className="ct-group-label">{g.label}</div>
              {g.prompts.map(p => <button key={p} className="ct-prompt" onClick={() => send(p)}>{p}</button>)}
            </div>
          ))}
        </div>

        {/* Chat window */}
        <div className="chat-window">
          <div className="chat-messages">
            {messages.map(m => (
              <div key={m.id} className={`cm-row cm-${m.role}`}>
                <div className="cm-avatar">{m.role === 'user' ? '👤' : m.role === 'error' ? '⚠️' : '🤖'}</div>
                <div className="cm-body">
                  <div className={`cm-bubble cm-bubble-${m.role}`}>
                    {m.role === 'user'
                      ? <p>{m.content}</p>
                      : <ReactMarkdown remarkPlugins={[remarkGfm]}>{m.content}</ReactMarkdown>
                    }
                  </div>
                  <span className="cm-time">{new Date(m.timestamp).toLocaleTimeString([],{hour:'2-digit',minute:'2-digit'})}</span>
                </div>
              </div>
            ))}
            {loading && (
              <div className="cm-row cm-bot">
                <div className="cm-avatar">🤖</div>
                <div className="cm-body">
                  <div className="cm-bubble cm-bubble-bot cm-typing"><span/><span/><span/></div>
                </div>
              </div>
            )}
            <div ref={endRef} />
          </div>

          <div className="chat-input-area">
            <div className="chat-chips">
              {CHIPS.slice(0,5).map(c => <button key={c} className="chat-chip" onClick={() => send(c)}>{c}</button>)}
            </div>
            <div className="chat-input-row">
              <textarea
                ref={inputRef}
                className="chat-textarea"
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyDown={handleKey}
                placeholder="Describe your equipment issue..."
                rows={2}
                maxLength={2000}
                disabled={loading}
              />
              <button className="chat-send" onClick={() => send()} disabled={loading || !input.trim()}>
                {loading ? '⏳' : '➤'}
              </button>
            </div>
            <div className="chat-hint">Enter to send · Shift+Enter for new line</div>
          </div>
        </div>
      </div>
    </div>
  );
}
