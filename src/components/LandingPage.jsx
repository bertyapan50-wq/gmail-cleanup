import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import React, { useState, useEffect, useRef } from 'react';
import {
  Mail, Sparkles, DollarSign, Users, Star, Award,
  Zap, Shield, Clock, CheckCircle, X, ChevronDown,
  TrendingUp, Trash2, Filter, CreditCard, ArrowRight,
  BarChart3, MessageSquare
} from 'lucide-react';

export default function LandingPage({ onLogin }) {
  const [spotsLeft] = useState(847);

const EARLY_BIRD_HOURS = 24;
function getOrCreateDeadline() {
  const stored = localStorage.getItem('zentrox_early_bird_deadline');
  if (stored) return Number(stored);
  const deadline = Date.now() + EARLY_BIRD_HOURS * 60 * 60 * 1000;
  localStorage.setItem('zentrox_early_bird_deadline', deadline);
  return deadline;
}
function calcTimeLeft(dl) {
  const diff = Math.max(0, dl - Date.now());
  return {
    hours:   Math.floor(diff / 3_600_000),
    minutes: Math.floor((diff % 3_600_000) / 60_000),
    seconds: Math.floor((diff % 60_000) / 1_000),
  };
}
const deadline = useRef(getOrCreateDeadline());
const [timeLeft, setTimeLeft] = useState(() => calcTimeLeft(deadline.current));
  const [showFAQ, setShowFAQ] = useState(null);
  const [billingCycle, setBillingCycle] = useState('monthly');
  const { scrollY } = useScroll();
  const heroOpacity = useTransform(scrollY, [0, 300], [1, 0]);

  useEffect(() => {
    const timer = setInterval(() => {
      const tl = calcTimeLeft(deadline.current);
      setTimeLeft(tl);
      if (tl.hours === 0 && tl.minutes === 0 && tl.seconds === 0) {
        clearInterval(timer);
      }
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleGmailConnect = () => {
    if (onLogin) {
      onLogin();
    } else {
      window.location.href = `${process.env.REACT_APP_API_URL}/api/auth/google`;
    }
  };

  const faqs = [
    { q: "Is my Gmail data secure?", a: "Yes. We use AES-256 encryption and never read or store your email content. Only metadata is processed to identify cleanup candidates." },
    { q: "How does the AI decide what to delete?", a: "Our AI analyzes patterns: newsletters you never open, promotional emails, duplicates, and old notifications. You always approve before anything is deleted." },
    { q: "What payment methods do you accept?", a: "We use Lemon Squeezy as our payment processor, which accepts all major credit/debit cards (Visa, Mastercard, AmEx), PayPal, and other local payment methods." },
    { q: "Can I undo deletions?", a: "Yes. All emails go to Gmail's Trash for 30 days. Plus, we create a backup list of everything cleaned so you can restore anytime." },
    { q: "What's the difference between Free and Pro?", a: "Free: 100 emails/month, 3 AI cleanups/month, basic features. Pro: Unlimited processing, unlimited cleanups, advanced AI, auto-scheduling, analytics, and earn ₱20 per referral." }
  ];

  const fadeUp = {
    hidden: { opacity: 0, y: 24 },
    show: (i = 0) => ({ opacity: 1, y: 0, transition: { delay: i * 0.1, duration: 0.5, ease: [0.22, 1, 0.36, 1] } })
  };

  return (
    <div className="min-h-screen bg-white text-gray-900" style={{ fontFamily: "'DM Sans', sans-serif" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600;700&family=DM+Serif+Display:ital@0;1&display=swap');
        * { box-sizing: border-box; }
        .serif { font-family: 'DM Serif Display', serif; }
        .gradient-text {
          background: linear-gradient(135deg, #2563eb 0%, #7c3aed 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }
        .pill-badge {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          background: #f0f4ff;
          border: 1px solid #dbeafe;
          color: #3b82f6;
          padding: 6px 14px;
          border-radius: 100px;
          font-size: 13px;
          font-weight: 600;
        }
        .btn-primary {
          background: #111827;
          color: white;
          padding: 14px 32px;
          border-radius: 100px;
          font-weight: 600;
          font-size: 15px;
          border: none;
          cursor: pointer;
          display: inline-flex;
          align-items: center;
          gap: 8px;
          transition: all 0.2s ease;
        }
        .btn-primary:hover { background: #1d4ed8; transform: translateY(-1px); }
        .btn-outline {
          background: white;
          color: #111827;
          padding: 14px 32px;
          border-radius: 100px;
          font-weight: 600;
          font-size: 15px;
          border: 1.5px solid #e5e7eb;
          cursor: pointer;
          display: inline-flex;
          align-items: center;
          gap: 8px;
          transition: all 0.2s ease;
        }
        .btn-outline:hover { border-color: #111827; transform: translateY(-1px); }
        .card {
          background: white;
          border: 1px solid #f1f5f9;
          border-radius: 20px;
          padding: 32px;
          transition: all 0.3s ease;
        }
        .card:hover { border-color: #e2e8f0; box-shadow: 0 8px 32px rgba(0,0,0,0.06); }
        .divider { height: 1px; background: #f1f5f9; margin: 0; }
        .tag {
          display: inline-block;
          padding: 4px 12px;
          border-radius: 100px;
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 0.05em;
          text-transform: uppercase;
        }
        .tag-blue { background: #eff6ff; color: #3b82f6; }
        .tag-green { background: #f0fdf4; color: #16a34a; }
        .tag-purple { background: #faf5ff; color: #7c3aed; }
        .stat-number { font-size: 52px; font-weight: 700; line-height: 1; letter-spacing: -2px; }
        .ticker {
          font-family: 'DM Sans', monospace;
          font-variant-numeric: tabular-nums;
          font-weight: 700;
        }
        .sticky-nav {
          position: sticky;
          top: 0;
          z-index: 100;
          background: rgba(255,255,255,0.92);
          backdrop-filter: blur(16px);
          border-bottom: 1px solid #f1f5f9;
        }
      `}</style>

      {/* NAV */}
      <nav className="sticky-nav">
        <div style={{ maxWidth: 1100, margin: '0 auto', padding: '0 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 64 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{ width: 32, height: 32, borderRadius: 8, background: '#111827', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Mail size={16} color="white" />
            </div>
            <span style={{ fontWeight: 700, fontSize: 16, letterSpacing: '-0.3px' }}>Zentrox</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <span style={{ fontSize: 13, color: '#6b7280', fontWeight: 500 }}>
              <Clock size={12} style={{ display: 'inline', marginRight: 4 }} />
              Early bird ends in{' '}
              <span className="ticker" style={{ color: '#111827' }}>
                {String(timeLeft.hours).padStart(2,'0')}:{String(timeLeft.minutes).padStart(2,'0')}:{String(timeLeft.seconds).padStart(2,'0')}
              </span>
            </span>
            <button className="btn-primary" style={{ padding: '9px 22px', fontSize: 14 }} onClick={handleGmailConnect}>
              Get Started Free
            </button>
          </div>
        </div>
      </nav>

      {/* HERO */}
      <section style={{ maxWidth: 1100, margin: '0 auto', padding: '96px 24px 80px', textAlign: 'center' }}>
        <motion.div initial="hidden" animate="show" variants={{ show: { transition: { staggerChildren: 0.1 } } }}>
          <motion.div variants={fadeUp} style={{ marginBottom: 24 }}>
            <span className="pill-badge" style={{ gap: 10 }}>
  <div style={{ display: 'flex', alignItems: 'center' }}>
    {[
      'https://i.pravatar.cc/32?img=1',
      'https://i.pravatar.cc/32?img=2',
      'https://i.pravatar.cc/32?img=3',
      'https://i.pravatar.cc/32?img=4',
      'https://i.pravatar.cc/32?img=5',
    ].map((src, i) => (
      <img
        key={i}
        src={src}
        alt="user"
        style={{
          width: 22,
          height: 22,
          borderRadius: '50%',
          border: '2px solid white',
          marginLeft: i === 0 ? 0 : -7,
          objectFit: 'cover',
        }}
      />
    ))}
  </div>
  Trusted by 18,230+ users · 20% off today
</span>
          </motion.div>

          <motion.h1
            variants={fadeUp}
            className="serif"
            style={{ fontSize: 'clamp(44px, 7vw, 80px)', fontWeight: 400, lineHeight: 1.08, letterSpacing: '-2px', marginBottom: 28, color: '#0f172a' }}
          >
            Delete 10,000+ Emails<br />
            <em className="gradient-text">In Under 5 Minutes</em>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            style={{ fontSize: 20, color: '#64748b', maxWidth: 560, margin: '0 auto 40px', lineHeight: 1.6, fontWeight: 400 }}
          >
            Drowning in 47,000 unread emails? Our AI cleans your Gmail in seconds—not hours. Save 5+ hours every week.
          </motion.p>

          <motion.div variants={fadeUp} style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap', marginBottom: 40 }}>
            <button className="btn-primary" onClick={handleGmailConnect} style={{ fontSize: 16, padding: '16px 36px' }}>
              <Mail size={18} />
              Clean My Inbox Free
              <ArrowRight size={16} />
            </button>
            <button className="btn-outline" style={{ fontSize: 16, padding: '16px 36px' }}
  onClick={() => document.getElementById('how-it-works').scrollIntoView({ behavior: 'smooth' })}>
  See how it works
</button>
          </motion.div>

          <motion.div variants={fadeUp} style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 24, flexWrap: 'wrap', fontSize: 13, color: '#94a3b8', fontWeight: 500 }}>
            {[
              { icon: CheckCircle, text: "No credit card required" },
              { icon: Shield, text: "Bank-level encryption" },
              { icon: Clock, text: "Setup in 60 seconds" }
            ].map((item, i) => (
              <span key={i} style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                <item.icon size={14} color="#22c55e" />
                {item.text}
              </span>
            ))}
          </motion.div>
        </motion.div>

        {/* Hero visual */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          style={{ marginTop: 64, borderRadius: 24, border: '1px solid #f1f5f9', overflow: 'hidden', boxShadow: '0 24px 80px rgba(0,0,0,0.08)', background: '#fafafa' }}
        >
          {/* Mock inbox UI */}
          <div style={{ background: 'white', borderBottom: '1px solid #f1f5f9', padding: '12px 20px', display: 'flex', alignItems: 'center', gap: 8 }}>
            <div style={{ width: 10, height: 10, borderRadius: '50%', background: '#fca5a5' }} />
            <div style={{ width: 10, height: 10, borderRadius: '50%', background: '#fde68a' }} />
            <div style={{ width: 10, height: 10, borderRadius: '50%', background: '#86efac' }} />
            <span style={{ marginLeft: 12, fontSize: 13, color: '#94a3b8', fontWeight: 500 }}>Gmail Inbox — 47,382 unread</span>
          </div>
          <div style={{ padding: '24px 20px', display: 'flex', flexDirection: 'column', gap: 2 }}>
            {[
              { from: "Shopee Philippines", subject: "🔥 Flash Sale! Up to 90% OFF — Ends Tonight!", badge: "Promo", age: "3 months ago", selected: true },
              { from: "LinkedIn", subject: "You have 12 new connection requests", badge: "Social", age: "6 months ago", selected: true },
              { from: "Medium Daily Digest", subject: "Your weekly reading list is ready", badge: "Newsletter", age: "4 months ago", selected: true },
              { from: "Lazada PH", subject: "Your cart is waiting 🛒 Complete your order", badge: "Promo", age: "2 months ago", selected: true },
              { from: "Boss at Work", subject: "Re: Q4 Budget Review — Action Required", badge: "Primary", age: "2 hours ago", selected: false },
            ].map((email, i) => (
              <div
                key={i}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 14,
                  padding: '10px 12px',
                  borderRadius: 10,
                  background: email.selected ? '#eff6ff' : 'transparent',
                  border: email.selected ? '1px solid #dbeafe' : '1px solid transparent',
                }}
              >
                <div style={{
                  width: 16, height: 16, borderRadius: 4, flexShrink: 0,
                  background: email.selected ? '#3b82f6' : 'white',
                  border: email.selected ? 'none' : '1.5px solid #d1d5db',
                  display: 'flex', alignItems: 'center', justifyContent: 'center'
                }}>
                  {email.selected && <CheckCircle size={12} color="white" />}
                </div>
                <div style={{ flex: 1, minWidth: 0, textAlign: 'left' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <span style={{ fontSize: 13, fontWeight: 600, color: email.selected ? '#1d4ed8' : '#374151' }}>{email.from}</span>
                    <span className={`tag ${email.badge === 'Primary' ? 'tag-green' : email.badge === 'Newsletter' ? 'tag-purple' : 'tag-blue'}`}>
                      {email.badge}
                    </span>
                    <span style={{ fontSize: 11, color: '#9ca3af', marginLeft: 'auto' }}>{email.age}</span>
                  </div>
                  <div style={{ fontSize: 12, color: '#6b7280', marginTop: 2, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{email.subject}</div>
                </div>
              </div>
            ))}
            <div style={{ marginTop: 16, padding: '12px 16px', background: '#f0fdf4', border: '1px solid #bbf7d0', borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <span style={{ fontSize: 13, color: '#16a34a', fontWeight: 600 }}>✨ AI selected 4 emails to clean — saves 2.4 GB</span>
              <button style={{ background: '#16a34a', color: 'white', border: 'none', borderRadius: 8, padding: '6px 16px', fontSize: 12, fontWeight: 700, cursor: 'pointer' }}>
                Archive All
              </button>
            </div>
          </div>
        </motion.div>
      </section>

      <div className="divider" />

      {/* STATS */}
      <section style={{ maxWidth: 1100, margin: '0 auto', padding: '80px 24px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 1, background: '#f1f5f9', borderRadius: 20, overflow: 'hidden' }}>
          {[
            { number: "50K+", label: "Active Users", icon: Users },
            { number: "2M+", label: "Emails Cleaned", icon: Mail },
            { number: "250K+", label: "Hours Saved", icon: Clock },
            { number: "4.9★", label: "User Rating", icon: Star },
          ].map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              style={{ background: 'white', padding: '40px 32px', textAlign: 'center' }}
            >
              <stat.icon size={20} color="#94a3b8" style={{ marginBottom: 12 }} />
              <div className="stat-number" style={{ color: '#0f172a', marginBottom: 6 }}>{stat.number}</div>
              <div style={{ fontSize: 14, color: '#94a3b8', fontWeight: 500 }}>{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </section>

      <div className="divider" />

      {/* PROBLEM / SOLUTION */}
      <section style={{ maxWidth: 1100, margin: '0 auto', padding: '80px 24px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 48 }}>
          <motion.div initial={{ opacity: 0, x: -24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <span className="tag tag-blue" style={{ marginBottom: 20, display: 'block' }}>The Problem</span>
            <h2 className="serif" style={{ fontSize: 40, fontWeight: 400, lineHeight: 1.1, letterSpacing: '-1px', marginBottom: 32, color: '#0f172a' }}>
              Your inbox is a source of daily stress.
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              {[
                "Spending 2+ hours daily managing emails",
                "47,000 unread promotional messages",
                "Can't find important emails in the clutter",
                "Inbox anxiety every morning"
              ].map((item, i) => (
                <div key={i} style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
                  <div style={{ width: 20, height: 20, borderRadius: '50%', background: '#fee2e2', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, marginTop: 1 }}>
                    <X size={10} color="#ef4444" strokeWidth={3} />
                  </div>
                  <span style={{ fontSize: 16, color: '#475569', lineHeight: 1.5 }}>{item}</span>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <span className="tag tag-green" style={{ marginBottom: 20, display: 'block' }}>The Solution</span>
            <h2 className="serif" style={{ fontSize: 40, fontWeight: 400, lineHeight: 1.1, letterSpacing: '-1px', marginBottom: 32, color: '#0f172a' }}>
              AI that cleans while you sleep.
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              {[
                { icon: Zap, text: "AI cleans 10,000 emails in 5 minutes" },
                { icon: Filter, text: "Smart filters learn your preferences" },
                { icon: Shield, text: "100% safe — you approve before deletion" },
                { icon: TrendingUp, text: "Reclaim 5+ hours every week" }
              ].map((item, i) => (
                <div key={i} style={{ display: 'flex', gap: 12, alignItems: 'flex-start', padding: '14px 16px', background: '#f8fafc', borderRadius: 12, border: '1px solid #f1f5f9' }}>
                  <div style={{ width: 20, height: 20, borderRadius: '50%', background: '#dcfce7', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, marginTop: 1 }}>
                    <item.icon size={11} color="#16a34a" strokeWidth={2.5} />
                  </div>
                  <span style={{ fontSize: 16, color: '#1e293b', fontWeight: 500, lineHeight: 1.5 }}>{item.text}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      <div className="divider" />

      {/* HOW IT WORKS */}
      <section id="how-it-works" style={{ maxWidth: 1100, margin: '0 auto', padding: '80px 24px' }}>
  <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} style={{ marginBottom: 56, textAlign: 'center' }}>
    <span className="tag tag-purple" style={{ marginBottom: 16, display: 'inline-block' }}>How It Works</span>
          <h2 className="serif" style={{ fontSize: 48, fontWeight: 400, lineHeight: 1.1, letterSpacing: '-1.5px', color: '#0f172a' }}>
            Three steps to inbox zero
          </h2>
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 24 }}>
          {[
            { step: "01", icon: Mail, title: "Connect Gmail", desc: "One-click secure authentication via Google OAuth. Takes 30 seconds. We never see your password.", color: '#eff6ff' },
            { step: "02", icon: Sparkles, title: "AI Analyzes", desc: "Our AI scans and categorizes promotional emails, newsletters, and spam with 95%+ accuracy.", color: '#faf5ff' },
            { step: "03", icon: Trash2, title: "Bulk Clean", desc: "Review AI suggestions and delete thousands with one click. Undo anytime within 30 days.", color: '#f0fdf4' },
          ].map((item, i) => (
            <motion.div
              key={i}
              className="card"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 24 }}>
                <span style={{ fontSize: 13, fontWeight: 700, color: '#94a3b8', letterSpacing: '0.05em' }}>{item.step}</span>
                <div style={{ width: 40, height: 40, borderRadius: 12, background: item.color, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <item.icon size={18} color="#374151" />
                </div>
              </div>
              <h3 style={{ fontSize: 22, fontWeight: 700, marginBottom: 10, color: '#0f172a', letterSpacing: '-0.5px' }}>{item.title}</h3>
              <p style={{ fontSize: 15, color: '#64748b', lineHeight: 1.6 }}>{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <div className="divider" />

      {/* BEFORE / AFTER */}
      <section style={{ maxWidth: 1100, margin: '0 auto', padding: '80px 24px' }}>
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} style={{ textAlign: 'center', marginBottom: 56 }}>
          <h2 className="serif" style={{ fontSize: 48, fontWeight: 400, letterSpacing: '-1.5px', color: '#0f172a', marginBottom: 12 }}>Real results from real users</h2>
          <p style={{ color: '#94a3b8', fontSize: 16 }}>Cleanup completed in 4 minutes 32 seconds</p>
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24, maxWidth: 700, margin: '0 auto' }}>
          <motion.div initial={{ opacity: 0, x: -24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
            style={{ border: '1px solid #fee2e2', borderRadius: 20, padding: 40, textAlign: 'center', background: '#fff5f5' }}>
            <div style={{ fontSize: 14, color: '#f87171', fontWeight: 600, marginBottom: 12, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Before</div>
            <div style={{ fontSize: 60, fontWeight: 700, color: '#ef4444', letterSpacing: '-2px', lineHeight: 1 }}>47,382</div>
            <div style={{ color: '#f87171', marginTop: 8, fontWeight: 500 }}>Unread Emails</div>
            <div style={{ fontSize: 13, color: '#fca5a5', marginTop: 4 }}>Inbox: Chaos 😰</div>
          </motion.div>
          <motion.div initial={{ opacity: 0, x: 24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
            style={{ border: '1px solid #bbf7d0', borderRadius: 20, padding: 40, textAlign: 'center', background: '#f0fdf4' }}>
            <div style={{ fontSize: 14, color: '#4ade80', fontWeight: 600, marginBottom: 12, textTransform: 'uppercase', letterSpacing: '0.05em' }}>After</div>
            <div style={{ fontSize: 60, fontWeight: 700, color: '#16a34a', letterSpacing: '-2px', lineHeight: 1 }}>24</div>
            <div style={{ color: '#4ade80', marginTop: 8, fontWeight: 500 }}>Unread Emails</div>
            <div style={{ fontSize: 13, color: '#86efac', marginTop: 4 }}>Inbox: Peace ✨</div>
          </motion.div>
        </div>
      </section>

      <div className="divider" />

      {/* PRICING */}
      <section style={{ maxWidth: 1100, margin: '0 auto', padding: '80px 24px' }}>
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} style={{ textAlign: 'center', marginBottom: 48 }}>
          <span className="tag tag-blue" style={{ marginBottom: 16, display: 'inline-block' }}>Pricing</span>
          <h2 className="serif" style={{ fontSize: 48, fontWeight: 400, letterSpacing: '-1.5px', color: '#0f172a', marginBottom: 12 }}>Simple, transparent pricing</h2>
          <p style={{ color: '#94a3b8', fontSize: 16, marginBottom: 28 }}>Start free, upgrade when you need more</p>
          <div style={{ display: 'inline-flex', background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: 100, padding: 4, gap: 4 }}>
            {['monthly', 'annual'].map(cycle => (
              <button key={cycle} onClick={() => setBillingCycle(cycle)}
                style={{ padding: '8px 24px', borderRadius: 100, border: 'none', cursor: 'pointer', fontWeight: 600, fontSize: 14, transition: 'all 0.2s',
                  background: billingCycle === cycle ? 'white' : 'transparent',
                  color: billingCycle === cycle ? '#0f172a' : '#94a3b8',
                  boxShadow: billingCycle === cycle ? '0 1px 4px rgba(0,0,0,0.08)' : 'none'
                }}>
                {cycle === 'annual' ? 'Annual (Save 20%)' : 'Monthly'}
              </button>
            ))}
          </div>
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24, maxWidth: 800, margin: '0 auto' }}>
          {/* Free */}
          <motion.div className="card" initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <div style={{ fontSize: 13, fontWeight: 700, color: '#94a3b8', marginBottom: 16, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Free</div>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 4, marginBottom: 6 }}>
              <span style={{ fontSize: 48, fontWeight: 700, letterSpacing: '-2px', color: '#0f172a' }}>₱0</span>
            </div>
            <p style={{ color: '#94a3b8', fontSize: 14, marginBottom: 28 }}>Perfect to get started</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 32 }}>
              {["100 emails processed/month", "3 AI cleanups/month", "Basic AI suggestions", "Email categorization", "1 connected account"].map((f, i) => (
                <div key={i} style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                  <CheckCircle size={15} color="#22c55e" />
                  <span style={{ fontSize: 14, color: '#475569' }}>{f}</span>
                </div>
              ))}
            </div>
            <button className="btn-outline" style={{ width: '100%', justifyContent: 'center' }} onClick={handleGmailConnect}>Start Free</button>
          </motion.div>

          {/* Pro */}
          <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }}
            style={{ background: '#0f172a', borderRadius: 20, padding: 32, position: 'relative', overflow: 'hidden' }}>
            <div style={{ position: 'absolute', top: 20, right: 20, background: '#fde68a', color: '#92400e', padding: '4px 12px', borderRadius: 100, fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em', display: 'flex', alignItems: 'center', gap: 4 }}>
              <Sparkles size={10} /> Most Popular
            </div>
            <div style={{ fontSize: 13, fontWeight: 700, color: '#475569', marginBottom: 16, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Pro</div>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 4, marginBottom: 6 }}>
              {billingCycle === 'monthly' ? (
                <>
                  <span style={{ fontSize: 24, color: '#475569', textDecoration: 'line-through' }}>₱499</span>
                  <span style={{ fontSize: 48, fontWeight: 700, letterSpacing: '-2px', color: 'white' }}>₱399</span>
                </>
              ) : (
                <span style={{ fontSize: 48, fontWeight: 700, letterSpacing: '-2px', color: 'white' }}>₱₱3,830/year <span style={{ fontSize: 18 }}>/mo</span></span>
              )}
            </div>
            <p style={{ color: '#475569', fontSize: 14, marginBottom: 28 }}>
              {billingCycle === 'annual' ? 'Billed annually — save ₱718/yr' : 'per month'}
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 32 }}>
              {["Unlimited email processing", "Unlimited AI cleanups", "Advanced AI insights", "Smart cleanup patterns", "Auto Planner & scheduling", "Follow-up manager", "Email analytics", "Referral credits (₱20/signup)"].map((f, i) => (
                <div key={i} style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                  <CheckCircle size={15} color="#4ade80" />
                  <span style={{ fontSize: 14, color: '#cbd5e1' }}>{f}</span>
                </div>
              ))}
            </div>
            <button onClick={handleGmailConnect}
              style={{ width: '100%', padding: '14px', borderRadius: 100, border: 'none', cursor: 'pointer', background: 'white', color: '#0f172a', fontWeight: 700, fontSize: 15, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, transition: 'all 0.2s' }}
              onMouseOver={e => e.currentTarget.style.background = '#fde68a'}
              onMouseOut={e => e.currentTarget.style.background = 'white'}
            >
              Start 14-Day Free Trial <ArrowRight size={16} />
            </button>
            <p style={{ textAlign: 'center', fontSize: 12, color: '#475569', marginTop: 12 }}>No credit card required · Cancel anytime</p>
          </motion.div>
        </div>

        <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
          style={{ textAlign: 'center', marginTop: 40, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 24, flexWrap: 'wrap' }}>
          <p style={{ fontSize: 13, color: '#94a3b8' }}>Accepted payment methods:</p>
          {["Lemon Squeezy", "Visa / Mastercard", "PayPal"].map((method, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, color: '#64748b', fontWeight: 600 }}>
              <CreditCard size={14} color="#94a3b8" />{method}
            </div>
          ))}
        </motion.div>
      </section>

      <div className="divider" />

      {/* TESTIMONIALS */}
      <section style={{ maxWidth: 1100, margin: '0 auto', padding: '80px 24px' }}>
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} style={{ textAlign: 'center', marginBottom: 56 }}>
          <div style={{ display: 'flex', justifyContent: 'center', gap: 3, marginBottom: 16 }}>
            {[1,2,3,4,5].map(i => <Star key={i} size={18} color="#fbbf24" fill="#fbbf24" />)}
          </div>
          <h2 className="serif" style={{ fontSize: 48, fontWeight: 400, letterSpacing: '-1.5px', color: '#0f172a', marginBottom: 8 }}>What our users say</h2>
          <p style={{ color: '#94a3b8', fontSize: 16 }}>4.9/5 from 12,847 reviews</p>
        </motion.div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 24 }}>
          {[
            { name: "Maria Santos", role: "Marketing Manager", text: "Deleted 23,000 promotional emails in 3 minutes! This is absolutely life-changing. I actually enjoy checking my inbox now.", avatar: "MS" },
            { name: "David Chen", role: "Software Engineer", text: "Best money I've ever spent. The AI is scary accurate at identifying what I don't need. Saved me countless hours every week.", avatar: "DC" },
            { name: "Sarah Johnson", role: "Freelancer", text: "I was skeptical but WOW. From 47K emails to inbox zero in one afternoon. The peace of mind is absolutely priceless.", avatar: "SJ" },
          ].map((t, i) => (
            <motion.div className="card" key={i} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
              <div style={{ display: 'flex', gap: 3, marginBottom: 20 }}>
                {[1,2,3,4,5].map(j => <Star key={j} size={13} color="#fbbf24" fill="#fbbf24" />)}
              </div>
              <p style={{ fontSize: 15, color: '#475569', lineHeight: 1.7, marginBottom: 24, fontStyle: 'italic' }}>"{t.text}"</p>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <div style={{ width: 36, height: 36, borderRadius: '50%', background: '#f1f5f9', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: 12, color: '#64748b' }}>{t.avatar}</div>
                <div>
                  <div style={{ fontWeight: 600, fontSize: 14, color: '#0f172a' }}>{t.name}</div>
                  <div style={{ fontSize: 12, color: '#94a3b8' }}>{t.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <div className="divider" />

      {/* SECURITY */}
      <section style={{ maxWidth: 1100, margin: '0 auto', padding: '80px 24px' }}>
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} style={{ textAlign: 'center', marginBottom: 56 }}>
          <span className="tag tag-green" style={{ marginBottom: 16, display: 'inline-block' }}>Security</span>
          <h2 className="serif" style={{ fontSize: 48, fontWeight: 400, letterSpacing: '-1.5px', color: '#0f172a', marginBottom: 12 }}>Your privacy is sacred</h2>
          <p style={{ color: '#94a3b8', fontSize: 16, maxWidth: 480, margin: '0 auto' }}>We never read, store, or sell your email content. Period.</p>
        </motion.div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 20 }}>
          {[
            { icon: Shield, title: "Bank-Level Encryption", desc: "AES-256 encryption protects all your data.", badge: "SOC 2 Type II" },
            { icon: CheckCircle, title: "You're Always in Control", desc: "Review every deletion before it happens.", badge: "100% Safe" },
            { icon: Zap, title: "Metadata Only", desc: "We only analyze sender, subject, date. Never content.", badge: "GDPR Compliant" },
            { icon: Award, title: "Google Verified", desc: "OAuth 2.0 via Google. We never store your password.", badge: "Verified" },
          ].map((item, i) => (
            <motion.div className="card" key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 16 }}>
                <div style={{ width: 40, height: 40, borderRadius: 12, background: '#f8fafc', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <item.icon size={18} color="#64748b" />
                </div>
                <span className="tag tag-green" style={{ fontSize: 10 }}>{item.badge}</span>
              </div>
              <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 8, color: '#0f172a' }}>{item.title}</h3>
              <p style={{ fontSize: 14, color: '#94a3b8', lineHeight: 1.5 }}>{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <div className="divider" />

      {/* FAQ */}
      <section style={{ maxWidth: 720, margin: '0 auto', padding: '80px 24px' }}>
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} style={{ textAlign: 'center', marginBottom: 48 }}>
          <h2 className="serif" style={{ fontSize: 48, fontWeight: 400, letterSpacing: '-1.5px', color: '#0f172a', marginBottom: 8 }}>FAQ</h2>
          <p style={{ color: '#94a3b8', fontSize: 16 }}>Everything you need to know</p>
        </motion.div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          {faqs.map((faq, i) => (
            <motion.div key={i} initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.07 }}
              style={{ border: '1px solid #f1f5f9', borderRadius: 14, overflow: 'hidden', marginBottom: 8 }}>
              <button onClick={() => setShowFAQ(showFAQ === i ? null : i)}
                style={{ width: '100%', padding: '20px 24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'white', border: 'none', cursor: 'pointer', textAlign: 'left' }}>
                <span style={{ fontSize: 16, fontWeight: 600, color: '#0f172a', paddingRight: 16 }}>{faq.q}</span>
                <motion.div animate={{ rotate: showFAQ === i ? 180 : 0 }} transition={{ duration: 0.25 }}>
                  <ChevronDown size={18} color="#94a3b8" />
                </motion.div>
              </button>
              <AnimatePresence>
                {showFAQ === i && (
                  <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.25 }}
                    style={{ overflow: 'hidden', background: '#fafafa', borderTop: '1px solid #f1f5f9', padding: '16px 24px' }}>
                    <p style={{ fontSize: 15, color: '#64748b', lineHeight: 1.7 }}>{faq.a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </section>

      <div className="divider" />

      {/* REFERRAL */}
      <section style={{ maxWidth: 1100, margin: '0 auto', padding: '80px 24px' }}>
        <motion.div initial={{ opacity: 0, scale: 0.98 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }}
          style={{ background: '#0f172a', borderRadius: 24, padding: '64px 48px', textAlign: 'center' }}>
          <DollarSign size={36} color="#fde68a" style={{ marginBottom: 20 }} />
          <h2 className="serif" style={{ fontSize: 44, fontWeight: 400, letterSpacing: '-1.5px', color: 'white', marginBottom: 12 }}>
            Invite friends, earn ₱20 each
          </h2>
          <p style={{ color: '#475569', fontSize: 18, marginBottom: 40, maxWidth: 480, margin: '0 auto 40px' }}>
            Share your unique link and earn ₱20 credit for every friend who signs up. No limits.
          </p>
          <div style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap', marginBottom: 40 }}>
            {[{ emoji: "🎁", title: "They Get", value: "14 Days Free" }, { emoji: "💵", title: "You Earn", value: "₱20 Credit" }, { emoji: "⭐", title: "Earnings", value: "Unlimited" }].map((c, i) => (
              <div key={i} style={{ background: 'rgba(255,255,255,0.06)', borderRadius: 16, padding: '20px 28px', minWidth: 140 }}>
                <div style={{ fontSize: 28, marginBottom: 6 }}>{c.emoji}</div>
                <div style={{ fontSize: 12, color: '#475569', fontWeight: 600, marginBottom: 4 }}>{c.title}</div>
                <div style={{ fontSize: 18, fontWeight: 700, color: 'white' }}>{c.value}</div>
              </div>
            ))}
          </div>
          <button className="btn-primary" onClick={handleGmailConnect} style={{ background: 'white', color: '#0f172a', fontSize: 16, padding: '16px 40px' }}
            onMouseOver={e => e.currentTarget.style.background = '#fde68a'}
            onMouseOut={e => e.currentTarget.style.background = 'white'}>
            Get My Referral Link →
          </button>
          <p style={{ fontSize: 13, color: '#374151', marginTop: 16 }}>Available to Pro subscribers only</p>
        </motion.div>
      </section>

      {/* FINAL CTA */}
      <section style={{ maxWidth: 1100, margin: '0 auto', padding: '80px 24px 96px', textAlign: 'center' }}>
        <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <h2 className="serif" style={{ fontSize: 'clamp(40px, 6vw, 68px)', fontWeight: 400, lineHeight: 1.1, letterSpacing: '-2px', color: '#0f172a', marginBottom: 20 }}>
            Stop drowning in emails.<br />
            <span className="gradient-text">Start living.</span>
          </h2>
          <p style={{ fontSize: 18, color: '#94a3b8', marginBottom: 40 }}>Join 50,000+ users who reclaimed their inbox in minutes.</p>
          <button className="btn-primary" onClick={handleGmailConnect} style={{ fontSize: 18, padding: '18px 48px' }}>
            <Mail size={20} />
            Clean My Inbox Now — Free
            <ArrowRight size={18} />
          </button>
          <div style={{ display: 'flex', justifyContent: 'center', gap: 24, marginTop: 24, flexWrap: 'wrap', fontSize: 13, color: '#94a3b8', fontWeight: 500 }}>
            {["No credit card required", "14-day Premium trial", "30% off early bird"].map((t, i) => (
              <span key={i} style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                <CheckCircle size={13} color="#22c55e" />{t}
              </span>
            ))}
          </div>
        </motion.div>
      </section>

{/* FOOTER */}
<footer style={{ borderTop: '1px solid #f1f5f9', padding: '40px 24px' }}>
  <div style={{ maxWidth: 1100, margin: '0 auto', display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 20 }}>
    
    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
      <div style={{ width: 28, height: 28, borderRadius: 7, background: '#111827', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <Mail size={14} color="white" />
      </div>
      <span style={{ fontWeight: 700, fontSize: 15, color: '#0f172a' }}>Zentrox</span>
    </div>

    <div style={{ display: 'flex', gap: 24 }}>
      <a href="/privacy"
        onMouseEnter={e => e.target.style.color = '#0f172a'}
        onMouseLeave={e => e.target.style.color = '#94a3b8'}
        style={{ fontSize: 14, color: '#94a3b8', textDecoration: 'none', fontWeight: 500, transition: 'color 0.15s ease' }}>
        Privacy Policy
      </a>
      <a href="/terms"
        onMouseEnter={e => e.target.style.color = '#0f172a'}
        onMouseLeave={e => e.target.style.color = '#94a3b8'}
        style={{ fontSize: 14, color: '#94a3b8', textDecoration: 'none', fontWeight: 500, transition: 'color 0.15s ease' }}>
        Terms of Service
      </a>
      <a href="/contact"
        onMouseEnter={e => e.target.style.color = '#0f172a'}
        onMouseLeave={e => e.target.style.color = '#94a3b8'}
        style={{ fontSize: 14, color: '#94a3b8', textDecoration: 'none', fontWeight: 500, transition: 'color 0.15s ease' }}>
        Contact
      </a>
    </div>

    <p style={{ fontSize: 13, color: '#cbd5e1' }}>
      © 2026 Zentrox. All rights reserved.
    </p>

  </div>
</footer>

      {/* FLOATING CTA */}
      <motion.div initial={{ y: 80, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 1.2 }}
        style={{ position: 'fixed', bottom: 28, right: 28, zIndex: 100 }}>
        <button className="btn-primary" onClick={handleGmailConnect}
          style={{ boxShadow: '0 8px 32px rgba(0,0,0,0.15)', fontSize: 14, padding: '12px 24px' }}>
          <Sparkles size={15} /> Get Started Free
        </button>
      </motion.div>
    </div>
  );
}