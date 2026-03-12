import React, { useState } from 'react';
import { Send, Plus, X, Eye, CheckCircle, AlertCircle, Loader2, ArrowLeft, Zap, User, Mail } from 'lucide-react';
import api from '../../services/api';

const TONES = [
  { value: 'professional', label: 'Professional', emoji: '💼' },
  { value: 'friendly', label: 'Friendly', emoji: '😊' },
  { value: 'casual', label: 'Casual', emoji: '👋' },
  { value: 'brief', label: 'Brief', emoji: '⚡' },
  { value: 'detailed', label: 'Detailed', emoji: '📋' },
];

export default function SmartBroadcast() {
  const [step, setStep] = useState(1);
  const [recipients, setRecipients] = useState([{ email: '', name: '', context: '' }]);
  const [bulkInput, setBulkInput] = useState('');
  const [showBulk, setShowBulk] = useState(false);
  const [basePrompt, setBasePrompt] = useState('');
  const [subject, setSubject] = useState('');
  const [tone, setTone] = useState('professional');
  const [previews, setPreviews] = useState([]);
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [expandedPreview, setExpandedPreview] = useState(null);

  const addRecipient = () =>
    setRecipients(prev => [...prev, { email: '', name: '', context: '' }]);

  const removeRecipient = (idx) =>
    setRecipients(prev => prev.filter((_, i) => i !== idx));

  const updateRecipient = (idx, field, value) =>
    setRecipients(prev => prev.map((r, i) => i === idx ? { ...r, [field]: value } : r));

  const parseBulkInput = () => {
    const lines = bulkInput.trim().split('\n').filter(Boolean);
    const parsed = lines.map(line => {
      const parts = line.split(',').map(p => p.trim());
      return { email: parts[0] || '', name: parts[1] || '', context: parts[2] || '' };
    }).filter(r => r.email.includes('@'));
    if (parsed.length > 0) {
      setRecipients(parsed);
      setShowBulk(false);
      setBulkInput('');
    }
  };

  const validRecipients = recipients.filter(r => r.email.includes('@'));

  const handlePreview = async () => {
    if (!basePrompt.trim()) return setError('Please enter a message prompt.');
    if (validRecipients.length === 0) return setError('Please add at least one valid email.');
    setError('');
    setLoading(true);
    try {
      const data = await api.previewBroadcast({ recipients: validRecipients, basePrompt, tone });
      if (data.success) {
        setPreviews(data.previews);
        setStep(2);
      } else {
        setError(data.error || 'Preview failed. Please try again.');
      }
    } catch (err) {
      setError('Failed to generate preview. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleSend = async () => {
    setLoading(true);
    setError('');
    try {
      const data = await api.sendBroadcast({
        recipients: validRecipients,
        basePrompt,
        tone,
        subject: subject.trim() || undefined
      });
      if (data.success) {
        setResults(data);
        setStep(3);
      } else {
        setError(data.error || 'Broadcast failed.');
      }
    } catch (err) {
      setError('Send failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setStep(1);
    setRecipients([{ email: '', name: '', context: '' }]);
    setBasePrompt('');
    setSubject('');
    setTone('professional');
    setPreviews([]);
    setResults(null);
    setError('');
    setExpandedPreview(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/30 to-indigo-50/50 p-6">
      {/* Header */}
      <div className="mb-6 bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div className="flex items-center gap-3">
            <div className="bg-gradient-to-br from-indigo-500 to-purple-600 p-3 rounded-xl shadow-lg">
              <Zap className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-800">Smart Broadcast</h1>
              <p className="text-sm text-gray-500">Send personalized emails to many — powered by AI</p>
            </div>
          </div>

          {/* Step indicator */}
          <div className="flex items-center gap-2">
            {['Setup', 'Preview', 'Results'].map((label, i) => (
              <React.Fragment key={label}>
                <div className={`flex items-center gap-2 ${step === i + 1 ? 'opacity-100' : step > i + 1 ? 'opacity-70' : 'opacity-30'}`}>
                  <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold ${step > i + 1 ? 'bg-indigo-600 text-white' : step === i + 1 ? 'bg-indigo-600 text-white' : 'bg-gray-200 text-gray-600'}`}>
                    {step > i + 1 ? <CheckCircle className="w-4 h-4" /> : i + 1}
                  </div>
                  <span className="text-sm font-medium text-gray-600 hidden sm:block">{label}</span>
                </div>
                {i < 2 && <div className={`w-8 h-px ${step > i + 1 ? 'bg-indigo-400' : 'bg-gray-300'}`} />}
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>

      {/* ── STEP 1: Setup ── */}
      {step === 1 && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Recipients */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center gap-2 mb-4">
              <User className="w-4 h-4 text-indigo-500" />
              <h2 className="font-semibold text-gray-800">Recipients</h2>
              <span className="bg-indigo-100 text-indigo-700 text-xs font-bold px-2 py-0.5 rounded-full">{validRecipients.length}</span>
              <button
                onClick={() => setShowBulk(!showBulk)}
                className="ml-auto text-xs text-indigo-600 border border-indigo-200 rounded-lg px-3 py-1.5 hover:bg-indigo-50 transition-colors"
              >
                Bulk import
              </button>
            </div>

            {showBulk && (
              <div className="mb-4 p-4 bg-gray-50 rounded-xl border border-gray-200">
                <p className="text-xs text-gray-500 mb-2">
                  One per line: <code className="bg-gray-200 px-1 rounded text-indigo-700">email, name, context</code>
                </p>
                <textarea
                  className="w-full border border-gray-200 rounded-lg p-3 text-sm font-mono resize-none focus:outline-none focus:ring-2 focus:ring-indigo-300"
                  placeholder={'john@example.com, John, Potential client\njane@company.com, Jane, Follow-up'}
                  value={bulkInput}
                  onChange={e => setBulkInput(e.target.value)}
                  rows={4}
                />
                <div className="flex gap-2 mt-2 justify-end">
                  <button onClick={() => setShowBulk(false)} className="text-sm px-3 py-1.5 border border-gray-200 rounded-lg text-gray-600 hover:bg-gray-100">Cancel</button>
                  <button onClick={parseBulkInput} className="text-sm px-4 py-1.5 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 font-medium">Import</button>
                </div>
              </div>
            )}

            <div className="space-y-3 max-h-80 overflow-y-auto pr-1">
              {recipients.map((r, idx) => (
                <div key={idx} className="flex gap-2 items-start">
                  <span className="w-6 h-6 rounded-full bg-indigo-100 text-indigo-600 text-xs font-bold flex items-center justify-center mt-2 flex-shrink-0">{idx + 1}</span>
                  <div className="flex-1 space-y-1.5">
                    <input
                      className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300"
                      placeholder="Email address *"
                      type="email"
                      value={r.email}
                      onChange={e => updateRecipient(idx, 'email', e.target.value)}
                    />
                    <div className="flex gap-2">
                      <input
                        className="flex-1 border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300"
                        placeholder="Name (optional)"
                        value={r.name}
                        onChange={e => updateRecipient(idx, 'name', e.target.value)}
                      />
                      <input
                        className="flex-2 border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300 w-full"
                        placeholder="Context (optional)"
                        value={r.context}
                        onChange={e => updateRecipient(idx, 'context', e.target.value)}
                      />
                    </div>
                  </div>
                  {recipients.length > 1 && (
                    <button onClick={() => removeRecipient(idx)} className="mt-2 text-red-400 hover:text-red-600 transition-colors">
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>
              ))}
            </div>

            <button
              onClick={addRecipient}
              className="mt-4 w-full border-2 border-dashed border-indigo-200 text-indigo-500 rounded-xl py-2.5 text-sm font-medium hover:bg-indigo-50 transition-colors flex items-center justify-center gap-2"
            >
              <Plus className="w-4 h-4" /> Add recipient
            </button>
          </div>

          {/* Message */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center gap-2 mb-4">
              <Mail className="w-4 h-4 text-indigo-500" />
              <h2 className="font-semibold text-gray-800">Message</h2>
            </div>

            <label className="block text-xs font-medium text-gray-500 mb-1.5">What do you want to say?</label>
            <textarea
              className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300 resize-none"
              placeholder="e.g. 'Follow up after our meeting and propose a discovery call. Mention that I'm excited about their product roadmap.'"
              value={basePrompt}
              onChange={e => setBasePrompt(e.target.value)}
              rows={5}
            />

            <label className="block text-xs font-medium text-gray-500 mb-1.5 mt-4">
              Subject line <span className="text-gray-400 font-normal">(optional — AI will generate if blank)</span>
            </label>
            <input
              className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300"
              placeholder="e.g. Following up from our conversation"
              value={subject}
              onChange={e => setSubject(e.target.value)}
            />

            <label className="block text-xs font-medium text-gray-500 mb-2 mt-4">Tone</label>
            <div className="flex flex-wrap gap-2">
              {TONES.map(t => (
                <button
                  key={t.value}
                  onClick={() => setTone(t.value)}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm border transition-all ${
                    tone === t.value
                      ? 'bg-indigo-600 border-indigo-600 text-white font-medium'
                      : 'border-gray-200 text-gray-600 hover:bg-gray-50'
                  }`}
                >
                  <span>{t.emoji}</span>
                  <span>{t.label}</span>
                </button>
              ))}
            </div>

            {error && (
              <div className="mt-4 flex items-center gap-2 p-3 bg-red-50 border border-red-200 rounded-xl text-red-700 text-sm">
                <AlertCircle className="w-4 h-4 flex-shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <button
              onClick={handlePreview}
              disabled={loading}
              className="mt-5 w-full bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 disabled:opacity-60 text-white font-semibold py-3 rounded-xl transition-all shadow-lg hover:shadow-xl flex items-center justify-center gap-2"
            >
              {loading ? (
                <><Loader2 className="w-4 h-4 animate-spin" /> Personalizing {validRecipients.length} emails…</>
              ) : (
                <><Eye className="w-4 h-4" /> Preview personalized emails</>
              )}
            </button>
          </div>
        </div>
      )}

      {/* ── STEP 2: Preview ── */}
      {step === 2 && (
        <div className="space-y-4">
          <div className="flex items-center gap-3 flex-wrap">
            <button onClick={() => setStep(1)} className="flex items-center gap-2 text-sm text-gray-600 border border-gray-200 rounded-lg px-3 py-2 hover:bg-gray-50 transition-colors">
              <ArrowLeft className="w-4 h-4" /> Back to edit
            </button>
            <p className="text-sm text-gray-500">
              Preview for first {previews.length} of {validRecipients.length} recipients — all will be personalized before sending.
            </p>
          </div>

          <div className="space-y-3">
            {previews.map((p, idx) => (
              <div key={idx} className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
                <button
                  className="w-full flex items-center gap-3 p-4 hover:bg-gray-50 transition-colors"
                  onClick={() => setExpandedPreview(expandedPreview === idx ? null : idx)}
                >
                  <div className="w-9 h-9 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 text-white font-bold text-sm flex items-center justify-center flex-shrink-0">
                    {(p.name || p.email)[0].toUpperCase()}
                  </div>
                  <div className="text-left flex-1 min-w-0">
                    <p className="text-sm font-semibold text-gray-800">{p.name || p.email}</p>
                    <p className="text-xs text-gray-500">{p.email}</p>
                  </div>
                  <div className="text-left flex-1 min-w-0 hidden sm:block">
                    <span className="text-xs text-gray-400">Subject: </span>
                    <span className="text-sm text-gray-600">{p.subject}</span>
                  </div>
                  <span className="text-gray-400 text-xs">{expandedPreview === idx ? '▲' : '▼'}</span>
                </button>
                {expandedPreview === idx && (
                  <div className="px-4 pb-4 border-t border-gray-100 bg-gray-50">
                    <pre className="mt-3 text-sm text-gray-700 whitespace-pre-wrap font-sans leading-relaxed">{p.body}</pre>
                  </div>
                )}
              </div>
            ))}

            {validRecipients.length > previews.length && (
              <div className="text-center text-sm text-gray-400 py-3 border-2 border-dashed border-gray-200 rounded-xl">
                + {validRecipients.length - previews.length} more recipients will receive personalized versions
              </div>
            )}
          </div>

          {error && (
            <div className="flex items-center gap-2 p-3 bg-red-50 border border-red-200 rounded-xl text-red-700 text-sm">
              <AlertCircle className="w-4 h-4 flex-shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <div className="bg-white rounded-xl border border-gray-200 p-4 flex items-center justify-between flex-wrap gap-4">
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <Zap className="w-4 h-4 text-indigo-500" />
              <span>Sending to <strong>{validRecipients.length} recipients</strong> with <strong>{tone}</strong> tone</span>
            </div>
            <button
              onClick={handleSend}
              disabled={loading}
              className="bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 disabled:opacity-60 text-white font-semibold px-6 py-3 rounded-xl transition-all shadow-lg hover:shadow-xl flex items-center gap-2"
            >
              {loading ? (
                <><Loader2 className="w-4 h-4 animate-spin" /> Sending…</>
              ) : (
                <><Send className="w-4 h-4" /> Send to all {validRecipients.length} recipients</>
              )}
            </button>
          </div>
        </div>
      )}

      {/* ── STEP 3: Results ── */}
      {step === 3 && results && (
        <div className="max-w-2xl mx-auto space-y-6">
          {/* Stats */}
          <div className="grid grid-cols-3 gap-4">
            <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4 text-center">
              <div className="text-3xl font-extrabold text-emerald-700">{results.summary.sent}</div>
              <div className="text-sm text-emerald-600 mt-1">Sent successfully</div>
            </div>
            <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 text-center">
              <div className="text-3xl font-extrabold text-blue-700">{results.summary.total}</div>
              <div className="text-sm text-blue-600 mt-1">Total recipients</div>
            </div>
            <div className={`${results.summary.failed > 0 ? 'bg-red-50 border-red-200' : 'bg-gray-50 border-gray-200'} border rounded-xl p-4 text-center`}>
              <div className={`text-3xl font-extrabold ${results.summary.failed > 0 ? 'text-red-700' : 'text-gray-400'}`}>{results.summary.failed}</div>
              <div className={`text-sm mt-1 ${results.summary.failed > 0 ? 'text-red-600' : 'text-gray-400'}`}>Failed</div>
            </div>
          </div>

          {/* Success banner */}
          <div className="bg-gradient-to-r from-emerald-50 to-teal-50 border-2 border-emerald-200 rounded-2xl p-8 text-center">
            <div className="w-16 h-16 bg-gradient-to-br from-emerald-500 to-teal-500 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
              <CheckCircle className="w-8 h-8 text-white" />
            </div>
            <h2 className="text-xl font-bold text-gray-800 mb-2">Broadcast Complete! 🎉</h2>
            <p className="text-emerald-700">{results.summary.sent} personalized emails sent via your Gmail account.</p>
          </div>

          {/* Per-recipient results */}
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
            {results.results.map((r, idx) => (
              <div key={idx} className={`flex items-center gap-3 px-4 py-3 border-b border-gray-100 last:border-0 ${r.success ? 'bg-white' : 'bg-red-50'}`}>
                <div className="w-8 h-8 rounded-full bg-indigo-100 text-indigo-600 font-bold text-sm flex items-center justify-center flex-shrink-0">
                  {r.to[0].toUpperCase()}
                </div>
                <span className="flex-1 text-sm text-gray-700 truncate">{r.to}</span>
                {r.success
                  ? <span className="flex items-center gap-1 text-xs bg-emerald-100 text-emerald-700 px-2.5 py-1 rounded-full font-semibold"><CheckCircle className="w-3 h-3" /> Sent</span>
                  : <span className="flex items-center gap-1 text-xs bg-red-100 text-red-700 px-2.5 py-1 rounded-full font-semibold"><X className="w-3 h-3" /> Failed</span>
                }
              </div>
            ))}
          </div>

          <button
            onClick={handleReset}
            className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-semibold py-3 rounded-xl transition-all shadow-lg flex items-center justify-center gap-2"
          >
            <Plus className="w-4 h-4" /> New Broadcast
          </button>
        </div>
      )}
    </div>
  );
}