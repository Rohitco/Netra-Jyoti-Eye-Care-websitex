export default function About() {
  return (
    <section id="about" className="about">
      <div className="about-grid">
        <div className="about-image">
          <img
            src="https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=800&q=80"
            alt="Eye examination by doctor"
          />
        </div>
        <div className="about-text">
          <h2>Hum Kaun Hain?</h2>
          <p>
            Netra Jyoti Eye Care Mathura, Uttar Pradesh ka ek leading eye care hospital hai. 
            Hamare paas MBBS aur specialized ophthalmology trained doctors hain jo aapki 
            aankhon ki har problem ka ilaj karte hain.
          </p>
          <div className="address-card">
            <h3>📍 Pata / Address</h3>
            <p>Plot No. 42, Krishna Nagar, Near Vrindavan Road<br />
            Mathura - 281001, Uttar Pradesh</p>
            <p className="contact">📞 +91 98765 43210 | 0562-2345678</p>
          </div>
        </div>
      </div>
    </section>
  );
}
