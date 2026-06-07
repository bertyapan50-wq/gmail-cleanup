import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Send, Sparkles, Trash2, Archive, RefreshCw, CheckCircle, XCircle, Bot, Loader2 } from 'lucide-react';

const API_URL = process.env.REACT_APP_API_URL;

const QUICK_PROMPTS = [
  'Help me handle my inbox today',
  'Clean up my inbox',
  'Who emails me the most?',
  'Summarize my inbox',
  'Archive all newsletters',
  'How many unread emails do I have?',
];

const getGreeting = (name) => {
  const hour = new Date().getHours();
  const first = name?.split(' ')[0] || 'there';
  if (hour < 12) return `Good morning, ${first}`;
  if (hour < 17) return `Good afternoon, ${first}`;
  return `Good evening, ${first}`;
};

const normalizeActionType = (type) => (type || '').toLowerCase();

const ActionCard = ({ action, emails, onConfirm, onDismiss }) => {
  const actionType = normalizeActionType(action.type);

  const filtered = emails.filter(e => {
    if (!action.category || action.category === 'all') return true;
    return e.category?.toLowerCase() === action.category.toLowerCase();
  });

  const count = filtered.length > 0 ? filtered.length : (action.count || 0);
  const emailsToAct = filtered.length > 0 ? filtered : [];

  const Icon = actionType === 'delete' ? Trash2 : Archive;
  const color = actionType === 'delete' ? '#ef4444' : '#3b82f6';
  const bg = actionType === 'delete' ? '#fef2f2' : '#eff6ff';
  const label = actionType === 'delete' ? 'Delete' : 'Archive';

  return (
    <div style={{
      background: bg, border: `1.5px solid ${color}22`,
      borderRadius: 14, padding: '14px 16px', marginTop: 10,
      display: 'flex', flexDirection: 'column', gap: 10
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <div style={{ background: color + '18', borderRadius: 8, padding: 6, display: 'flex' }}>
          <Icon size={16} color={color} />
        </div>
        <div>
          <div style={{ fontSize: 13, fontWeight: 700, color: '#111827' }}>
            {label} {count} email{count !== 1 ? 's' : ''}?
          </div>
          <div style={{ fontSize: 12, color: '#6b7280' }}>
            {action.message || action.confirmMessage || ''}
          </div>
        </div>
      </div>
      <div style={{ display: 'flex', gap: 8 }}>
        <button
          onClick={() => onConfirm(action, emailsToAct.map(e => e.id))}
          style={{
            flex: 1, padding: '8px 0', borderRadius: 8, border: 'none',
            background: color, color: 'white', fontWeight: 600, fontSize: 12, cursor: 'pointer'
          }}
        >✓ Confirm</button>
        <button
          onClick={onDismiss}
          style={{
            flex: 1, padding: '8px 0', borderRadius: 8, border: '1px solid #e5e7eb',
            background: 'white', color: '#374151', fontWeight: 600, fontSize: 12, cursor: 'pointer'
          }}
        >Cancel</button>
      </div>
    </div>
  );
};

const MessageBubble = ({ msg, emails, onConfirmAction, onDismissAction }) => {
  const isUser = msg.role === 'user';
  return (
    <div style={{
      display: 'flex', justifyContent: isUser ? 'flex-end' : 'flex-start',
      marginBottom: 16, gap: 8, alignItems: 'flex-end'
    }}>
      {!isUser && (
        <div style={{
          width: 28, height: 28, borderRadius: '50%',
          background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
          display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0
        }}>
          <Bot size={14} color="white" />
        </div>
      )}
      <div style={{ maxWidth: '75%' }}>
        <div style={{
          background: isUser ? 'linear-gradient(135deg, #4f46e5, #7c3aed)' : '#f9fafb',
          color: isUser ? 'white' : '#111827',
          borderRadius: isUser ? '18px 18px 4px 18px' : '18px 18px 18px 4px',
          padding: '10px 14px', fontSize: 13.5, lineHeight: 1.6,
          border: isUser ? 'none' : '1px solid #f3f4f6',
          whiteSpace: 'pre-wrap', wordBreak: 'break-word'
        }}>
          {msg.content}
        </div>
        {msg.action && !msg.actionResolved && normalizeActionType(msg.action.type) !== 'none' && (
          <ActionCard
            action={msg.action}
            emails={emails}
            onConfirm={onConfirmAction}
            onDismiss={onDismissAction}
          />
        )}
        {msg.actionResolved === 'done' && (
          <div style={{ display: 'flex', alignItems: 'center', gap: 5, marginTop: 6, fontSize: 12, color: '#10b981' }}>
            <CheckCircle size={13} /><span>Done!</span>
          </div>
        )}
        {msg.actionResolved === 'cancelled' && (
          <div style={{ display: 'flex', alignItems: 'center', gap: 5, marginTop: 6, fontSize: 12, color: '#9ca3af' }}>
            <XCircle size={13} /><span>Cancelled</span>
          </div>
        )}
        <div style={{ fontSize: 11, color: '#9ca3af', marginTop: 4, textAlign: isUser ? 'right' : 'left' }}>
          {msg.time}
        </div>
      </div>
    </div>
  );
};

const TypingIndicator = () => (
  <div style={{ display: 'flex', alignItems: 'flex-end', gap: 8, marginBottom: 16 }}>
    <div style={{
      width: 28, height: 28, borderRadius: '50%',
      background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
      display: 'flex', alignItems: 'center', justifyContent: 'center'
    }}>
      <Bot size={14} color="white" />
    </div>
    <div style={{
      background: '#f9fafb', border: '1px solid #f3f4f6',
      borderRadius: '18px 18px 18px 4px', padding: '12px 16px',
      display: 'flex', gap: 4, alignItems: 'center'
    }}>
      {[0, 1, 2].map(i => (
        <div key={i} style={{
          width: 7, height: 7, borderRadius: '50%', background: '#9ca3af',
          animation: 'bounce 1.2s infinite', animationDelay: `${i * 0.2}s`
        }} />
      ))}
    </div>
  </div>
);

const AIAssistant = ({ user, emails = [], onArchive, onDelete, isLoadingEmails = false }) => {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  // ✅ NEW: Smart summary state — accurate counts for ALL emails, not just loaded ones
  const [emailSummary, setEmailSummary] = useState(null);
  const [isFetchingSummary, setIsFetchingSummary] = useState(false);

  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);
  const hasMessages = messages.length > 0;

  // ✅ NEW: Fetch smart summary from backend when component mounts
  useEffect(() => {
    if (!isLoadingEmails) {
      fetchEmailSummary();
    }
  }, [isLoadingEmails]);

  const fetchEmailSummary = async () => {
    setIsFetchingSummary(true);
    try {
      const res = await fetch(`${API_URL}/api/email/summary`, {
        credentials: 'include'
      });
      const data = await res.json();
      if (data.success) {
        setEmailSummary(data.summary);
        console.log('✅ Smart summary loaded:', data.summary.total, 'total emails');
      }
    } catch (err) {
      console.warn('⚠️ Could not fetch summary, falling back to local emails');
    } finally {
      setIsFetchingSummary(false);
    }
  };

  // ✅ UPDATED: Build context using smart summary (accurate for 1000+ emails)
  // Falls back to local emails if summary not available
  const buildEmailContext = useCallback(() => {
    // ✅ If we have smart summary — use it (ACCURATE for all emails)
    if (emailSummary) {
      console.log('📊 Using smart summary context:', emailSummary.total, 'emails');
      return {
        // Real counts from Gmail API (not just loaded emails)
        total: emailSummary.total,
        unread: emailSummary.unread,
        promotions: emailSummary.promotions,
        promotionsUnread: emailSummary.promotionsUnread,
        newsletters: emailSummary.newsletters || 0,
        social: emailSummary.social,
        socialUnread: emailSummary.socialUnread,
        updates: emailSummary.updates,
        updatesUnread: emailSummary.updatesUnread,
        forums: emailSummary.forums || 0,
        spam: emailSummary.spam,
        starred: emailSummary.starred,
        trash: emailSummary.trash,

        // Stats
        readRate: emailSummary.readRate,
        totalGmail: emailSummary.totalGmail,

        // Top senders from sample
        topSenders: emailSummary.topSenders || [],

        // Recent emails for AI context
        recentEmails: emailSummary.recentEmails || [],

        // Metadata
        dataSource: 'smart_summary',
        sampleSize: emailSummary.sampleSize,
        note: `These are REAL counts from Gmail API covering ALL ${emailSummary.total} emails in inbox.`
      };
    }

    // ✅ Fallback: use locally loaded emails (less accurate but still works)
    console.log('📧 Fallback: using local emails context:', emails.length);
    const senderCounts = {};
    emails.forEach(e => {
      const s = e.from?.toLowerCase() || '';
      senderCounts[s] = (senderCounts[s] || 0) + 1;
    });
    const topSenders = Object.entries(senderCounts)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 10)
      .map(([name, count]) => ({ name, count }));

    return {
      total: emails.length,
      unread: emails.filter(e => !e.opened).length,
      promotions: emails.filter(e => e.category === 'Promotions').length,
      newsletters: emails.filter(e => e.category === 'Newsletters').length,
      social: emails.filter(e => e.category === 'Social').length,
      updates: emails.filter(e => e.category === 'Updates').length,
      spam: emails.filter(e => e.category === 'Junk').length,
      topSenders,
      recentEmails: emails.slice(0, 50).map(e => ({
        from: e.from,
        subject: e.subject,
        category: e.category,
        daysOld: e.daysOld,
        opened: e.opened,
      })),
      dataSource: 'local_emails',
      note: `Note: Only ${emails.length} emails loaded locally. Actual inbox may have more.`
    };
  }, [emails, emailSummary]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  const isReady = !isLoadingEmails && !isFetchingSummary;

  const sendMessage = async (text) => {
    const messageText = (text || input).trim();
    if (!messageText || isLoading || !isReady) return;

    const now = new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
    setMessages(prev => [...prev, { role: 'user', content: messageText, time: now }]);
    setInput('');
    setIsLoading(true);

    try {
      const history = messages.map(m => ({ role: m.role, content: m.content }));
      const res = await fetch(`${API_URL}/api/ai-assistant/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({
  message: messageText,
  emailContext: buildEmailContext(),
  conversationHistory: history,
  writingStyle: JSON.parse(localStorage.getItem('inboxdetox_ai_settings') || '{}')?.writingStyle || 'Professional'
}),
      });

      const data = await res.json();
      if (data.success) {
        const aiTime = new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
        setMessages(prev => [...prev, {
          role: 'assistant',
          content: data.message,
          action: data.action ? { ...data.action, type: normalizeActionType(data.action.type) } : null,
          actionResolved: null,
          time: aiTime
        }]);
      } else throw new Error(data.error || 'Failed');
    } catch (err) {
      console.error('AI Assistant error:', err);
      const errTime = new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
      setMessages(prev => [...prev, {
        role: 'assistant',
        content: "⚠️ Sorry, I couldn't process that. Please try again.",
        time: errTime
      }]);
    } finally {
      setIsLoading(false);
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  };

  const handleConfirmAction = async (action, emailIds) => {
    const actionType = normalizeActionType(action.type);
    if (actionType === 'delete' && onDelete) await onDelete(emailIds);
    else if (actionType === 'archive' && onArchive) await onArchive(emailIds);

    setMessages(prev => prev.map(m =>
      m.action === action ? { ...m, actionResolved: 'done' } : m
    ));

    const now = new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
    setMessages(prev => [...prev, {
      role: 'assistant',
      content: `✅ Done! I ${actionType === 'delete' ? 'deleted' : 'archived'} ${emailIds.length} email${emailIds.length !== 1 ? 's' : ''} for you.`,
      time: now
    }]);

    // ✅ Refresh summary after action
    fetchEmailSummary();
  };

  const handleDismissAction = () => {
    setMessages(prev => {
      const updated = [...prev];
      for (let i = updated.length - 1; i >= 0; i--) {
        if (updated[i].action && !updated[i].actionResolved) {
          updated[i] = { ...updated[i], actionResolved: 'cancelled' };
          break;
        }
      }
      return updated;
    });
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendMessage(); }
  };

  const isSendDisabled = !isReady || !input.trim() || isLoading;

  // Loading state message
  const loadingMessage = isLoadingEmails
    ? 'Loading your emails...'
    : isFetchingSummary
    ? 'Analyzing your inbox...'
    : null;

  return (
    <div style={{
      display: 'flex', flexDirection: 'column',
      height: 'calc(100vh - 80px)', background: 'white',
      borderRadius: 16, border: '1px solid #f1f5f9',
      overflow: 'hidden', position: 'relative',
      fontFamily: "'DM Sans', sans-serif"
    }}>
      <style>{`
        @keyframes bounce { 0%,60%,100%{transform:translateY(0)} 30%{transform:translateY(-6px)} }
        @keyframes fadeSlideUp { from{opacity:0;transform:translateY(16px)} to{opacity:1;transform:translateY(0)} }
        @keyframes spin { from{transform:rotate(0deg)} to{transform:rotate(360deg)} }
        .ai-msg-enter { animation: fadeSlideUp 0.3s ease both }
      `}</style>

      {/* Loading banner */}
      {loadingMessage && (
        <div style={{
          background: '#eff6ff', borderBottom: '1px solid #bfdbfe',
          padding: '8px 20px', display: 'flex', alignItems: 'center', gap: 8
        }}>
          <Loader2 size={14} color="#3b82f6" style={{ animation: 'spin 1s linear infinite' }} />
          <span style={{ fontSize: 12, color: '#1d4ed8', fontWeight: 500 }}>{loadingMessage}</span>
        </div>
      )}

      {/* Top bar */}
      {hasMessages && (
        <div style={{
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          padding: '12px 20px', borderBottom: '1px solid #f1f5f9'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <div style={{
              width: 32, height: 32, borderRadius: '50%',
              background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
              display: 'flex', alignItems: 'center', justifyContent: 'center'
            }}>
              <Bot size={16} color="white" />
            </div>
            <div>
              <div style={{ fontSize: 13, fontWeight: 700, color: '#111827' }}>Zentrox AI</div>
              <div style={{ fontSize: 11, color: isReady ? '#10b981' : '#f59e0b', display: 'flex', alignItems: 'center', gap: 3 }}>
                <span style={{
                  width: 6, height: 6, borderRadius: '50%',
                  background: isReady ? '#10b981' : '#f59e0b', display: 'inline-block'
                }} />
                {isReady
                  ? emailSummary
                    ? `Online · ${emailSummary.total.toLocaleString()} emails indexed`
                    : 'Online'
                  : loadingMessage}
              </div>
            </div>
          </div>
          <button
            onClick={() => setMessages([])}
            style={{
              padding: '6px 10px', borderRadius: 8, border: '1px solid #e5e7eb',
              background: 'white', color: '#6b7280', cursor: 'pointer',
              display: 'flex', alignItems: 'center', gap: 5, fontSize: 12
            }}
          >
            <RefreshCw size={13} />New chat
          </button>
        </div>
      )}

      {/* Messages / Empty state */}
      <div style={{
        flex: 1, overflowY: 'auto', padding: '24px 24px 12px',
        display: 'flex', flexDirection: 'column',
        justifyContent: hasMessages ? 'flex-start' : 'center'
      }}>
        {!hasMessages ? (
          <div style={{ textAlign: 'center', paddingBottom: 32 }}>
            <div style={{
              width: 56, height: 56, borderRadius: '50%',
              background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              margin: '0 auto 20px', boxShadow: '0 8px 24px #6366f120'
            }}>
              {!isReady
                ? <Loader2 size={24} color="white" style={{ animation: 'spin 1s linear infinite' }} />
                : <Sparkles size={24} color="white" />
              }
            </div>
            <h2 style={{ fontSize: 26, fontWeight: 700, color: '#111827', margin: '0 0 8px', letterSpacing: '-0.5px' }}>
              {getGreeting(user?.name)}
            </h2>
            <p style={{ fontSize: 14, color: '#9ca3af', margin: 0 }}>
              {!isReady ? `⏳ ${loadingMessage}` : 'Ask me anything about your inbox'}
            </p>

            {/* ✅ Show accurate email count from smart summary */}
            {isReady && emailSummary && (
              <div style={{ marginTop: 10, display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
                <span style={{ fontSize: 12, color: '#6366f1', background: '#f5f3ff', padding: '4px 10px', borderRadius: 100 }}>
                  📧 {emailSummary.total.toLocaleString()} total
                </span>
                <span style={{ fontSize: 12, color: '#dc2626', background: '#fef2f2', padding: '4px 10px', borderRadius: 100 }}>
                  🔴 {emailSummary.unread.toLocaleString()} unread
                </span>
                {emailSummary.promotions > 0 && (
                  <span style={{ fontSize: 12, color: '#d97706', background: '#fffbeb', padding: '4px 10px', borderRadius: 100 }}>
                    🎁 {emailSummary.promotions.toLocaleString()} promos
                  </span>
                )}
              </div>
            )}

            {isReady && !emailSummary && emails.length > 0 && (
              <p style={{ fontSize: 12, color: '#c4b5fd', marginTop: 6 }}>
                ✅ {emails.length} emails ready
              </p>
            )}
          </div>
        ) : (
          <>
            {messages.map((msg, i) => (
              <div key={i} className="ai-msg-enter">
                <MessageBubble
                  msg={msg}
                  emails={emails}
                  onConfirmAction={handleConfirmAction}
                  onDismissAction={handleDismissAction}
                />
              </div>
            ))}
            {isLoading && <TypingIndicator />}
            <div ref={messagesEndRef} />
          </>
        )}
      </div>

      {/* Quick prompts */}
      {!hasMessages && (
        <div style={{ padding: '0 24px 16px', display: 'flex', flexWrap: 'wrap', gap: 8, justifyContent: 'center' }}>
          {QUICK_PROMPTS.map((prompt, i) => (
            <button
              key={i}
              disabled={!isReady}
              onClick={() => isReady && sendMessage(prompt)}
              style={{
                padding: '7px 14px', borderRadius: 100, border: '1px solid #e5e7eb',
                background: !isReady ? '#f9fafb' : 'white', fontSize: 12.5,
                color: !isReady ? '#d1d5db' : '#374151',
                cursor: !isReady ? 'not-allowed' : 'pointer',
                fontWeight: 500, transition: 'all 0.15s',
                fontFamily: "'DM Sans', sans-serif",
                opacity: !isReady ? 0.6 : 1,
              }}
              onMouseOver={e => {
                if (isReady) {
                  e.currentTarget.style.background = '#f5f3ff';
                  e.currentTarget.style.borderColor = '#c4b5fd';
                  e.currentTarget.style.color = '#5b21b6';
                }
              }}
              onMouseOut={e => {
                if (isReady) {
                  e.currentTarget.style.background = 'white';
                  e.currentTarget.style.borderColor = '#e5e7eb';
                  e.currentTarget.style.color = '#374151';
                }
              }}
            >
              {prompt}
            </button>
          ))}
        </div>
      )}

      {/* Input */}
      <div style={{ padding: '12px 20px 20px', borderTop: hasMessages ? '1px solid #f1f5f9' : 'none' }}>
        <div
          style={{
            display: 'flex', alignItems: 'flex-end', gap: 10, background: '#f9fafb',
            border: `1.5px solid ${!isReady ? '#fbbf24' : '#e5e7eb'}`,
            borderRadius: 14, padding: '10px 12px', transition: 'border-color 0.15s'
          }}
          onMouseOver={e => { if (isReady) e.currentTarget.style.borderColor = '#a5b4fc'; }}
          onMouseOut={e => { e.currentTarget.style.borderColor = !isReady ? '#fbbf24' : '#e5e7eb'; }}
        >
          <textarea
            ref={inputRef}
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            disabled={!isReady}
            placeholder={!isReady ? loadingMessage || 'Loading...' : 'Ask me anything...'}
            rows={1}
            style={{
              flex: 1, border: 'none', background: 'transparent',
              resize: 'none', outline: 'none', fontSize: 14,
              color: '#111827', fontFamily: "'DM Sans', sans-serif",
              lineHeight: 1.5, maxHeight: 120, overflowY: 'auto',
              cursor: !isReady ? 'not-allowed' : 'text'
            }}
            onInput={e => {
              e.target.style.height = 'auto';
              e.target.style.height = Math.min(e.target.scrollHeight, 120) + 'px';
            }}
          />
          <button
            onClick={() => sendMessage()}
            disabled={isSendDisabled}
            style={{
              width: 34, height: 34, borderRadius: '50%', border: 'none',
              background: !isSendDisabled ? 'linear-gradient(135deg, #4f46e5, #7c3aed)' : '#e5e7eb',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              cursor: !isSendDisabled ? 'pointer' : 'not-allowed',
              flexShrink: 0, transition: 'all 0.15s',
              boxShadow: !isSendDisabled ? '0 4px 12px #4f46e530' : 'none'
            }}
          >
            <Send size={15} color={!isSendDisabled ? 'white' : '#9ca3af'} />
          </button>
        </div>
        <div style={{ textAlign: 'center', marginTop: 8, fontSize: 11, color: '#d1d5db' }}>
          {!isReady
            ? `⏳ ${loadingMessage}`
            : 'Press Enter to send · Shift+Enter for new line'}
        </div>
      </div>
    </div>
  );
};

export default AIAssistant;