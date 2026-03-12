import React from 'react';
import { Mail, FileText, ArrowLeft } from 'lucide-react';

export default function TermsOfService() {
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
          <FileText size={28} color="white" />
        </div>
        <h1 style={{ fontFamily: "'DM Serif Display', serif", fontSize: 40, color: 'white', marginBottom: 12, letterSpacing: '-1px' }}>Terms of Service</h1>
        <p style={{ color: '#94a3b8', fontSize: 15, margin: 0 }}>Last updated: March 11, 2026</p>
      </div>

      {/* Content */}
      <div style={{ maxWidth: 760, margin: '0 auto', padding: '60px 24px' }}>

        <p>Welcome to InboxDetox. By accessing or using our service, you agree to be bound by these Terms of Service. Please read them carefully before using the platform.</p>

        <h2>1. Acceptance of Terms</h2>
        <p>By creating an account or using InboxDetox, you agree to these Terms of Service and our <a href="/privacy" className="policy-link">Privacy Policy</a>. If you do not agree, please do not use our service.</p>

        <h2>2. Description of Service</h2>
        <p>InboxDetox is an AI-powered Gmail inbox management tool that helps users clean, organize, and manage their email. Our service includes:</p>
        <ul>
          <li>AI-powered email categorization and cleanup suggestions</li>
          <li>Bulk archive and delete operations</li>
          <li>Smart filters and email analytics</li>
          <li>Follow-up reminders and email planning tools</li>
          <li>AI email composition assistance (Pro plan)</li>
        </ul>

        <h2>3. Account Registration</h2>
        <p>To use InboxDetox, you must sign in with a valid Google account. You are responsible for:</p>
        <ul>
          <li>Maintaining the security of your account</li>
          <li>All activities that occur under your account</li>
          <li>Ensuring your use complies with applicable laws</li>
        </ul>

        <h2>4. Subscription Plans & Billing</h2>
        <h3>Free Plan</h3>
        <ul>
          <li>100 emails processed per month</li>
          <li>3 AI cleanups per month</li>
          <li>Basic AI suggestions</li>
          <li>1 connected account</li>
        </ul>

        <h3>Pro Plan (₱399/month)</h3>
        <ul>
          <li>Unlimited email processing and AI cleanups</li>
          <li>Advanced AI insights and features</li>
          <li>Auto Planner, Follow-up Manager, Analytics</li>
          <li>Referral credits (₱20 per signup)</li>
        </ul>

        <p>Subscriptions are billed monthly or annually. You may cancel at any time. Refunds are not provided for partial billing periods unless required by applicable law.</p>

        <h2>5. Acceptable Use</h2>
        <p>You agree not to use InboxDetox to:</p>
        <ul>
          <li>Violate any applicable laws or regulations</li>
          <li>Access other users' accounts without authorization</li>
          <li>Attempt to reverse engineer or compromise the service</li>
          <li>Use the service for spam, phishing, or malicious activities</li>
          <li>Exceed usage limits in ways that degrade service for others</li>
        </ul>

        <h2>6. Gmail Access & Permissions</h2>
        <p>InboxDetox requires access to your Gmail account to function. By connecting your account, you authorize InboxDetox to:</p>
        <ul>
          <li>Read email metadata (sender, subject, date, labels)</li>
          <li>Archive and delete emails on your behalf when you approve</li>
          <li>Apply labels and filters as directed by you</li>
        </ul>
        <p>We will never send emails on your behalf without your explicit approval. You can revoke access at any time through your Google Account settings.</p>

        <h2>7. Data & Privacy</h2>
        <p>Your privacy is important to us. Please review our <a href="/privacy" className="policy-link">Privacy Policy</a> to understand how we collect, use, and protect your information. We comply with the Google API Services User Data Policy and Limited Use requirements.</p>

        <h2>8. Disclaimer of Warranties</h2>
        <p>InboxDetox is provided "as is" without warranties of any kind. We do not guarantee that:</p>
        <ul>
          <li>The service will be uninterrupted or error-free</li>
          <li>AI suggestions will be 100% accurate</li>
          <li>All emails will be correctly categorized</li>
        </ul>
        <p><strong>Always review AI suggestions before applying bulk actions. Deleted emails can be recovered from Gmail Trash within 30 days.</strong></p>

        <h2>9. Limitation of Liability</h2>
        <p>To the maximum extent permitted by law, InboxDetox shall not be liable for any indirect, incidental, special, or consequential damages arising from your use of the service, including accidental deletion of emails.</p>

        <h2>10. Termination</h2>
        <p>We may suspend or terminate your account if you violate these Terms. You may delete your account at any time by contacting us at <a href="mailto:support@inboxdetox.app" className="policy-link">support@inboxdetox.app</a>.</p>

        <h2>11. Changes to Terms</h2>
        <p>We may update these Terms from time to time. We will notify you of significant changes via email or in-app notification. Continued use of the service after changes constitutes acceptance.</p>

        <h2>12. Governing Law</h2>
        <p>These Terms are governed by the laws of the Republic of the Philippines. Any disputes shall be resolved in the courts of the Philippines.</p>

        <h2>13. Contact Us</h2>
        <p>For questions about these Terms, contact us:</p>
        <ul>
          <li>Email: <a href="mailto:support@inboxdetox.app" className="policy-link">support@inboxdetox.app</a></li>
          <li>Website: <a href="https://inboxdetox.netlify.app" className="policy-link">https://inboxdetox.netlify.app</a></li>
        </ul>

        {/* Footer links */}
        <div style={{ marginTop: 60, paddingTop: 32, borderTop: '1px solid #e5e7eb', display: 'flex', gap: 24, flexWrap: 'wrap' }}>
          <a href="/privacy" className="policy-link" style={{ fontSize: 14 }}>Privacy Policy</a>
          <a href="/" className="policy-link" style={{ fontSize: 14 }}>Home</a>
          <a href="mailto:support@inboxdetox.app" className="policy-link" style={{ fontSize: 14 }}>Contact</a>
        </div>
      </div>
    </div>
  );
}