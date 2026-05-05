import { useState, useRef, useEffect, useMemo } from 'react';

const HINGLISH_RESPONSES = {
  hi: [
    "Namaste! Kaise ho aap? Main Netra Jyoti Eye Care ka AI assistant hoon. Kya main aapki appointment book karne mein help kar sakta hoon?",
    "Hello! Welcome to Netra Jyoti. Appointment book karna hai toh bataiye!",
  ],
  appointment: [
    "Bilkul! Appointment ke liye aapka naam, phone number aur preferred date bataiye. Ya phir niche wale form se directly book kar sakte hain.",
    "Appointment book karna bahut easy hai. Pehle aap batao - kab aana hai? Kaun sa time prefer karte ho?",
  ],
  time: [
    "OPD timings: Mon-Fri 9 AM-1 PM aur 4-8 PM. Saturday 9 AM-2 PM. Sunday sirf emergency.",
    "Hum Monday se Friday tak subah 9 baje se 1 baje tak aur shaam 4 se 8 baje tak khule hain.",
  ],
  address: [
    "Hum Mathura mein hain: Plot 42, Krishna Nagar, Near Vrindavan Road, Mathura - 281001, UP.",
    "Address: Krishna Nagar, Vrindavan Road ke paas, Mathura. PIN - 281001.",
  ],
  doctor: [
    "Hamare paas MBBS aur ophthalmology specialized doctors hain. 10+ years experience ke saath.",
    "Haan, sabhi doctors MBBS certified hain aur eye care mein experts.",
  ],
  cataract: [
    "Cataract surgery hamare yahan hoti hai. Phacoemulsification technique - 15 min, same-day discharge. Cost ke liye call karein.",
    "Cataract operation mein hamara team expert hai. Quick recovery, modern equipment.",
  ],
  lasik: [
    "LASIK aur SMILE laser vision correction dono available hain. Pehle free screening aayiye.",
    "Chashma hataana hai? LASIK option hai. Consultation ke liye appointment le lo.",
  ],
  cost: [
    "Cost procedure pe depend karta hai. Free consultation mein detailed estimate milega. Call: 0562-2345678",
    "Har surgery ka alag rate hai. OPD aake checkup karein, phir exact cost batayenge.",
  ],
  default: [
    "Samajh nahi aaya. Kya aap appointment book karna chahte hain? Ya koi specific sawal hai?",
    "Thoda clear bataiye please. Aap eye checkup ke liye aana chahte hain?",
  ],
};

function getResponse(text) {
  const t = text.toLowerCase().trim();
  if (/\b(hi|hello|namaste|hey)\b/.test(t)) return HINGLISH_RESPONSES.hi;
  if (/\b(appointment|book|appoint)\b/.test(t)) return HINGLISH_RESPONSES.appointment;
  if (/\b(time|timing|kab|opd|hours)\b/.test(t)) return HINGLISH_RESPONSES.time;
  if (/\b(address|pata|kahan|location|mathura)\b/.test(t)) return HINGLISH_RESPONSES.address;
  if (/\b(doctor|mbbs|specialist)\b/.test(t)) return HINGLISH_RESPONSES.doctor;
  if (/\b(cataract)\b/.test(t)) return HINGLISH_RESPONSES.cataract;
  if (/\b(lasik|chashma|glasses)\b/.test(t)) return HINGLISH_RESPONSES.lasik;
  if (/\b(cost|price|kitna|fee)\b/.test(t)) return HINGLISH_RESPONSES.cost;
  return HINGLISH_RESPONSES.default;
}

function isIndianLang(lang) {
  const l = (lang || '').toLowerCase();
  return l === 'hi-in' || l === 'hi_in' || l === 'en-in' || l === 'en_in';
}

function normalizeLang(lang) {
  return (lang || '').toLowerCase().replace('_', '-');
}

function langMatchesAccent(voiceLang, accentLang) {
  const v = normalizeLang(voiceLang);
  const a = normalizeLang(accentLang);
  if (!v || !a) return false;
  if (v === a) return true;
  const vBase = v.split('-')[0];
  const aBase = a.split('-')[0];
  return vBase && aBase && vBase === aBase;
}

function pickPreferredFemaleVoice(voices, accentLang) {
  if (!Array.isArray(voices) || voices.length === 0) return null;

  const v = voices.slice();
  const matchAccent = accentLang ? v.filter((x) => langMatchesAccent(x.lang, accentLang)) : [];
  const indian = v.filter((x) => isIndianLang(x.lang));

  const femaleHints = ['female', 'woman', 'heera', 'kalpana', 'zira', 'neerja', 'siri'];
  const maleHints = ['male', 'man', 'hemant', 'ravi', 'david', 'mark', 'george'];

  const score = (voice) => {
    const name = `${voice.name || ''} ${voice.voiceURI || ''}`.toLowerCase();
    let s = 0;
    const vLang = normalizeLang(voice.lang);
    const aLang = normalizeLang(accentLang);
    if (aLang && vLang === aLang) s += 55;
    if (aLang && langMatchesAccent(vLang, aLang)) s += 25;
    if (vLang.startsWith('hi')) s += 15;
    if (isIndianLang(voice.lang)) s += 20;
    if (voice.localService) s += 5;
    for (const h of femaleHints) if (name.includes(h)) s += 30;
    for (const h of maleHints) if (name.includes(h)) s -= 30;
    return s;
  };

  const pool = matchAccent.length ? matchAccent : indian.length ? indian : v;
  pool.sort((a, b) => score(b) - score(a));
  return pool[0] || null;
}

