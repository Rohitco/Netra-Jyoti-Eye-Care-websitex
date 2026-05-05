import { useState } from 'react';

export default function Appointments() {
  const [form, setForm] = useState({ name: '', phone: '', date: '', time: '', reason: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  return (
    <section id="appointments" className="appointments">
      <h2>Online Appointment Book karein</h2>
      <p className="section-desc">Ghar baithe appointment confirm karein — slot pehle book karein</p>
      
      <div className="appointment-layout">
        <div className="appointment-visual">
          <img
            src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=600&q=80"
            alt="Doctor consultation"
          />
          <div className="steps-box">
            <h4>3 Simple Steps:</h4>
            <ol>
              <li>Form bharein yahan</li>
              <li>Confirmation call aayega</li>
              <li>Fixed time par aayein</li>
            </ol>
          </div>
        </div>
        <form onSubmit={handleSubmit} className="appointment-form">
          {submitted ? (
            <div className="success-msg">
              <span className="success-icon">✓</span>
              <h3>Thank you! Appointment Request Received</h3>
              <p>24 hours ke andar hum aapko call karenge. Apna phone rakhein ready.</p>
            </div>
          ) : (
            <>
              <input name="name" placeholder="Naam *" required value={form.name} onChange={handleChange} />
              <input name="phone" placeholder="Mobile Number *" type="tel" required value={form.phone} onChange={handleChange} />
              <input name="date" placeholder="Preferred Date" type="date" value={form.date} onChange={handleChange} />
              <select name="time" value={form.time} onChange={handleChange}>
                <option value="">Preferred Time slot</option>
                <option value="9-11">9:00 - 11:00 AM</option>
                <option value="11-1">11:00 AM - 1:00 PM</option>
                <option value="4-6">4:00 - 6:00 PM</option>
                <option value="6-8">6:00 - 8:00 PM</option>
              </select>
              <textarea name="reason" placeholder="Problem / Reason (optional)" value={form.reason} onChange={handleChange} rows="3" />
              <button type="submit" className="btn btn-primary">Appointment Book karein</button>
            </>
          )}
        </form>
      </div>
    </section>
  );
}
