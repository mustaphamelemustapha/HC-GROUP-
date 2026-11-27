import React, { useState } from 'react';
import { 
  Search, ShieldCheck, CheckCircle2, 
  MapPin, MessageCircle, FileText, 
  Building, Printer, Loader, Mail
} from 'lucide-react';

const SAMPLE_PROJECTS = {
  'HC-2026-GRA-001': {
    orderId: 'HC-2026-GRA-001',
    isLiveRecord: false,
    projectName: 'The Al-Barka Executive Estate',
    client: 'Al-Barka Royal Holdings Ltd',
    location: 'Plot 18, GRA, Maiduguri, Borno State',
    engineer: 'Engr. Mustapha M. (Lead Architectural Director)',
    engineerPhone: '+234 9068875555',
    totalValue: 9350000.00,
    valueSubLabel: 'Procurement Value (₦)',
    carrier: 'HC Dedicated Hydraulic Flatbed (Fleet #BOR-08-TRK)',
    driverContact: 'M. Babagana (+234 9068875555)',
    currentPhase: 3,
    statusLabel: 'Staged at Maiduguri Logistics Depot',
    estDelivery: 'November 22, 2026',
    milestones: [
      {
        phase: 1,
        title: 'Architectural CAD Blueprint Sign-off & 3D LiDAR Survey',
        date: 'Oct 28, 2026',
        completed: true,
        details: 'On-site laser aperture measurement verified in GRA Maiduguri. Millimeter zero-tolerance cutting ticket approved.'
      },
      {
        phase: 2,
        title: '5-Axis CNC Milling, Stone Cutting & Silk Carpet Weaving',
        date: 'Nov 08, 2026',
        completed: true,
        details: 'Solid walnut core timber acclimated, 3.2m copper pivot cladding completed, Royal Isfahan silk rug weft inspected (1.2M knots/m²).'
      },
      {
        phase: 3,
        title: 'Maiduguri Quality Assurance & Borno Staging Facility',
        date: 'Nov 16, 2026',
        completed: true,
        details: 'Consignment arrived at Central Logistics Depot (Sir Kashim Ibrahim Way, Maiduguri). Passed 48-point seal and structural QA audit.'
      },
      {
        phase: 4,
        title: 'Direct Heavy Flatbed Dispatch & Certified Crane Installation',
        date: 'Nov 22, 2026 (Scheduled)',
        completed: false,
        details: 'Hydraulic crane lift scheduled for site hoisting and master technician assembly at GRA villa.'
      }
    ],
    items: [
      { name: '3.2m Monolithic Copper Pivot Entrance Door', sku: 'DR-PVT-COPPER-28', qty: 1, status: 'Staged & Inspected', specs: '2800x1500x100mm • Smart Lock' },
      { name: 'Royal Isfahan Hand-Knotted Silk & Wool Rug', sku: 'HC-CRPT-ISF-3020', qty: 1, status: 'QA Certified', specs: '3000x2000mm • 1.2M Knots/m²' },
      { name: 'Book-Matched Italian Carrara Marble Slabs', sku: 'FS-MARB-SLB60', qty: 25, status: 'Crated & Numbered', specs: '600x600x20mm Mirror Gloss' },
      { name: 'Minimalist American Walnut Wardrobe System', sku: 'WH-WARD-WAL-32', qty: 1, status: 'Staged in Clean Bay', specs: '3200x2600x650mm • Sensor LED' }
    ]
  },
  'HC-BORNO-8821': {
    orderId: 'HC-BORNO-8821',
    isLiveRecord: false,
    projectName: 'Kyarimi Presidential Residence & VIP Salon',
    client: 'Kyarimi Executive Trust',
    location: 'Old GRA, Maiduguri, Borno State',
    engineer: 'Engr. A. Shehu (Director of Turnkey Fit-Out)',
    engineerPhone: '+234 9068875555',
    totalValue: 16950000.00,
    valueSubLabel: 'Procurement Value (₦)',
    carrier: 'HC Logistics Express Flatbed #BOR-04-TRK',
    driverContact: 'Logistics Control Center (+234 9068875555)',
    currentPhase: 4,
    statusLabel: 'En Route to Site for Crane Hoisting',
    estDelivery: 'November 29, 2026',
    milestones: [
      {
        phase: 1,
        title: 'Architectural Blueprint & Laser Measurement',
        date: 'Nov 02, 2026',
        completed: true,
        details: 'Aperture scanning verified for Old GRA VIP Pavilion.'
      },
      {
        phase: 2,
        title: 'Precision Manufacturing, Royal Beechwood Carving & Stone Sculpting',
        date: 'Nov 14, 2026',
        completed: true,
        details: 'Bosphorus champagne-gilt salon suite upholstered; freestanding solid resin stone bath cured; Kashan wool carpet hand-finished.'
      },
      {
        phase: 3,
        title: 'Maiduguri Depot Inspection & Staging',
        date: 'Nov 24, 2026',
        completed: true,
        details: 'Inspected at Sir Kashim Ibrahim Way Depot; white-glove shock crating certified.'
      },
      {
        phase: 4,
        title: 'Direct Flatbed Dispatch & Certified Installation',
        date: 'Nov 29, 2026 (In Transit)',
        completed: true,
        details: 'Flatbed in transit with escort. Site installation team deployed to Old GRA.'
      }
    ],
    items: [
      { name: 'Bosphorus Taupe Damask & Champagne Gilt Salon Suite', sku: 'HC-FURN-BSP-17', qty: 1, status: 'In Transit', specs: '9-Seater Royal Salon Suite + Marble Table' },
      { name: 'Imperial Kashan Medallion Classical Carpet', sku: 'HC-CRPT-KSH-3020', qty: 1, status: 'In Transit', specs: '3000x2000mm • Ghazni Wool' },
      { name: 'Monolithic Freestanding Solid Stone Bathtub', sku: 'SW-BTHT-RES-18', qty: 1, status: 'In Transit', specs: '1800x850x580mm • Matte White' },
      { name: 'Concealed Frame Invisible Interior Door', sku: 'DR-FLS-INVIS-24', qty: 2, status: 'In Transit', specs: '2400x900x45mm • Primed' }
    ]
  },
  'HC-MAID-409': {
    orderId: 'HC-MAID-409',
    isLiveRecord: false,
    projectName: 'Borno State Commercial Complex',
    client: 'Kanem-Borno Commercial Dev. Authority',
    location: 'Sir Kashim Ibrahim Way, Maiduguri, Borno State',
    engineer: 'Engr. Bello K. (Commercial Systems Specialist)',
    engineerPhone: '+234 9068875555',
    totalValue: 14850000.00,
    valueSubLabel: 'Procurement Value (₦)',
    carrier: 'HC Multi-Axle Fleet #BOR-12-TRK',
    driverContact: 'Fleet Dispatch (+234 9068875555)',
    currentPhase: 2,
    statusLabel: 'Active Precision CNC Millwork & Silk Weaving',
    estDelivery: 'December 05, 2026',
    milestones: [
      {
        phase: 1,
        title: 'Architectural CAD Blueprint Verification',
        date: 'Nov 06, 2026',
        completed: true,
        details: 'Commercial glass partition elevations and Tabriz gold-thread rug specs approved.'
      },
      {
        phase: 2,
        title: 'CNC Millwork, Steel Framing & Silk Carpet Weaving',
        date: 'Nov 17, 2026 (Active)',
        completed: true,
        details: 'Aurelia carbon steel French double doors in powder coating; acoustic panels in CNC slotting.'
      },
      {
        phase: 3,
        title: 'Maiduguri Depot Staging & Inspection',
        date: 'Nov 28, 2026 (Upcoming)',
        completed: false,
        details: 'Scheduled arrival at Sir Kashim Ibrahim Way Depot for commercial batch check.'
      },
      {
        phase: 4,
        title: 'Direct Flatbed Dispatch & Crane Installation',
        date: 'Dec 05, 2026 (Upcoming)',
        completed: false,
        details: 'Commercial facade & interior installation by certified master team.'
      }
    ],
    items: [
      { name: 'Tabriz Mahi Heritage Silk & Gold Weft Rug', sku: 'HC-CRPT-TAB-3222', qty: 2, status: 'Weaving In Progress', specs: '3200x2200mm • 1.4M Knots' },
      { name: 'Aurelia Slim Steel French Double Doors', sku: 'DR-FRN-STEEL-26', qty: 3, status: 'Frame Fabrication', specs: '2600x1800mm Tempered' },
      { name: 'Acoustic Wood Wall Panels', sku: 'WH-WOOD-WAL', qty: 80, status: 'CNC Precision Slotted', specs: '2400x600x21mm Class B1' }
    ]
  }
};

