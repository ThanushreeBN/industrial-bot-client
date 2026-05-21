import React, { useState, useRef, useEffect } from 'react';
import './SectionPage.css';
import './Support.css';

const experts = [
  { id:1, name:'James Carter',   role:'Electrical Systems Engineer',  status:'Available', avatar:'JC', rating:4.9, cases:312, online: true,  specialties:['Motors','PLCs','Drives','Arc Flash'],
    responses: [
      "Hello! I'm James Carter, Electrical Systems Engineer. How can I help you today?",
      "Can you describe the symptoms in more detail? Any fault codes or alarm messages?",
      "Based on what you've described, I'd recommend checking the supply voltage on all three phases first. Use a clamp meter and verify it's within ±5% of rated voltage.",
      "That's a common issue with motors in high-ambient environments. Make sure the cooling fins are clear and the fan is rotating correctly.",
      "I'd also recommend doing an insulation resistance test with a megohmmeter. Readings below 1MΩ indicate winding degradation.",
      "Good. Once you've done those checks, let me know the readings and we can narrow it down further.",
      "For VFD-related issues, check the drive fault log — it stores the last 10 faults with timestamps. That will tell us exactly what triggered the trip.",
      "Is there anything else I can help you with regarding the electrical system?"
    ]
  },
  { id:2, name:'Maria Santos',   role:'Hydraulics & Pneumatics Tech', status:'Available', avatar:'MS', rating:4.8, cases:278, online: true,  specialties:['Hydraulics','Pneumatics','Valves','Cylinders'],
    responses: [
      "Hi there! Maria Santos here, specializing in hydraulics and pneumatics. What's the issue?",
      "Hydraulic problems can have several root causes. Can you tell me the system pressure and oil temperature readings?",
      "Cylinder drift is usually caused by worn piston seals or a leaking directional valve. Let's isolate which one it is.",
      "First, close the manual shutoff valves to isolate the cylinder. If the drift stops, the fault is in the valve circuit. If it continues, it's the cylinder seals.",
      "For the valve, remove the spool and inspect for scoring or contamination. Contaminated oil is the #1 cause of valve spool sticking.",
      "Make sure you take an oil sample — if the oil is dark or has a metallic smell, it needs changing and the system needs flushing.",
      "Always depressurize the system completely before disconnecting any hose or fitting. Hydraulic injection injuries are extremely serious.",
      "Let me know what you find after the isolation test and we'll go from there."
    ]
  },
  { id:3, name:'David Kim',      role:'Rotating Equipment Specialist', status:'Busy',     avatar:'DK', rating:4.9, cases:445, online: false, specialties:['Pumps','Compressors','Gearboxes','Bearings'],
    responses: [
      "Hi, David Kim here. I'm currently finishing up with another case — I'll be with you shortly.",
      "Thanks for your patience. Now, what rotating equipment issue are you dealing with?",
      "Pump cavitation is very recognizable — that crackling noise is the sound of vapor bubbles collapsing. Check your suction pressure first.",
      "The suction vacuum should be less than 5 inHg. Anything higher means the pump is starved for fluid.",
      "Check the suction strainer — a clogged strainer is the most common cause of cavitation in centrifugal pumps.",
      "Also verify the fluid temperature. Hot fluid has lower vapor pressure, which makes cavitation much more likely.",
      "For bearing issues, vibration analysis is the best diagnostic tool. High-frequency peaks in the spectrum indicate bearing defects.",
      "Is there anything else about the rotating equipment I can help with?"
    ]
  },
  { id:4, name:'Sarah Thompson', role:'Boiler & HVAC Engineer',        status:'Available', avatar:'ST', rating:4.7, cases:189, online: true,  specialties:['Boilers','HVAC','Steam Systems','Combustion'],
    responses: [
      "Hello! Sarah Thompson here, Boiler and HVAC specialist. What can I help you with?",
      "Boiler issues require immediate attention — safety is the top priority. Is the boiler currently operating or shut down?",
      "Low water level is a critical emergency. If the level is critically low, shut down the burner immediately. Do NOT add cold water to a hot dry boiler.",
      "Once safely shut down, check the feedwater pump operation and discharge pressure. Also verify the feedwater control valve is opening correctly.",
      "Blow down the water level gauge glass to verify it's not giving a false reading — a blocked gauge is more common than people think.",
      "For burner issues, check the ignition electrode gap (should be 3–4mm) and clean the flame sensor. Also verify all safety interlocks are satisfied.",
      "Make sure you have a valid boiler inspection certificate and that all safety valves are tested regularly.",
      "Is there anything else about the boiler or steam system I can assist with?"
    ]
  },
];

