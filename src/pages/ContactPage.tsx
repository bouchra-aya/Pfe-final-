import { useState } from 'react';

const partners = ['ONS Algeria', 'MADR', 'MSPRH', 'FAO', 'UNICEF', 'WFP', 'World Bank'];

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = () => {
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3500);
  };

  return (
    <div className="page">
      <div className="page-header">
        <div className="page-eyebrow">Section 05</div>
        <div className="page-title">Contact Us</div>
        <div className="page-desc">Data access requests, technical support, research collaboration, and general inquiries.</div>
      </div>

      <div className="contact-grid">
        <div className="contact-info-section">
          <div className="contact-block">
            <div className="contact-block-title">Contact Channels</div>
            <a href="mailto:fsadw@madr.gov.dz" className="channel">
              <span className="channel-icon">✉</span>
              <div><div className="channel-label">Email</div><div className="channel-value">fsadw@madr.gov.dz</div></div>
            </a>
            <div className="channel">
              <span className="channel-icon">☎</span>
              <div><div className="channel-label">Phone</div><div className="channel-value">+213 21 XX XX XX</div></div>
            </div>
            <div className="channel">
              <span className="channel-icon">◎</span>
              <div><div className="channel-label">Address</div><div className="channel-value">12 Rue des Quatre Canons, Alger Centre 16000</div></div>
            </div>
            <div className="channel">
              <span className="channel-icon">◷</span>
              <div><div className="channel-label">Office Hours</div><div className="channel-value">Mon–Thu, 08:00–17:00 (DZ)</div></div>
            </div>
          </div>

          <div className="contact-block">
            <div className="contact-block-title">Data Access</div>
            <p style={{ fontSize: '13px', color: 'var(--text-muted)', lineHeight: 1.65 }}>Researchers, policy analysts, journalists, and institutional partners can request access to underlying datasets or custom data extracts via the form.</p>
          </div>

          <div className="contact-block">
            <div className="contact-block-title">Partner Institutions</div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginTop: '2px' }}>
              {partners.map(p => (
                <span key={p} style={{ fontFamily: 'var(--mono)', fontSize: '9px', background: 'var(--surface2)', border: '1px solid var(--border)', padding: '4px 10px', color: 'var(--text-muted)', borderRadius: '20px' }}>{p}</span>
              ))}
            </div>
          </div>
        </div>

        <div className="contact-form-card">
          <div className="form-title">Send a Message</div>
          <div className="form-row">
            <div className="form-field"><label>First Name</label><input type="text" placeholder="Mohammed" /></div>
            <div className="form-field"><label>Last Name</label><input type="text" placeholder="Benali" /></div>
          </div>
          <div className="form-field"><label>Email Address</label><input type="email" placeholder="you@institution.dz" /></div>
          <div className="form-field"><label>Organization</label><input type="text" placeholder="University / Ministry / NGO" /></div>
          <div className="form-field">
            <label>Request Type</label>
            <select>
              <option value="">— Select —</option>
              <option>Data Access Request</option>
              <option>Dashboard Support</option>
              <option>Methodology Inquiry</option>
              <option>Research Collaboration</option>
              <option>Media / Press Inquiry</option>
              <option>General Question</option>
            </select>
          </div>
          <div className="form-field" style={{ marginBottom: '16px' }}>
            <label>Message</label>
            <textarea placeholder="Describe your request or question..."></textarea>
          </div>
          <button
            className="form-submit"
            onClick={handleSubmit}
            disabled={submitted}
            style={submitted ? { background: '#00804C' } : {}}
          >
            {submitted ? '✓ Sent Successfully' : 'Send Message →'}
          </button>
        </div>
      </div>
    </div>
  );
}