function parseEstimatedNairaValue(budgetStr = '', messageStr = '') {
  // First check if message has an exact total from Cart BoQ submission (e.g. ₦4,850,000)
  const msgMatch = String(messageStr).match(/₦\s*([0-9]{1,3}(?:,[0-9]{3})+(?:\.[0-9]{1,2})?)/);
  if (msgMatch) {
    const parsed = Number(msgMatch[1].replace(/,/g, ''));
    if (!Number.isNaN(parsed) && parsed > 0) return parsed;
  }

  // Otherwise parse first Naira figure in budget tier (e.g. "₦75,000,000 - ₦200,000,000")
  const budgetMatch = String(budgetStr).match(/([0-9]{1,3}(?:,[0-9]{3})+)/);
  if (budgetMatch) {
    const parsed = Number(budgetMatch[1].replace(/,/g, ''));
    if (!Number.isNaN(parsed) && parsed > 0) return parsed;
  }
  return 0;
}

function mapInquiryToTrackerProject(inq) {
  const status = String(inq.status || 'pending').toLowerCase();
  const createdDate = inq.created_at
    ? new Date(inq.created_at).toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' })
    : 'Registered';

  let currentPhase = 1;
  let statusLabel = 'Pending Engineering & CAD Audit';
  let itemStatus = 'Awaiting BoQ Sign-Off';
  let estDelivery = '25 – 45 Business Days (Upon Approval)';

  if (status === 'contacted') {
    currentPhase = 2;
    statusLabel = 'Director Assigned • Technical Review Active';
    itemStatus = 'CAD Take-Off In Progress';
    estDelivery = '25 – 40 Business Days';
  } else if (status === 'quoted') {
    currentPhase = 3;
    statusLabel = 'Official BoQ Issued • Production Scheduling';
    itemStatus = 'Scheduled for Factory Allocation';
    estDelivery = '20 – 35 Business Days';
  } else if (status === 'closed' || status === 'completed') {
    currentPhase = 4;
    statusLabel = 'Fabrication Dispatched & Handover Complete';
    itemStatus = 'Dispatched / Delivered';
    estDelivery = 'Completed';
  }

  const scopeParts = String(inq.scope || '')
    .split(',')
    .map(s => s.trim())
    .filter(Boolean);

  // Extract explicit SKU lines if submitted from Cart BoQ generator
  const messageLines = String(inq.message || '')
    .split('\n')
    .map(l => l.trim())
    .filter(Boolean);
  const cartItemLines = messageLines.filter(l => l.includes('SKU:') || /^\d+\.\s+/.test(l) || /^•\s+.*×/.test(l));

  let items = [];
  if (cartItemLines.length > 0) {
    items = cartItemLines.slice(0, 12).map((line, i) => {
      const skuMatch = line.match(/SKU:\s*([A-Z0-9-]+)/i);
      const qtyMatch = line.match(/(?:Qty:|×|x)\s*(\d+)/i);
      const cleanName = line.replace(/^[•\d.)\s-]+/, '').split('(SKU:')[0].trim();
      return {
        name: cleanName || `Architectural Line Item #${i + 1}`,
        sku: skuMatch ? skuMatch[1].toUpperCase() : `HC-SPEC-0${i + 1}`,
        qty: qtyMatch ? Number(qtyMatch[1]) : 1,
        status: itemStatus,
        specs: inq.project_type || 'Custom Architectural Specification'
      };
    });
  } else if (scopeParts.length > 0) {
    items = scopeParts.map((scopeName, idx) => ({
      name: scopeName,
      sku: `HC-RFQ-0${idx + 1}`,
      qty: 1,
      status: itemStatus,
      specs: `${inq.project_type || 'Bespoke Project'} • ${inq.budget || 'Direct Factory Supply'}`
    }));
  } else {
    items = [
      {
        name: inq.project_type || 'Whole-House Architectural Customization Package',
        sku: 'HC-RFQ-MAIN',
        qty: 1,
        status: itemStatus,
        specs: inq.budget || 'Custom CAD & Turnkey Specification'
      }
    ];
  }

  const totalValue = parseEstimatedNairaValue(inq.budget, inq.message);

  return {
    orderId: String(inq.id || '').toUpperCase(),
    isLiveRecord: true,
    rawNotes: inq.message || '',
    budgetTier: inq.budget || '',
    clientEmail: inq.email || '',
    projectName: `${inq.project_type || 'Architectural Commission'}${inq.company ? ` — ${inq.company}` : ''}`,
    client: `${inq.name}${inq.company ? ` (${inq.company})` : ''}`,
    location: inq.location || 'Maiduguri / Nigeria Site Delivery',
    engineer: 'Engr. Mustapha M. (Senior Architectural Director)',
    engineerPhone: '+234 9068875555',
    totalValue,
    valueSubLabel: totalValue > 0 ? 'Estimated Target Value (₦)' : 'Budget Allocation',
    carrier: 'HC Dedicated Flatbed & Bonded Logistics Fleet',
    driverContact: 'Maiduguri HQ Dispatch (+234 9068875555)',
    currentPhase,
    statusLabel,
    estDelivery,
    milestones: [
      {
        phase: 1,
        title: 'Inquiry & Architectural Brief Logged in Registry',
        date: createdDate,
        completed: currentPhase >= 1,
        details: `Ticket ${String(inq.id).toUpperCase()} registered for ${inq.name} (${inq.location || 'Nigeria'}). Assigned to Maiduguri HQ engineering desk.`
      },
      {
        phase: 2,
        title: 'Senior Director Consultation & CAD Aperture Audit',
        date: currentPhase >= 2 ? 'In Progress / Verified' : 'Scheduled (24–48 hrs)',
        completed: currentPhase >= 2,
        details: 'Engineering take-off of floor plans, ceiling clearances, 3D finish pairing, and on-site LiDAR laser survey coordination.'
      },
      {
        phase: 3,
        title: 'Formal Bill of Quantities (BoQ) & CNC Production Allocation',
        date: currentPhase >= 3 ? 'Issued & Scheduled' : 'Pending Stage 2 Sign-Off',
        completed: currentPhase >= 3,
        details: 'Itemized factory-direct Naira quotation, physical material swatch dispatch, and 5-axis CNC / hand-carving line booking.'
      },
      {
        phase: 4,
        title: 'Maiduguri Depot QA, Flatbed Dispatch & Certified Handover',
        date: currentPhase >= 4 ? 'Completed' : 'Upcoming Milestone',
        completed: currentPhase >= 4,
        details: 'ISPM-15 timber shock-crating, direct flatbed/crane delivery to site, and 10-Year Structural Warranty issuance.'
      }
    ],
    items
  };
}

