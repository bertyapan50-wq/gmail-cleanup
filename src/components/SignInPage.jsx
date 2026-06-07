import React, { useState } from 'react';
import { Mail, ArrowLeft, Shield, ExternalLink } from 'lucide-react';

export default function SignInPage({ onLogin }) {
  const [step, setStep] = useState('signin'); // 'signin' | 'consent'
  const [provider, setProvider] = useState(null);

  const handleProviderClick = (providerName) => {
    setProvider(providerName);
    setStep('consent');
  };

  const handleAgree = () => {
    if (onLogin) {
      onLogin();
    } else {
      const urlParams = new URLSearchParams(window.location.search);
      const refCode = urlParams.get('ref');
      const authUrl = refCode 
        ? `${process.env.REACT_APP_API_URL}/api/auth/google?ref=${refCode}`
        : `${process.env.REACT_APP_API_URL}/api/auth/google`;
      window.location.href = authUrl;
    }
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: 'white',
      display: 'flex',
      flexDirection: 'column',
      fontFamily: "'DM Sans', sans-serif"
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600;700&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }

        .signin-btn {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          width: 100%;
          padding: 13px 20px;
          border: 1.5px solid #e5e7eb;
          border-radius: 8px;
          background: white;
          color: #374151;
          font-size: 15px;
          font-weight: 500;
          cursor: pointer;
          transition: all 0.15s ease;
          font-family: 'DM Sans', sans-serif;
        }
        .signin-btn:hover {
          border-color: #d1d5db;
          background: #f9fafb;
          box-shadow: 0 1px 4px rgba(0,0,0,0.06);
        }
        .signin-btn:disabled {
          opacity: 0.45;
          cursor: not-allowed;
        }
        .agree-btn {
          width: 100%;
          padding: 13px 20px;
          border-radius: 8px;
          border: none;
          background: #111827;
          color: white;
          font-size: 15px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.15s ease;
          font-family: 'DM Sans', sans-serif;
        }
        .agree-btn:hover { background: #1d4ed8; }
        .back-btn {
          display: flex;
          align-items: center;
          gap: 6px;
          background: none;
          border: none;
          color: #6b7280;
          font-size: 14px;
          font-weight: 500;
          cursor: pointer;
          padding: 0;
          font-family: 'DM Sans', sans-serif;
          transition: color 0.15s;
        }
        .back-btn:hover { color: #111827; }
        .signin-link {
          color: #2563eb;
          text-decoration: none;
          font-weight: 500;
        }
        .signin-link:hover { text-decoration: underline; }
      `}</style>

      {/* Nav */}
      <nav style={{ padding: '16px 24px', borderBottom: '1px solid #f1f5f9', display: 'flex', alignItems: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <div style={{ width: 30, height: 30, borderRadius: 7, background: '#111827', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Mail size={15} color="white" />
          </div>
          <span style={{ fontWeight: 700, fontSize: 15, color: '#0f172a', letterSpacing: '-0.3px' }}>Zentrox</span>
        </div>
      </nav>

      {/* Main */}
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '40px 24px' }}>
        <div style={{ width: '100%', maxWidth: 400 }}>

          {/* ======================== */}
          {/* STEP 1: SIGN IN */}
          {/* ======================== */}
          {step === 'signin' && (
            <>
              <div style={{ textAlign: 'center', marginBottom: 32 }}>
                <h1 style={{ fontSize: 28, fontWeight: 700, color: '#0f172a', letterSpacing: '-0.5px', marginBottom: 8 }}>
                  Sign In
                </h1>
                <p style={{ fontSize: 15, color: '#6b7280', lineHeight: 1.5 }}>
                  Your AI personal assistant for email.
                </p>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 24 }}>
                {/* Google */}
                <button className="signin-btn" onClick={() => handleProviderClick('google')}>
                  <svg width="18" height="18" viewBox="0 0 24 24">
                    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                    <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                  </svg>
                  Sign in with Google
                </button>


              </div>

              <div style={{ height: 1, background: '#f1f5f9', marginBottom: 20 }} />

              <p style={{ fontSize: 12, color: '#9ca3af', textAlign: 'center', lineHeight: 1.6 }}>
                By clicking continue, you agree to our{' '}
                <a href="#" className="signin-link" style={{ fontSize: 12 }}>Terms of Service</a>{' '}and{' '}
                <a href="#" className="signin-link" style={{ fontSize: 12 }}>Privacy Policy</a>.
              </p>

              <p style={{ fontSize: 11, color: '#b0bac4', textAlign: 'center', lineHeight: 1.6, marginTop: 12, padding: '0 8px' }}>
                Zentrox use and transfer of information received from Google APIs to any other app will adhere to{' '}
                <a href="https://developers.google.com/terms/api-services-user-data-policy" target="_blank" rel="noopener noreferrer" className="signin-link" style={{ fontSize: 11 }}>
                  Google API Services User Data Policy
                </a>
                , including the Limited Use requirements.
              </p>
            </>
          )}

          {/* ======================== */}
          {/* STEP 2: CONSENT */}
          {/* ======================== */}
          {step === 'consent' && (
            <>
              <button className="back-btn" onClick={() => setStep('signin')} style={{ marginBottom: 28 }}>
                <ArrowLeft size={15} />
                Back
              </button>

              <div style={{ textAlign: 'center', marginBottom: 28 }}>
                <div style={{
                  width: 56, height: 56, borderRadius: 16,
                  background: '#f8fafc', border: '1px solid #e5e7eb',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  margin: '0 auto 16px'
                }}>
                  <svg width="28" height="28" viewBox="0 0 24 24">
                    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                    <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                  </svg>
                </div>
                <h2 style={{ fontSize: 22, fontWeight: 700, color: '#0f172a', letterSpacing: '-0.3px', marginBottom: 6 }}>
                  Sign in
                </h2>
                <p style={{ fontSize: 14, color: '#6b7280' }}>
                  Zentrox needs access to your Gmail account
                </p>
              </div>

              {/* Policy box */}
              <div style={{ background: '#f8fafc', border: '1px solid #e5e7eb', borderRadius: 12, padding: '20px', marginBottom: 20 }}>
                <div style={{ display: 'flex', gap: 10, alignItems: 'flex-start', marginBottom: 16 }}>
                  <Shield size={16} color="#6b7280" style={{ marginTop: 2, flexShrink: 0 }} />
                  <p style={{ fontSize: 13, color: '#374151', lineHeight: 1.6 }}>
                    <strong>Zentrox</strong> use and transfer of information received from Google APIs to any other app will adhere to{' '}
                    <a href="https://developers.google.com/terms/api-services-user-data-policy" target="_blank" rel="noopener noreferrer" className="signin-link" style={{ fontSize: 13, display: 'inline-flex', alignItems: 'center', gap: 3 }}>
                      Google API Services User Data Policy <ExternalLink size={11} />
                    </a>
                    , including the Limited Use requirements.
                  </p>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  {[
                    "We only read email metadata (sender, subject, date)",
                    "We never store your email content",
                    "You can revoke access anytime from Google settings"
                  ].map((item, i) => (
                    <div key={i} style={{ display: 'flex', gap: 8, alignItems: 'flex-start' }}>
                      <div style={{ width: 16, height: 16, borderRadius: '50%', background: '#dcfce7', flexShrink: 0, marginTop: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <svg width="8" height="8" viewBox="0 0 10 10">
                          <path d="M2 5l2.5 2.5L8 3" stroke="#16a34a" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                      </div>
                      <span style={{ fontSize: 13, color: '#475569', lineHeight: 1.5 }}>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              <button className="agree-btn" onClick={handleAgree}>
                I agree — Continue with Google
              </button>

              <p style={{ fontSize: 12, color: '#9ca3af', textAlign: 'center', lineHeight: 1.6, marginTop: 16 }}>
                By continuing, you agree to our{' '}
                <a href="#" className="signin-link" style={{ fontSize: 12 }}>Terms of Service</a>{' '}and{' '}
                <a href="#" className="signin-link" style={{ fontSize: 12 }}>Privacy Policy</a>.
              </p>
            </>
          )}

        </div>
      </div>
    </div>
  );
}