import React, { useState } from 'react';
import {
  PenTool, Ruler, Factory, Truck, Wrench, ShieldCheck,
  ArrowRight, CheckCircle2, ChevronRight, FileCheck, Building
} from 'lucide-react';

export default function Services({ setActiveTab }) {
  const [activeServiceId, setActiveServiceId] = useState(1);

  const services = [
    {
      id: 1,
      name: 'Room Planning & 3D Preview',
      icon: <PenTool size={26} />,
      tagline: 'See how your doors, chairs, and rugs work together before you buy',
      heroImage: '/assets/products/chairs/chair_12.jpeg',
      description: 'Share your floor plan or room photos and our design team will help you match entrance doors, royal salon seating, and carpet sizes—complete with clear 3D previews and physical fabric or wood samples.',
      deliverables: [
        'Custom door and furniture layout recommendations',
        '3D previews of finishes and colors',
        'Wood, velvet, and carpet sample swatches',
        'Clear item-by-item quote in Naira (₦)'
      ],
      leadTime: '3 – 7 Business Days',
      bestFor: 'New Homes, VIP Living Rooms & Boutique Hotels'
    },
    {
      id: 2,
      name: 'On-Site Measurement',
      icon: <Ruler size={26} />,
      tagline: 'Exact doorway and room measurements so everything fits first time',
      heroImage: '/assets/products/door_12.jpeg',
      description: 'Oversized pivot doors and large salon suites require accurate sizing. Our technicians visit your building site to check doorway heights, wall thickness, and floor space before production starts.',
      deliverables: [
        'Exact doorway width, height, and wall-depth check',
        'Room layout sizing for 7-seater & 9-seater suites',
        'Carpet & hallway runner size confirmation',
        'Ready-to-build measurement sheet for your contractor'
      ],
      leadTime: '24 – 48 Hours Notice',
      bestFor: 'Custom Pivot Doors, Security Doors & Large Salons'
    },
    {
      id: 3,
      name: 'Custom Factory Build',
      icon: <Factory size={26} />,
      tagline: 'Made-to-order doors, hand-carved furniture & pure silk rugs',
      heroImage: '/assets/products/door_1.jpeg',
      description: 'We combine modern precision machinery with skilled hand-carvers and master weavers. Whether building an armored copper pivot door or gilding a beechwood throne pair in 24K gold leaf, every piece passes strict quality checks.',
      deliverables: [
        'Kiln-dried solid hardwoods & armored steel door cores',
        'Hand-applied 24K gold-leaf & champagne finishes',
        'High-density hand-knotted silk & wool weaving',
        'Photo & video inspection before dispatch'
      ],
      leadTime: 'Stock Ready / 25 – 40 Days Custom',
      bestFor: 'Bespoke Doors, Royal Furniture Suites & Custom Rugs'
    },
    {
      id: 4,
      name: 'Nationwide Safe Delivery',
      icon: <Truck size={26} />,
      tagline: 'Protective crating and direct delivery to all 36 states',
      heroImage: '/assets/products/chairs/chair_09.jpeg',
      description: 'Heavy doors and carved gilded furniture need careful handling. We pack every order in cushioned timber crates and deliver directly from our Maiduguri HQ depot to your site anywhere in Nigeria.',
      deliverables: [
        'Shock-protected timber crates and waterproof wrapping',
        'Live order updates on our Tracking page',
        'Maiduguri HQ showroom pickup or site delivery',
        'Crane or flatbed offloading for oversized doors'
      ],
      leadTime: '2 – 5 Days Nationwide from Maiduguri Depot',
      bestFor: 'Heavy Pivot Doors, Full Salon Suites & Bulk Orders'
    },
    {
      id: 5,
      name: 'Expert Installation',
      icon: <Wrench size={26} />,
      tagline: 'Clean, accurate fitting by trained HC Group technicians',
      heroImage: '/assets/products/door_2.jpeg',
      description: 'Our installation team handles heavy pivot hinges, smart biometric locks, concealed door frames, and full salon furniture placement—leaving your space spotless and ready to enjoy.',
      deliverables: [
        'Smooth hydraulic pivot hinge & smart-lock setup',
        'Flush interior door alignment and sealing',
        'Full unpacking, placement & rug laying',
        'Final walkthrough with homeowner or site architect'
      ],
      leadTime: 'Scheduled Around Your Site Readiness',
      bestFor: 'Pivot Doors, Smart Locks & Complete Room Packages'
    },
    {
      id: 6,
      name: '10-Year Warranty',
      icon: <ShieldCheck size={26} />,
      tagline: 'Long-term peace of mind and easy after-sales support',
      heroImage: '/assets/products/carpets/carpet_1.jpeg',
      description: 'Every HC Group door, furniture suite, and carpet comes with a 10-year structural warranty. We also keep your finish records on file so future additions match effortlessly.',
      deliverables: [
        'Signed 10-Year Structural Warranty Certificate',
        'Simple care guide for wood, velvet, and silk rugs',
        'Saved finish records for matching future orders',
        'Fast support from our Maiduguri HQ team'
      ],
      leadTime: 'Included With Every Order',
      bestFor: 'Private Homes, Diplomatic Villas & Hotels'
    }
  ];

  const currentService = services.find(s => s.id === activeServiceId) || services[0];

  return (
    <div className="services-page">
      {/* Hero Header */}
      <section className="services-hero">
        <div className="services-hero-bg">
          <img src="/assets/products/chairs/chair_17.jpeg" alt="Complete Interior Finishing" />
        </div>
        <div className="services-hero-overlay"></div>
        <div className="services-hero-content">
          <span className="badge-luxury">HOW WE SERVE YOU</span>
          <h1 className="services-hero-title">
            Complete Interior <span>Finishing</span>
          </h1>
          <p className="services-hero-desc">
            From measuring your doorways to delivering and fitting your doors, royal furniture, and carpets—we handle every step cleanly.
          </p>
        </div>
      </section>

      {/* Interactive Service Navigator */}
      <section className="section-container" style={{ paddingTop: '3rem' }}>
        <div className="services-pill-selector">
          {services.map(s => (
            <button
              key={s.id}
              className={`service-pill-btn ${activeServiceId === s.id ? 'active' : ''}`}
              onClick={() => setActiveServiceId(s.id)}
            >
              <span className="pill-icon">{s.icon}</span>
              <span className="pill-text">{s.name}</span>
            </button>
          ))}
        </div>

        {/* Detailed Service Showcase Card */}
        <div className="service-detail-card">
          <div className="service-detail-grid">
            <div className="service-detail-text">
              <div className="service-step-label">
                <span className="step-num">STEP 0{currentService.id}</span>
                <span className="step-sep">•</span>
                <span className="step-tagline">{currentService.tagline}</span>
              </div>
              <h2 className="service-detail-title">{currentService.name}</h2>
              <p className="service-detail-desc">{currentService.description}</p>

              <div className="service-deliverables-box">
                <h4 className="deliverables-heading">
                  <FileCheck size={18} color="var(--color-gold)" style={{ marginRight: '8px' }} />
                  What Is Included:
                </h4>
                <div className="deliverables-list">
                  {currentService.deliverables.map((item, i) => (
                    <div key={i} className="deliverable-item">
                      <CheckCircle2 size={16} color="var(--color-gold)" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="service-metadata-grid">
                <div className="meta-box">
                  <span className="meta-label">Typical Timeline</span>
                  <strong className="meta-value">{currentService.leadTime}</strong>
                </div>
                <div className="meta-box">
                  <span className="meta-label">Ideal For</span>
                  <strong className="meta-value">{currentService.bestFor}</strong>
                </div>
              </div>

              <div style={{ marginTop: '2rem', display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                <button
                  className="btn-gold"
                  onClick={() => setActiveTab('contact')}
                >
                  Request This Service <ArrowRight size={18} />
                </button>
                <button
                  className="btn-outline"
                  onClick={() => setActiveTab('catalog')}
                >
                  Browse Catalog
                </button>
              </div>
            </div>

            <div className="service-detail-visual">
              <div className="service-image-wrapper">
                <img src={currentService.heroImage} alt={currentService.name} />
                <div className="service-image-caption">
                  <span>HC Group • Maiduguri Showroom & Nationwide Service</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6 Step Overview Grid */}
      <section className="section-container dark">
        <div className="section-header">
          <span className="section-eyebrow" style={{ color: 'var(--color-gold)' }}>END-TO-END SUPPORT</span>
          <h2 className="section-title">How It Works</h2>
          <p className="section-subtitle" style={{ color: '#cbd5e1' }}>
            One accountable team from your first measurement to final installation.
          </p>
        </div>

        <div className="services-grid-six">
          {services.map(s => (
            <div
              key={s.id}
              className={`service-mini-card ${activeServiceId === s.id ? 'highlighted' : ''}`}
              onClick={() => {
                setActiveServiceId(s.id);
                window.scrollTo({ top: 380, behavior: 'smooth' });
              }}
            >
              <div className="mini-card-head">
                <div className="mini-card-icon">{s.icon}</div>
                <span className="mini-card-num">0{s.id}</span>
              </div>
              <h3 className="mini-card-title">{s.name}</h3>
              <p className="mini-card-desc">{s.tagline}</p>
              <div className="mini-card-action">
                <span>See Details</span>
                <ChevronRight size={16} />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="section-container">
        <div className="turnkey-banner">
          <div className="turnkey-banner-content">
            <Building size={40} color="var(--color-gold)" style={{ marginBottom: '1rem' }} />
            <h2>Need Prices for Your Whole Project?</h2>
            <p>
              Send us your room list or floor plans and receive a clear Naira quote and delivery schedule within 24–48 hours.
            </p>
            <button className="btn-gold" onClick={() => setActiveTab('contact')} style={{ marginTop: '1.5rem' }}>
              Get a Project Quote <ArrowRight size={18} />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
