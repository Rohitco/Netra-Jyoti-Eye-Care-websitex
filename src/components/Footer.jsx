export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <span className="logo-icon">👁️</span>
          <span>Netra Jyoti Eye Care</span>
        </div>
        <div className="footer-links">
          <a href="#about">About</a>
          <a href="#facilities">Facilities</a>
          <a href="#appointments">Appointments</a>
          <a href="#ai-agent">AI Assistant</a>
        </div>
        <div className="footer-address">
          Plot 42, Krishna Nagar, Near Vrindavan Road<br />
          Mathura - 281001, Uttar Pradesh<br />
          📞 +91 98765 43210 | 0562-2345678
        </div>
        <p className="copyright">© {new Date().getFullYear()} Netra Jyoti Eye Care. All rights reserved.</p>
      </div>
    </footer>
  );
}