export default function AIAgent() {
  const [messages, setMessages] = useState([
    { role: 'bot', text: 'Namaste! Main Netra Jyoti Eye Care ka AI assistant hoon. Aap text ya voice se appointment book kar sakte hain. Kya help chahiye?' }
  ]);
  const [input, setInput] = useState('');
  const [listening, setListening] = useState(false);
  const [recognition, setRecognition] = useState(null);
  const [ttsVoices, setTtsVoices] = useState([]);
  const [selectedVoiceURI, setSelectedVoiceURI] = useState('');
  const [ttsRate, setTtsRate] = useState(0.82);
  const [ttsPitch, setTtsPitch] = useState(1.15);
  const [ttsVolume, setTtsVolume] = useState(1);
  const [ttsAccent, setTtsAccent] = useState('en-IN');
  const [activeMode, setActiveMode] = useState('chat'); // chat | flows | analytics
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  useEffect(() => {
    if (!('speechSynthesis' in window)) return;
    const synth = window.speechSynthesis;

    const load = () => {
      const vs = synth.getVoices();
      if (vs && vs.length) setTtsVoices(vs);
    };

    load();
    synth.onvoiceschanged = load;

    return () => {
      if (synth.onvoiceschanged === load) synth.onvoiceschanged = null;
    };
  }, []);

  useEffect(() => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SpeechRecognition) {
      const rec = new SpeechRecognition();
      rec.lang = 'hi-IN';
      rec.continuous = false;
      rec.interimResults = false;
      rec.onresult = (e) => {
        const transcript = e.results[0][0].transcript;
        setInput(transcript);
        setListening(false);
      };
      rec.onerror = () => setListening(false);
      setRecognition(rec);
    }
  }, []);

  const preferredVoice = useMemo(
    () => pickPreferredFemaleVoice(ttsVoices, ttsAccent),
    [ttsVoices, ttsAccent],
  );

  useEffect(() => {
    if (!ttsVoices.length) return;
    if (selectedVoiceURI) return;
    if (preferredVoice?.voiceURI) setSelectedVoiceURI(preferredVoice.voiceURI);
  }, [ttsVoices, preferredVoice, selectedVoiceURI]);

  const selectedVoice = useMemo(() => {
    if (!selectedVoiceURI) return preferredVoice;
    return ttsVoices.find((v) => v.voiceURI === selectedVoiceURI) || preferredVoice;
  }, [ttsVoices, selectedVoiceURI, preferredVoice]);

  const speak = (text) => {
    if ('speechSynthesis' in window) {
      const synth = window.speechSynthesis;
      synth.cancel(); // prevent overlap; improves clarity
      synth.resume?.(); // Chrome sometimes pauses TTS

      const u = new SpeechSynthesisUtterance(text);
      u.lang = ttsAccent || 'en-IN';

      if (selectedVoice) u.voice = selectedVoice;

      // Clearer + easier to hear
      u.volume = ttsVolume;
      u.rate = ttsRate;
      u.pitch = ttsPitch;

      synth.speak(u);
    }
  };

  const startListening = () => {
    if (!recognition) {
      alert('Voice input support nahi hai is browser mein. Chrome try karein.');
      return;
    }
    setListening(true);
    recognition.start();
  };

  const sendMessage = () => {
    if (!input.trim()) return;
    const userMsg = { role: 'user', text: input.trim() };
    setMessages((m) => [...m, userMsg]);
    setInput('');

    setTimeout(() => {
      const opts = getResponse(userMsg.text);
      const reply = opts[Math.floor(Math.random() * opts.length)];
      setMessages((m) => [...m, { role: 'bot', text: reply }]);
      speak(reply);
    }, 500);
  };

  const stitchedPanels = {
    chat: {
      title: 'Smart Appointment Copilot',
      subtitle: 'Hinglish conversation optimized for patients',
      bullets: [
        'Understands timing, address, doctors & common queries',
        'Guided questions to reach booking in under 60 seconds',
        'Voice + text stitched together for smoother flow',
      ],
    },
    flows: {
      title: 'Stitched Patient Flows',
      subtitle: 'Visual journey from “Hi” to “Booked”',
      bullets: [
        'Greeting → Symptoms → Timing → Doctor preference',
        'Branching for cataract, LASIK & general checkup',
        'Fallback flows when user message is unclear',
      ],
    },
    analytics: {
      title: 'Conversation Analytics',
      subtitle: 'At-a-glance insights (static demo)',
      bullets: [
        'Top intents: Appointment, Timings, Address, Cost',
        'Peak engagement: 9–11 AM & 6–9 PM',
        '80%+ flows complete without human handoff',
      ],
    },
  };

  const currentPanel = stitchedPanels[activeMode];

  return (
    <section id="ai-agent" className="ai-agent">
      <div className="ai-layout">
        <div className="ai-left">
          <h2>AI Appointment Assistant</h2>
          <p className="section-desc">
            Text + Voice stitched together for a smooth Hinglish booking experience.
          </p>

          <div className="ai-stitch-tabs" role="tablist" aria-label="AI Stitch views">
            <button
              type="button"
              className={`ai-tab ${activeMode === 'chat' ? 'active' : ''}`}
              onClick={() => setActiveMode('chat')}
              role="tab"
              aria-selected={activeMode === 'chat'}
            >
              Live chat
            </button>
            <button
              type="button"
              className={`ai-tab ${activeMode === 'flows' ? 'active' : ''}`}
              onClick={() => setActiveMode('flows')}
              role="tab"
              aria-selected={activeMode === 'flows'}
            >
              Flows
            </button>
            <button
              type="button"
              className={`ai-tab ${activeMode === 'analytics' ? 'active' : ''}`}
              onClick={() => setActiveMode('analytics')}
              role="tab"
              aria-selected={activeMode === 'analytics'}
            >
              Analytics
            </button>
          </div>

          <div className="ai-stitch-panel">
            <h3>{currentPanel.title}</h3>
            <p>{currentPanel.subtitle}</p>
            <ul>
              {currentPanel.bullets.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>

            <div className="ai-pill-row">
              <span className="ai-pill">No backend required (demo)</span>
              <span className="ai-pill">Runs fully in browser</span>
              <span className="ai-pill">Inspired by Stitch-style AI UIs</span>
            </div>
          </div>
        </div>

        <div className="ai-right">
          <div className="ai-agent-box">
            <div className="ai-header">
              <span className="ai-avatar">🤖</span>
              <div>
                <h3>Netra Jyoti AI</h3>
                <p>Voice & Text support • Hinglish</p>
              </div>
            </div>

            <div className="ai-controls" aria-label="Voice settings">
              <div className="ai-control">
                <label>Accent</label>
                <select
                  value={ttsAccent}
                  onChange={(e) => {
                    const next = e.target.value;
                    setTtsAccent(next);
                    setSelectedVoiceURI('');
                  }}
                  aria-label="Select accent"
                >
                  <option value="en-IN">English (India) – Hinglish</option>
                  <option value="hi-IN">Hindi (India)</option>
                  <option value="en-US">English (US)</option>
                  <option value="en-GB">English (UK)</option>
                </select>
              </div>

              <div className="ai-control">
                <label>Voice</label>
                <select
                  value={selectedVoiceURI}
                  onChange={(e) => setSelectedVoiceURI(e.target.value)}
                  disabled={!ttsVoices.length}
                  aria-label="Select voice"
                >
                  {ttsVoices.length ? (
                    ttsVoices
                      .filter((v) => langMatchesAccent(v.lang, ttsAccent) || isIndianLang(v.lang))
                      .sort((a, b) => (a.name || '').localeCompare(b.name || ''))
                      .map((v) => (
                        <option key={v.voiceURI} value={v.voiceURI}>
                          {(v.name || 'Voice') + ' • ' + (v.lang || '')}
                        </option>
                      ))
                  ) : (
                    <option value="">Loading voices…</option>
                  )}
                </select>
              </div>

              <div className="ai-control">
                <label>Speed</label>
                <input
                  type="range"
                  min="0.65"
                  max="1"
                  step="0.01"
                  value={ttsRate}
                  onChange={(e) => setTtsRate(Number(e.target.value))}
                  aria-label="Speech speed"
                />
              </div>

              <div className="ai-control">
                <label>Volume</label>
                <input
                  type="range"
                  min="0.2"
                  max="1"
                  step="0.05"
                  value={ttsVolume}
                  onChange={(e) => setTtsVolume(Number(e.target.value))}
                  aria-label="Speech volume"
                />
              </div>

              <button
                type="button"
                className="ai-test-voice"
                onClick={() =>
                  speak(
                    'Namaste! Main Netra Jyoti AI assistant hoon. Aapki awaaz ab clear aa rahi hai?',
                  )
                }
              >
                Test voice
              </button>
            </div>

            <div className="chat-messages">
              {messages.map((msg, i) => (
                <div key={i} className={`msg ${msg.role}`}>
                  <span className="msg-text">{msg.text}</span>
                </div>
              ))}
              <div ref={messagesEndRef} />
            </div>

            <div className="chat-input-wrap">
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
                placeholder="Type karein ya mic pe click karein..."
              />
              <button
                type="button"
                className={`mic-btn ${listening ? 'listening' : ''}`}
                onClick={startListening}
                title="Voice input"
              >
                🎤
              </button>
              <button type="button" className="send-btn" onClick={sendMessage}>
                Send
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
