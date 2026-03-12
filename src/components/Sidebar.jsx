import React, { useState } from 'react';
import { createPortal } from 'react-dom';
import AIEmailComposer from './AIEmailComposer';
import {
  LayoutDashboard, Zap, FolderOpen, Calendar, Brain, Settings,
  User, ChevronLeft, ChevronRight, Mail, Inbox, Archive, Send,
  FileEdit, Filter, Sliders, Link2, Gift, Activity, Crown,
  Sparkles, AlertOctagon, Trash2, ChevronDown
} from 'lucide-react';

const Sidebar = ({ currentView = 'inbox', setCurrentView, onOpenLabels, onOpenFollowUps, badges = {}, onMobileClose }) => {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [showAIComposer, setShowAIComposer] = useState(false);
  const [expandedSections, setExpandedSections] = useState({ EMAIL: true, 'AI TOOLS': true, ORGANIZE: true, SETTINGS: false, ACCOUNT: false });

  const toggleSection = (title) => {
    setExpandedSections(prev => ({ ...prev, [title]: !prev[title] }));
  };

  const menuSections = [
    {
      title: 'EMAIL',
      items: [
        { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
        { id: 'inbox', label: 'Inbox', icon: Inbox, badge: badges.unread || 0 },
        { id: 'archive', label: 'Archive', icon: Archive },
        { id: 'sent', label: 'Sent', icon: Send },
        { id: 'drafts', label: 'Drafts', icon: FileEdit, badge: badges.drafts || 0 },
        { id: 'spam', label: 'Spam', icon: AlertOctagon, badge: badges.spam || 0, warn: true },
        { id: 'trash', label: 'Trash', icon: Trash2, badge: badges.trash || 0, danger: true },
      ]
    },
    {
      title: 'AI TOOLS',
      items: [
        { id: 'suggestions', label: 'Suggestions', icon: Zap, badge: badges.suggestions || 0, pro: true },
        { id: 'insights', label: 'AI Insights', icon: Brain, pro: true },
        { id: 'smart-cleanup', label: 'Smart Cleanup', icon: Sparkles, badge: badges.smartCleanup || 0, pro: true },
        { id: 'smart-filters', label: 'Smart Filters', icon: Filter },
        { id: 'auto-planner', label: 'Auto Planner', icon: Calendar, pro: true },
        { id: 'ai-email-writer', label: 'AI Email Writer', icon: Mail, pro: true, action: () => setShowAIComposer(true) },
        { id: 'smart-broadcast', label: 'Smart Broadcast', icon: Send, pro: true },
      ]
    },
    {
      title: 'ORGANIZE',
      items: [
        { id: 'labels', label: 'Labels', icon: FolderOpen, action: onOpenLabels },
        { id: 'followups', label: 'Follow-ups', icon: Calendar, badge: badges.followups || 0, action: onOpenFollowUps },
      ]
    },
    {
      title: 'SETTINGS',
      items: [
        { id: 'settings', label: 'Settings', icon: Settings },
        { id: 'preferences', label: 'Preferences', icon: Sliders },
        { id: 'connected-accounts', label: 'Connected Accounts', icon: Link2 },
        { id: 'subscription', label: 'Subscription', icon: Crown, upgrade: true },
      ]
    },
    {
      title: 'ACCOUNT',
      items: [
        { id: 'profile', label: 'Profile', icon: User },
        { id: 'referrals', label: 'Referrals', icon: Gift, badge: badges.referrals || 0 },
        { id: 'activity-log', label: 'Activity Log', icon: Activity },
      ]
    }
  ];

  const handleItemClick = (item) => {
    if (item.action) {
      item.action();
    } else {
      setCurrentView(item.id);
    }
    if (onMobileClose) onMobileClose();
  };

  return (
    <div style={{
      width: isCollapsed ? 64 : 240,
      minHeight: '100vh',
      background: 'white',
      borderRight: '1px solid #f1f5f9',
      display: 'flex',
      flexDirection: 'column',
      transition: 'width 0.25s cubic-bezier(0.22, 1, 0.36, 1)',
      position: 'relative',
      fontFamily: "'DM Sans', sans-serif",
      overflowX: 'hidden',
    }}>

      {/* Brand */}
      <button
        onClick={() => { setCurrentView('dashboard'); if (onMobileClose) onMobileClose(); }}
        style={{
          padding: isCollapsed ? '20px 0' : '20px 20px',
          borderBottom: '1px solid #f1f5f9',
          display: 'flex', alignItems: 'center', gap: 10,
          background: 'none', border: 'none', borderBottom: '1px solid #f1f5f9',
          cursor: 'pointer', width: '100%',
          justifyContent: isCollapsed ? 'center' : 'flex-start',
          transition: 'all 0.25s',
        }}
      >
        <div style={{
          width: 32, height: 32, borderRadius: 8, background: '#111827',
          display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0
        }}>
          <Mail size={15} color="white" />
        </div>
        {!isCollapsed && (
          <div style={{ textAlign: 'left', overflow: 'hidden' }}>
            <div style={{ fontWeight: 700, fontSize: 14, color: '#0f172a', whiteSpace: 'nowrap' }}>InboxDetox</div>
            <div style={{ fontSize: 11, color: '#94a3b8', fontWeight: 500 }}>Smart Cleanup</div>
          </div>
        )}
      </button>

      {/* Collapse toggle */}
      <button
        onClick={() => setIsCollapsed(!isCollapsed)}
        style={{
          position: 'absolute', top: 22, right: -12,
          width: 24, height: 24, borderRadius: '50%',
          background: 'white', border: '1px solid #e2e8f0',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          cursor: 'pointer', boxShadow: '0 2px 6px rgba(0,0,0,0.08)',
          zIndex: 10, transition: 'all 0.2s',
        }}
      >
        {isCollapsed ? <ChevronRight size={13} color="#64748b" /> : <ChevronLeft size={13} color="#64748b" />}
      </button>

      {/* Nav */}
      <nav style={{ flex: 1, overflowY: 'auto', padding: '12px 0', scrollbarWidth: 'thin', scrollbarColor: '#e2e8f0 transparent' }}>
        {menuSections.map((section, idx) => (
          <div key={idx} style={{ marginBottom: 4 }}>

            {/* Section header */}
            {!isCollapsed && (
              <button
                onClick={() => toggleSection(section.title)}
                style={{
                  width: '100%', padding: '6px 16px', display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                  background: 'none', border: 'none', cursor: 'pointer', marginBottom: 2,
                }}
              >
                <span style={{ fontSize: 10, fontWeight: 700, color: '#cbd5e1', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
                  {section.title}
                </span>
                <ChevronDown
                  size={12}
                  color="#cbd5e1"
                  style={{ transform: expandedSections[section.title] ? 'rotate(0deg)' : 'rotate(-90deg)', transition: 'transform 0.2s' }}
                />
              </button>
            )}

            {isCollapsed && idx > 0 && (
              <div style={{ margin: '8px auto', width: 28, height: 1, background: '#f1f5f9' }} />
            )}

            {/* Items */}
            {(expandedSections[section.title] || isCollapsed) && (
              <div style={{ padding: '0 8px' }}>
                {section.items.map((item) => {
                  const Icon = item.icon;
                  const isActive = currentView === item.id;
                  const isUpgrade = item.upgrade;

                  return (
                    <button
                      key={item.id}
                      onClick={() => handleItemClick(item)}
                      title={isCollapsed ? item.label : ''}
                      style={{
                        width: '100%',
                        display: 'flex',
                        alignItems: 'center',
                        gap: 10,
                        padding: isCollapsed ? '9px 0' : '8px 10px',
                        justifyContent: isCollapsed ? 'center' : 'flex-start',
                        borderRadius: 10,
                        border: 'none',
                        cursor: 'pointer',
                        marginBottom: 2,
                        transition: 'all 0.15s',
                        background: isUpgrade
                          ? '#111827'
                          : isActive
                          ? '#f1f5f9'
                          : 'transparent',
                        position: 'relative',
                      }}
                      onMouseOver={e => {
                        if (!isActive && !isUpgrade) e.currentTarget.style.background = '#f8fafc';
                      }}
                      onMouseOut={e => {
                        if (!isActive && !isUpgrade) e.currentTarget.style.background = 'transparent';
                      }}
                    >
                      {/* Icon */}
                      <div style={{ position: 'relative', flexShrink: 0 }}>
                        <Icon
                          size={17}
                          color={
                            isUpgrade ? '#fde68a' :
                            isActive ? '#2563eb' :
                            item.danger ? '#ef4444' :
                            item.warn ? '#f59e0b' :
                            '#94a3b8'
                          }
                        />
                        {/* Badge dot on icon (collapsed) */}
                        {item.badge > 0 && isCollapsed && (
                          <span style={{
                            position: 'absolute', top: -4, right: -4,
                            width: 8, height: 8, borderRadius: '50%',
                            background: item.danger ? '#ef4444' : item.warn ? '#f59e0b' : '#3b82f6',
                            border: '1.5px solid white',
                          }} />
                        )}
                      </div>

                      {/* Label + extras */}
                      {!isCollapsed && (
                        <>
                          <span style={{
                            flex: 1, fontSize: 13, fontWeight: isActive ? 600 : 500, textAlign: 'left',
                            color: isUpgrade ? 'white' : isActive ? '#1d4ed8' : '#374151',
                            overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
                          }}>
                            {item.label}
                          </span>

                          {/* Upgrade badge */}
                          {isUpgrade && (
                            <span style={{
                              fontSize: 10, fontWeight: 700, background: '#fde68a', color: '#92400e',
                              padding: '2px 7px', borderRadius: 100, letterSpacing: '0.03em'
                            }}>UPGRADE</span>
                          )}

                          {/* Pro badge */}
                          {item.pro && !isUpgrade && (
                            <span style={{
                              fontSize: 9, fontWeight: 700, background: '#eff6ff', color: '#3b82f6',
                              padding: '2px 6px', borderRadius: 100, letterSpacing: '0.03em', textTransform: 'uppercase'
                            }}>Pro</span>
                          )}

                          {/* Count badge */}
                          {item.badge > 0 && !isUpgrade && (
                            <span style={{
                              fontSize: 11, fontWeight: 700, minWidth: 20, height: 20,
                              borderRadius: 100, display: 'flex', alignItems: 'center', justifyContent: 'center',
                              padding: '0 5px',
                              background: item.danger ? '#fee2e2' : item.warn ? '#fef3c7' : '#eff6ff',
                              color: item.danger ? '#ef4444' : item.warn ? '#d97706' : '#3b82f6',
                            }}>
                              {item.badge > 99 ? '99+' : item.badge}
                            </span>
                          )}
                        </>
                      )}
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        ))}
      </nav>

      {/* Footer tip */}
      {!isCollapsed && (
        <div style={{ padding: '12px 12px 20px', borderTop: '1px solid #f1f5f9' }}>
          <div style={{
            background: '#f8fafc', borderRadius: 12, padding: '12px 14px',
            border: '1px solid #f1f5f9',
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 5 }}>
              <Sparkles size={12} color="#f59e0b" />
              <span style={{ fontSize: 11, fontWeight: 700, color: '#374151' }}>Pro Tip</span>
            </div>
            <p style={{ fontSize: 12, color: '#94a3b8', lineHeight: 1.5, margin: 0 }}>
              Use Smart Cleanup to remove thousands of old emails in one click.
            </p>
          </div>
        </div>
      )}

      {createPortal(
        <AIEmailComposer
          isOpen={showAIComposer}
          onClose={() => setShowAIComposer(false)}
          onInsert={(email) => {
            console.log('Generated email:', email);
          }}
        />,
        document.body
      )}
    </div>
  );
};

export default Sidebar;