// src/components/Sidebar/EnhancedSidebar.jsx
// Professional sidebar with collapsible functionality and badges

import React, { useState } from 'react';
import { 
  InboxIcon, 
  ArchiveBoxIcon, 
  TrashIcon, 
  Cog6ToothIcon,
  SparklesIcon,
  FolderIcon,
  PaperAirplaneIcon,
  DocumentTextIcon,
  ChevronLeftIcon,
  ChevronRightIcon
} from '@heroicons/react/24/outline';
import { Badge } from '../ui/Button';

const EnhancedSidebar = ({ activeSection, onNavigate, emailCounts = {} }) => {
  const [collapsed, setCollapsed] = useState(false);

  const navigationItems = [
    {
      id: 'inbox',
      label: 'Inbox',
      icon: InboxIcon,
      count: emailCounts.inbox || 0,
      badge: true,
    },
    {
      id: 'smart-cleanup',
      label: 'Smart Cleanup',
      icon: SparklesIcon,
      badge: false,
    },
    {
      id: 'sent',
      label: 'Sent',
      icon: PaperAirplaneIcon,
      count: emailCounts.sent,
      badge: false,
    },
    {
      id: 'drafts',
      label: 'Drafts',
      icon: DocumentTextIcon,
      count: emailCounts.drafts,
      badge: true,
    },
    {
      id: 'archived',
      label: 'Archived',
      icon: ArchiveBoxIcon,
      count: emailCounts.archived,
      badge: false,
    },
    {
      id: 'categories',
      label: 'Categories',
      icon: FolderIcon,
      badge: false,
    },
    {
      id: 'trash',
      label: 'Trash',
      icon: TrashIcon,
      count: emailCounts.trash,
      badge: false,
    },
  ];

  const bottomItems = [
    {
      id: 'settings',
      label: 'Settings',
      icon: Cog6ToothIcon,
    },
  ];

  const NavItem = ({ item, isBottom = false }) => {
    const Icon = item.icon;
    const isActive = activeSection === item.id;

    return (
      <button
        onClick={() => onNavigate(item.id)}
        className={`
          w-full flex items-center gap-3 px-4 py-2.5 rounded-lg
          transition-all duration-200
          ${isActive 
            ? 'bg-blue-50 text-blue-700 font-medium' 
            : 'text-gray-700 hover:bg-gray-100'
          }
          ${collapsed ? 'justify-center' : ''}
        `}
        title={collapsed ? item.label : ''}
      >
        <Icon className={`
          h-5 w-5 flex-shrink-0
          ${isActive ? 'text-blue-600' : 'text-gray-500'}
        `} />
        
        {!collapsed && (
          <>
            <span className="flex-1 text-left text-sm">
              {item.label}
            </span>
            {item.badge && item.count > 0 && (
              <Badge 
                variant={isActive ? 'primary' : 'default'} 
                size="sm"
                className="ml-auto"
              >
                {item.count > 99 ? '99+' : item.count}
              </Badge>
            )}
          </>
        )}

        {collapsed && item.badge && item.count > 0 && (
          <span className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center bg-blue-600 text-white text-xs font-bold rounded-full">
            {item.count > 9 ? '9+' : item.count}
          </span>
        )}
      </button>
    );
  };

  return (
    <div 
      className={`
        h-screen bg-white border-r border-gray-200 flex flex-col
        transition-all duration-300 ease-in-out
        ${collapsed ? 'w-16' : 'w-64'}
      `}
    >
      {/* Logo Header */}
      <div className="h-16 flex items-center justify-between px-4 border-b border-gray-200">
        {!collapsed && (
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">EM</span>
            </div>
            <span className="font-semibold text-gray-900">Email Manager</span>
          </div>
        )}
        
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        >
          {collapsed ? (
            <ChevronRightIcon className="h-5 w-5 text-gray-600" />
          ) : (
            <ChevronLeftIcon className="h-5 w-5 text-gray-600" />
          )}
        </button>
      </div>

      {/* Main Navigation */}
      <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
        {navigationItems.map((item) => (
          <NavItem key={item.id} item={item} />
        ))}
      </nav>

      {/* Bottom Navigation */}
      <div className="border-t border-gray-200 px-3 py-4 space-y-1">
        {bottomItems.map((item) => (
          <NavItem key={item.id} item={item} isBottom />
        ))}
      </div>

      {/* Storage Indicator (only show when expanded) */}
      {!collapsed && (
        <div className="px-4 py-3 border-t border-gray-200 bg-gray-50">
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs text-gray-600">
              <span>Storage</span>
              <span className="font-medium">2.3 GB / 15 GB</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-1.5">
              <div 
                className="bg-blue-600 h-1.5 rounded-full transition-all duration-500" 
                style={{ width: '15.3%' }}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default EnhancedSidebar;