const faqs = [
  { q:'What is LOTO and when is it required?', a:'Lockout/Tagout (LOTO) is an energy isolation procedure required before any maintenance, repair, or inspection of equipment that could unexpectedly energize or release stored energy. It must be applied before every maintenance task without exception. Each worker applies their own personal lock to every energy isolation point.' },
  { q:'How often should hydraulic oil be changed?', a:'Hydraulic oil should be changed annually or every 2,000–4,000 operating hours, whichever comes first. Oil sample analysis every 3 months can extend intervals if results are within specification. Always change when oil appears dark, cloudy, or has a burnt smell. Contaminated oil is the #1 cause of hydraulic component failure.' },
  { q:'What causes motor bearings to fail prematurely?', a:'Common causes include over-greasing or under-greasing, misalignment, excessive vibration, electrical fluting (from VFD), contamination, and operating beyond rated load. Vibration analysis and regular lubrication per OEM schedule prevent most bearing failures. Always use the correct grease type and quantity specified by the OEM.' },
  { q:'How do I identify pump cavitation?', a:'Cavitation produces a distinctive crackling or rattling noise (like gravel in the pump). Other signs include fluctuating discharge pressure, reduced flow rate (typically 20–40% drop), increased vibration, and pitting damage on the impeller. Check suction pressure — it should not be below the fluid vapor pressure. Verify NPSH available exceeds NPSH required from the pump curve.' },
  { q:'What PPE is required for working on live electrical panels?', a:'Arc flash PPE is required: arc-rated face shield or hood, arc-rated gloves rated for the voltage, arc-rated clothing (shirt, pants or coverall) with appropriate cal/cm² rating, safety glasses underneath, and leather safety boots. The arc flash hazard level (determined by arc flash study) determines the required PPE category (1–4). Never work on live panels alone.' },
  { q:'How do I perform a proper shaft alignment?', a:'Use a laser alignment tool for best results. Apply LOTO first. Mount the laser transmitter and receiver on the shafts. Rotate both shafts and record readings at 0°, 90°, 180°, and 270°. The software calculates required shim values and horizontal moves. Adjust vertical alignment first (shims under feet), then horizontal (jackscrews). Re-check after tightening hold-down bolts. Acceptable tolerance is typically <0.05mm parallel offset and <0.05mm/100mm angular.' },
  { q:'What is the difference between preventive and predictive maintenance?', a:'Preventive maintenance (PM) is time-based — tasks are performed on a fixed schedule regardless of equipment condition (e.g., change oil every 3 months). Predictive maintenance (PdM) is condition-based — maintenance is performed when monitoring data indicates a developing fault (e.g., change oil when oil analysis shows degradation). PdM reduces unnecessary maintenance and catches faults earlier, but requires monitoring equipment and expertise.' },
];

