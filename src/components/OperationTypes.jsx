export default function OperationTypes() {
  const operations = [
    { name: 'Cataract Surgery', desc: 'Phacoemulsification - 15 min, same-day discharge', icon: '🔮' },
    { name: 'LASIK / SMILE', desc: 'Laser vision correction - no glasses', icon: '⚡' },
    { name: 'Glaucoma Treatment', desc: 'Laser & surgery for pressure control', icon: '💧' },
    { name: 'Retinal Surgery', desc: 'Vitrectomy, detachment repair', icon: '🩺' },
    { name: 'Squint Correction', desc: 'Pediatric & adult strabismus', icon: '👁️' },
    { name: 'Eye Trauma', desc: 'Emergency injury management', icon: '🆘' },
  ];

  return (
    <section id="operations" className="operation-types">
      <h2>Operation Types & Procedures</h2>
      <p className="section-desc">Hamare yahan kiye jaane wale major eye surgeries</p>
      
      <div className="flowchart-container">
        <h3>Operation Flow — Kaise hota hai?</h3>
        <svg viewBox="0 0 600 280" className="ops-flowchart">
          <defs>
            <marker id="arrow2" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
              <path d="M0,0 L0,6 L9,3 z" fill="var(--primary)" />
            </marker>
          </defs>
          <rect x="20" y="30" width="100" height="50" rx="10" fill="#e0f2fe" stroke="#0ea5e9" />
          <text x="70" y="58" textAnchor="middle" fill="#0369a1" fontWeight="600">Appointment</text>
          
          <line x1="120" y1="55" x2="180" y2="55" stroke="var(--primary)" strokeWidth="2" markerEnd="url(#arrow2)" />
          <rect x="180" y="30" width="100" height="50" rx="10" fill="#e0f2fe" stroke="#0ea5e9" />
          <text x="230" y="58" textAnchor="middle" fill="#0369a1" fontWeight="600">Pre-Op Check</text>
          
          <line x1="280" y1="55" x2="340" y2="55" stroke="var(--primary)" strokeWidth="2" markerEnd="url(#arrow2)" />
          <rect x="340" y="30" width="100" height="50" rx="10" fill="#d1fae5" stroke="#059669" />
          <text x="390" y="58" textAnchor="middle" fill="#047857" fontWeight="600">Consent</text>
          
          <line x1="440" y1="55" x2="500" y2="55" stroke="var(--primary)" strokeWidth="2" markerEnd="url(#arrow2)" />
          <rect x="500" y="30" width="100" height="50" rx="10" fill="#fef3c7" stroke="#d97706" />
          <text x="550" y="58" textAnchor="middle" fill="#b45309" fontWeight="600">Surgery</text>
          
          <line x1="550" y2="80" x2="550" y2="130" stroke="var(--primary)" strokeWidth="2" markerEnd="url(#arrow2)" />
          <rect x="500" y="130" width="100" height="50" rx="10" fill="#dcfce7" stroke="#16a34a" />
          <text x="550" y="158" textAnchor="middle" fill="#15803d" fontWeight="600">Recovery</text>
          
          <line x1="500" y1="155" x2="200" y2="155" stroke="var(--primary)" strokeWidth="2" markerEnd="url(#arrow2)" strokeDasharray="4" />
          <rect x="120" y="130" width="100" height="50" rx="10" fill="#fce7f3" stroke="#db2777" />
          <text x="170" y="158" textAnchor="middle" fill="#be185d" fontWeight="600">Follow-up</text>
        </svg>
      </div>

      <div className="operations-grid">
        {operations.map((op) => (
          <div key={op.name} className="op-card">
            <span className="op-icon">{op.icon}</span>
            <h3>{op.name}</h3>
            <p>{op.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
