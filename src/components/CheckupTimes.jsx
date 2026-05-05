export default function CheckupTimes() {
  const schedule = [
    { day: 'Monday - Friday', time: '9:00 AM - 1:00 PM', slot: 'Morning OPD' },
    { day: 'Monday - Friday', time: '4:00 PM - 8:00 PM', slot: 'Evening OPD' },
    { day: 'Saturday', time: '9:00 AM - 2:00 PM', slot: 'Half Day' },
    { day: 'Sunday', time: '10:00 AM - 12:00 PM', slot: 'Emergency Only' },
  ];

  return (
    <section id="checkup" className="checkup-times">
      <h2>Checkup & OPD Timings</h2>
      <p className="section-desc">Aap kab aayein — yahan dekhen</p>
      <div className="schedule-flowchart">
        <svg viewBox="0 0 400 200" className="flowchart-svg">
          <defs>
            <marker id="arrow" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
              <path d="M0,0 L0,6 L9,3 z" fill="var(--primary)" />
            </marker>
          </defs>
          <rect x="50" y="20" width="120" height="40" rx="8" fill="var(--primary)" fillOpacity="0.2" stroke="var(--primary)" />
          <text x="110" y="45" textAnchor="middle" fill="var(--primary-dark)" fontWeight="600">Visit Hospital</text>
          <line x1="170" y1="40" x2="230" y2="40" stroke="var(--primary)" strokeWidth="2" markerEnd="url(#arrow)" />
          <rect x="230" y="20" width="120" height="40" rx="8" fill="var(--primary)" fillOpacity="0.2" stroke="var(--primary)" />
          <text x="290" y="45" textAnchor="middle" fill="var(--primary-dark)" fontWeight="600">Register OPD</text>
          <line x1="290" y1="60" x2="290" y2="100" stroke="var(--primary)" strokeWidth="2" markerEnd="url(#arrow)" />
          <rect x="230" y="100" width="120" height="40" rx="8" fill="var(--primary)" fillOpacity="0.2" stroke="var(--primary)" />
          <text x="290" y="125" textAnchor="middle" fill="var(--primary-dark)" fontWeight="600">Doctor Checkup</text>
          <line x1="350" y1="120" x2="390" y2="120" stroke="var(--primary)" strokeWidth="2" markerEnd="url(#arrow)" />
          <rect x="330" y="100" width="60" height="40" rx="8" fill="var(--accent)" fillOpacity="0.15" stroke="var(--accent)" />
          <text x="360" y="125" textAnchor="middle" fill="var(--accent)" fontWeight="600" fontSize="12">Done</text>
        </svg>
      </div>
      <div className="schedule-table">
        {schedule.map((row, i) => (
          <div key={i} className="schedule-row">
            <span className="day">{row.day}</span>
            <span className="time">{row.time}</span>
            <span className="slot">{row.slot}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
