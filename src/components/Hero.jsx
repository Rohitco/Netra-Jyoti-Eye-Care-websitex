export default function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hero-bg">
        <img
          src="https://images.unsplash.com/photo-1505751172876-fa1923c5c528?w=1920&q=80"
          alt="Modern eye care hospital"
        />
        <div className="hero-overlay" />
      </div>
      <div className="hero-content">
        <h1>
          <span className="hero-badge">MBBS Certified Doctors</span>
          Premium Eye Care in Mathura
        </h1>
        <p>
          Netra Jyoti Eye Care — Aapki aankhon ki sehat hamari zimmedari. 
          Mathura mein expert ophthalmologists ke saath comprehensive eye care.
        </p>
        <div className="hero-actions">
          <a href="#appointments" className="btn btn-primary">Online Appointment Book karein</a>
          <a href="#ai-agent" className="btn btn-outline">AI Assistant se baat karein</a>
        </div>
      </div>
    </section>
  );
}
