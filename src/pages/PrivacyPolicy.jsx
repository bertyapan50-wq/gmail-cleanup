import React from 'react';
import { Mail, Shield, ArrowLeft } from 'lucide-react';

export default function PrivacyPolicy() {
  return (
    <div style={{ minHeight: '100vh', background: '#fafafa', fontFamily: "'DM Sans', sans-serif" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600;700&family=DM+Serif+Display&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        .policy-link { color: #2563eb; text-decoration: none; }
        .policy-link:hover { text-decoration: underline; }
        h2 { font-size: 20px; font-weight: 700; color: #0f172a; margin: 40px 0 12px; }
        h3 { font-size: 16px; font-weight: 600; color: #1e293b; margin: 24px 0 8px; }
        p { font-size: 15px; color: #475569; line-height: 1.8; margin-bottom: 12px; }
        ul { margin: 8px 0 16px 20px; }
        li { font-size: 15px; color: #475569; line-height: 1.8; margin-bottom: 4px; }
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
          <Shield size={28} color="white" />
        </div>
        <h1 style={{ fontFamily: "'DM Serif Display', serif", fontSize: 40, color: 'white', marginBottom: 12, letterSpacing: '-1px' }}>Privacy Policy</h1>
        <p style={{ color: '#94a3b8', fontSize: 15, margin: 0 }}>Last updated: March 11, 2026</p>
      </div>

      {/* Content */}
      <div style={{ maxWidth: 760, margin: '0 auto', padding: '60px 24px' }}>
        
        <div style={{ background: '#eff6ff', border: '1px solid #dbeafe', borderRadius: 12, padding: '20px 24px', marginBottom: 40 }}>
          <p style={{ color: '#1d4ed8', margin: 0, fontSize: 14, fontWeight: 500 }}>
            🔒 <strong>Summary:</strong> InboxDetox only accesses your Gmail metadata (sender, subject, date). We never read, store, or share your email content. You can revoke access anytime.
          </p>
        </div>

        <h2>1. Information We Collect</h2>
        <p>When you connect your Gmail account to InboxDetox, we access the following information through Google's OAuth 2.0 API:</p>
        <ul>
          <li>Email metadata: sender address, subject line, date received, and labels</li>
          <li>Your Google account name and email address</li>
          <li>Profile picture (for display purposes only)</li>
        </ul>
        <p><strong>We do NOT access, read, or store the body/content of your emails.</strong></p>

        <h2>2. How We Use Your Information</h2>
        <p>We use your information solely to provide the InboxDetox service:</p>
        <ul>
          <li>Analyzing email patterns to generate cleanup suggestions</li>
          <li>Identifying old, unread, or promotional emails</li>
          <li>Performing archive or delete actions on your behalf when you approve</li>
          <li>Displaying your inbox statistics and health score</li>
        </ul>

        <h2>3. Google API Data Usage</h2>
        <p>InboxDetox's use and transfer of information received from Google APIs to any other app will adhere to the <a href="https://developers.google.com/terms/api-services-user-data-policy" target="_blank" rel="noopener noreferrer" className="policy-link">Google API Services User Data Policy</a>, including the Limited Use requirements.</p>
        <p>Specifically:</p>
        <ul>
          <li>We only request Gmail scopes necessary to provide the service</li>
          <li>We do not transfer your Google data to third parties except as necessary to provide the service</li>
          <li>We do not use your Google data for advertising purposes</li>
          <li>We do not allow humans to read your Gmail data</li>
        </ul>

        <h2>4. Data Storage & Security</h2>
        <p>We store only the minimum data required to operate the service:</p>
        <ul>
          <li>Your account information (name, email, subscription status)</li>
          <li>OAuth tokens to maintain your Gmail connection (encrypted)</li>
          <li>Your app preferences and settings</li>
          <li>Activity logs of actions performed (archive/delete operations)</li>
        </ul>
        <p>All data is encrypted in transit using TLS and at rest. We use industry-standard security practices to protect your information.</p>

        <h2>5. Data Sharing</h2>
        <p>We do not sell, trade, or share your personal information with third parties, except:</p>
        <ul>
          <li><strong>Service providers:</strong> MongoDB Atlas (database), Railway (hosting), Netlify (frontend hosting)</li>
          <li><strong>Payment processors:</strong> PayMongo, Stripe, PayPal (for subscription billing only)</li>
          <li><strong>Legal requirements:</strong> If required by law or legal process</li>
        </ul>

        <h2>6. Data Retention</h2>
        <p>We retain your account data as long as your account is active. You may request deletion of your account and all associated data at any time by contacting us at <a href="mailto:privacy@inboxdetox.app" className="policy-link">privacy@inboxdetox.app</a>.</p>

        <h2>7. Revoking Access</h2>
        <p>You can revoke InboxDetox's access to your Gmail account at any time by visiting your <a href="https://myaccount.google.com/permissions" target="_blank" rel="noopener noreferrer" className="policy-link">Google Account Permissions</a> page and removing InboxDetox.</p>

        <h2>8. Children's Privacy</h2>
        <p>InboxDetox is not intended for users under the age of 13. We do not knowingly collect personal information from children under 13.</p>

        <h2>9. Changes to This Policy</h2>
        <p>We may update this Privacy Policy from time to time. We will notify you of any significant changes by email or through the app. Continued use of InboxDetox after changes constitutes acceptance of the new policy.</p>

        <h2>10. Contact Us</h2>
        <p>If you have any questions about this Privacy Policy, please contact us:</p>
        <ul>
          <li>Email: <a href="mailto:privacy@inboxdetox.app" className="policy-link">privacy@inboxdetox.app</a></li>
          <li>Website: <a href="https://inboxdetox.netlify.app" className="policy-link">https://inboxdetox.netlify.app</a></li>
        </ul>

        {/* Footer links */}
        <div style={{ marginTop: 60, paddingTop: 32, borderTop: '1px solid #e5e7eb', display: 'flex', gap: 24, flexWrap: 'wrap' }}>
          <a href="/terms" className="policy-link" style={{ fontSize: 14 }}>Terms of Service</a>
          <a href="/" className="policy-link" style={{ fontSize: 14 }}>Home</a>
          <a href="mailto:privacy@inboxdetox.app" className="policy-link" style={{ fontSize: 14 }}>Contact</a>
        </div>
      </div>
    </div>
  );
}