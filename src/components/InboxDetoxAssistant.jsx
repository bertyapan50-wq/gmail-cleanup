import React, { useState, useEffect, useCallback } from 'react';
import {
  Zap, Eye, Loader2,
  Mail, Pencil, X, Save, RefreshCw,
  Clock, Filter, Plus, Trash2, Archive,
  Tag, Star, Bell, CheckCircle, XCircle,
  Play, AlertCircle, SlidersHorizontal
} from 'lucide-react';

const API_URL = process.env.REACT_APP_API_URL;

// ─────────────────────────────────────────
// CONSTANTS
// ─────────────────────────────────────────
const ACTION_TYPES = [
  { value: 'archive', label: 'Archive', icon: Archive, color: '#3b82f6' },
  { value: 'delete', label: 'Delete', icon: Trash2, color: '#ef4444' },
  { value: 'label', label: 'Add Label', icon: Tag, color: '#8b5cf6' },
  { value: 'star', label: 'Star', icon: Star, color: '#f59e0b' },
  { value: 'notify', label: 'Notify Me', icon: Bell, color: '#10b981' },
];

const DEFAULT_RULES = [
  { id: 1, enabled: true, name: 'Newsletters', prompt: 'Regular newsletter and digest emails from publications', action: 'archive', label: '' },
  { id: 2, enabled: true, name: 'Marketing', prompt: 'Promotional emails about products, sales, and discounts', action: 'archive', label: '' },
  { id: 3, enabled: true, name: 'Receipts', prompt: 'Purchase confirmations, payment receipts, and invoices', action: 'label', label: 'Receipt' },
  { id: 4, enabled: false, name: 'Social Alerts', prompt: 'Notifications from social media platforms', action: 'archive', label: '' },
  { id: 5, enabled: true, name: 'Job Alerts', prompt: 'Job recommendations and career-related emails', action: 'label', label: 'Jobs' },
];

// ─────────────────────────────────────────
// TABS
// ─────────────────────────────────────────
const TABS = [
  { id: 'auto-actions', label: 'Auto Actions', icon: Zap },
  { id: 'preview', label: 'Preview', icon: Eye },
  { id: 'activity', label: 'Activity Log', icon: Clock },
  { id: 'settings', label: 'AI Settings', icon: SlidersHorizontal },
];

// ─────────────────────────────────────────
// RULE CARD
// ─────────────────────────────────────────
const RuleCard = ({ rule, onToggle, onEdit, onDelete }) => {
  const actionDef = ACTION_TYPES.find(a => a.value === rule.action);
  const Icon = actionDef?.icon || Archive;

  return (
    <div style={{
      display: 'flex', alignItems: 'center', gap: 14,
      padding: '14px 18px', background: 'white',
      border: '1px solid #f1f5f9', borderRadius: 12,
      transition: 'all 0.15s', opacity: rule.enabled ? 1 : 0.5,
      boxShadow: '0 1px 3px rgba(0,0,0,0.04)'
    }}
      onMouseOver={e => e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.08)'}
      onMouseOut={e => e.currentTarget.style.boxShadow = '0 1px 3px rgba(0,0,0,0.04)'}
    >
      {/* Toggle */}
      <div
        onClick={() => onToggle(rule._id)}
        style={{
          width: 36, height: 20, borderRadius: 10, cursor: 'pointer',
          background: rule.enabled ? '#6366f1' : '#e2e8f0',
          position: 'relative', transition: 'background 0.2s', flexShrink: 0
        }}
      >
        <div style={{
          width: 16, height: 16, borderRadius: '50%', background: 'white',
          position: 'absolute', top: 2,
          left: rule.enabled ? 18 : 2,
          transition: 'left 0.2s',
          boxShadow: '0 1px 3px rgba(0,0,0,0.2)'
        }} />
      </div>

      {/* Name + Prompt */}
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontSize: 13, fontWeight: 600, color: '#111827', marginBottom: 2 }}>
          {rule.name}
        </div>
        <div style={{ fontSize: 12, color: '#94a3b8', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
          {rule.prompt}
        </div>
      </div>

      {/* Action badge */}
      <div style={{
        display: 'flex', alignItems: 'center', gap: 5,
        padding: '4px 10px', borderRadius: 8,
        background: (actionDef?.color || '#6366f1') + '12',
        color: actionDef?.color || '#6366f1',
        fontSize: 12, fontWeight: 600, flexShrink: 0
      }}>
        <Icon size={12} />
        {actionDef?.label || rule.action}
        {rule.label && <span style={{ color: '#94a3b8', fontWeight: 400 }}> "{rule.label}"</span>}
      </div>

      {/* Actions */}
      <div style={{ display: 'flex', gap: 4, flexShrink: 0 }}>
        <button onClick={() => onEdit(rule)} style={{
          padding: '5px 8px', borderRadius: 7, border: '1px solid #e2e8f0',
          background: 'white', cursor: 'pointer', color: '#64748b',
          fontSize: 12, display: 'flex', alignItems: 'center', gap: 4
        }}>
          <Pencil size={12} /> Edit
        </button>
        <button onClick={() => onDelete(rule._id)} style={{
          padding: '5px 8px', borderRadius: 7, border: '1px solid #fee2e2',
          background: '#fff5f5', cursor: 'pointer', color: '#ef4444',
          fontSize: 12, display: 'flex', alignItems: 'center'
        }}>
          <Trash2 size={12} />
        </button>
      </div>
    </div>
  );
};

