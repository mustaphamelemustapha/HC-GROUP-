import React, { useState, useRef } from 'react';
import {
  Mail, Phone, MapPin, Clock, Send, CheckCircle2, AlertCircle,
  ChevronDown, ChevronUp, ShieldCheck, MessageCircle,
  FileText, FileSpreadsheet, FileCode, Trash2, Calculator,
  Building2, UploadCloud, Copy, Check, Sparkles
} from 'lucide-react';

export default function Contact() {
  const directPhone = '+234 9068875555';
  const fileInputRef = useRef(null);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    project_type: 'Private Luxury Home',
    construction_stage: 'Building Ready',
    scope: ['Luxury Doors', 'Carpets & Silk Rugs'],
    budget: '₦25M – ₦75M (Selected Rooms)',
    location: '',
    message: '',
    need_onsite_survey: false
  });

  const [attachedFiles, setAttachedFiles] = useState([]);
  const [isDragging, setIsDragging] = useState(false);

  const [showCalculator, setShowCalculator] = useState(false);
  const [calcData, setCalcData] = useState({
    entranceDoors: 2,
    interiorDoors: 10,
    salonSuites: 2,
    carpetArea: 120
  });

  const [loading, setLoading] = useState(false);
  const [successResult, setSuccessResult] = useState(null);
  const [errorMsg, setErrorMsg] = useState(null);
  const [copiedTicket, setCopiedTicket] = useState(false);
  const [openFaq, setOpenFaq] = useState(null);

  const scopeOptions = [
    'Luxury Doors',
    'Royal Salon Furniture',
    'Carpets & Silk Rugs',
    'Complete Room Package'
  ];

  const stageOptions = [
    {
      title: 'Planning',
      sub: 'Need prices and 3D room previews'
    },
    {
      title: 'Building Ready',
      sub: 'Door openings ready for measurement'
    },
    {
      title: 'Finishing Now',
      sub: 'Ready to order doors and furniture'
    },
    {
      title: 'Renovation',
      sub: 'Upgrading an existing home or hotel'
    }
  ];

  const handleScopeToggle = (opt) => {
    setFormData(prev => {
      const exists = prev.scope.includes(opt);
      return {
        ...prev,
        scope: exists ? prev.scope.filter(s => s !== opt) : [...prev.scope, opt]
      };
    });
  };

  const formatFileSize = (bytes) => {
    if (!bytes || bytes === 0) return '0 B';
    const k = 1024;
    const sizes = ['B', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + ' ' + sizes[i];
  };

  const handleFilesAdded = (filesList) => {
    const newFiles = Array.from(filesList).map(file => {
      const ext = file.name.split('.').pop().toLowerCase();
      return {
        id: Math.random().toString(36).substring(2, 9),
        name: file.name,
        size: formatFileSize(file.size),
        rawSize: file.size,
        ext
      };
    });
    setAttachedFiles(prev => [...prev, ...newFiles]);
  };

  const handleRemoveFile = (id) => {
    setAttachedFiles(prev => prev.filter(f => f.id !== id));
  };

  const getFileIcon = (ext) => {
    if (['dwg', 'dxf', 'rvt', 'ifc'].includes(ext)) {
      return <FileCode size={20} color="var(--color-gold)" />;
    }
    if (['xlsx', 'xls', 'csv'].includes(ext)) {
      return <FileSpreadsheet size={20} color="#10b981" />;
    }
    return <FileText size={20} color="#3b82f6" />;
  };

  const applyCalculatorToScope = () => {
    const calcSummary = `\n\n[QUANTITY ESTIMATE]:\n• Main Entrance Doors: ${calcData.entranceDoors}\n• Interior Doors: ${calcData.interiorDoors}\n• Royal Salon Suites: ${calcData.salonSuites}\n• Carpet / Rug Area: ~${calcData.carpetArea} m²`;
    setFormData(prev => ({
      ...prev,
      message: (prev.message + calcSummary).trim()
    }));
    setShowCalculator(false);
  };

  const generateWhatsAppUrl = () => {
    const filesNote = attachedFiles.length > 0
      ? attachedFiles.map(f => `${f.name} (${f.size})`).join(', ')
      : 'None attached';

    const text =
`*HC GROUP — PROJECT QUOTE REQUEST*
━━━━━━━━━━━━━━━━━━━━
👤 *Name:* ${formData.name || 'Client'}
🏛 *Company:* ${formData.company || 'Private Client'}
📍 *Location:* ${formData.location || 'Nigeria'}
🏡 *Project Type:* ${formData.project_type}
🔨 *Stage:* ${formData.construction_stage}
💰 *Budget:* ${formData.budget}
📦 *Items Needed:* ${formData.scope.join(', ') || 'Doors, Furniture & Carpets'}
📑 *Files:* ${filesNote}
${formData.need_onsite_survey ? '📏 *Site Measurement:* Requested\n' : ''}
📝 *Notes:*
${formData.message || 'Please share pricing and delivery timeline.'}`;

    return `https://wa.me/2349068875555?text=${encodeURIComponent(text)}`;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email) {
      setErrorMsg('Please enter your name and email address.');
      return;
    }

    setLoading(true);
    setErrorMsg(null);

    const filesMeta = attachedFiles.length > 0
      ? `\n\n[ATTACHED FILES]:\n` + attachedFiles.map(f => `• ${f.name} (${f.size})`).join('\n')
      : '';
    const surveyNote = formData.need_onsite_survey ? `\n[ON-SITE MEASUREMENT REQUESTED: YES]` : '';
    const stageNote = `\n[PROJECT STAGE: ${formData.construction_stage}]`;

    const fullPayload = {
      ...formData,
      message: `${formData.message}${stageNote}${surveyNote}${filesMeta}`
    };

    try {
      const res = await fetch('/api/v1/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(fullPayload)
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Could not submit inquiry.');
      }

      setSuccessResult(data);
      setLoading(false);
    } catch (err) {
      setErrorMsg(err.message);
      setLoading(false);
    }
  };

  const copyTicketId = () => {
    if (successResult?.inquiryId) {
      navigator.clipboard.writeText(successResult.inquiryId);
      setCopiedTicket(true);
      setTimeout(() => setCopiedTicket(false), 2500);
    }
  };

  const faqs = [
    {
      q: 'What files can I upload for a quote?',
      a: 'You can upload PDF floor plans, AutoCAD (.DWG), Excel lists, or clear room photos.'
    },
    {
      q: 'Can your team measure my doorways on site?',
      a: 'Yes—our technicians measure doorways and rooms across Maiduguri, Abuja, Lagos, and nationwide.'
    },
    {
      q: 'Can I chat directly on WhatsApp instead?',
      a: `Yes, message or call ${directPhone} anytime to share photos and get instant Naira pricing.`
    },
    {
      q: 'How long do delivery and custom orders take?',
      a: 'Showroom stock ships in 2–5 days; custom-sized doors and suites take 25–40 business days.'
    },
    {
      q: 'Can I see wood, velvet, or carpet samples first?',
      a: 'Yes, visit our Maiduguri showroom or request physical sample swatches by courier.'
    }
  ];

  return (
    <div className="contact-page">
      {/* Hero */}
      <section className="contact-hero">
        <div className="contact-hero-bg">
          <img src="/assets/products/door_12.jpeg" alt="HC Group Contact & Quotes" />
        </div>
        <div className="contact-hero-overlay"></div>
        <div className="contact-hero-content">
          <span className="badge-luxury">DIRECT QUOTES & SITE VISITS</span>
          <h1 className="contact-hero-title">
            Get a Custom <span>Project Quote</span>
          </h1>
          <p className="contact-hero-desc">
            Send your sizes or floor plans for fast Naira pricing.
          </p>
          <div style={{ display: 'flex', gap: '1.5rem', justifyContent: 'center', flexWrap: 'wrap', marginTop: '1.25rem', fontSize: '0.84rem', color: '#cbd5e1' }}>
            <span><ShieldCheck size={16} color="var(--color-gold)" style={{ verticalAlign: 'middle', marginRight: '6px' }} /> 10-Year Warranty</span>
            <span><Clock size={16} color="var(--color-gold)" style={{ verticalAlign: 'middle', marginRight: '6px' }} /> 24-Hour Quote Reply</span>
            <span><Building2 size={16} color="var(--color-gold)" style={{ verticalAlign: 'middle', marginRight: '6px' }} /> Delivery to All 36 States</span>
          </div>
        </div>
      </section>

      {/* Main Form & Contact Info */}
      <section className="section-container" style={{ paddingTop: '3rem' }}>
        <div className="contact-main-grid">
          {/* Form Column */}
          <div className="contact-form-card">
            {successResult ? (
              <div className="inquiry-success-panel">
                <CheckCircle2 size={54} color="var(--color-gold)" style={{ marginBottom: '1rem' }} />
                <h3>Inquiry Received</h3>
                <p>
                  Thank you, <strong>{formData.name}</strong>. Save your tracking reference below:
                </p>

                <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.75rem', margin: '1rem 0' }}>
                  <div className="ticket-badge">{successResult.inquiryId}</div>
                  <button
                    onClick={copyTicketId}
                    style={{ background: 'transparent', border: '1px solid #cbd5e1', padding: '0.5rem 0.75rem', borderRadius: '6px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.85rem' }}
                  >
                    {copiedTicket ? <Check size={14} color="#10b981" /> : <Copy size={14} />}
                    {copiedTicket ? 'Copied' : 'Copy'}
                  </button>
                </div>

                <p style={{ fontSize: '0.92rem', color: '#64748b', marginTop: '0.5rem' }}>
                  Our advisor will contact you within 24 hours with your Naira quote.
                </p>

                <div style={{ marginTop: '2rem', display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
                  <a
                    href={generateWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rfq-whatsapp-dispatch-btn"
                  >
                    <MessageCircle size={18} /> Continue on WhatsApp
                  </a>
                  <button
                    className="btn-outline"
                    onClick={() => {
                      setSuccessResult(null);
                      setAttachedFiles([]);
                    }}
                  >
                    Send Another Request
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <div className="form-head">
                  <h2 style={{ fontFamily: 'var(--font-display)', color: 'var(--color-bg-navy)', fontSize: '1.7rem', marginBottom: '0.35rem' }}>
                    Project Inquiry & Quote
                  </h2>
                  <p style={{ color: '#334155', fontSize: '0.92rem' }}>
                    Upload plans below or call Maiduguri HQ: <strong style={{ color: 'var(--color-gold-muted)' }}>{directPhone}</strong>
                  </p>
                </div>

                {errorMsg && (
                  <div className="form-error-alert">
                    <AlertCircle size={18} />
                    <span>{errorMsg}</span>
                  </div>
                )}

                {/* Stage */}
                <div className="form-group">
                  <label>Project Stage</label>
                  <div className="cad-stage-grid">
                    {stageOptions.map(stg => (
                      <div
                        key={stg.title}
                        className={`cad-stage-card ${formData.construction_stage === stg.title ? 'active' : ''}`}
                        onClick={() => setFormData({ ...formData, construction_stage: stg.title })}
                      >
                        <div className="cad-stage-title">
                          <span>{stg.title}</span>
                          {formData.construction_stage === stg.title && <CheckCircle2 size={16} color="var(--color-gold)" />}
                        </div>
                        <div className="cad-stage-sub">{stg.sub}</div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* File Upload */}
                <div className="form-group">
                  <label style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span>Upload Floor Plans or Photos (Optional)</span>
                    <span style={{ fontSize: '0.75rem', color: 'var(--color-gold-muted)', fontWeight: '600' }}>Max 50MB</span>
                  </label>

                  <div
                    className={`cad-uploader-zone ${isDragging ? 'cad-drag-active' : ''}`}
                    onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
                    onDragLeave={() => setIsDragging(false)}
                    onDrop={(e) => {
                      e.preventDefault();
                      setIsDragging(false);
                      if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
                        handleFilesAdded(e.dataTransfer.files);
                      }
                    }}
                    onClick={() => fileInputRef.current && fileInputRef.current.click()}
                  >
                    <input
                      type="file"
                      ref={fileInputRef}
                      style={{ display: 'none' }}
                      multiple
                      accept=".dwg,.dxf,.pdf,.rvt,.ifc,.xlsx,.xls,.csv,.zip,.rar,.jpg,.jpeg,.png"
                      onChange={(e) => {
                        if (e.target.files && e.target.files.length > 0) {
                          handleFilesAdded(e.target.files);
                        }
                      }}
                    />
                    <div className="cad-uploader-icon-wrap">
                      <UploadCloud size={26} />
                    </div>
                    <h4 style={{ color: 'var(--color-bg-navy)', fontSize: '1rem', marginBottom: '0.25rem' }}>
                      Drop Floor Plans or Click to Browse
                    </h4>
                    <p style={{ color: '#64748b', fontSize: '0.83rem', margin: 0 }}>
                      Supports PDF, DWG, Excel, or clear room photos.
                    </p>
                  </div>

                  {attachedFiles.length > 0 && (
                    <div className="cad-files-grid">
                      {attachedFiles.map(file => (
                        <div key={file.id} className="cad-file-pill">
                          <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', overflow: 'hidden' }}>
                            {getFileIcon(file.ext)}
                            <div style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                              <div style={{ fontSize: '0.85rem', fontWeight: '600', color: '#1e293b', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                                {file.name}
                              </div>
                              <div style={{ fontSize: '0.72rem', color: '#64748b' }}>{file.size}</div>
                            </div>
                          </div>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexShrink: 0 }}>
                            <span className="cad-file-badge">{file.ext}</span>
                            <button
                              type="button"
                              onClick={(e) => { e.stopPropagation(); handleRemoveFile(file.id); }}
                              style={{ background: 'transparent', border: 'none', color: '#94a3b8', cursor: 'pointer', padding: '4px' }}
                              title="Remove file"
                            >
                              <Trash2 size={16} />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  <label style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', cursor: 'pointer', marginTop: '0.65rem', fontSize: '0.86rem', color: '#334155' }}>
                    <input
                      type="checkbox"
                      checked={formData.need_onsite_survey}
                      onChange={(e) => setFormData({ ...formData, need_onsite_survey: e.target.checked })}
                      style={{ width: '17px', height: '17px', accentColor: 'var(--color-bg-navy)' }}
                    />
                    <span>Request on-site doorway and room measurement anywhere in Nigeria.</span>
                  </label>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Your Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Alhaji Musa / Arch. Bello"
                      value={formData.name}
                      onChange={e => setFormData({ ...formData, name: e.target.value })}
                    />
                  </div>
                  <div className="form-group">
                    <label>Email Address *</label>
                    <input
                      type="email"
                      required
                      placeholder="e.g. name@email.com"
                      value={formData.email}
                      onChange={e => setFormData({ ...formData, email: e.target.value })}
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Phone / WhatsApp *</label>
                    <input
                      type="text"
                      placeholder="e.g. +234 906 887 5555"
                      value={formData.phone}
                      onChange={e => setFormData({ ...formData, phone: e.target.value })}
                    />
                  </div>
                  <div className="form-group">
                    <label>Company (Optional)</label>
                    <input
                      type="text"
                      placeholder="Company or studio name"
                      value={formData.company}
                      onChange={e => setFormData({ ...formData, company: e.target.value })}
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Property Type</label>
                    <select
                      value={formData.project_type}
                      onChange={e => setFormData({ ...formData, project_type: e.target.value })}
                    >
                      <option value="Private Luxury Home">Private Luxury Home</option>
                      <option value="Diplomatic / VIP Residence">Diplomatic / VIP Residence</option>
                      <option value="Residential Estate">Residential Estate</option>
                      <option value="Hotel & Hospitality">Hotel & Hospitality</option>
                      <option value="Corporate Office">Corporate Office</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>Estimated Budget (₦)</label>
                    <select
                      value={formData.budget}
                      onChange={e => setFormData({ ...formData, budget: e.target.value })}
                    >
                      <option value="₦5M – ₦25M (Single Room / Entry Doors)">₦5M – ₦25M (Single Room / Doors)</option>
                      <option value="₦25M – ₦75M (Selected Rooms)">₦25M – ₦75M (Selected Rooms)</option>
                      <option value="₦75M – ₦200M (Full Residence)">₦75M – ₦200M (Full Residence)</option>
                      <option value="₦200M+ (Estate / Hotel Project)">₦200M+ (Estate / Hotel Project)</option>
                    </select>
                  </div>
                </div>

                <div className="form-group">
                  <label>Delivery City & State</label>
                  <input
                    type="text"
                    placeholder="e.g. GRA Maiduguri, Maitama Abuja, or Lekki Lagos"
                    value={formData.location}
                    onChange={e => setFormData({ ...formData, location: e.target.value })}
                  />
                </div>

                <div className="form-group">
                  <label style={{ display: 'block', marginBottom: '0.5rem' }}>
                    What Are You Shopping For?
                  </label>
                  <div className="scope-pills-wrap">
                    {scopeOptions.map(opt => (
                      <button
                        type="button"
                        key={opt}
                        className={`scope-pill-toggle ${formData.scope.includes(opt) ? 'active' : ''}`}
                        onClick={() => handleScopeToggle(opt)}
                      >
                        {formData.scope.includes(opt) && <CheckCircle2 size={14} style={{ marginRight: '6px' }} />}
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Quick Quantity Guide */}
                <div style={{ marginBottom: '1.25rem' }}>
                  <button
                    type="button"
                    className="cad-calc-trigger"
                    onClick={() => setShowCalculator(!showCalculator)}
                  >
                    <Calculator size={16} />
                    <span>{showCalculator ? 'Close Quantity Guide' : 'Door & Rug Quantity Guide'}</span>
                  </button>

                  {showCalculator && (
                    <div className="cad-calc-drawer">
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.85rem' }}>
                        <strong style={{ fontSize: '0.9rem', color: 'var(--color-bg-navy)' }}>
                          Quick Room & Door Count
                        </strong>
                        <span style={{ fontSize: '0.75rem', color: '#64748b' }}>Adds counts to your note</span>
                      </div>
                      <div className="cad-calc-grid">
                        <div>
                          <label style={{ fontSize: '0.76rem', color: '#475569', display: 'block', marginBottom: '0.25rem' }}>Entrance Doors</label>
                          <input
                            type="number"
                            min="0"
                            max="50"
                            value={calcData.entranceDoors}
                            onChange={e => setCalcData({ ...calcData, entranceDoors: Number(e.target.value) })}
                            style={{ padding: '0.5rem', fontSize: '0.85rem' }}
                          />
                        </div>
                        <div>
                          <label style={{ fontSize: '0.76rem', color: '#475569', display: 'block', marginBottom: '0.25rem' }}>Interior Doors</label>
                          <input
                            type="number"
                            min="0"
                            max="200"
                            value={calcData.interiorDoors}
                            onChange={e => setCalcData({ ...calcData, interiorDoors: Number(e.target.value) })}
                            style={{ padding: '0.5rem', fontSize: '0.85rem' }}
                          />
                        </div>
                        <div>
                          <label style={{ fontSize: '0.76rem', color: '#475569', display: 'block', marginBottom: '0.25rem' }}>Salon Suites</label>
                          <input
                            type="number"
                            min="0"
                            max="30"
                            value={calcData.salonSuites}
                            onChange={e => setCalcData({ ...calcData, salonSuites: Number(e.target.value) })}
                            style={{ padding: '0.5rem', fontSize: '0.85rem' }}
                          />
                        </div>
                        <div>
                          <label style={{ fontSize: '0.76rem', color: '#475569', display: 'block', marginBottom: '0.25rem' }}>Carpet Area (m²)</label>
                          <input
                            type="number"
                            min="0"
                            max="5000"
                            value={calcData.carpetArea}
                            onChange={e => setCalcData({ ...calcData, carpetArea: Number(e.target.value) })}
                            style={{ padding: '0.5rem', fontSize: '0.85rem' }}
                          />
                        </div>
                        <div style={{ display: 'flex', alignItems: 'flex-end' }}>
                          <button
                            type="button"
                            onClick={applyCalculatorToScope}
                            className="btn-gold"
                            style={{ width: '100%', padding: '0.55rem', fontSize: '0.82rem', justifyContent: 'center' }}
                          >
                            <Sparkles size={14} /> Add to Note
                          </button>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                <div className="form-group">
                  <label>Project Notes & Sizes</label>
                  <textarea
                    rows={3}
                    placeholder="Share doorway sizes, preferred colors, or target delivery date..."
                    value={formData.message}
                    onChange={e => setFormData({ ...formData, message: e.target.value })}
                  />
                </div>

                <div className="rfq-action-container">
                  <button
                    type="submit"
                    className="btn-gold"
                    style={{ justifyContent: 'center', padding: '0.95rem', width: '100%' }}
                    disabled={loading}
                  >
                    {loading ? 'Sending...' : (
                      <>
                        <Send size={17} style={{ marginRight: '8px' }} /> Request Quote
                      </>
                    )}
                  </button>

                  <a
                    href={generateWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rfq-whatsapp-dispatch-btn"
                  >
                    <MessageCircle size={18} /> Send via WhatsApp
                  </a>
                </div>
              </form>
            )}
          </div>

          {/* Direct Contact Info Column */}
          <div className="contact-info-col">
            <div className="vip-hotline-card">
              <span className="badge-luxury" style={{ marginBottom: '0.65rem' }}>DIRECT SHOWROOM LINE</span>
              <h3 style={{ fontSize: '1.65rem', color: '#ffffff', marginBottom: '0.4rem' }}>
                {directPhone}
              </h3>
              <p style={{ color: '#cbd5e1', fontSize: '0.88rem', marginBottom: '1.15rem' }}>
                Call or WhatsApp our team for fast quotes and samples.
              </p>
              <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
                <a href={generateWhatsAppUrl()} target="_blank" rel="noopener noreferrer" className="whatsapp-action-btn">
                  <MessageCircle size={18} />
                  <span>WhatsApp Us</span>
                </a>
                <a href="tel:+2349068875555" className="call-action-btn" style={{ flex: 1, justifyContent: 'center' }}>
                  <Phone size={16} />
                  <span>Call Now</span>
                </a>
              </div>
            </div>

            <div className="info-card">
              <h3 className="info-card-title">Showroom & Offices</h3>

              <div className="info-item">
                <MapPin size={20} color="var(--color-gold)" className="info-icon" />
                <div>
                  <strong>Maiduguri Showroom (HQ)</strong>
                  <p>Sir Kashim Ibrahim Way / GRA, Maiduguri, Borno State</p>
                  <span className="info-sub">Open for walk-in viewing & consultations</span>
                </div>
              </div>

              <div className="info-item">
                <MapPin size={20} color="var(--color-gold)" className="info-icon" />
                <div>
                  <strong>Abuja & Lagos Desks</strong>
                  <p>Maitama, Abuja • Lekki Phase 1, Lagos</p>
                  <span className="info-sub">Site measurement & delivery coordination</span>
                </div>
              </div>

              <div className="info-item">
                <Mail size={20} color="var(--color-gold)" className="info-icon" />
                <div>
                  <strong>Email</strong>
                  <p>hccompanyltd1@gmail.com • info@hcgroup-trade.com</p>
                  <span className="info-sub">Send floor plans or item lists anytime</span>
                </div>
              </div>

              <div className="info-item">
                <Clock size={20} color="var(--color-gold)" className="info-icon" />
                <div>
                  <strong>Showroom Hours</strong>
                  <p>Monday – Saturday: 8:00 AM – 7:00 PM</p>
                  <span className="info-sub">WhatsApp support available 7 days a week</span>
                </div>
              </div>
            </div>

            <div className="turnkey-callout-card">
              <ShieldCheck size={34} color="var(--color-gold)" />
              <div>
                <h4>10-Year Quality Guarantee</h4>
                <p>
                  Backed by dedicated advisors, accurate fitting, and our 10-year warranty.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="section-container" style={{ borderTop: '1px solid var(--color-border-light)', marginTop: '3.5rem', paddingTop: '3.5rem' }}>
        <div className="section-header">
          <span className="section-eyebrow">COMMON QUESTIONS</span>
          <h2 className="section-title">Frequently Asked Questions</h2>
          <p className="section-subtitle">Quick answers on sizing, delivery timelines, and nationwide installation.</p>
        </div>

        <div className="faq-accordion-container">
          {faqs.map((faq, idx) => (
            <div key={idx} className={`faq-item ${openFaq === idx ? 'open' : ''}`}>
              <button
                className="faq-question-btn"
                onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
              >
                <span>{faq.q}</span>
                {openFaq === idx ? <ChevronUp size={18} color="var(--color-gold)" /> : <ChevronDown size={18} />}
              </button>
              {openFaq === idx && (
                <div className="faq-answer-panel">
                  <p>{faq.a}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