export default function Tracker() {
  const [searchQuery, setSearchQuery] = useState('HC-2026-GRA-001');
  const [activeProject, setActiveProject] = useState(SAMPLE_PROJECTS['HC-2026-GRA-001']);
  const [matchedTickets, setMatchedTickets] = useState([]);
  const [searching, setSearching] = useState(false);
  const [errorMsg, setErrorMsg] = useState(null);

  const handleSearch = async (e) => {
    if (e) e.preventDefault();
    const raw = searchQuery.trim();
    if (!raw) return;

    const upper = raw.toUpperCase();
    setErrorMsg(null);

    // 1. Check instant sample/demo commissions first
    if (SAMPLE_PROJECTS[upper]) {
      setMatchedTickets([]);
      setActiveProject(SAMPLE_PROJECTS[upper]);
      return;
    }

    // 2. Query live SQLite backend for real submitted inquiries / BoQ references / client email
    setSearching(true);
    try {
      const res = await fetch(`/api/v1/inquiries/${encodeURIComponent(raw)}`);
      if (!res.ok) {
        if (res.status === 404) {
          setMatchedTickets([]);
          setActiveProject(null);
          setErrorMsg(`No active inquiry or fabrication ticket found matching "${raw}". Enter your INQ_... ticket reference, registered email address, or select a sample commission above.`);
          return;
        }
        throw new Error('Backend lookup unavailable');
      }

      const data = await res.json();
      if (data && data.inquiry) {
        const mapped = mapInquiryToTrackerProject(data.inquiry);
        setActiveProject(mapped);
        setMatchedTickets(Array.isArray(data.matches) && data.matches.length > 1 ? data.matches : []);
      } else {
        setMatchedTickets([]);
        setActiveProject(null);
        setErrorMsg(`No active inquiry or fabrication ticket found matching "${raw}".`);
      }
    } catch {
      setMatchedTickets([]);
      setActiveProject(null);
      setErrorMsg(`Unable to verify live ticket "${raw}" right now. You can still inspect the sample commissions above or message our engineering desk directly on WhatsApp (+234 9068875555).`);
    } finally {
      setSearching(false);
    }
  };

  const handleSelectDemo = (code) => {
    setSearchQuery(code);
    setMatchedTickets([]);
    setActiveProject(SAMPLE_PROJECTS[code]);
    setErrorMsg(null);
  };

  const getWhatsAppEngineerLink = () => {
    if (!activeProject) return '';
    const msg = `Hello HC Group Technical Team, I am inquiring regarding Project Fabrication Ticket:\n*Order Ref: ${activeProject.orderId}*\n*Project: ${activeProject.projectName}*\n*Site: ${activeProject.location}*\n\nPlease provide an update on current milestone progress and scheduled flatbed offload date. Thank you.`;
    return `https://wa.me/2349068875555?text=${encodeURIComponent(msg)}`;
  };

  return (
    <div className="tracker-page" style={{ maxWidth: '1400px', margin: '3.5rem auto', padding: '0 2rem' }}>
      
      {/* Page Title & Breadcrumb */}
      <div style={{ textAlign: 'center', maxWidth: '850px', margin: '0 auto 2.5rem auto' }}>
        <span className="badge-luxury">
          <ShieldCheck size={13} color="var(--color-gold)" style={{ marginRight: '6px' }} />
          EXECUTIVE FABRICATION & LOGISTICS CONCIERGE
        </span>
        <h1 className="section-title" style={{ display: 'block', margin: '0.75rem 0' }}>
          Client Project & Inquiry Tracker
        </h1>
        <p className="section-subtitle" style={{ margin: '0 auto' }}>
          Look up your live RFQ ticket (`INQ_...`), BoQ reference, or registered client email—or explore active fabrication milestones from CNC cutting and silk weaving to Maiduguri depot staging.
        </p>
      </div>

      {/* Search Bar & Demo Pills */}
      <div style={{
        backgroundColor: '#ffffff',
        border: '1.5px solid var(--color-border-gold)',
        borderRadius: '12px',
        padding: '2rem',
        boxShadow: 'var(--shadow-md)',
        maxWidth: '850px',
        margin: '0 auto 3rem auto'
      }}>
        <form onSubmit={handleSearch} style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', marginBottom: '1.25rem' }}>
          <div style={{ position: 'relative', flex: 1, minWidth: '260px' }}>
            <Search size={18} color="#94a3b8" style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)' }} />
            <input
              type="text"
              placeholder="Enter Ticket ID (e.g. inq_...), BoQ Ref, or Client Email"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{
                width: '100%',
                padding: '0.85rem 1rem 0.85rem 2.8rem',
                borderRadius: '8px',
                border: '1.5px solid #cbd5e1',
                fontSize: '0.95rem',
                fontFamily: 'monospace',
                fontWeight: '700'
              }}
            />
          </div>

          <button
            type="submit"
            className="btn-gold"
            disabled={searching}
            style={{ padding: '0.85rem 1.75rem', fontSize: '0.9rem', fontWeight: '700' }}
          >
            {searching ? (
              <>
                <Loader size={16} style={{ animation: 'spin 1s linear infinite' }} /> Searching...
              </>
            ) : (
              'Track Ticket'
            )}
          </button>
        </form>

        {/* Quick Test Demo Tickets */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
          <span style={{ fontSize: '0.78rem', color: '#334155', fontWeight: '600' }}>
            Instant Sample Commissions:
          </span>
          {Object.keys(SAMPLE_PROJECTS).map((code) => {
            const isSelected = activeProject && activeProject.orderId === code;
            return (
              <button
                key={code}
                type="button"
                onClick={() => handleSelectDemo(code)}
                style={{
                  fontSize: '0.75rem',
                  fontFamily: 'monospace',
                  fontWeight: '700',
                  padding: '0.35rem 0.75rem',
                  borderRadius: '20px',
                  border: isSelected ? '1px solid var(--color-gold)' : '1px solid #cbd5e1',
                  backgroundColor: isSelected ? 'var(--color-bg-navy)' : '#f8fafc',
                  color: isSelected ? 'var(--color-gold)' : '#334155',
                  cursor: 'pointer',
                  transition: 'var(--transition-fast)'
                }}
              >
                {code}
              </button>
            );
          })}
        </div>

        {/* Multiple Tickets Switcher when searching by client email */}
        {matchedTickets.length > 1 && (
          <div style={{ marginTop: '1rem', paddingTop: '1rem', borderTop: '1px dashed #e2e8f0', display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
            <span style={{ fontSize: '0.78rem', color: '#475569', fontWeight: '600', display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}>
              <Mail size={13} color="var(--color-gold-muted)" /> {matchedTickets.length} Tickets Found:
            </span>
            {matchedTickets.map((row) => {
              const isSelected = activeProject && activeProject.orderId === String(row.id).toUpperCase();
              return (
                <button
                  key={row.id}
                  type="button"
                  onClick={() => setActiveProject(mapInquiryToTrackerProject(row))}
                  style={{
                    fontSize: '0.74rem',
                    fontFamily: 'monospace',
                    fontWeight: '700',
                    padding: '0.3rem 0.7rem',
                    borderRadius: '16px',
                    border: isSelected ? '1px solid var(--color-gold)' : '1px solid #cbd5e1',
                    backgroundColor: isSelected ? 'var(--color-bg-navy)' : '#ffffff',
                    color: isSelected ? 'var(--color-gold)' : '#1e293b',
                    cursor: 'pointer'
                  }}
                >
                  {String(row.id).toUpperCase()} ({row.status || 'pending'})
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Error state */}
      {errorMsg && (
        <div style={{
          backgroundColor: '#fff1f2',
          border: '1px solid #fecdd3',
          color: '#be123c',
          padding: '1.5rem',
          borderRadius: '10px',
          maxWidth: '850px',
          margin: '0 auto 3rem auto',
          textAlign: 'center'
        }}>
          <p style={{ margin: 0, fontSize: '0.95rem', fontWeight: '600' }}>{errorMsg}</p>
        </div>
      )}

      {/* Active Project Dashboard */}
      {activeProject && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>
          
          {/* Executive Overview Card */}
          <div style={{
            backgroundColor: 'var(--color-bg-navy)',
            color: '#ffffff',
            borderRadius: '14px',
            border: '1.5px solid var(--color-border-gold)',
            boxShadow: 'var(--shadow-xl)',
            padding: '2.5rem',
            position: 'relative',
            overflow: 'hidden'
          }}>
            {/* Ambient Background Glow */}
            <div style={{
              position: 'absolute',
              top: '-60px',
              right: '-60px',
              width: '260px',
              height: '260px',
              borderRadius: '50%',
              background: 'radial-gradient(circle, rgba(212, 175, 55, 0.18) 0%, transparent 70%)',
              pointerEvents: 'none'
            }} />

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1.5rem', marginBottom: '2rem' }}>
              <div>
                <span className="badge-luxury" style={{ margin: 0, padding: '0.25rem 0.75rem', fontSize: '0.75rem' }}>
                  <Building size={12} style={{ marginRight: '5px' }} />
                  {activeProject.isLiveRecord ? `LIVE CLIENT TICKET • ${activeProject.orderId}` : `OFFICIAL WORK TICKET • ${activeProject.orderId}`}
                </span>
                <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', color: '#ffffff', margin: '0.6rem 0 0.35rem 0' }}>
                  {activeProject.projectName}
                </h2>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#94a3b8', fontSize: '0.9rem' }}>
                  <MapPin size={16} color="var(--color-gold)" />
                  <span>{activeProject.location}</span>
                </div>
              </div>

              <div style={{ textAlign: 'right' }}>
                <span style={{ fontSize: '0.75rem', color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                  {activeProject.valueSubLabel || 'Procurement Value (₦)'}
                </span>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.9rem', color: 'var(--color-gold)', fontWeight: '700' }}>
                  {activeProject.totalValue > 0
                    ? `₦${activeProject.totalValue.toLocaleString('en-NG', { minimumFractionDigits: 2 })}`
                    : (activeProject.budgetTier || 'Custom BoQ Review')}
                </div>
                <div style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.4rem',
                  backgroundColor: 'rgba(16, 185, 129, 0.15)',
                  border: '1px solid #10b981',
                  color: '#34d399',
                  padding: '0.3rem 0.75rem',
                  borderRadius: '20px',
                  fontSize: '0.78rem',
                  fontWeight: '700',
                  marginTop: '0.4rem'
                }}>
                  <span style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: '#10b981' }} />
                  {activeProject.statusLabel}
                </div>
              </div>
            </div>

            {/* Logistics & Lead Details Strip */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
              gap: '1.5rem',
              backgroundColor: 'rgba(7, 13, 30, 0.65)',
              borderRadius: '10px',
              padding: '1.5rem',
              border: '1px solid rgba(212, 175, 55, 0.25)'
            }}>
              <div>
                <span style={{ display: 'block', fontSize: '0.72rem', color: '#94a3b8', textTransform: 'uppercase' }}>Client Entity</span>
                <strong style={{ fontSize: '0.95rem', color: '#ffffff' }}>{activeProject.client}</strong>
              </div>
              <div>
                <span style={{ display: 'block', fontSize: '0.72rem', color: '#94a3b8', textTransform: 'uppercase' }}>Supervising Engineer</span>
                <strong style={{ fontSize: '0.95rem', color: '#ffffff' }}>{activeProject.engineer}</strong>
              </div>
              <div>
                <span style={{ display: 'block', fontSize: '0.72rem', color: '#94a3b8', textTransform: 'uppercase' }}>Dispatch Fleet Unit</span>
                <strong style={{ fontSize: '0.95rem', color: '#ffffff' }}>{activeProject.carrier}</strong>
              </div>
              <div>
                <span style={{ display: 'block', fontSize: '0.72rem', color: '#94a3b8', textTransform: 'uppercase' }}>Estimated Handover</span>
                <strong style={{ fontSize: '0.95rem', color: 'var(--color-gold)' }}>{activeProject.estDelivery}</strong>
              </div>
            </div>

            {/* Quick Action Buttons */}
            <div style={{ display: 'flex', gap: '0.75rem', marginTop: '1.75rem', flexWrap: 'wrap' }}>
              <a
                href={getWhatsAppEngineerLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="whatsapp-action-btn"
                style={{ padding: '0.65rem 1.25rem', fontSize: '0.85rem' }}
              >
                <MessageCircle size={16} /> Contact Lead Site Engineer (+234 9068875555)
              </a>
              <button
                type="button"
                className="btn-gold"
                style={{ padding: '0.65rem 1.25rem', fontSize: '0.85rem' }}
                onClick={() => window.print()}
              >
                <Printer size={16} /> Print Fabrication Certificate
              </button>
            </div>
          </div>

          {/* 4-Stage Visual Milestone Progression */}
          <div style={{
            backgroundColor: '#ffffff',
            borderRadius: '14px',
            border: '1px solid var(--color-border-light)',
            padding: '2.5rem',
            boxShadow: 'var(--shadow-md)'
          }}>
            <div style={{ marginBottom: '2rem' }}>
              <span className="section-eyebrow">STAGE-GATE CERTIFICATION</span>
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', color: 'var(--color-bg-navy)', margin: '0.25rem 0' }}>
                Fabrication & Logistics Milestones
              </h3>
              <p style={{ color: '#334155', fontSize: '0.9rem', margin: 0, lineHeight: '1.6' }}>
                Every milestone requires photographic sign-off by a certified HC Group technical director.
              </p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.75rem', position: 'relative' }}>
              {activeProject.milestones.map((m) => {
                const isCurrent = activeProject.currentPhase === m.phase;

                return (
                  <div 
                    key={m.phase}
                    style={{
                      display: 'flex',
                      gap: '1.5rem',
                      alignItems: 'flex-start',
                      position: 'relative'
                    }}
                  >
                    {/* Circle Node */}
                    <div style={{
                      width: '42px',
                      height: '42px',
                      borderRadius: '50%',
                      backgroundColor: m.completed ? '#10b981' : isCurrent ? 'var(--color-bg-navy)' : '#f1f5f9',
                      border: isCurrent ? '2.5px solid var(--color-gold)' : m.completed ? '2.5px solid #10b981' : '2px solid #cbd5e1',
                      color: m.completed || isCurrent ? '#ffffff' : '#94a3b8',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontWeight: '700',
                      fontSize: '1rem',
                      flexShrink: 0,
                      boxShadow: isCurrent ? '0 0 16px rgba(212, 175, 55, 0.6)' : 'none'
                    }}>
                      {m.completed ? <CheckCircle2 size={20} /> : m.phase}
                    </div>

                    {/* Milestone Details Box */}
                    <div style={{
                      flex: 1,
                      backgroundColor: isCurrent ? '#fcfbf7' : '#ffffff',
                      border: isCurrent ? '1.5px solid var(--color-border-gold)' : '1px solid #e2e8f0',
                      borderRadius: '10px',
                      padding: '1.25rem 1.5rem',
                      boxShadow: isCurrent ? 'var(--shadow-sm)' : 'none'
                    }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.35rem', flexWrap: 'wrap', gap: '0.5rem' }}>
                        <span style={{ fontSize: '0.72rem', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.8px', color: isCurrent ? 'var(--color-gold-muted)' : '#64748b' }}>
                          Phase {m.phase} • {m.date}
                        </span>
                        {isCurrent && (
                          <span style={{ fontSize: '0.72rem', backgroundColor: 'var(--color-bg-navy)', color: 'var(--color-gold)', padding: '0.2rem 0.6rem', borderRadius: '12px', fontWeight: '700' }}>
                            ACTIVE MILESTONE
                          </span>
                        )}
                        {m.completed && !isCurrent && (
                          <span style={{ fontSize: '0.72rem', color: '#10b981', fontWeight: '700' }}>
                            ✓ VERIFIED & SIGNED OFF
                          </span>
                        )}
                      </div>

                      <h4 style={{ fontFamily: 'var(--font-display)', fontSize: '1.15rem', color: 'var(--color-bg-navy)', margin: '0 0 0.35rem 0' }}>
                        {m.title}
                      </h4>
                      <p style={{ color: '#475569', fontSize: '0.88rem', margin: 0, lineHeight: '1.5' }}>
                        {m.details}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Itemized Fabrication Bill of Materials (BoM) */}
          <div style={{
            backgroundColor: '#ffffff',
            borderRadius: '14px',
            border: '1px solid var(--color-border-light)',
            padding: '2.5rem',
            boxShadow: 'var(--shadow-md)'
          }}>
            <div style={{ marginBottom: '1.5rem' }}>
              <span className="section-eyebrow">ARCHITECTURAL BILL OF MATERIALS</span>
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', color: 'var(--color-bg-navy)', margin: '0.25rem 0' }}>
                Itemized Fabrication & Supply Schedule
              </h3>
            </div>

            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.9rem' }}>
                <thead>
                  <tr style={{ backgroundColor: '#f8fafc', borderBottom: '2px solid #cbd5e1' }}>
                    <th style={{ padding: '0.75rem 1rem', color: 'var(--color-bg-navy)' }}>Item & Specification</th>
                    <th style={{ padding: '0.75rem 1rem', color: 'var(--color-bg-navy)' }}>SKU</th>
                    <th style={{ padding: '0.75rem 1rem', color: 'var(--color-bg-navy)', textAlign: 'center' }}>Qty</th>
                    <th style={{ padding: '0.75rem 1rem', color: 'var(--color-bg-navy)' }}>Fabrication Status</th>
                  </tr>
                </thead>
                <tbody>
                  {activeProject.items.map((it, idx) => (
                    <tr key={idx} style={{ borderBottom: '1px solid #e2e8f0' }}>
                      <td style={{ padding: '1rem' }}>
                        <strong style={{ display: 'block', color: 'var(--color-bg-navy)', fontSize: '0.95rem' }}>{it.name}</strong>
                        <span style={{ fontSize: '0.8rem', color: '#64748b' }}>{it.specs}</span>
                      </td>
                      <td style={{ padding: '1rem', fontFamily: 'monospace', color: '#475569', fontWeight: '600' }}>
                        {it.sku}
                      </td>
                      <td style={{ padding: '1rem', textAlign: 'center', fontWeight: '700', color: 'var(--color-bg-navy)' }}>
                        {it.qty}
                      </td>
                      <td style={{ padding: '1rem' }}>
                        <span style={{
                          backgroundColor: '#ecfdf5',
                          color: '#065f46',
                          border: '1px solid #a7f3d0',
                          padding: '0.25rem 0.65rem',
                          borderRadius: '16px',
                          fontSize: '0.78rem',
                          fontWeight: '600'
                        }}>
                          {it.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {activeProject.isLiveRecord && activeProject.rawNotes && (
              <div style={{ marginTop: '1.5rem', padding: '1.25rem', backgroundColor: '#f8fafc', borderRadius: '8px', borderLeft: '3px solid var(--color-gold)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.78rem', fontWeight: '700', color: 'var(--color-bg-navy)', textTransform: 'uppercase', marginBottom: '0.45rem' }}>
                  <FileText size={14} color="var(--color-gold)" /> Submitted Client Blueprint & Specification Notes
                </div>
                <pre style={{ margin: 0, whiteSpace: 'pre-wrap', fontFamily: 'var(--font-body)', fontSize: '0.86rem', color: '#334155', lineHeight: '1.55' }}>
                  {activeProject.rawNotes}
                </pre>
              </div>
            )}
          </div>

        </div>
      )}

    </div>
  );
}
