import React, { useState, useEffect, useRef } from 'react';
import {
  ShieldCheck,
  ArrowRight,
  Phone,
  MessageCircle,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Play,
  Pause
} from 'lucide-react';

const HERO_SLIDES = [
  {
    id: 1,
    type: 'video',
    src: '/assets/products/chairs/chair_video_09.mp4',
    poster: '/assets/products/chairs/chair_12.jpeg',
    badge: 'SHOWROOM REEL • PLATINUM ROYAL SALON SUITE',
    titleLine1: 'Hand-Carved Royal',
    titleAccent: 'Salon Furniture',
    subtitle: 'Statement 7-seater and 9-seater palace suites crafted in solid beechwood, gold leaf, and plush velvet.'
  },
  {
    id: 2,
    type: 'video',
    src: '/assets/products/carpets/carpet_showcase.mp4',
    poster: '/assets/products/carpets/carpet_1.jpeg',
    badge: 'SHOWROOM REEL • HAND-KNOTTED SILK CARPETS',
    titleLine1: 'Timeless Luxury for',
    titleAccent: 'Fine Homes',
    subtitle: 'Factory-direct doors, royal furniture, and silk carpets—priced transparently in Nigerian Naira (₦).'
  },
  {
    id: 3,
    type: 'image',
    src: '/assets/products/door_12.jpeg',
    badge: 'CUSTOM SECURITY & PIVOT DOORS',
    titleLine1: 'Grand Entrance &',
    titleAccent: 'Pivot Doors',
    subtitle: 'Solid hardwood, copper, and armored security doors built to fit your exact doorway measurements.'
  },
  {
    id: 4,
    type: 'video',
    src: '/assets/products/chairs/chair_video_01.mp4',
    poster: '/assets/products/chairs/chair_01.jpeg',
    badge: 'SHOWROOM REEL • 24K GOLD-LEAF ROYAL THRONES',
    titleLine1: '24K Gold-Leaf',
    titleAccent: 'Throne Chairs',
    subtitle: 'Hand-carved European beechwood frames with celadon silk velvet and tailored bolster cushions.'
  },
  {
    id: 5,
    type: 'image',
    src: '/assets/products/chairs/chair_17.jpeg',
    badge: 'BOSPHORUS CHAMPAGNE GILT SALON SUITE',
    titleLine1: 'Imperial Formal',
    titleAccent: 'Living Suites',
    subtitle: 'Complete palace seating ensembles paired with carved cabriole marble center and side tables.'
  },
  {
    id: 6,
    type: 'video',
    src: '/assets/products/chairs/chair_video_08.mp4',
    poster: '/assets/products/chairs/chair_09.jpeg',
    badge: 'SHOWROOM REEL • VERSAILLES 9-PIECE SUITE',
    titleLine1: 'Grand Versailles',
    titleAccent: 'Majlis Suites',
    subtitle: 'Twin 4-seater tufted sofas, four high-wing salon chairs, and polished Emperador marble tables.'
  },
  {
    id: 7,
    type: 'image',
    src: '/assets/products/chairs/chair_20.jpeg',
    badge: 'SULTANA BLUSH VELVET & 24K GOLD SUITE',
    titleLine1: 'Bespoke VIP',
    titleAccent: 'Reception Seating',
    subtitle: 'Rose-blush and pearl velvet upholstery over ornate 24K gold-leaf carved beechwood.'
  },
  {
    id: 8,
    type: 'image',
    src: '/assets/products/carpets/carpet_8.jpeg',
    badge: 'PURE MULBERRY SILK & HIGHLAND WOOL',
    titleLine1: 'Signature Carpets &',
    titleAccent: 'Gallery Runners',
    subtitle: 'Soft, long-lasting Persian and modern rugs available in standard room sizes or custom dimensions.'
  }
];

