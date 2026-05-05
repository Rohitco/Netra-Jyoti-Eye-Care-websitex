export default function Facilities() {
  const facilities = [
    {
      icon: '🔬',
      title: 'Advanced Diagnostics',
      desc: 'Latest OCT, auto-refractometer, fundus camera aur glaucoma screening.',
    },
    {
      icon: '🏥',
      title: 'OPD & Emergency',
      desc: '24/7 emergency eye care. Walk-in OPD available.',
    },
    {
      icon: '🛏️',
      title: 'Day Care Surgery',
      desc: 'Cataract, LASIK aur minor procedures same-day discharge ke saath.',
    },
    {
      icon: '👓',
      title: 'Optical Department',
      desc: 'Prescription glasses, contact lenses, aur protective eyewear.',
    },
    {
      icon: '👨‍⚕️',
      title: 'MBBS Specialists',
      desc: 'Qualified ophthalmologists with 10+ years experience.',
    },
    {
      icon: '💳',
      title: 'Insurance & Cashless',
      desc: 'Major insurance panels accepted. EMI options available.',
    },
  ];

  return (
    <section id="facilities" className="facilities">
      <h2>Hamari Facilities</h2>
      <p className="section-desc">Aapko milne waali sabhi modern amenities</p>
      <div className="facilities-grid">
        {facilities.map((f) => (
          <div key={f.title} className="facility-card">
            <span className="facility-icon">{f.icon}</span>
            <h3>{f.title}</h3>
            <p>{f.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
