import React, { useState } from 'react';
import { Sparkles, Loader2, Copy, RefreshCw, X, Wand2, Send } from 'lucide-react';

export default function AIEmailComposer({ isOpen, onClose, onInsert }) {
  const [prompt, setPrompt] = useState('');
  const [tone, setTone] = useState('professional');
  const [context, setContext] = useState('');
  const [to, setTo] = useState('');
  const [loading, setLoading] = useState(false);
  const [sending, setSending] = useState(false);
  const [generatedEmail, setGeneratedEmail] = useState(null);
  const [error, setError] = useState(null);
  const [sendSuccess, setSendSuccess] = useState(false);

  const tones = [
    { value: 'professional', label: '💼 Professional', description: 'Formal business tone' },
    { value: 'casual', label: '😊 Casual', description: 'Friendly and relaxed' },
    { value: 'friendly', label: '🤝 Friendly', description: 'Warm and personal' },
    { value: 'brief', label: '⚡ Brief', description: 'Short and concise' },
    { value: 'detailed', label: '📝 Detailed', description: 'Comprehensive and thorough' }
  ];

  const quickPrompts = [
    'Write a professional email declining a meeting request',
    'Write a thank you email for a job interview',
    'Write a follow-up email after no response',
    'Write an email requesting deadline extension',
    'Write an apology email for missing a deadline',
    'Write an email introducing yourself to a new team'
  ];

  const handleGenerate = async () => {
    if (!prompt.trim()) { setError('Please enter a prompt'); return; }
    setLoading(true); setError(null); setGeneratedEmail(null); setSendSuccess(false);
    try {
      const response = await fetch(`${process.env.REACT_APP_API_URL}/api/ai-email/generate`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ prompt: prompt.trim(), tone, context: context.trim() || undefined })
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Failed to generate email');
      if (data.success) { setGeneratedEmail(data.email); }
      else { throw new Error(data.error || 'Failed to generate email'); }
    } catch (err) {
      console.error('AI Generation Error:', err);
      setError(err.message || 'Failed to generate email. Please try again.');
    } finally { setLoading(false); }
  };

  const handleSend = async () => {
    if (!generatedEmail) return;
    if (!to.trim()) { setError('Please enter recipient email address'); return; }
    setSending(true); setError(null);
    try {
      const response = await fetch(`${process.env.REACT_APP_API_URL}/api/email/send`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ to: to.trim(), subject: generatedEmail.subject, body: generatedEmail.body })
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Failed to send email');
      if (data.success) {
        setSendSuccess(true);
        setTimeout(() => { handleReset(); setPrompt(''); setContext(''); setTone('professional'); onClose(); }, 2000);
      } else { throw new Error(data.error || 'Failed to send email'); }
    } catch (err) {
      console.error('Send Error:', err);
      setError(err.message || 'Failed to send email. Please try again.');
    } finally { setSending(false); }
  };

  const handleCopy = () => {
    if (generatedEmail) {
      navigator.clipboard.writeText(`Subject: ${generatedEmail.subject}\n\n${generatedEmail.body}`);
      alert('✅ Email copied to clipboard!');
    }
  };

  const handleReset = () => { setGeneratedEmail(null); setError(null); setSendSuccess(false); setTo(''); };

  const handleClose = () => { handleReset(); setPrompt(''); setContext(''); setTone('professional'); onClose(); };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
      <div className="bg-white w-full max-w-5xl h-[90vh] rounded-2xl shadow-2xl flex flex-col overflow-hidden">

        {/* ── Header (unchanged) ── */}
        <div className="bg-gradient-to-r from-indigo-600 to-purple-600 px-6 py-4 flex items-center justify-between flex-shrink-0">
          <div className="flex items-center gap-3">
            <div className="bg-white/20 p-2 rounded-lg backdrop-blur-sm">
              <Sparkles className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-white">AI Email Composer</h2>
              <p className="text-sm text-white/80">Let AI write your email in seconds</p>
            </div>
          </div>
          <button onClick={handleClose} className="text-white/80 hover:text-white transition-colors p-2 hover:bg-white/10 rounded-lg">
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* ── Two-Panel Body ── */}
        <div className="flex flex-1 overflow-hidden">

          {/* ════ LEFT PANEL — Form ════ */}
          <div className="w-[45%] border-r border-gray-200 overflow-y-auto p-6 space-y-5">

            {/* Email Type (quick prompts as buttons) */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-3">Email Type</label>
              <div className="grid grid-cols-2 gap-2">
                {quickPrompts.map((qp, idx) => (
                  <button
                    key={idx}
                    onClick={() => setPrompt(qp)}
                    className={`text-left px-3 py-2.5 rounded-xl border-2 text-sm font-medium transition-all leading-snug ${
                      prompt === qp
                        ? 'border-indigo-500 bg-indigo-50 text-indigo-700'
                        : 'border-gray-200 text-gray-600 hover:border-indigo-300 hover:bg-gray-50'
                    }`}
                  >
                    {qp.replace('Write a professional email ', '').replace('Write a ', '').replace('Write an email ', '').replace('Write an ', '')}
                  </button>
                ))}
              </div>
            </div>

            {/* Tone */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Tone</label>
              <div className="flex flex-wrap gap-2">
                {tones.map((t) => (
                  <button
                    key={t.value}
                    onClick={() => setTone(t.value)}
                    title={t.description}
                    className={`px-3 py-1.5 rounded-full border-2 text-sm font-medium transition-all ${
                      tone === t.value
                        ? 'border-indigo-500 bg-indigo-50 text-indigo-700'
                        : 'border-gray-200 hover:border-indigo-300 bg-white text-gray-700'
                    }`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Custom prompt */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                What email do you need? <span className="text-red-500">*</span>
              </label>
              <textarea
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="E.g., Write a professional email declining a meeting request because I have a conflict"
                rows={3}
                className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm text-gray-900 focus:ring-2 focus:ring-indigo-500 focus:border-transparent resize-none"
              />
            </div>

            {/* Context */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Additional Context <span className="text-gray-400 font-normal">(optional)</span>
              </label>
              <textarea
                value={context}
                onChange={(e) => setContext(e.target.value)}
                placeholder="E.g., This is for my manager, John. The meeting is scheduled for next Monday."
                rows={3}
                className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm text-gray-900 focus:ring-2 focus:ring-indigo-500 focus:border-transparent resize-none"
              />
            </div>

            {/* Error */}
            {error && (
              <div className="bg-red-50 border border-red-200 rounded-xl p-3 flex items-start gap-2">
                <span className="text-lg leading-none">⚠️</span>
                <div>
                  <p className="text-sm font-semibold text-red-800">Error</p>
                  <p className="text-sm text-red-700">{error}</p>
                </div>
              </div>
            )}

            {/* Generate Button */}
            <button
              onClick={handleGenerate}
              disabled={loading || !prompt.trim()}
              className="w-full py-3 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 disabled:opacity-50 disabled:cursor-not-allowed text-white rounded-xl font-semibold text-sm flex items-center justify-center gap-2 transition-all shadow-lg shadow-indigo-200 transform hover:scale-[1.01]"
            >
              {loading
                ? <><Loader2 className="w-4 h-4 animate-spin" /> Generating...</>
                : <><Wand2 className="w-4 h-4" /> Generate Email</>}
            </button>

            {/* Cancel link */}
            <button onClick={handleClose} className="w-full text-sm text-gray-400 hover:text-gray-600 transition-colors py-1">
              Cancel
            </button>
          </div>

          {/* ════ RIGHT PANEL — Preview ════ */}
          <div className="flex-1 flex flex-col overflow-hidden bg-gray-50">

            {/* Empty state */}
            {!generatedEmail && !sendSuccess && (
              <div className="flex-1 flex flex-col items-center justify-center p-10 text-center">
                <div className="w-16 h-16 rounded-2xl bg-indigo-100 flex items-center justify-center mb-4">
                  <Sparkles className="w-8 h-8 text-indigo-400" />
                </div>
                <h3 className="text-base font-semibold text-gray-700 mb-2">Your email will appear here</h3>
                <p className="text-sm text-gray-400 max-w-xs leading-relaxed">
                  Select an email type, customize options, and click Generate to create your email.
                </p>
              </div>
            )}

            {/* Send success */}
            {sendSuccess && (
              <div className="flex-1 flex flex-col items-center justify-center p-10 text-center">
                <div className="w-16 h-16 rounded-2xl bg-green-100 flex items-center justify-center mb-4">
                  <span className="text-3xl">✅</span>
                </div>
                <h3 className="text-base font-semibold text-gray-800 mb-1">Email Sent Successfully!</h3>
                <p className="text-sm text-gray-400">Closing in a moment...</p>
              </div>
            )}

            {/* Generated preview */}
            {generatedEmail && !sendSuccess && (
              <div className="flex flex-col h-full">

                {/* Toolbar */}
                <div className="flex items-center justify-between px-5 py-3 border-b border-gray-200 bg-white">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-semibold text-gray-400 uppercase tracking-wide">Preview</span>
                    <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full font-medium">Generated ✓</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <button
                      onClick={handleReset}
                      className="flex items-center gap-1.5 text-xs text-gray-500 hover:text-gray-700 px-2.5 py-1.5 hover:bg-gray-100 rounded-lg transition-colors"
                    >
                      <RefreshCw className="w-3.5 h-3.5" /> Generate New
                    </button>
                    <button
                      onClick={handleCopy}
                      className="flex items-center gap-1.5 text-xs text-gray-500 hover:text-gray-700 px-2.5 py-1.5 hover:bg-gray-100 rounded-lg transition-colors"
                    >
                      <Copy className="w-3.5 h-3.5" /> Copy
                    </button>
                  </div>
                </div>

                {/* Content */}
                <div className="flex-1 overflow-y-auto p-5 space-y-4">

                  {/* Send To */}
                  <div>
                    <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wide mb-1.5">
                      Send To <span className="text-red-400 normal-case">*</span>
                    </label>
                    <input
                      type="email"
                      value={to}
                      onChange={(e) => setTo(e.target.value)}
                      placeholder="recipient@email.com"
                      className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm text-gray-900 bg-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                    />
                  </div>

                  {/* Subject */}
                  <div>
                    <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-1.5">Subject</p>
                    <div className="bg-white border border-gray-200 rounded-xl px-4 py-3">
                      <p className="text-sm font-medium text-gray-800">{generatedEmail.subject}</p>
                    </div>
                  </div>

                  {/* Body */}
                  <div>
                    <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-1.5">Email Body</p>
                    <div className="bg-white border border-gray-200 rounded-xl px-4 py-3">
                      <p className="text-sm text-gray-700 whitespace-pre-wrap leading-relaxed">{generatedEmail.body}</p>
                    </div>
                  </div>
                </div>

                {/* Send footer */}
                <div className="px-5 py-4 border-t border-gray-200 bg-white">
                  <p className="text-xs text-gray-400 mb-3">Powered by Groq AI • Ready to send</p>
                  <button
                    onClick={handleSend}
                    disabled={sending || !to.trim() || sendSuccess}
                    className="w-full py-2.5 bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 disabled:opacity-50 disabled:cursor-not-allowed text-white rounded-xl font-semibold text-sm flex items-center justify-center gap-2 transition-all shadow-lg shadow-green-200 hover:shadow-xl"
                  >
                    {sending
                      ? <><Loader2 className="w-4 h-4 animate-spin" /> Sending...</>
                      : <><Send className="w-4 h-4" /> Send Email</>}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}