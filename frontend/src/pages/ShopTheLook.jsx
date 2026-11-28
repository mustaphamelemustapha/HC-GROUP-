import React, { useState } from 'react';
import { ShoppingBag, CheckCircle2, Sparkles, X, Plus, MessageCircle, Layers } from 'lucide-react';

export default function ShopTheLook({ onAddToCart }) {
  const [selectedRoomId, setSelectedRoomId] = useState('foyer');
  const [activeSpot, setActiveSpot] = useState(null);
  const [packageAddedEffect, setPackageAddedEffect] = useState(false);

  const rooms = [
    {
      id: 'foyer',
      name: 'Presidential Entrance Foyer',
      badge: 'GRAND ENTRANCE',
      image: '/assets/products/door_12.jpeg',
      description: 'Grand copper pivot door paired with hand-knotted silk rugs.',
      hotspots: [
        {
          id: 'spot_pivot_door',
          top: '46%',
          left: '48%',
          title: 'Oxidized Copper & Oak Pivot Door',
          variantId: 'var_door_pivot_std',
          sku: 'DR-PVT-COPPER-28',
          price: 3850000.00,
          specs: '2800 × 1500 mm • Solid walnut core with smart lock',
          category: 'Luxury Doors'
        },
        {
          id: 'spot_foyer_french',
          top: '42%',
          left: '82%',
          title: 'Aurelia Slim Steel French Doors',
          variantId: 'var_door_french_std',
          sku: 'DR-FRN-STEEL-26',
          price: 2650000.00,
          specs: '2600 × 1800 mm • Slim steel frame with double glass',
          category: 'Luxury Doors'
        },
        {
          id: 'spot_carpet_foyer',
          top: '83%',
          left: '54%',
          title: 'Royal Isfahan Silk & Wool Rug',
          variantId: 'var_carpet_isfahan_3x2',
          sku: 'HC-CRPT-ISF-3020',
          price: 1850000.00,
          specs: '3000 × 2000 mm • Hand-knotted silk and highland wool',
          category: 'Carpets & Rugs'
        },
        {
          id: 'spot_foyer_runner',
          top: '78%',
          left: '22%',
          title: 'Grand Gallery Silk Hallway Runner',
          variantId: 'var_carpet_runner_6x1',
          sku: 'HC-CRPT-RUN-6010',
          price: 1750000.00,
          specs: '6000 × 1000 mm • Heavy-duty silk and wool runner',
          category: 'Carpets & Rugs'
        }
      ]
    },
    {
      id: 'lounge',
      name: 'Imperial Royal Salon',
      badge: '24K GOLD SALON',
      image: '/assets/products/chairs/chair_17.jpeg',
      description: 'Nine-seater champagne-gold salon suite over a pure silk rug.',
      hotspots: [
        {
          id: 'spot_lounge_suite',
          top: '32%',
          left: '52%',
          title: 'Bosphorus Champagne Gilt Salon Suite',
          variantId: 'var_chair_17_suite',
          sku: 'HC-FURN-BSP-17',
          price: 9850000.00,
          specs: '9-seater palace suite • Carved beechwood with oval table',
          category: 'Royal Furniture'
        },
        {
          id: 'spot_lounge_armchairs',
          top: '60%',
          left: '29%',
          title: 'Medallion Damask Armchairs & Table',
          variantId: 'var_chair_18_set',
          sku: 'HC-FURN-BSP-18',
          price: 3600000.00,
          specs: 'Pair of carved damask armchairs with matching center table',
          category: 'Royal Furniture'
        },
        {
          id: 'spot_lounge_carpet',
          top: '78%',
          left: '54%',
          title: 'Royal Isfahan Silk Rug (4m × 3m)',
          variantId: 'var_carpet_isfahan_4x3',
          sku: 'HC-CRPT-ISF-4030',
          price: 3400000.00,
          specs: '4000 × 3000 mm • Hand-knotted wool and mulberry silk',
          category: 'Carpets & Rugs'
        },
        {
          id: 'spot_lounge_oak_door',
          top: '36%',
          left: '16%',
          title: 'Imperial Hand-Carved Oak Door',
          variantId: 'var_door_classic_std',
          sku: 'DR-OAK-IMPERIAL-24',
          price: 3400000.00,
          specs: '2400 × 1200 mm • Solid European oak with gold accents',
          category: 'Luxury Doors'
        }
      ]
    },
    {
      id: 'platinum',
      name: 'Platinum VIP Lounge',
      badge: 'PLATINUM SUITE',
      image: '/assets/products/chairs/chair_12.jpeg',
      description: 'Silver rose-carved reception suite on a sapphire silk rug.',
      hotspots: [
        {
          id: 'spot_plat_suite',
          top: '38%',
          left: '50%',
          title: 'Anatolian Platinum 8-Seater Suite',
          variantId: 'var_chair_12_suite',
          sku: 'HC-FURN-PLT-12',
          price: 11200000.00,
          specs: '8-seater suite • Silver rose-carved beechwood and soft velvet',
          category: 'Royal Furniture'
        },
        {
          id: 'spot_plat_wingback',
          top: '55%',
          left: '78%',
          title: 'Rose-Carved Wingback Armchairs (Pair)',
          variantId: 'var_chair_15_pair',
          sku: 'HC-FURN-PLT-15',
          price: 2750000.00,
          specs: 'Pair of curved-wing armchairs with silver-leaf rose carvings',
          category: 'Royal Furniture'
        },
        {
          id: 'spot_plat_rug',
          top: '82%',
          left: '48%',
          title: 'Presidential Sapphire Silk Rug',
          variantId: 'var_carpet_sapphire_35x25',
          sku: 'HC-CRPT-SAP-3525',
          price: 2900000.00,
          specs: '3500 × 2500 mm • Deep sapphire pile with silk highlights',
          category: 'Carpets & Rugs'
        },
        {
          id: 'spot_plat_door',
          top: '34%',
          left: '18%',
          title: 'Reeded Glass Privacy Door',
          variantId: 'var_door_glass_std',
          sku: 'DR-GLS-REED-22',
          price: 1450000.00,
          specs: '2200 × 900 mm • Fluted privacy glass in brushed brass',
          category: 'Luxury Doors'
        }
      ]
    }
  ];

  const currentRoom = rooms.find(r => r.id === selectedRoomId) || rooms[0];

  const packageSubtotal = (currentRoom?.hotspots || []).reduce((sum, spot) => sum + (spot?.price || 0), 0);
  const packageDiscountRate = 0.05;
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
    const msg = `Hello HC Group, I would like to order the *Complete Room Bundle*:\n*${currentRoom.name}*\n\nItems:\n${itemsList}\n\n*Bundle Total (5% Off):* ₦${packageTotal.toLocaleString('en-NG', { minimumFractionDigits: 2 })}\n\nPlease confirm availability and delivery timeline.`;
    return `https://wa.me/2349068875555?text=${encodeURIComponent(msg)}`;
  };

  const handleSpotClick = (spotId, e) => {
    e.stopPropagation();
    setActiveSpot(activeSpot === spotId ? null : spotId);
  };

  const getWhatsAppLink = (spot) => {
    const msg = `Hello HC Group, I am viewing "${currentRoom.name}" and would like a quote for:\n*${spot.title}*\nPrice: ₦${spot.price.toLocaleString('en-NG', { minimumFractionDigits: 2 })}`;
    return `https://wa.me/2349068875555?text=${encodeURIComponent(msg)}`;
  };

  return (
    <div className="shop-the-look-page" style={{ padding: '2rem 0' }}>
      {/* Header */}
      <div style={{ textAlign: 'center', maxWidth: '760px', margin: '0 auto 2.25rem auto' }}>
        <span className="badge-luxury">SHOP COMPLETE ROOMS</span>
        <h1 className="section-title" style={{ display: 'block', margin: '0.75rem 0', letterSpacing: '0.04em' }}>
          Shop The Look
        </h1>
        <p className="section-subtitle" style={{ margin: '0 auto' }}>
          Tap any gold pin for prices, or order the complete room.
        </p>
      </div>

      {/* Room Switcher */}
      <div style={{ display: 'flex', justifyContent: 'center', gap: '0.75rem', flexWrap: 'wrap', marginBottom: '2.25rem' }}>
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
                padding: '0.7rem 1.35rem',
                borderRadius: '2px',
                border: isActive ? '1px solid var(--color-gold)' : '1px solid var(--color-border-light)',
                backgroundColor: isActive ? 'var(--color-bg-navy)' : '#ffffff',
                color: isActive ? 'var(--color-gold)' : 'var(--color-bg-navy)',
                fontFamily: 'var(--font-body)',
                fontSize: '0.8rem',
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                fontWeight: '600',
                cursor: 'pointer',
                transition: 'var(--transition-smooth)',
                boxShadow: isActive ? '0 4px 14px rgba(11, 19, 41, 0.2)' : 'var(--shadow-sm)'
              }}
            >
              <Layers size={14} color={isActive ? 'var(--color-gold)' : '#64748b'} />
              <span>{`0${idx + 1}.`} {room.name}</span>
            </button>
          );
        })}
      </div>

      {/* Interactive Room Stage */}
      <div className="room-mockup-container" style={{ position: 'relative', borderRadius: '12px', overflow: 'hidden', border: '1px solid var(--color-border-gold)', boxShadow: 'var(--shadow-xl)' }}>
        <div
          className="room-scene-box"
          onClick={() => setActiveSpot(null)}
          style={{
            position: 'relative',
            width: '100%',
            height: 'clamp(420px, 55vw, 660px)',
            background: '#070d1e',
            overflow: 'hidden',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}
        >
          <img
            src={currentRoom.image}
            alt={currentRoom.name}
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              filter: 'brightness(0.92) contrast(1.04)'
            }}
          />

          <div
            style={{
              position: 'absolute',
              inset: 0,
              background: 'radial-gradient(circle at 50% 50%, rgba(7, 13, 30, 0.1) 0%, rgba(7, 13, 30, 0.65) 100%)',
              pointerEvents: 'none'
            }}
          />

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
              padding: '0.42rem 1rem',
              borderRadius: '24px',
              display: 'flex',
              alignItems: 'center',
              gap: '0.45rem',
              fontSize: '0.76rem',
              fontWeight: '600',
              letterSpacing: '0.06em',
              zIndex: 10
            }}
          >
            <Sparkles size={13} color="var(--color-gold)" />
            <span>{currentRoom.badge}</span>
          </div>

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

                {isSelected && (
                  <div
                    className="hotspot-tooltip"
                    style={{
                      display: 'block',
                      position: 'absolute',
                      bottom: '36px',
                      left: '50%',
                      transform: 'translateX(-50%)',
                      width: 'clamp(275px, 80vw, 315px)',
                      backgroundColor: 'rgba(12, 22, 48, 0.96)',
                      backdropFilter: 'blur(16px)',
                      WebkitBackdropFilter: 'blur(16px)',
                      border: '1px solid var(--color-gold)',
                      borderRadius: '10px',
                      padding: '1.15rem',
                      textAlign: 'left',
                      boxShadow: '0 20px 40px rgba(0, 0, 0, 0.5)',
                      zIndex: 200,
                      animation: 'fadeUp 0.25s ease-out'
                    }}
                    onClick={(e) => e.stopPropagation()}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.35rem' }}>
                      <span style={{ fontSize: '0.7rem', letterSpacing: '1px', textTransform: 'uppercase', color: 'var(--color-gold)', fontWeight: '700' }}>
                        {spot.category}
                      </span>
                      <button
                        onClick={() => setActiveSpot(null)}
                        style={{ background: 'none', border: 'none', color: '#94a3b8', cursor: 'pointer', padding: '0 0 0 8px' }}
                        aria-label="Close card"
                      >
                        <X size={16} />
                      </button>
                    </div>

                    <h4 style={{ color: '#ffffff', fontFamily: 'var(--font-display)', fontSize: '1.08rem', lineHeight: '1.3', marginBottom: '0.35rem' }}>
                      {spot.title}
                    </h4>

                    <div style={{ fontSize: '0.8rem', color: '#cbd5e1', lineHeight: '1.45', marginBottom: '0.75rem' }}>
                      {spot.specs}
                    </div>

                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '0.9rem', borderTop: '1px solid rgba(255, 255, 255, 0.1)', paddingTop: '0.55rem' }}>
                      <span style={{ fontSize: '0.74rem', color: '#94a3b8' }}>Price:</span>
                      <strong style={{ color: 'var(--color-gold)', fontSize: '1.2rem', fontFamily: 'var(--font-display)' }}>
                        ₦{spot.price.toLocaleString('en-NG', { minimumFractionDigits: 2 })}
                      </strong>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '0.5rem' }}>
                      <button
                        className="btn-gold"
                        style={{ padding: '0.58rem', fontSize: '0.8rem', justifyContent: 'center' }}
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
                        style={{ padding: '0.58rem', fontSize: '0.78rem', justifyContent: 'center' }}
                      >
                        <MessageCircle size={14} /> WhatsApp
                      </a>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Room Caption Bar */}
        <div style={{ backgroundColor: 'var(--color-bg-navy)', padding: '1.15rem 1.75rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem', borderTop: '1px solid rgba(212, 175, 55, 0.25)' }}>
          <div>
            <h3 style={{ color: '#ffffff', fontSize: '1.2rem', fontFamily: 'var(--font-display)', marginBottom: '0.2rem' }}>
              {currentRoom.name}
            </h3>
            <p style={{ color: '#cbd5e1', fontSize: '0.88rem', margin: 0 }}>
              {currentRoom.description}
            </p>
          </div>

          <a
            href={`https://wa.me/2349068875555?text=${encodeURIComponent(`Hello HC Group, I would like prices and availability for the "${currentRoom.name}" room look.`)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="whatsapp-action-btn"
            style={{ padding: '0.6rem 1.15rem', fontSize: '0.85rem' }}
          >
            <MessageCircle size={16} /> Ask About This Room
          </a>
        </div>
      </div>

      {/* 5% Room Bundle Card */}
      <div style={{
        backgroundColor: '#070d1e',
        border: '1.5px solid var(--color-border-gold)',
        borderRadius: '12px',
        padding: '1.6rem 1.85rem',
        marginTop: '1.5rem',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '1.25rem',
        boxShadow: 'var(--shadow-xl)'
      }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.35rem', flexWrap: 'wrap' }}>
            <span className="badge-luxury" style={{ margin: 0, padding: '0.2rem 0.65rem', fontSize: '0.7rem' }}>
              <Sparkles size={11} style={{ marginRight: '4px' }} /> ROOM BUNDLE
            </span>
            <span style={{ fontSize: '0.75rem', color: '#10b981', fontWeight: '700' }}>
              5% BUNDLE DISCOUNT
            </span>
          </div>
          <h3 style={{ color: '#ffffff', fontFamily: 'var(--font-display)', fontSize: '1.35rem', margin: '0 0 0.25rem 0' }}>
            Order the Full {currentRoom.name}
          </h3>
          <p style={{ color: '#94a3b8', fontSize: '0.85rem', margin: 0 }}>
            Order all {currentRoom.hotspots.length} matching pieces together with safe nationwide delivery.
          </p>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem', flexWrap: 'wrap' }}>
          <div style={{ textAlign: 'right' }}>
            <div style={{ fontSize: '0.75rem', color: '#64748b', textDecoration: 'line-through' }}>
              ₦{packageSubtotal.toLocaleString('en-NG', { minimumFractionDigits: 2 })}
            </div>
            <div style={{ color: 'var(--color-gold)', fontFamily: 'var(--font-display)', fontSize: '1.6rem', fontWeight: '700' }}>
              ₦{packageTotal.toLocaleString('en-NG', { minimumFractionDigits: 2 })}
            </div>
            <span style={{ fontSize: '0.72rem', color: '#34d399', fontWeight: '600', display: 'block' }}>
              You save ₦{packageDiscountAmount.toLocaleString('en-NG', { maximumFractionDigits: 0 })}
            </span>
          </div>

          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
            <button
              className="btn-gold"
              style={{
                padding: '0.75rem 1.3rem',
                fontSize: '0.88rem',
                backgroundColor: packageAddedEffect ? '#10b981' : 'var(--color-gold)',
                color: packageAddedEffect ? '#ffffff' : 'var(--color-bg-navy)',
                fontWeight: '700'
              }}
              onClick={handleAddEntirePackage}
            >
              {packageAddedEffect ? (
                <>
                  <CheckCircle2 size={17} /> Bundle Added!
                </>
              ) : (
                <>
                  <ShoppingBag size={17} /> Order All {currentRoom.hotspots.length} Items
                </>
              )}
            </button>

            <a
              href={getWhatsAppPackageLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="whatsapp-action-btn"
              style={{ padding: '0.75rem 1.15rem', fontSize: '0.85rem' }}
            >
              <MessageCircle size={17} /> WhatsApp Bundle
            </a>
          </div>
        </div>
      </div>

      {/* Items in This Room */}
      <div style={{ marginTop: '3.5rem' }}>
        <div className="section-header" style={{ marginBottom: '2rem' }}>
          <span className="section-eyebrow">INCLUDED PIECES</span>
          <h2 className="section-title">Items in This Room</h2>
          <p className="section-subtitle">
            Every piece comes with custom sizing options and a 10-year warranty.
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
                padding: '1.5rem',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                boxShadow: 'var(--shadow-sm)',
                textAlign: 'left'
              }}
            >
              <div>
                <span style={{ fontSize: '0.72rem', color: 'var(--color-gold-muted)', fontWeight: '700', letterSpacing: '1px', textTransform: 'uppercase' }}>
                  {spot.category}
                </span>

                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.2rem', color: 'var(--color-bg-navy)', margin: '0.35rem 0 0.45rem 0' }}>
                  {spot.title}
                </h3>

                <p style={{ color: '#475569', fontSize: '0.88rem', lineHeight: '1.5', marginBottom: '1.15rem' }}>
                  {spot.specs}
                </p>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '1rem', borderTop: '1px solid #f1f5f9' }}>
                <div>
                  <span style={{ display: 'block', fontSize: '0.72rem', color: '#64748b' }}>Price</span>
                  <span style={{ fontFamily: 'var(--font-display)', fontWeight: '700', fontSize: '1.25rem', color: 'var(--color-bg-navy)' }}>
                    ₦{spot.price.toLocaleString('en-NG', { minimumFractionDigits: 2 })}
                  </span>
                </div>

                <button
                  className="btn-gold"
                  style={{ padding: '0.6rem 1.15rem', fontSize: '0.84rem' }}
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