export default function Support() {
  const [openFaq, setOpenFaq]       = useState(null);
  const [submitted, setSubmitted]   = useState(false);
  const [chatExpert, setChatExpert] = useState(null);
  const [chatMessages, setChatMessages] = useState([]);
  const [chatInput, setChatInput]   = useState('');
  const [isTyping, setIsTyping]     = useState(false);
  const [responseIdx, setResponseIdx] = useState({});
  const [form, setForm] = useState({ name:'', equipment:'', issue:'', priority:'Medium' });
  const chatEndRef = useRef(null);

  useEffect(() => { chatEndRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [chatMessages, isTyping]);

  const openChat = (expert) => {
    if (expert.status === 'Busy') return;
    setChatExpert(expert);
    setResponseIdx(prev => ({ ...prev, [expert.id]: 0 }));
    setChatMessages([{
      id: Date.now(), from: 'expert',
      text: expert.responses[0],
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }]);
    setChatInput('');
  };

  const closeChat = () => { setChatExpert(null); setChatMessages([]); };

  const sendChat = () => {
    if (!chatInput.trim() || isTyping) return;
    const userMsg = {
      id: Date.now(), from: 'user',
      text: chatInput.trim(),
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    setChatMessages(prev => [...prev, userMsg]);
    setChatInput('');
    setIsTyping(true);

    const currentIdx = responseIdx[chatExpert.id] || 0;
    const nextIdx = Math.min(currentIdx + 1, chatExpert.responses.length - 1);
    setResponseIdx(prev => ({ ...prev, [chatExpert.id]: nextIdx }));

    setTimeout(() => {
      setChatMessages(prev => [...prev, {
        id: Date.now() + 1, from: 'expert',
        text: chatExpert.responses[nextIdx],
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }]);
      setIsTyping(false);
    }, 1200 + Math.random() * 800);
  };

  const handleSubmit = (e) => { e.preventDefault(); setSubmitted(true); };

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <h1 className="page-title">Live Support</h1>
          <p className="page-sub">Connect with maintenance experts or submit a support ticket</p>
        </div>
        <div className="support-hours">🕐 Support: Mon–Fri 6AM–10PM</div>
      </div>

      <div className="support-grid">
        {/* Experts */}
        <div className="support-section">
          <h2 className="section-heading">👨‍🔧 Available Experts</h2>
          <div className="experts-list">
            {experts.map(e => (
              <div key={e.id} className="expert-card">
                <div className="expert-top">
                  <div className="expert-avatar-wrap">
                    <div className="expert-avatar">{e.avatar}</div>
                    <span className={`online-dot ${e.online ? 'dot-online' : 'dot-offline'}`} />
                  </div>
                  <div className="expert-info">
                    <span className="expert-name">{e.name}</span>
                    <span className="expert-role">{e.role}</span>
                    <div className="expert-meta">
                      <span className="expert-rating">⭐ {e.rating}</span>
                      <span className="expert-cases">{e.cases} cases resolved</span>
                    </div>
                  </div>
                  <span className={`expert-status ${e.status === 'Available' ? 'est-avail' : 'est-busy'}`}>{e.status}</span>
                </div>
                <div className="expert-specs">
                  {e.specialties.map(s => <span key={s} className="spec-tag">{s}</span>)}
                </div>
                <button
                  className={`connect-btn ${e.status !== 'Available' ? 'disabled' : ''}`}
                  disabled={e.status !== 'Available'}
                  onClick={() => openChat(e)}
                >
                  {e.status === 'Available' ? '💬 Connect Now' : '⏳ Currently Busy'}
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Ticket Form */}
        <div className="support-section">
          <h2 className="section-heading">🎫 Submit Support Ticket</h2>
          {submitted ? (
            <div className="ticket-success">
              <div className="ts-icon">✅</div>
              <h3>Ticket Submitted Successfully</h3>
              <p>Ticket <strong>#TKT-{Math.floor(Math.random()*9000)+1000}</strong> has been created. An expert will respond within 2 hours during business hours.</p>
              <div className="ticket-details">
                <div className="td-row"><span>Equipment:</span><strong>{form.equipment || '—'}</strong></div>
                <div className="td-row"><span>Priority:</span><strong>{form.priority}</strong></div>
                <div className="td-row"><span>Submitted by:</span><strong>{form.name || '—'}</strong></div>
                <div className="td-row"><span>Status:</span><strong style={{color:'#16a34a'}}>Open</strong></div>
              </div>
              <button className="ts-btn" onClick={() => { setSubmitted(false); setForm({ name:'', equipment:'', issue:'', priority:'Medium' }); }}>
                Submit Another Ticket
              </button>
            </div>
          ) : (
            <form className="ticket-form" onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Your Name *</label>
                <input type="text" placeholder="e.g. John Smith" value={form.name} onChange={e => setForm({...form, name: e.target.value})} required />
              </div>
              <div className="form-group">
                <label>Equipment Name *</label>
                <input type="text" placeholder="e.g. Centrifugal Pump A" value={form.equipment} onChange={e => setForm({...form, equipment: e.target.value})} required />
              </div>
              <div className="form-group">
                <label>Priority Level</label>
                <select value={form.priority} onChange={e => setForm({...form, priority: e.target.value})}>
                  <option>Low</option><option>Medium</option><option>High</option><option>Critical</option>
                </select>
              </div>
              <div className="form-group">
                <label>Issue Description *</label>
                <textarea
                  placeholder="Describe the problem in detail — symptoms, alarms, sounds, operating conditions, what you've already tried..."
                  rows={5}
                  value={form.issue}
                  onChange={e => setForm({...form, issue: e.target.value})}
                  required
                />
              </div>
              <button type="submit" className="submit-ticket-btn">🎫 Submit Ticket →</button>
            </form>
          )}
        </div>

        {/* FAQ */}
        <div className="support-section support-full">
          <h2 className="section-heading">❓ Frequently Asked Questions</h2>
          <div className="faq-list">
            {faqs.map((f, i) => (
              <div key={i} className={`faq-item ${openFaq === i ? 'open' : ''}`}>
                <button className="faq-q" onClick={() => setOpenFaq(openFaq === i ? null : i)}>
                  <span>{f.q}</span>
                  <span className="faq-arrow">{openFaq === i ? '▲' : '▼'}</span>
                </button>
                {openFaq === i && <div className="faq-a">{f.a}</div>}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Chat Modal */}
      {chatExpert && (
        <div className="chat-modal-overlay" onClick={e => e.target === e.currentTarget && closeChat()}>
          <div className="chat-modal">
            <div className="chat-modal-header">
              <div className="chat-modal-expert">
                <div className="expert-avatar-wrap">
                  <div className="expert-avatar">{chatExpert.avatar}</div>
                  <span className="online-dot dot-online" />
                </div>
                <div>
                  <div className="cm-expert-name">{chatExpert.name}</div>
                  <div className="cm-expert-role">{chatExpert.role}</div>
                </div>
              </div>
              <button className="chat-modal-close" onClick={closeChat}>✕</button>
            </div>

            <div className="chat-modal-messages">
              {chatMessages.map(m => (
                <div key={m.id} className={`chat-msg chat-msg-${m.from}`}>
                  {m.from === 'expert' && <div className="chat-msg-avatar">{chatExpert.avatar}</div>}
                  <div className="chat-msg-body">
                    <div className={`chat-msg-bubble chat-msg-bubble-${m.from}`}>{m.text}</div>
                    <span className="chat-msg-time">{m.time}</span>
                  </div>
                </div>
              ))}
              {isTyping && (
                <div className="chat-msg chat-msg-expert">
                  <div className="chat-msg-avatar">{chatExpert.avatar}</div>
                  <div className="chat-msg-body">
                    <div className="chat-msg-bubble chat-msg-bubble-expert chat-typing">
                      <span/><span/><span/>
                    </div>
                  </div>
                </div>
              )}
              <div ref={chatEndRef} />
            </div>

            <div className="chat-modal-input">
              <input
                type="text"
                placeholder="Type your message..."
                value={chatInput}
                onChange={e => setChatInput(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && sendChat()}
                disabled={isTyping}
                autoFocus
              />
              <button className="chat-modal-send" onClick={sendChat} disabled={isTyping || !chatInput.trim()}>➤</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
