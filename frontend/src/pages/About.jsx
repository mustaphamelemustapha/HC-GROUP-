import React from 'react';
import { ShieldCheck, Award, Factory, Globe2, CheckCircle2, ArrowRight, Sparkles } from 'lucide-react';

export default function About({ setActiveTab }) {
  const stats = [
    { value: '30,000 m²', label: 'Showroom & Factory Space' },
    { value: '500+', label: 'Homes & Hotels Furnished' },
    { value: '36 States', label: 'Nationwide Delivery in Nigeria' },
    { value: '10 Years', label: 'Structural Warranty' }
  ];

  const pillars = [
    {
      icon: <Factory size={28} />,
      title: 'Direct Factory Prices',
      desc: 'We manufacture and source directly—giving you authentic luxury doors, royal furniture, and silk carpets without middleman markups.'
    },
    {
      icon: <Sparkles size={28} />,
      title: 'Custom Sizes & Finishes',
      desc: 'Every pivot door, hand-carved beechwood salon suite, and silk-and-wool rug can be tailored to fit your exact room dimensions.'
    },
    {
      icon: <Globe2 size={28} />,
      title: 'Safe Nationwide Delivery',
      desc: 'Heavy-duty timber crating and dedicated delivery trucks bring your order safely from our Maiduguri depot to any state in Nigeria.'
    },
    {
      icon: <Award size={28} />,
      title: 'Built to Last Generations',
      desc: 'Kiln-dried hardwoods, armored steel cores, 24K gold-leaf gilding, and high-knot-density silk rugs backed by a 10-year guarantee.'
    }
  ];

  const milestones = [
    { year: 'Step 1', title: 'Consultation & Sizing', text: 'Share your floor plan or doorway sizes and choose your preferred finishes.' },
    { year: 'Step 2', title: 'Custom Production', text: 'Master craftsmen and precision machinery build your pieces to exact measurements.' },
    { year: 'Step 3', title: 'Safe Crating & Dispatch', text: 'Each item is inspected, cushioned in protective crates, and tracked to your site.' },
    { year: 'Step 4', title: 'Clean Installation', text: 'Our technicians fit your doors, arrange your salon suite, and hand over your warranty.' }
  ];

  return (
    <div className="about-page">
      {/* Hero Banner */}
      <section className="about-hero">
        <div className="about-hero-bg">
          <img src="/assets/products/door_12.jpeg" alt="HC Group Showroom" />
        </div>
        <div className="about-hero-overlay"></div>
        <div className="about-hero-content">
          <span className="badge-luxury">ABOUT HC GROUP</span>
          <h1 className="about-hero-title">
            Crafted for <span>Fine Nigerian Homes.</span>
          </h1>
          <p className="about-hero-desc">
            Direct supplier of luxury doors, hand-carved royal salon furniture, and pure silk carpets for private residences, estates, and hotels.
          </p>
        </div>
      </section>

      {/* Stats Counter Strip */}
      <section className="stats-strip">
        <div className="stats-container">
          {stats.map((s, idx) => (
            <div key={idx} className="stat-item">
              <div className="stat-value">{s.value}</div>
              <div className="stat-label">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Brand Narrative Section */}
      <section className="section-container">
        <div className="narrative-grid">
          <div className="narrative-content">
            <span className="section-eyebrow">WHO WE ARE</span>
            <h2 className="section-title" style={{ textAlign: 'left', marginBottom: '1.25rem' }}>
              One Trusted Source for Doors, Furniture & Carpets
            </h2>
            <p style={{ color: '#1e293b', fontSize: '1.02rem', lineHeight: '1.75', marginBottom: '1.25rem' }}>
              Headquartered on Sir Kashim Ibrahim Way in Maiduguri, Borno State—with liaison desks in Abuja and Lagos—<strong>HC Group (H-C COMPANY LTD)</strong> helps homeowners, architects, and hoteliers finish prestigious interiors without juggling multiple middlemen.
            </p>
            <p style={{ color: '#1e293b', fontSize: '1.02rem', lineHeight: '1.75', marginBottom: '1.75rem' }}>
              From oversized copper and oak pivot doors to 24K gold-leaf salon suites and hand-knotted silk rugs, every piece is priced clearly in Naira (₦) and built to endure daily family life and grand entertaining.
            </p>

            <div className="narrative-check-list">
              <div className="check-list-item">
                <CheckCircle2 size={20} color="var(--color-gold)" />
                <span>Factory-direct Naira pricing with no hidden broker fees</span>
              </div>
              <div className="check-list-item">
                <CheckCircle2 size={20} color="var(--color-gold)" />
                <span>Accurate sizing and professional on-site installation</span>
              </div>
              <div className="check-list-item">
                <CheckCircle2 size={20} color="var(--color-gold)" />
                <span>Dedicated project advisor from first quote to handover</span>
              </div>
            </div>

            <div style={{ marginTop: '2.25rem', display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
              <button
                className="btn-gold"
                onClick={() => setActiveTab('catalog')}
              >
                Browse Showroom Catalog <ArrowRight size={18} />
              </button>
              <button
                className="btn-outline"
                onClick={() => setActiveTab('contact')}
              >
                Speak With Our Team
              </button>
            </div>
          </div>

          <div className="narrative-visual">
            <div className="image-stack">
              <img src="/assets/products/chairs/chair_12.jpeg" alt="Royal Salon Suite" className="stack-img-main" />
              <img src="/assets/products/door_1.jpeg" alt="Copper Pivot Door" className="stack-img-accent" />
              <div className="craft-badge">
                <ShieldCheck size={32} color="var(--color-gold)" />
                <div>
                  <strong>10-Year Warranty</strong>
                  <p>Guaranteed Quality</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Pillars */}
      <section className="section-container dark">
        <div className="section-header">
          <span className="section-eyebrow" style={{ color: 'var(--color-gold)' }}>WHY CLIENTS CHOOSE US</span>
          <h2 className="section-title">The HC Group Advantage</h2>
          <p className="section-subtitle" style={{ color: '#cbd5e1' }}>
            Reliable quality, clear pricing, and smooth delivery for every project size.
          </p>
        </div>

        <div className="pillars-grid">
          {pillars.map((pillar, idx) => (
            <div key={idx} className="pillar-card">
              <div className="pillar-icon">{pillar.icon}</div>
              <h3 className="pillar-title">{pillar.title}</h3>
              <p className="pillar-desc">{pillar.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How It Works */}
      <section className="section-container">
        <div className="section-header">
          <span className="section-eyebrow">HOW IT WORKS</span>
          <h2 className="section-title">From Selection to Installation</h2>
          <p className="section-subtitle">Four clear steps from your first inquiry to a finished room.</p>
        </div>

        <div className="workflow-timeline">
          {milestones.map((m, idx) => (
            <div key={idx} className="timeline-node">
              <div className="timeline-badge">{idx + 1}</div>
              <div className="timeline-content">
                <span className="timeline-phase">{m.year}</span>
                <h4 className="timeline-title">{m.title}</h4>
                <p className="timeline-text">{m.text}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="about-cta-card">
          <div className="about-cta-text">
            <h3>Planning a New Home, Renovation, or Hotel?</h3>
            <p>Talk to our Maiduguri showroom team for sample swatches, custom sizes, and fast Naira quotes.</p>
          </div>
          <div className="about-cta-action">
            <button className="btn-gold" onClick={() => setActiveTab('contact')}>
              Get a Quote <ArrowRight size={18} />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