export default function Home({ setActiveTab }) {
  const directPhone = '+234 9068875555';
  const whatsappUrl = `https://wa.me/2349068875555?text=${encodeURIComponent(
    'Hello HC Group, I would like to inquire about your doors, royal furniture, and carpets.'
  )}`;

  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const slideTimerRef = useRef(null);
  const videoRefs = useRef({});

  useEffect(() => {
    Object.entries(videoRefs.current).forEach(([idxStr, videoEl]) => {
      if (!videoEl) return;
      if (Number(idxStr) === currentSlide) {
        videoEl.currentTime = 0;
        const playPromise = videoEl.play();
        if (playPromise && typeof playPromise.catch === 'function') {
          playPromise.catch(() => {});
        }
      } else {
        videoEl.pause();
      }
    });
  }, [currentSlide]);

  useEffect(() => {
    if (isPaused) {
      if (slideTimerRef.current) clearInterval(slideTimerRef.current);
      return;
    }

    slideTimerRef.current = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6500);

    return () => {
      if (slideTimerRef.current) clearInterval(slideTimerRef.current);
    };
  }, [isPaused]);

  const handlePrevSlide = (e) => {
    if (e) e.stopPropagation();
    setCurrentSlide((prev) => (prev === 0 ? HERO_SLIDES.length - 1 : prev - 1));
  };

  const handleNextSlide = (e) => {
    if (e) e.stopPropagation();
    setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  const collections = [
    {
      id: 1,
      name: 'Luxury Doors',
      count: '10 Models • Custom Sizes',
      image: '/assets/products/door_1.jpeg',
      catId: 'cat_doors'
    },
    {
      id: 2,
      name: 'Royal Salon Furniture',
      count: '21 Suites & Throne Pairs',
      image: '/assets/products/chairs/chair_12.jpeg',
      catId: 'cat_furniture'
    },
    {
      id: 3,
      name: 'Carpets & Silk Rugs',
      count: '34 Hand-Knotted Designs',
      image: '/assets/products/carpets/carpet_1.jpeg',
      catId: 'cat_carpets'
    }
  ];

  const buyingSteps = [
    {
      num: '01',
      title: 'Pick Your Pieces',
      desc: 'Browse our doors, royal salon suites, and carpets online or at our Maiduguri showroom.'
    },
    {
      num: '02',
      title: 'Confirm Your Sizes',
      desc: 'Send your doorway or room sizes—or request our team to measure on site.'
    },
    {
      num: '03',
      title: 'Factory Production',
      desc: 'We craft or reserve your order at direct factory prices in Nigerian Naira (₦).'
    },
    {
      num: '04',
      title: 'Delivery & Fitting',
      desc: 'Safe nationwide delivery and clean installation backed by a 10-year warranty.'
    }
  ];

  const projects = [
    {
      id: 1,
      title: 'Maitama Diplomatic Residence',
      location: 'Maitama, Abuja',
      scope: 'Pivot Doors & Silk Carpets',
      image: '/assets/products/door_12.jpeg'
    },
    {
      id: 2,
      title: 'Banana Island Private Villa',
      location: 'Ikoyi, Lagos',
      scope: 'Royal Salon Suite & Entry Doors',
      image: '/assets/products/chairs/chair_09.jpeg'
    },
    {
      id: 3,
      title: 'Al-Barka Royal Reception',
      location: 'Old GRA, Maiduguri',
      scope: 'Complete Furniture & Rugs',
      image: '/assets/products/chairs/chair_17.jpeg'
    },
    {
      id: 4,
      title: 'Guzape Hills Residence',
      location: 'Guzape, Abuja',
      scope: 'Armored Doors & Gallery Runners',
      image: '/assets/products/carpets/carpet_8.jpeg'
    }
  ];

  const activeMedia = HERO_SLIDES[currentSlide];

  return (
    <div className="home-page">
      {/* 1. HERO */}
      <section
        className="hero-section"
        aria-label="HC Group Showroom Highlights"
      >
        <div className="hero-background">
          {HERO_SLIDES.map((slide, idx) => {
            const isActive = idx === currentSlide;
            return (
              <div
                key={slide.id}
                className={`hero-slide ${isActive ? 'active' : ''}`}
                aria-hidden={!isActive}
              >
                {slide.type === 'video' ? (
                  <video
                    ref={(el) => {
                      if (el) videoRefs.current[idx] = el;
                    }}
                    src={slide.src}
                    poster={slide.poster}
                    autoPlay={isActive}
                    loop
                    muted
                    playsInline
                    preload={isActive ? 'auto' : 'metadata'}
                    className="hero-media hero-video"
                  />
                ) : (
                  <img
                    src={slide.src}
                    alt={slide.badge}
                    className="hero-media hero-image"
                    loading={idx === 0 ? 'eager' : 'lazy'}
                  />
                )}
              </div>
            );
          })}
        </div>

        <div className="hero-overlay"></div>

        <button
          className="hero-arrow hero-arrow-prev"
          onClick={handlePrevSlide}
          aria-label="Previous slide"
        >
          <ChevronLeft size={24} />
        </button>

        <button
          className="hero-arrow hero-arrow-next"
          onClick={handleNextSlide}
          aria-label="Next slide"
        >
          <ChevronRight size={24} />
        </button>

        <div className="hero-content">
          <div className="hero-badge-reel">
            <span>{activeMedia.badge}</span>
          </div>

          <h1 className="hero-title">
            {activeMedia.titleLine1} <span>{activeMedia.titleAccent}</span>
          </h1>

          <p className="hero-subtitle">
            {activeMedia.subtitle}
          </p>

          <div className="hero-cta-group">
            <a
              href="#catalog"
              className="hero-cta"
              onClick={(e) => {
                e.preventDefault();
                setActiveTab('catalog');
              }}
            >
              Explore Materials Catalog
            </a>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hero-cta whatsapp-cta"
            >
              <MessageCircle size={16} aria-hidden="true" />
              <span>WhatsApp Concierge</span>
            </a>
          </div>
        </div>

        <div className="hero-controls-bar">
          <div className="hero-indicators">
            {HERO_SLIDES.map((slide, idx) => (
              <button
                key={slide.id}
                className={`hero-indicator-dot ${idx === currentSlide ? 'active' : ''}`}
                onClick={() => setCurrentSlide(idx)}
                aria-label={`Slide ${idx + 1}: ${slide.badge}`}
              />
            ))}
          </div>
          <button
            className="hero-pause-toggle"
            onClick={() => setIsPaused(!isPaused)}
            aria-label={isPaused ? 'Resume slideshow' : 'Pause slideshow'}
          >
            {isPaused ? <Play size={12} /> : <Pause size={12} />}
            <span>{isPaused ? 'Paused' : 'Playing'}</span>
          </button>
        </div>
      </section>

      {/* 2. FEATURED COLLECTIONS */}
      <section className="section-container dark">
        <div className="section-header">
          <span className="section-eyebrow" style={{ color: 'var(--color-gold)' }}>OUR COLLECTIONS</span>
          <h2 className="section-title">Shop by Category</h2>
          <p className="section-subtitle" style={{ color: '#cbd5e1' }}>
            Three signature collections crafted for private residences, royal salons, and boutique hotels.
          </p>
        </div>

        <div className="categories-masonry">
          {collections.map((item) => (
            <a
              href="#catalog"
              key={item.id}
              className="category-tile"
              onClick={(e) => {
                e.preventDefault();
                setActiveTab('catalog', item.catId);
              }}
            >
              <img src={item.image} alt={item.name} className="category-image" loading="lazy" />
              <div className="category-overlay">
                <span style={{ fontSize: '0.72rem', letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--color-gold)', fontWeight: '700', marginBottom: '0.3rem' }}>
                  {item.count}
                </span>
                <h3 className="category-name">{item.name}</h3>
                <span style={{ fontSize: '0.8rem', color: '#f8fafc', fontWeight: '600', marginTop: '0.5rem', display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                  Browse Collection <ArrowRight size={14} color="var(--color-gold)" />
                </span>
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* 3. SIMPLE 4-STEP BUYING PROCESS */}
      <section className="section-container">
        <div className="section-header">
          <span className="section-eyebrow">HOW IT WORKS</span>
          <h2 className="section-title">Simple 4-Step Ordering</h2>
          <p className="section-subtitle">
            Direct from our factory and Maiduguri showroom to your home—with zero middleman markups.
          </p>
        </div>

        <div className="pillars-grid" style={{ gap: '1.5rem' }}>
          {buyingSteps.map((step) => (
            <div
              key={step.num}
              style={{
                background: '#ffffff',
                border: '1px solid var(--color-border-light)',
                borderTop: '3px solid var(--color-gold)',
                borderRadius: '8px',
                padding: '2rem 1.5rem',
                boxShadow: 'var(--shadow-sm)'
              }}
            >
              <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.75rem', fontWeight: '700', color: 'var(--color-gold)', marginBottom: '0.6rem' }}>
                {step.num}
              </div>
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.15rem', color: 'var(--color-bg-navy)', marginBottom: '0.5rem' }}>
                {step.title}
              </h3>
              <p style={{ color: '#475569', fontSize: '0.92rem', lineHeight: '1.6', margin: 0 }}>
                {step.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 4. LANDMARK PROJECTS */}
      <section className="section-container dark">
        <div className="section-header">
          <span className="section-eyebrow" style={{ color: 'var(--color-gold)' }}>COMPLETED HOMES & ESTATES</span>
          <h2 className="section-title">Recent Projects in Nigeria</h2>
          <p className="section-subtitle" style={{ color: '#cbd5e1' }}>
            Trusted by homeowners, architects, and developers across Maiduguri, Abuja, and Lagos.
          </p>
        </div>

        <div className="projects-grid">
          {projects.map((project) => (
            <div
              key={project.id}
              className="project-card"
              style={{ cursor: 'pointer' }}
              onClick={() => setActiveTab('projects')}
            >
              <img src={project.image} alt={project.title} className="project-image" loading="lazy" />
              <div className="project-info">
                <span style={{ fontSize: '0.73rem', color: 'var(--color-gold)', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                  {project.scope}
                </span>
                <h3 className="project-title" style={{ marginTop: '0.25rem' }}>{project.title}</h3>
                <p className="project-location">{project.location}</p>
              </div>
            </div>
          ))}
        </div>

        <div style={{ textAlign: 'center', marginTop: '3rem' }}>
          <button
            type="button"
            className="btn-gold"
            onClick={() => setActiveTab('projects')}
          >
            View All Projects <ArrowRight size={16} />
          </button>
        </div>
      </section>

      {/* 5. WHATSAPP / SHOWROOM CTA */}
      <section className="section-container home-vip-section">
        <div className="vip-consultation-banner">
          <div className="vip-banner-grid">
            <div className="vip-banner-text">
              <span className="badge-luxury">MAIDUGURI SHOWROOM & NATIONWIDE DELIVERY</span>
              <h2>Visit Our Showroom or Chat on WhatsApp</h2>
              <p>
                See finishes in person at Sir Kashim Ibrahim Way, Maiduguri, or message our team for instant Naira prices, custom sizes, and delivery timelines.
              </p>
              <div className="vip-checks">
                <span><CheckCircle2 size={16} color="var(--color-gold)" /> Fast Quotes in 24 Hours</span>
                <span><CheckCircle2 size={16} color="var(--color-gold)" /> Material Samples Available</span>
                <span><CheckCircle2 size={16} color="var(--color-gold)" /><ShieldCheck size={14} style={{ display: 'none' }} /> 10-Year Warranty</span>
              </div>
            </div>

            <div className="vip-banner-actions">
              <div className="vip-phone-box">
                <span className="vip-phone-label">Call or WhatsApp Direct</span>
                <a href="tel:+2349068875555" className="vip-phone-number">
                  <Phone size={22} color="var(--color-gold)" />
                  <strong>{directPhone}</strong>
                </a>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', width: '100%' }}>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="whatsapp-action-btn"
                  style={{ justifyContent: 'center', width: '100%' }}
                >
                  <MessageCircle size={18} /> Chat on WhatsApp
                </a>
                <button
                  type="button"
                  className="btn-gold"
                  style={{ width: '100%', justifyContent: 'center' }}
                  onClick={() => setActiveTab('contact')}
                >
                  Request a Custom Quote <ArrowRight size={18} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
