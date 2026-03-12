import React, { useState } from 'react';
import { Mail, ArrowLeft, MessageSquare, Clock, CheckCircle } from 'lucide-react';

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = (email) => {
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div style={{ minHeight: '100vh', background: '#fafafa', fontFamily: "'DM Sans', sans-serif" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600;700&family=DM+Serif+Display&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        .policy-link { color: #2563eb; text-decoration: none; }
        .policy-link:hover { text-decoration: underline; }
        p { font-size: 15px; color: #475569; line-height: 1.8; margin-bottom: 12px; }
        .contact-card {
          background: white;
          border: 1px solid #e5e7eb;
          border-radius: 14px;
          padding: 28px;
          display: flex;
          align-items: flex-start;
          gap: 16px;
          transition: box-shadow 0.2s ease, border-color 0.2s ease;
        }
        .contact-card:hover {
          box-shadow: 0 4px 20px rgba(0,0,0,0.07);
          border-color: #d1d5db;
        }
        .copy-btn {
          background: #f1f5f9;
          border: 1px solid #e2e8f0;
          border-radius: 8px;
          padding: 6px 14px;
          font-size: 13px;
          font-weight: 600;
          color: #374151;
          cursor: pointer;
          transition: all 0.15s ease;
          font-family: 'DM Sans', sans-serif;
          white-space: nowrap;
        }
        .copy-btn:hover {
          background: #e2e8f0;
        }
        .copy-btn.copied {
          background: #dcfce7;
          border-color: #86efac;
          color: #166534;
        }
      `}</style>

      {/* Nav */}
      <nav style={{ background: 'white', borderBottom: '1px solid #f1f5f9', padding: '16px 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <div style={{ width: 30, height: 30, borderRadius: 7, background: '#111827', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Mail size={15} color="white" />
          </div>
          <span style={{ fontWeight: 700, fontSize: 15, color: '#0f172a' }}>InboxDetox</span>
        </div>
        <a href="/" style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 14, color: '#6b7280', textDecoration: 'none', fontWeight: 500 }}>
          <ArrowLeft size={15} /> Back to Home
        </a>
      </nav>

      {/* Hero */}
      <div style={{ background: '#111827', padding: '64px 24px', textAlign: 'center' }}>
        <div style={{ width: 56, height: 56, borderRadius: 16, background: 'rgba(255,255,255,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px' }}>
          <MessageSquare size={28} color="white" />
        </div>
        <h1 style={{ fontFamily: "'DM Serif Display', serif", fontSize: 40, color: 'white', marginBottom: 12, letterSpacing: '-1px' }}>Contact Us</h1>
        <p style={{ color: '#94a3b8', fontSize: 15, margin: 0 }}>We'd love to hear from you. Reach out anytime.</p>
      </div>

      {/* Content */}
      <div style={{ maxWidth: 760, margin: '0 auto', padding: '60px 24px' }}>

        {/* Response time notice */}
        <div style={{ background: '#f0fdf4', border: '1px solid #bbf7d0', borderRadius: 12, padding: '20px 24px', marginBottom: 40, display: 'flex', alignItems: 'center', gap: 12 }}>
          <Clock size={18} color="#16a34a" style={{ flexShrink: 0 }} />
          <p style={{ color: '#15803d', margin: 0, fontSize: 14, fontWeight: 500 }}>
            We typically respond within <strong>24–48 hours</strong> on business days.
          </p>
        </div>

        {/* General Support */}
        <h2 style={{ fontSize: 20, fontWeight: 700, color: '#0f172a', margin: '0 0 16px' }}>General Support</h2>
        <p>For questions about your account, billing, or how InboxDetox works, email us directly:</p>

        <div className="contact-card" style={{ marginBottom: 16 }}>
          <div style={{ width: 42, height: 42, borderRadius: 10, background: '#eff6ff', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
            <Mail size={20} color="#2563eb" />
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <p style={{ fontWeight: 600, color: '#0f172a', margin: '0 0 2px', fontSize: 14 }}>Support</p>
            <a href="mailto:support@inboxdetox.app" className="policy-link" style={{ fontSize: 15 }}>
              support@inboxdetox.app
            </a>
          </div>
          <button
            className={`copy-btn ${copied === 'support' ? 'copied' : ''}`}
            onClick={() => { navigator.clipboard.writeText('support@inboxdetox.app'); setCopied('support'); setTimeout(() => setCopied(false), 2000); }}
          >
            {copied === 'support' ? '✓ Copied' : 'Copy'}
          </button>
        </div>

        {/* Privacy */}
        <h2 style={{ fontSize: 20, fontWeight: 700, color: '#0f172a', margin: '40px 0 16px' }}>Privacy & Data Requests</h2>
        <p>To request deletion of your account data or report a privacy concern:</p>

        <div className="contact-card" style={{ marginBottom: 16 }}>
          <div style={{ width: 42, height: 42, borderRadius: 10, background: '#f0fdf4', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
            <Mail size={20} color="#16a34a" />
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <p style={{ fontWeight: 600, color: '#0f172a', margin: '0 0 2px', fontSize: 14 }}>Privacy</p>
            <a href="mailto:privacy@inboxdetox.app" className="policy-link" style={{ fontSize: 15 }}>
              privacy@inboxdetox.app
            </a>
          </div>
          <button
            className={`copy-btn ${copied === 'privacy' ? 'copied' : ''}`}
            onClick={() => { navigator.clipboard.writeText('privacy@inboxdetox.app'); setCopied('privacy'); setTimeout(() => setCopied(false), 2000); }}
          >
            {copied === 'privacy' ? '✓ Copied' : 'Copy'}
          </button>
        </div>

        {/* What to include */}
        <h2 style={{ fontSize: 20, fontWeight: 700, color: '#0f172a', margin: '40px 0 16px' }}>What to Include in Your Message</h2>
        <p>To help us resolve your issue faster, please include:</p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 12 }}>
          {[
            'The Gmail address connected to your InboxDetox account',
            'A brief description of your issue or question',
            'Any error messages you encountered (screenshot is helpful)',
            'Your subscription type (Free or Pro)',
          ].map((item, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: 10 }}>
              <CheckCircle size={17} color="#16a34a" style={{ flexShrink: 0, marginTop: 3 }} />
              <p style={{ margin: 0, fontSize: 15, color: '#475569' }}>{item}</p>
            </div>
          ))}
        </div>

        {/* Footer links */}
        <div style={{ marginTop: 60, paddingTop: 32, borderTop: '1px solid #e5e7eb', display: 'flex', gap: 24, flexWrap: 'wrap' }}>
          <a href="/privacy" className="policy-link" style={{ fontSize: 14 }}>Privacy Policy</a>
          <a href="/terms" className="policy-link" style={{ fontSize: 14 }}>Terms of Service</a>
          <a href="/" className="policy-link" style={{ fontSize: 14 }}>Home</a>
        </div>
      </div>
    </div>
  );
}