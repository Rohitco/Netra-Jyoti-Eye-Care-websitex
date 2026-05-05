import { useState } from 'react';

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Facilities', href: '#facilities' },
    { label: 'Checkup', href: '#checkup' },
    { label: 'Operations', href: '#operations' },
    { label: 'Appointments', href: '#appointments' },
    { label: 'AI Assistant', href: '#ai-agent' },
  ];

  return (
    <header className="header">
      <div className="header-inner">
        <a href="#home" className="logo">
          <span className="logo-icon">👁️</span>
          <span>Netra Jyoti Eye Care</span>
        </a>
        <nav className={`nav ${mobileOpen ? 'open' : ''}`}>
          {navItems.map((item) => (
            <a key={item.label} href={item.href} onClick={() => setMobileOpen(false)}>
              {item.label}
            </a>
          ))}
        </nav>
        <button
          className="mobile-toggle"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? '✕' : '☰'}
        </button>
      </div>
    </header>
  );
}