// ─────────────────────────────────────────
// RULE EDITOR MODAL
// ─────────────────────────────────────────
const RuleEditor = ({ rule, onSave, onClose }) => {
  const [form, setForm] = useState(rule || {
    name: '', prompt: '', action: 'archive', label: '', enabled: true
  });

  return (
    <div style={{
      position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.4)',
      zIndex: 100, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20
    }}>
      <div style={{
        background: 'white', borderRadius: 16, padding: 28,
        width: '100%', maxWidth: 480, boxShadow: '0 24px 48px rgba(0,0,0,0.15)'
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
          <h3 style={{ fontSize: 16, fontWeight: 700, color: '#111827', margin: 0 }}>
            {rule?._id ? 'Edit Rule' : 'New Auto Action'}
          </h3>
          <button onClick={onClose} style={{ border: 'none', background: 'none', cursor: 'pointer', color: '#94a3b8' }}>
            <X size={18} />
          </button>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {/* Name */}
          <div>
            <label style={{ fontSize: 12, fontWeight: 600, color: '#374151', display: 'block', marginBottom: 6 }}>
              Rule Name
            </label>
            <input
              value={form.name}
              onChange={e => setForm({ ...form, name: e.target.value })}
              placeholder="e.g. Newsletters, Job Alerts"
              style={{
                width: '100%', padding: '9px 12px', borderRadius: 8,
                border: '1px solid #e2e8f0', fontSize: 13, outline: 'none',
                fontFamily: 'inherit', boxSizing: 'border-box'
              }}
            />
          </div>

          {/* Prompt */}
          <div>
            <label style={{ fontSize: 12, fontWeight: 600, color: '#374151', display: 'block', marginBottom: 6 }}>
              Description <span style={{ color: '#94a3b8', fontWeight: 400 }}>(AI uses this to match emails)</span>
            </label>
            <textarea
              value={form.prompt}
              onChange={e => setForm({ ...form, prompt: e.target.value })}
              placeholder="Describe what emails this rule should match..."
              rows={3}
              style={{
                width: '100%', padding: '9px 12px', borderRadius: 8,
                border: '1px solid #e2e8f0', fontSize: 13, outline: 'none',
                fontFamily: 'inherit', resize: 'none', boxSizing: 'border-box'
              }}
            />
          </div>

          {/* Action */}
          <div>
            <label style={{ fontSize: 12, fontWeight: 600, color: '#374151', display: 'block', marginBottom: 8 }}>
              Action
            </label>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              {ACTION_TYPES.map(a => {
                const Icon = a.icon;
                const selected = form.action === a.value;
                return (
                  <button
                    key={a.value}
                    onClick={() => setForm({ ...form, action: a.value })}
                    style={{
                      display: 'flex', alignItems: 'center', gap: 6,
                      padding: '7px 12px', borderRadius: 8, cursor: 'pointer',
                      border: `1.5px solid ${selected ? a.color : '#e2e8f0'}`,
                      background: selected ? a.color + '12' : 'white',
                      color: selected ? a.color : '#64748b',
                      fontSize: 12, fontWeight: 600
                    }}
                  >
                    <Icon size={13} />{a.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Label (if action is label) */}
          {form.action === 'label' && (
            <div>
              <label style={{ fontSize: 12, fontWeight: 600, color: '#374151', display: 'block', marginBottom: 6 }}>
                Label Name
              </label>
              <input
                value={form.label}
                onChange={e => setForm({ ...form, label: e.target.value })}
                placeholder="e.g. Receipt, Important, Work"
                style={{
                  width: '100%', padding: '9px 12px', borderRadius: 8,
                  border: '1px solid #e2e8f0', fontSize: 13, outline: 'none',
                  fontFamily: 'inherit', boxSizing: 'border-box'
                }}
              />
            </div>
          )}
        </div>

        <div style={{ display: 'flex', gap: 10, marginTop: 24 }}>
          <button onClick={onClose} style={{
            flex: 1, padding: '10px 0', borderRadius: 9, border: '1px solid #e2e8f0',
            background: 'white', color: '#374151', fontWeight: 600, fontSize: 13, cursor: 'pointer'
          }}>
            Cancel
          </button>
          <button
            onClick={() => onSave(form)}
            disabled={!form.name || !form.prompt}
            style={{
              flex: 2, padding: '10px 0', borderRadius: 9, border: 'none',
              background: (!form.name || !form.prompt) ? '#e2e8f0' : 'linear-gradient(135deg, #6366f1, #8b5cf6)',
              color: (!form.name || !form.prompt) ? '#94a3b8' : 'white',
              fontWeight: 600, fontSize: 13, cursor: (!form.name || !form.prompt) ? 'not-allowed' : 'pointer'
            }}
          >
            <Save size={13} style={{ marginRight: 6, verticalAlign: 'middle' }} />
            Save Rule
          </button>
        </div>
      </div>
    </div>
  );
};

// ─────────────────────────────────────────
// TAB: AUTO ACTIONS
// ─────────────────────────────────────────
const AutoActionsTab = ({ rules, setRules }) => {
  const [showEditor, setShowEditor] = useState(false);
  const [editingRule, setEditingRule] = useState(null);
  const [loading, setLoading] = useState(true);

  // ✅ Load rules from backend on mount
  useEffect(() => {
    fetch(`${API_URL}/api/rules`, { credentials: 'include' })
      .then(r => r.json())
      .then(data => { if (data.success) setRules(data.rules); })
      .finally(() => setLoading(false));
  }, []);

  const handleToggle = async (id) => {
    const rule = rules.find(r => r._id === id);
    const res = await fetch(`${API_URL}/api/rules/${id}`, {
      method: 'PUT', credentials: 'include',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ enabled: !rule.enabled })
    });
    const data = await res.json();
    if (data.success) setRules(prev => prev.map(r => r._id === id ? data.rule : r));
  };

  const handleSave = async (form) => {
    const isEdit = !!form._id;
    const res = await fetch(
      isEdit ? `${API_URL}/api/rules/${form._id}` : `${API_URL}/api/rules`,
      {
        method: isEdit ? 'PUT' : 'POST',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      }
    );
    const data = await res.json();
    if (data.success) {
      setRules(prev => isEdit
        ? prev.map(r => r._id === form._id ? data.rule : r)
        : [...prev, data.rule]
      );
    }
    setShowEditor(false);
    setEditingRule(null);
  };

  const handleDelete = async (id) => {
    await fetch(`${API_URL}/api/rules/${id}`, {
      method: 'DELETE', credentials: 'include'
    });
    setRules(prev => prev.filter(r => r._id !== id));
  };

  const handleEdit = (rule) => {
    setEditingRule(rule);
    setShowEditor(true);
  };

  // ✅ Run rules against inbox
  const handleRunNow = async () => {
    const res = await fetch(`${API_URL}/api/rules/run`, {
      method: 'POST', credentials: 'include'
    });
    const data = await res.json();
    alert(`✅ Done! ${data.processed} emails processed.`);
  };

  const enabledCount = rules.filter(r => r.enabled).length;

  if (loading) return (
    <div style={{ textAlign: 'center', padding: '48px 0', color: '#94a3b8' }}>
      <Loader2 size={24} style={{ animation: 'spin 1s linear infinite', margin: '0 auto', display: 'block' }} />
      <p style={{ marginTop: 12, fontSize: 13 }}>Loading rules...</p>
    </div>
  );

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
        <p style={{ fontSize: 13, color: '#64748b', margin: 0 }}>
          {enabledCount} of {rules.length} rules active
        </p>
        <div style={{ display: 'flex', gap: 8 }}>
          {rules.length > 0 && (
            <button onClick={handleRunNow} style={{
              display: 'flex', alignItems: 'center', gap: 6,
              padding: '9px 16px', borderRadius: 9, border: '1px solid #6366f1',
              background: 'white', color: '#6366f1',
              fontWeight: 600, fontSize: 13, cursor: 'pointer'
            }}>
              <Play size={14} /> Run Now
            </button>
          )}
          <button onClick={() => { setEditingRule(null); setShowEditor(true); }} style={{
            display: 'flex', alignItems: 'center', gap: 6,
            padding: '9px 16px', borderRadius: 9, border: 'none',
            background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
            color: 'white', fontWeight: 600, fontSize: 13, cursor: 'pointer',
            boxShadow: '0 4px 12px #6366f130'
          }}>
            <Plus size={14} /> Add Rule
          </button>
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        {rules.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '48px 0', color: '#94a3b8' }}>
            <Zap size={32} style={{ margin: '0 auto 12px', display: 'block', opacity: 0.3 }} />
            <p style={{ fontSize: 14, margin: 0 }}>No rules yet. Add your first auto action!</p>
          </div>
        ) : (
          rules.map(rule => (
            <RuleCard
              key={rule._id}
              rule={rule}
              onToggle={handleToggle}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
          ))
        )}
      </div>

      {showEditor && (
        <RuleEditor
          rule={editingRule}
          onSave={handleSave}
          onClose={() => { setShowEditor(false); setEditingRule(null); }}
        />
      )}
    </div>
  );
};
// ─────────────────────────────────────────
// TAB: PREVIEW
// ─────────────────────────────────────────
const PreviewTab = ({ rules, emails }) => {
  const [results, setResults] = useState([]);
  const [isTesting, setIsTesting] = useState(false);
  const [tested, setTested] = useState(false);
  const [filter, setFilter] = useState('all');

  const runTest = async () => {
    setIsTesting(true);
    setTested(false);

    // Simulate AI matching emails to rules
    await new Promise(r => setTimeout(r, 1200));

    const matched = emails.slice(0, 30).map(email => {
      const from = (email.from || '').toLowerCase();
      const subject = (email.subject || '').toLowerCase();

      // Match against enabled rules
      let matchedRule = null;
      for (const rule of rules.filter(r => r.enabled)) {
        const keywords = rule.prompt.toLowerCase().split(' ');
        const matches = keywords.filter(k => k.length > 3 && (from.includes(k) || subject.includes(k)));
        if (matches.length >= 1) {
          matchedRule = rule;
          break;
        }
      }

      return {
        ...email,
        matchedRule,
        matched: !!matchedRule
      };
    });

    setResults(matched);
    setIsTesting(false);
    setTested(true);
  };

  const filtered = filter === 'all' ? results : filter === 'matched'
    ? results.filter(r => r.matched)
    : results.filter(r => !r.matched);

  const matchedCount = results.filter(r => r.matched).length;

  return (
    <div>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
        <p style={{ fontSize: 13, color: '#64748b', margin: 0 }}>
          Test your rules against recent emails before applying ({emails.length} emails available)
        </p>
        <button
          onClick={runTest}
          disabled={isTesting || rules.filter(r => r.enabled).length === 0 || emails.length === 0}
          style={{
            display: 'flex', alignItems: 'center', gap: 6,
            padding: '9px 16px', borderRadius: 9, border: 'none',
            background: isTesting ? '#e2e8f0' : 'linear-gradient(135deg, #6366f1, #8b5cf6)',
            color: isTesting ? '#94a3b8' : 'white',
            fontWeight: 600, fontSize: 13,
            cursor: isTesting ? 'not-allowed' : 'pointer',
            boxShadow: isTesting ? 'none' : '0 4px 12px #6366f130'
          }}
        >
          {isTesting
            ? <><Loader2 size={14} style={{ animation: 'spin 1s linear infinite' }} /> Testing...</>
            : <><Play size={14} /> Run Test</>
          }
        </button>
      </div>

      {/* Stats */}
      {tested && (
        <div style={{ display: 'flex', gap: 10, marginBottom: 16 }}>
          {[
            { label: 'Emails Tested', value: results.length, color: '#6366f1' },
            { label: 'Matched', value: matchedCount, color: '#10b981' },
            { label: 'No Match', value: results.length - matchedCount, color: '#94a3b8' },
          ].map((s, i) => (
            <div key={i} style={{
              flex: 1, padding: '12px 16px', borderRadius: 10,
              background: s.color + '08', border: `1px solid ${s.color}20`,
              textAlign: 'center'
            }}>
              <div style={{ fontSize: 22, fontWeight: 700, color: s.color }}>{s.value}</div>
              <div style={{ fontSize: 11, color: '#94a3b8', marginTop: 2 }}>{s.label}</div>
            </div>
          ))}
        </div>
      )}

      {/* Filter */}
      {tested && (
        <div style={{ display: 'flex', gap: 6, marginBottom: 14 }}>
          {['all', 'matched', 'unmatched'].map(f => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              style={{
                padding: '5px 12px', borderRadius: 7, border: '1px solid',
                borderColor: filter === f ? '#6366f1' : '#e2e8f0',
                background: filter === f ? '#6366f110' : 'white',
                color: filter === f ? '#6366f1' : '#64748b',
                fontSize: 12, fontWeight: 600, cursor: 'pointer', textTransform: 'capitalize'
              }}
            >
              {f}
            </button>
          ))}
        </div>
      )}

      {/* Results */}
      {!tested ? (
        <div style={{ textAlign: 'center', padding: '48px 0', color: '#94a3b8' }}>
          <Eye size={32} style={{ margin: '0 auto 12px', display: 'block', opacity: 0.3 }} />
          <p style={{ fontSize: 14, margin: 0 }}>Click "Run Test" to preview how your rules perform</p>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6, maxHeight: 400, overflowY: 'auto' }}>
          {filtered.map((email, i) => {
            const actionDef = email.matchedRule ? ACTION_TYPES.find(a => a.value === email.matchedRule.action) : null;
            return (
              <div key={i} style={{
                display: 'flex', alignItems: 'center', gap: 12,
                padding: '10px 14px', borderRadius: 10,
                background: email.matched ? '#f0fdf4' : '#f8fafc',
                border: `1px solid ${email.matched ? '#bbf7d0' : '#f1f5f9'}`
              }}>
                <div style={{ flexShrink: 0 }}>
                  {email.matched
                    ? <CheckCircle size={16} color="#10b981" />
                    : <XCircle size={16} color="#cbd5e1" />
                  }
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 12, fontWeight: 600, color: '#111827', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                    {email.from}
                  </div>
                  <div style={{ fontSize: 11, color: '#94a3b8', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                    {email.subject}
                  </div>
                </div>
                {email.matchedRule && actionDef && (
                  <div style={{
                    display: 'flex', alignItems: 'center', gap: 4,
                    padding: '3px 8px', borderRadius: 6,
                    background: actionDef.color + '15',
                    color: actionDef.color, fontSize: 11, fontWeight: 600, flexShrink: 0
                  }}>
                    {email.matchedRule.name}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

// ─────────────────────────────────────────
// TAB: ACTIVITY LOG
// ─────────────────────────────────────────
const ActivityLogTab = () => {
  const [logs, setLogs] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchLogs();
  }, []);

  const fetchLogs = async () => {
    setIsLoading(true);
    try {
      const res = await fetch(`${API_URL}/api/activity`, { credentials: 'include' });
      const data = await res.json();
      if (data.success) {
        setLogs(data.activities || []);
      }
    } catch (err) {
      console.error('Failed to load activity log:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const getActionColor = (action) => {
    if (action?.includes('delete')) return '#ef4444';
    if (action?.includes('archive')) return '#3b82f6';
    if (action?.includes('label')) return '#8b5cf6';
    return '#6366f1';
  };

  const getActionIcon = (action) => {
    if (action?.includes('delete')) return Trash2;
    if (action?.includes('archive')) return Archive;
    if (action?.includes('label')) return Tag;
    return Zap;
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
        <p style={{ fontSize: 13, color: '#64748b', margin: 0 }}>
          All AI actions performed on your inbox
        </p>
        <button onClick={fetchLogs} style={{
          display: 'flex', alignItems: 'center', gap: 5,
          padding: '7px 12px', borderRadius: 8, border: '1px solid #e2e8f0',
          background: 'white', color: '#64748b', fontSize: 12, cursor: 'pointer', fontWeight: 600
        }}>
          <RefreshCw size={12} /> Refresh
        </button>
      </div>

      {isLoading ? (
        <div style={{ textAlign: 'center', padding: '48px 0' }}>
          <Loader2 size={24} style={{ animation: 'spin 1s linear infinite', color: '#6366f1', margin: '0 auto', display: 'block' }} />
          <p style={{ fontSize: 13, color: '#94a3b8', marginTop: 12 }}>Loading activity...</p>
        </div>
      ) : logs.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '48px 0', color: '#94a3b8' }}>
          <Clock size={32} style={{ margin: '0 auto 12px', display: 'block', opacity: 0.3 }} />
          <p style={{ fontSize: 14, margin: 0 }}>No activity yet. Actions will appear here.</p>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6, maxHeight: 450, overflowY: 'auto' }}>
          {logs.map((log, i) => {
            const color = getActionColor(log.action);
            const Icon = getActionIcon(log.action);
            return (
              <div key={i} style={{
                display: 'flex', alignItems: 'center', gap: 12,
                padding: '12px 14px', borderRadius: 10,
                background: 'white', border: '1px solid #f1f5f9',
                boxShadow: '0 1px 3px rgba(0,0,0,0.04)'
              }}>
                <div style={{
                  width: 32, height: 32, borderRadius: 8, flexShrink: 0,
                  background: color + '12', display: 'flex', alignItems: 'center', justifyContent: 'center'
                }}>
                  <Icon size={14} color={color} />
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 13, fontWeight: 600, color: '#111827' }}>
                    {log.description || log.action}
                  </div>
                  {log.details?.count && (
                    <div style={{ fontSize: 11, color: '#94a3b8' }}>
                      {log.details.count} email{log.details.count !== 1 ? 's' : ''} affected
                    </div>
                  )}
                </div>
                <div style={{ fontSize: 11, color: '#cbd5e1', flexShrink: 0 }}>
                  {(log.timestamp || log.createdAt) ? new Date(log.timestamp || log.createdAt).toLocaleDateString('en-US', {
  month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit'
}) : ''}
                </div>
                <div style={{
                  padding: '3px 8px', borderRadius: 6,
                  background: log.status === 'success' ? '#f0fdf4' : '#fff5f5',
                  color: log.status === 'success' ? '#10b981' : '#ef4444',
                  fontSize: 11, fontWeight: 600, flexShrink: 0
                }}>
                  {log.status || 'success'}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

// ─────────────────────────────────────────
// TAB: AI SETTINGS
// ─────────────────────────────────────────
// ─────────────────────────────────────────
// TAB: AI SETTINGS
// ─────────────────────────────────────────
const SETTINGS_KEY = 'inboxdetox_ai_settings';

const AISettingsTab = ({ settings, setSettings }) => {
  const [saved, setSaved] = useState(false);
  const [loading, setLoading] = useState(false);



  const handleSave = async () => {
    // 1. Always save to localStorage immediately
    const toSave = {
      autoDraft:         settings.autoDraft,
      followUpReminders: settings.followUpReminders,
      dailyDigest:       settings.dailyDigest,
      autoProcess:       settings.autoProcess,
      writingStyle:      settings.writingStyle,
      instructions:      settings.instructions,
    };
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(toSave));

    // 2. Also try to sync to backend
    try {
      await fetch(`${API_URL}/api/settings/preferences`, {
        method: 'PUT',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ preferences: toSave })
      });
    } catch (_) {}

    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  // Toggle helper — also auto-saves to localStorage on every change
  const handleToggle = (key) => {
    setSettings(prev => {
      const next = { ...prev, [key]: !prev[key] };
      localStorage.setItem(SETTINGS_KEY, JSON.stringify({
        autoDraft:         next.autoDraft,
        followUpReminders: next.followUpReminders,
        dailyDigest:       next.dailyDigest,
        autoProcess:       next.autoProcess,
        writingStyle:      next.writingStyle,
        instructions:      next.instructions,
      }));
      return next;
    });
  };

  if (loading) return (
    <div style={{ textAlign: 'center', padding: '48px 0', color: '#94a3b8' }}>
      <Loader2 size={24} style={{ animation: 'spin 1s linear infinite', margin: '0 auto', display: 'block' }} />
      <p style={{ marginTop: 12, fontSize: 13 }}>Loading settings...</p>
    </div>
  );

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      {[
        { key: 'autoDraft',         label: 'Auto Draft Replies',       desc: 'AI drafts replies for emails that need a response' },
        { key: 'followUpReminders', label: 'Follow-up Reminders',      desc: "Get notified when you haven't heard back" },
        { key: 'dailyDigest',       label: 'Daily Digest',             desc: 'Get a daily summary of important emails at 9AM' },
        { key: 'autoProcess',       label: 'Auto Process Incoming',    desc: 'Apply rules automatically to new emails' },
      ].map(item => (
        <div key={item.key} style={{
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          padding: '14px 16px', background: 'white', borderRadius: 10,
          border: '1px solid #f1f5f9', boxShadow: '0 1px 3px rgba(0,0,0,0.04)'
        }}>
          <div>
            <div style={{ fontSize: 13, fontWeight: 600, color: '#111827' }}>{item.label}</div>
            <div style={{ fontSize: 12, color: '#94a3b8', marginTop: 2 }}>{item.desc}</div>
          </div>
          <div
            onClick={() => handleToggle(item.key)}
            style={{
              width: 40, height: 22, borderRadius: 11, cursor: 'pointer',
              background: settings[item.key] ? '#6366f1' : '#e2e8f0',
              position: 'relative', transition: 'background 0.2s', flexShrink: 0
            }}
          >
            <div style={{
              width: 18, height: 18, borderRadius: '50%', background: 'white',
              position: 'absolute', top: 2,
              left: settings[item.key] ? 20 : 2,
              transition: 'left 0.2s', boxShadow: '0 1px 3px rgba(0,0,0,0.2)'
            }} />
          </div>
        </div>
      ))}

      <div style={{ padding: '16px', background: 'white', borderRadius: 10, border: '1px solid #f1f5f9' }}>
        <div style={{ fontSize: 13, fontWeight: 600, color: '#111827', marginBottom: 4 }}>AI Writing Style</div>
        <div style={{ fontSize: 12, color: '#94a3b8', marginBottom: 12 }}>How should the AI write on your behalf?</div>
        <div style={{ display: 'flex', gap: 8 }}>
          {['Professional', 'Friendly', 'Concise', 'Casual'].map(style => (
            <button key={style} onClick={() => {
              setSettings(prev => {
                const next = { ...prev, writingStyle: style };
                localStorage.setItem(SETTINGS_KEY, JSON.stringify({
                  autoDraft: next.autoDraft, followUpReminders: next.followUpReminders,
                  dailyDigest: next.dailyDigest, autoProcess: next.autoProcess,
                  writingStyle: next.writingStyle, instructions: next.instructions,
                }));
                return next;
              });
            }}
              style={{
                padding: '7px 14px', borderRadius: 8, cursor: 'pointer',
                border: `1.5px solid ${settings.writingStyle === style ? '#6366f1' : '#e2e8f0'}`,
                background: settings.writingStyle === style ? '#6366f110' : 'white',
                color: settings.writingStyle === style ? '#6366f1' : '#64748b',
                fontSize: 12, fontWeight: 600
              }}
            >{style}</button>
          ))}
        </div>
      </div>

      <div style={{ padding: '16px', background: 'white', borderRadius: 10, border: '1px solid #f1f5f9' }}>
        <div style={{ fontSize: 13, fontWeight: 600, color: '#111827', marginBottom: 4 }}>Personal Instructions</div>
        <div style={{ fontSize: 12, color: '#94a3b8', marginBottom: 10 }}>Tell the AI about you and how to handle your emails</div>
        <textarea
          value={settings.instructions || ''}
          onChange={e => setSettings(prev => ({ ...prev, instructions: e.target.value }))}
          placeholder="e.g. I'm a developer. Always prioritize emails from clients and recruiters."
          rows={4}
          style={{
            width: '100%', padding: '10px 12px', borderRadius: 8,
            border: '1px solid #e2e8f0', fontSize: 13, outline: 'none',
            fontFamily: 'inherit', resize: 'none', boxSizing: 'border-box',
            color: '#111827', lineHeight: 1.5
          }}
        />
      </div>

      <button onClick={handleSave} style={{
        padding: '11px 0', borderRadius: 10, border: 'none',
        background: saved ? '#10b981' : 'linear-gradient(135deg, #6366f1, #8b5cf6)',
        color: 'white', fontWeight: 600, fontSize: 14, cursor: 'pointer',
        display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6,
        transition: 'background 0.2s'
      }}>
        {saved ? <><CheckCircle size={15} /> Saved!</> : <><Save size={15} /> Save Settings</>}
      </button>
    </div>
  );
};

// ─────────────────────────────────────────
// MAIN COMPONENT
// ─────────────────────────────────────────
const InboxDetoxAssistant = ({ user, emails = [] }) => {
  const [activeTab, setActiveTab] = useState('auto-actions');
  const [rules, setRules] = useState([]);
  const DEFAULT_SETTINGS = {
  autoDraft: false,
  followUpReminders: true,
  dailyDigest: false,
  autoProcess: false,
  writingStyle: 'Professional',
  instructions: ''
};

const [settings, setSettings] = useState(() => {
  try {
    const saved = localStorage.getItem('inboxdetox_ai_settings');
    if (saved) return { ...DEFAULT_SETTINGS, ...JSON.parse(saved) };
  } catch (_) {}
  return DEFAULT_SETTINGS;
});

  return (
    <div style={{
      background: '#f8fafc', minHeight: '100%',
      fontFamily: "'DM Sans', sans-serif"
    }}>
      <style>{`
        @keyframes spin { from{transform:rotate(0deg)} to{transform:rotate(360deg)} }
      `}</style>

      {/* Header */}
      <div style={{ marginBottom: 24 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 4 }}>
          <div style={{
            width: 36, height: 36, borderRadius: 10,
            background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
            display: 'flex', alignItems: 'center', justifyContent: 'center'
          }}>
            <Zap size={18} color="white" />
          </div>
          <div>
            <h1 style={{ fontSize: 20, fontWeight: 700, color: '#111827', margin: 0 }}>
              Zentrox Assistant
            </h1>
            <p style={{ fontSize: 12, color: '#94a3b8', margin: 0 }}>
              AI-powered email automation for {user?.name?.split(' ')[0] || 'you'}
            </p>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div style={{
        display: 'flex', gap: 2, marginBottom: 20,
        background: 'white', padding: 4, borderRadius: 12,
        border: '1px solid #f1f5f9', width: 'fit-content'
      }}>
        {TABS.map(tab => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              style={{
                display: 'flex', alignItems: 'center', gap: 6,
                padding: '8px 16px', borderRadius: 9, border: 'none',
                background: active ? 'linear-gradient(135deg, #6366f1, #8b5cf6)' : 'transparent',
                color: active ? 'white' : '#64748b',
                fontSize: 13, fontWeight: 600, cursor: 'pointer',
                transition: 'all 0.15s',
                boxShadow: active ? '0 4px 12px #6366f130' : 'none'
              }}
            >
              <Icon size={14} />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Tab content */}
      <div style={{
        background: '#f8fafc', borderRadius: 14,
        padding: '4px 0'
      }}>
        {activeTab === 'auto-actions' && (
          <AutoActionsTab rules={rules} setRules={setRules} settings={settings} />
        )}
        {activeTab === 'preview' && (
          <PreviewTab rules={rules} emails={emails} />
        )}
        {activeTab === 'activity' && (
          <ActivityLogTab />
        )}
        {activeTab === 'settings' && (
          <AISettingsTab settings={settings} setSettings={setSettings} />
        )}
      </div>
    </div>
  );
};

export default InboxDetoxAssistant;