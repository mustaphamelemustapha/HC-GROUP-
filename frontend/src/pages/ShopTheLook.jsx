import React, { useState } from 'react';
import { ShoppingBag, CheckCircle2, Sparkles, X, Plus, MessageCircle, ArrowRight, Layers, Check } from 'lucide-react';

export default function ShopTheLook({ onAddToCart }) {
  const [selectedRoomId, setSelectedRoomId] = useState('foyer');
  const [activeSpot, setActiveSpot] = useState(null);
  const [packageAddedEffect, setPackageAddedEffect] = useState(false);

  const rooms = [
    {
      id: 'foyer',
      name: 'Presidential Entrance Foyer',
      badge: 'MONUMENTAL ARCHITECTURAL ARRIVAL',
      image: '/assets/products/door_12.jpeg',
      description: 'An awe-inspiring arrival gallery combining a sculpted dark-hardwood architectural pivot portal, slim carbon-steel French interior doors, a Royal Isfahan hand-knotted silk rug, and a 6-meter palace corridor runner.',
      hotspots: [
        {
          id: 'spot_pivot_door',
          top: '46%',
          left: '48%',
          title: 'Monolithic Oxidized Copper & Oak Entrance Portal',
          variantId: 'var_door_pivot_std',
          sku: 'DR-PVT-COPPER-28',
          price: 3850000.00,
          specs: '2800mm × 1500mm • Solid Walnut Core & Copper Cladding • Biometric Multi-Point Lock',
          category: 'Luxury Doors & Entries'
        },
        {
          id: 'spot_foyer_french',
          top: '42%',
          left: '82%',
          title: 'Aurelia Slim Steel French Double Doors',
          variantId: 'var_door_french_std',
          sku: 'DR-FRN-STEEL-26',
          price: 2650000.00,
          specs: '2600mm × 1800mm • Precision Carbon Steel Frame • Double Tempered Low-E Glass',
          category: 'Luxury Doors & Entries'
        },
        {
          id: 'spot_carpet_foyer',
          top: '83%',
          left: '54%',
          title: 'Royal Isfahan Hand-Knotted Silk & Wool Rug',
          variantId: 'var_carpet_isfahan_3x2',
          sku: 'HC-CRPT-ISF-3020',
          price: 1850000.00,
          specs: '3000mm × 2000mm • 80% NZ Highland Wool, 20% Mulberry Silk • 1.2M Knots/m²',
          category: 'Carpets & Silk Rugs'
        },
        {
          id: 'spot_foyer_runner',
          top: '78%',
          left: '22%',
          title: 'Executive Palace Grand Gallery Silk Runner',
          variantId: 'var_carpet_runner_6x1',
          sku: 'HC-CRPT-RUN-6010',
          price: 1750000.00,
          specs: '6000mm × 1000mm • High-Traffic Diplomatic Corridor Silk & Wool Weave',
          category: 'Carpets & Silk Rugs'
        }
      ]
    },
    {
      id: 'lounge',
      name: 'Imperial Royal Salon & Majlis',
      badge: '24K GILT ROYAL SALON SUITE',
      image: '/assets/products/chairs/chair_17.jpeg',
      description: 'A palatial formal reception lounge pairing our Bosphorus hand-carved champagne-gilt salon suite and medallion damask armchairs with a 4m × 3m Royal Isfahan silk-and-wool rug and carved European oak portal.',
      hotspots: [
        {
          id: 'spot_lounge_suite',
          top: '32%',
          left: '52%',
          title: 'Bosphorus Taupe Damask & Champagne Gilt Salon Suite',
          variantId: 'var_chair_17_suite',
          sku: 'HC-FURN-BSP-17',
          price: 9850000.00,
          specs: '9-Seater Complete Palace Suite • Carved Beechwood & Silk Damask • Includes Oval Salon Table',
          category: 'Chairs & Royal Furniture'
        },
        {
          id: 'spot_lounge_armchairs',
          top: '60%',
          left: '29%',
          title: 'Medallion-Back Taupe Damask Armchairs & Salon Table',
          variantId: 'var_chair_18_set',
          sku: 'HC-FURN-BSP-18',
          price: 3600000.00,
          specs: 'Pair of Oval Medallion Lounge Thrones + Carved Cabriole Center Table',
          category: 'Chairs & Royal Furniture'
        },
        {
          id: 'spot_lounge_carpet',
          top: '78%',
          left: '54%',
          title: 'Royal Isfahan Hand-Knotted Silk & Wool Rug (4m × 3m)',
          variantId: 'var_carpet_isfahan_4x3',
          sku: 'HC-CRPT-ISF-4030',
          price: 3400000.00,
          specs: '4000mm × 3000mm • 80% Highland Wool & 20% Pure Mulberry Silk • 1,200,000 Knots/m²',
          category: 'Carpets & Silk Rugs'
        },
        {
          id: 'spot_lounge_oak_door',
          top: '36%',
          left: '16%',
          title: 'Imperial Hand-Carved European Oak Portal',
          variantId: 'var_door_classic_std',
          sku: 'DR-OAK-IMPERIAL-24',
          price: 3400000.00,
          specs: '2400mm × 1200mm • Solid Slavonian White Oak • 24K Gold-Leaf Relief Accents',
          category: 'Luxury Doors & Entries'
        }
      ]
    },
    {
      id: 'platinum',
      name: 'Platinum VIP Reception Lounge',
      badge: 'ROSE-FILIGREE & MULBERRY SILK',
      image: '/assets/products/chairs/chair_12.jpeg',
      description: 'Our flagship metallic champagne-silver reception salon featuring open-pierced rose-filigree beechwood seating, matching sculpted wingback bergères, and a Presidential Sapphire hand-carved silk rug.',
      hotspots: [
        {
          id: 'spot_plat_suite',
          top: '38%',
          left: '50%',
          title: 'Anatolian Platinum Rose-Filigree 8-Seater Salon Suite',
          variantId: 'var_chair_12_suite',
          sku: 'HC-FURN-PLT-12',
          price: 11200000.00,
          specs: '8-Seater Flagship Suite • Champagne-Silver Rose-Relief Beechwood & Dove-Grey Velvet',
          category: 'Chairs & Royal Furniture'
        },
        {
          id: 'spot_plat_wingback',
          top: '55%',
          left: '78%',
          title: 'Sculpted Rose-Relief Wingback Armchairs (Pair)',
          variantId: 'var_chair_15_pair',
          sku: 'HC-FURN-PLT-15',
          price: 2750000.00,
          specs: 'Pair of Curved-Wing Salon Bergères • Pierced Silver-Leaf Filigree Flanks',
          category: 'Chairs & Royal Furniture'
        },
        {
          id: 'spot_plat_rug',
          top: '82%',
          left: '48%',
          title: 'Presidential Sapphire Hand-Carved Silk Rug',
          variantId: 'var_carpet_sapphire_35x25',
          sku: 'HC-CRPT-SAP-3525',
          price: 2900000.00,
          specs: '3500mm × 2500mm • Deep Sapphire Pile with Raised Champagne Gold Silk Highlights',
          category: 'Carpets & Silk Rugs'
        },
        {
          id: 'spot_plat_door',
          top: '34%',
          left: '18%',
          title: 'Acid-Etched Reeded Glass Privacy Door',
          variantId: 'var_door_glass_std',
          sku: 'DR-GLS-REED-22',
          price: 1450000.00,
          specs: '2200mm × 900mm • 12mm Reeded Tempered Glass & Brushed Champagne Brass Frame',
          category: 'Luxury Doors & Entries'
        }
      ]
    }
  ];

  const currentRoom = rooms.find(r => r.id === selectedRoomId) || rooms[0];

  const packageSubtotal = (currentRoom?.hotspots || []).reduce((sum, spot) => sum + (spot?.price || 0), 0);
  const packageDiscountRate = 0.05; // 5% Turnkey Procurement Package Discount
  const packageDiscountAmount = packageSubtotal * packageDiscountRate;
  const packageTotal = packageSubtotal - packageDiscountAmount;

  const handleAddEntirePackage = () => {
    if (onAddToCart && Array.isArray(currentRoom?.hotspots)) {
      currentRoom.hotspots.forEach(spot => {
        if (spot) {
          onAddToCart(spot.variantId, spot.title, spot.sku, spot.price);
        }
      });
    }
    setPackageAddedEffect(true);
    setTimeout(() => setPackageAddedEffect(false), 3000);
  };

  const getWhatsAppPackageLink = () => {
    const itemsList = currentRoom.hotspots.map(s => `• ${s.title} (${s.sku}) - ₦${s.price.toLocaleString('en-NG')}`).join('\n');
    const msg = `Hello HC Group, I would like to procure the *Entire Room Package* for:\n*${currentRoom.name}*\n\nIncluded Architectural Elements:\n${itemsList}\n\n*Turnkey Package Total:* ₦${packageTotal.toLocaleString('en-NG', { minimumFractionDigits: 2 })}\n(Includes 5% Turnkey Package Discount)\n\nPlease generate an official BoQ Quotation and advise fabrication lead time to Maiduguri / our site.`;
    return `https://wa.me/2349068875555?text=${encodeURIComponent(msg)}`;
  };

  const handleSpotClick = (spotId, e) => {
    e.stopPropagation();
    setActiveSpot(activeSpot === spotId ? null : spotId);
  };

  const getWhatsAppLink = (spot) => {
    const msg = `Hello HC Group, I am viewing the "${currentRoom.name}" on Shop The Look and would like an official quote for:\n*${spot.title}*\nSKU: ${spot.sku}\nPrice: ₦${spot.price.toLocaleString('en-NG', { minimumFractionDigits: 2 })}\n\nPlease share availability and delivery schedule to Maiduguri / site.`;
    return `https://wa.me/2349068875555?text=${encodeURIComponent(msg)}`;
  };

  return (
    <div className="shop-the-look-page" style={{ padding: '2rem 0' }}>
      
      {/* Header Introduction */}
      <div style={{ textAlign: 'center', maxWidth: '850px', margin: '0 auto 2.5rem auto' }}>
        <span className="badge-luxury">
          CURATED ARCHITECTURAL SPACES &bull; ROOM COMMISSIONS
        </span>
        <h1 className="section-title" style={{ display: 'block', margin: '0.75rem 0', letterSpacing: '0.04em' }}>
          Shop The Look: Architectural Environments
        </h1>
        <p className="section-subtitle" style={{ margin: '0 auto' }}>
          Examine fully integrated interior commissions. Select the architectural hotspots on bespoke doors, royal salon chairs, and hand-knotted silk rugs to view specifications or commission the complete room package with a 5% turnkey discount.
        </p>
      </div>

      {/* Room Selector Switcher */}
      <div style={{ display: 'flex', justifyContent: 'center', gap: '0.75rem', flexWrap: 'wrap', marginBottom: '2.5rem' }}>
        {rooms.map((room, idx) => {
          const isActive = room.id === selectedRoomId;
          return (
            <button
              key={room.id}
              onClick={() => {
                setSelectedRoomId(room.id);
                setActiveSpot(null);
              }}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem',
                padding: '0.75rem 1.4rem',
                borderRadius: '2px',
                border: isActive ? '1px solid var(--color-gold)' : '1px solid var(--color-border-light)',
                backgroundColor: isActive ? 'var(--color-bg-navy)' : '#ffffff',
                color: isActive ? 'var(--color-gold)' : 'var(--color-bg-navy)',
                fontFamily: 'var(--font-body)',
                fontSize: '0.82rem',
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                fontWeight: '600',
                cursor: 'pointer',
                transition: 'var(--transition-smooth)',
                boxShadow: isActive ? '0 4px 14px rgba(11, 19, 41, 0.2)' : 'var(--shadow-sm)'
              }}
            >
              <Layers size={14} color={isActive ? 'var(--color-gold)' : '#64748b'} />
              <span>{`${String(idx + 1).padStart(2, '0')}.`} {room.name}</span>
            </button>
          );
        })}
      </div>

      {/* Main Interactive Stage */}
      <div className="room-mockup-container" style={{ position: 'relative', borderRadius: '12px', overflow: 'hidden', border: '1px solid var(--color-border-gold)', boxShadow: 'var(--shadow-xl)' }}>
        
        <div 
          className="room-scene-box"
          onClick={() => setActiveSpot(null)}
          style={{
            position: 'relative',
            width: '100%',
            height: 'clamp(420px, 55vw, 680px)',
            background: '#070d1e',
            overflow: 'hidden',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'default'
          }}
        >
          {/* Background High-Res Photographic Plate */}
          <img 
            src={currentRoom.image} 
            alt={currentRoom.name}
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              filter: 'brightness(0.92) contrast(1.04)'
            }}
          />

          {/* Luxury Ambient Vignette Overlay */}
          <div 
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: '100%',
              background: 'radial-gradient(circle at 50% 50%, rgba(7, 13, 30, 0.1) 0%, rgba(7, 13, 30, 0.65) 100%)',
              pointerEvents: 'none'
            }}
          />

          {/* Room Concept Eyebrow Badge */}
          <div 
            style={{
              position: 'absolute',
              top: '20px',
              left: '20px',
              background: 'rgba(12, 22, 48, 0.85)',
              backdropFilter: 'blur(10px)',
              WebkitBackdropFilter: 'blur(10px)',
              border: '1px solid rgba(212, 175, 55, 0.4)',
              color: '#ffffff',
              padding: '0.45rem 1.1rem',
              borderRadius: '24px',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              fontSize: '0.8rem',
              fontWeight: '600',
              letterSpacing: '0.5px',
              zIndex: 10
            }}
          >
            <Sparkles size={14} color="var(--color-gold)" />
            <span>{currentRoom.badge}</span>
          </div>

          {/* Interactive Beacons */}
          {currentRoom.hotspots.map((spot) => {
            const isSelected = activeSpot === spot.id;

            return (
              <div
                key={spot.id}
                className={`hotspot ${isSelected ? 'active-touch' : ''}`}
                style={{
                  position: 'absolute',
                  top: spot.top,
                  left: spot.left,
                  transform: 'translate(-50%, -50%)',
                  zIndex: isSelected ? 120 : 50,
                  cursor: 'pointer'
                }}
                onClick={(e) => handleSpotClick(spot.id, e)}
              >
                {/* Glowing Concentric Pulse Ring */}
                <div 
                  className="hotspot-pulse"
                  style={{
                    position: 'absolute',
                    top: '-10px',
                    left: '-10px',
                    width: '44px',
                    height: '44px',
                    borderRadius: '50%',
                    background: 'rgba(212, 175, 55, 0.35)',
                    animation: 'beaconPulse 2.2s infinite ease-out',
                    pointerEvents: 'none'
                  }}
                />

                {/* Core Golden Beacon Dot */}
                <div 
                  style={{
                    width: '24px',
                    height: '24px',
                    borderRadius: '50%',
                    backgroundColor: 'var(--color-gold)',
                    border: '2.5px solid #ffffff',
                    boxShadow: '0 0 16px rgba(212, 175, 55, 0.9), 0 2px 6px rgba(0, 0, 0, 0.4)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    transition: 'transform 0.25s cubic-bezier(0.16, 1, 0.3, 1)',
                    transform: isSelected ? 'scale(1.2)' : 'scale(1)'
                  }}
                >
                  <div style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: 'var(--color-bg-navy)' }} />
                </div>

                {/* Floating Glassmorphic Tooltip Card */}
                {isSelected && (
                  <div 
                    className="hotspot-tooltip"
                    style={{
                      display: 'block',
                      position: 'absolute',
                      bottom: '36px',
                      left: '50%',
                      transform: 'translateX(-50%)',
                      width: 'clamp(280px, 80vw, 320px)',
                      backgroundColor: 'rgba(12, 22, 48, 0.96)',
                      backdropFilter: 'blur(16px)',
                      WebkitBackdropFilter: 'blur(16px)',
                      border: '1px solid var(--color-gold)',
                      borderRadius: '10px',
                      padding: '1.25rem',
                      textAlign: 'left',
                      boxShadow: '0 20px 40px rgba(0, 0, 0, 0.5), 0 0 20px rgba(212, 175, 55, 0.25)',
                      zIndex: 200,
                      animation: 'fadeUp 0.25s ease-out'
                    }}
                    onClick={(e) => e.stopPropagation()}
                  >
                    {/* Tooltip Header */}
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.4rem' }}>
                      <span style={{ fontSize: '0.72rem', letterSpacing: '1px', textTransform: 'uppercase', color: 'var(--color-gold)', fontWeight: '700' }}>
                        {spot.category}
                      </span>
                      <button 
                        onClick={() => setActiveSpot(null)}
                        style={{ background: 'none', border: 'none', color: '#94a3b8', cursor: 'pointer', padding: '0 0 0 8px' }}
                        aria-label="Close specification"
                      >
                        <X size={16} />
                      </button>
                    </div>

                    <h4 style={{ color: '#ffffff', fontFamily: 'var(--font-display)', fontSize: '1.15rem', lineHeight: '1.3', marginBottom: '0.4rem' }}>
                      {spot.title}
                    </h4>

                    <div style={{ fontSize: '0.8rem', color: '#cbd5e1', lineHeight: '1.5', marginBottom: '0.75rem' }}>
                      {spot.specs}
                    </div>

                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '1rem', borderTop: '1px solid rgba(255, 255, 255, 0.1)', paddingTop: '0.6rem' }}>
                      <span style={{ fontSize: '0.75rem', color: '#94a3b8' }}>Unit Price (Ex-Factory):</span>
                      <strong style={{ color: 'var(--color-gold)', fontSize: '1.25rem', fontFamily: 'var(--font-display)' }}>
                        ₦{spot.price.toLocaleString('en-NG', { minimumFractionDigits: 2 })}
                      </strong>
                    </div>

                    {/* Action Buttons */}
                    <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '0.5rem' }}>
                      <button
                        className="btn-gold"
                        style={{ padding: '0.6rem', fontSize: '0.82rem', justifyContent: 'center' }}
                        onClick={(e) => {
                          e.stopPropagation();
                          if (onAddToCart) {
                            onAddToCart(spot.variantId, spot.title, spot.sku, spot.price);
                          }
                        }}
                      >
                        <Plus size={15} /> Add to Order
                      </button>

                      <a
                        href={getWhatsAppLink(spot)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="whatsapp-action-btn"
                        style={{ padding: '0.6rem', fontSize: '0.8rem', justifyContent: 'center' }}
                      >
                        <MessageCircle size={15} /> WhatsApp
                      </a>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Room Description Bar */}
        <div style={{ backgroundColor: 'var(--color-bg-navy)', padding: '1.25rem 2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem', borderTop: '1px solid rgba(212, 175, 55, 0.25)' }}>
          <div style={{ maxWidth: '750px' }}>
            <h3 style={{ color: '#ffffff', fontSize: '1.25rem', fontFamily: 'var(--font-display)', marginBottom: '0.25rem' }}>
              {currentRoom.name}
            </h3>
            <p style={{ color: '#94a3b8', fontSize: '0.9rem', lineHeight: '1.5', margin: 0 }}>
              {currentRoom.description}
            </p>
          </div>

          <a 
            href={`https://wa.me/2349068875555?text=${encodeURIComponent(`Hello HC Group, I am interested in sourcing complete interior materials based on the "${currentRoom.name}" specification.`)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="whatsapp-action-btn"
            style={{ padding: '0.65rem 1.25rem', fontSize: '0.88rem' }}
          >
            <MessageCircle size={16} /> Consult Architectural Director
          </a>
        </div>

      </div>

      {/* Turnkey Procurement Room Package Card (Pillar 1 Bundle) */}
      <div style={{
        backgroundColor: '#070d1e',
        border: '1.5px solid var(--color-border-gold)',
        borderRadius: '12px',
        padding: '1.75rem 2rem',
        marginTop: '1.5rem',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '1.5rem',
        boxShadow: 'var(--shadow-xl)',
        position: 'relative',
        overflow: 'hidden'
      }}>
        {/* Subtle gold glow accent in corner */}
        <div style={{
          position: 'absolute',
          top: '-50px',
          right: '-50px',
          width: '180px',
          height: '180px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(212, 175, 55, 0.15) 0%, transparent 70%)',
          pointerEvents: 'none'
        }} />

        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.4rem', flexWrap: 'wrap' }}>
            <span className="badge-luxury" style={{ margin: 0, padding: '0.2rem 0.65rem', fontSize: '0.72rem' }}>
              <Sparkles size={11} style={{ marginRight: '4px' }} /> TURNKEY PACKAGE BUNDLE
            </span>
            <span style={{ fontSize: '0.75rem', color: '#10b981', fontWeight: '700', letterSpacing: '0.5px' }}>
              SAVE 5% WHEN ORDERING ENTIRE ROOM TOGETHER
            </span>
          </div>
          <h3 style={{ color: '#ffffff', fontFamily: 'var(--font-display)', fontSize: '1.4rem', margin: '0 0 0.35rem 0' }}>
            Procure Entire {currentRoom.name} Package
          </h3>
          <p style={{ color: '#94a3b8', fontSize: '0.85rem', margin: 0, maxWidth: '600px', lineHeight: '1.5' }}>
            Includes all {currentRoom.hotspots.length} architectural elements: luxury entrance systems, architectural carpets, marble surfaces & custom joinery, coordinated for zero-tolerance matching and simultaneous flatbed delivery to Maiduguri or your site.
          </p>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', flexWrap: 'wrap' }}>
          <div style={{ textAlign: 'right' }}>
            <div style={{ fontSize: '0.75rem', color: '#64748b', textDecoration: 'line-through' }}>
              ₦{packageSubtotal.toLocaleString('en-NG', { minimumFractionDigits: 2 })}
            </div>
            <div style={{ color: 'var(--color-gold)', fontFamily: 'var(--font-display)', fontSize: '1.65rem', fontWeight: '700' }}>
              ₦{packageTotal.toLocaleString('en-NG', { minimumFractionDigits: 2 })}
            </div>
            <span style={{ fontSize: '0.7rem', color: '#34d399', fontWeight: '600', display: 'block' }}>
              Includes ₦{packageDiscountAmount.toLocaleString('en-NG', { minimumFractionDigits: 0 })} Turnkey Sourcing Discount
            </span>
          </div>

          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
            <button
              className="btn-gold"
              style={{
                padding: '0.8rem 1.4rem',
                fontSize: '0.9rem',
                backgroundColor: packageAddedEffect ? '#10b981' : 'var(--color-gold)',
                color: packageAddedEffect ? '#ffffff' : 'var(--color-bg-navy)',
                fontWeight: '700'
              }}
              onClick={handleAddEntirePackage}
            >
              {packageAddedEffect ? (
                <>
                  <CheckCircle2 size={18} /> Package Added to BoQ!
                </>
              ) : (
                <>
                  <ShoppingBag size={18} /> Add Entire Room ({currentRoom.hotspots.length} Items)
                </>
              )}
            </button>

            <a
              href={getWhatsAppPackageLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="whatsapp-action-btn"
              style={{ padding: '0.8rem 1.25rem', fontSize: '0.85rem' }}
            >
              <MessageCircle size={18} /> WhatsApp Turnkey RFQ
            </a>
          </div>
        </div>
      </div>

      {/* Materials Schedule Grid */}
      <div style={{ marginTop: '4rem' }}>
        <div className="section-header" style={{ marginBottom: '2.5rem' }}>
          <span className="section-eyebrow">ARCHITECTURAL SCHEDULE OF MATERIALS</span>
          <h2 className="section-title">Specifications in This Space</h2>
          <p className="section-subtitle">
            All items are fabricated to millimeter CAD apertures and delivered with 10-year certified warranty.
          </p>
        </div>
        
        <div className="shop-look-materials-grid">
          {currentRoom.hotspots.map((spot) => (
            <div 
              key={spot.id}
              className="service-card"
              style={{
                backgroundColor: '#ffffff',
                border: '1px solid var(--color-border-light)',
                borderRadius: '10px',
                padding: '1.75rem',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                boxShadow: 'var(--shadow-sm)',
                textAlign: 'left',
                transition: 'var(--transition-smooth)'
              }}
            >
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                  <span style={{ fontSize: '0.75rem', color: 'var(--color-gold-muted)', fontWeight: '700', letterSpacing: '1.2px', textTransform: 'uppercase' }}>
                    {spot.category}
                  </span>
                  <span style={{ fontSize: '0.75rem', fontFamily: 'monospace', color: '#64748b', background: '#f1f5f9', padding: '0.2rem 0.5rem', borderRadius: '4px' }}>
                    {spot.sku}
                  </span>
                </div>

                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.3rem', color: 'var(--color-bg-navy)', margin: '0.35rem 0 0.5rem 0', textWrap: 'balance' }}>
                  {spot.title}
                </h3>
                
                <p style={{ color: '#475569', fontSize: '0.9rem', lineHeight: '1.6', marginBottom: '1.25rem', textWrap: 'pretty' }}>
                  {spot.specs}
                </p>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '1.25rem', borderTop: '1px solid #f1f5f9' }}>
                <div>
                  <span style={{ display: 'block', fontSize: '0.72rem', color: '#64748b' }}>Supply Rate</span>
                  <span style={{ fontFamily: 'var(--font-display)', fontWeight: '700', fontSize: '1.3rem', color: 'var(--color-bg-navy)' }}>
                    ₦{spot.price.toLocaleString('en-NG', { minimumFractionDigits: 2 })}
                  </span>
                </div>

                <button
                  className="btn-gold"
                  style={{ padding: '0.65rem 1.25rem', fontSize: '0.85rem' }}
                  onClick={() => {
                    if (onAddToCart) {
                      onAddToCart(spot.variantId, spot.title, spot.sku, spot.price);
                    }
                  }}
                >
                  <Plus size={15} /> Add to Order
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
