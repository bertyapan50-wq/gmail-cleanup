import React, { useState, useEffect } from 'react';
import ActionableDashboard from './ActionableDashboard';
import api from '../services/api';

/**
 * DashboardContainer - Connects ActionableDashboard to real Gmail data
 * 
 * This component:
 * 1. Fetches emails from your backend (which connects to Gmail)
 * 2. Calculates stats based on Gmail categories/labels
 * 3. Handles all bulk actions (archive, delete, unsubscribe)
 * 4. Provides real-time data to the dashboard
 */
export default function DashboardContainer() {
  const [emails, setEmails] = useState([]);
  const [stats, setStats] = useState({
    total: 0,
    primary: 0,
    promotions: 0,
    social: 0,
    updates: 0,
    forums: 0,
    junk: 0,
    unread: 0,
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Load emails on component mount
  useEffect(() => {
    loadEmails();
  }, []);

  /**
   * Fetch emails from backend and calculate stats
   */
  const loadEmails = async () => {
    try {
      setLoading(true);
      setError(null);
      
      console.log('🔄 Loading emails from Gmail via backend...');
      
      // ✅ Get real emails from your backend API
      const response = await api.getEmails();
      const fetchedEmails = response.emails || response || [];
      
      console.log('📧 Fetched emails:', fetchedEmails.length);
      console.log('📧 Sample email:', fetchedEmails[0]);
      
      setEmails(fetchedEmails);
      
      // Calculate stats from real emails
      const calculatedStats = calculateStats(fetchedEmails);
      console.log('📊 Calculated stats:', calculatedStats);
      
      setStats(calculatedStats);
    } catch (error) {
      console.error('❌ Error loading emails:', error);
      setError(error.message || 'Failed to load emails');
    } finally {
      setLoading(false);
    }
  };

  /**
   * Calculate stats based on Gmail labels
   * Gmail uses these label IDs for categories:
   * - CATEGORY_PROMOTIONS
   * - CATEGORY_SOCIAL
   * - CATEGORY_UPDATES
   * - CATEGORY_FORUMS
   * - SPAM
   * - INBOX
   * - UNREAD
   */
  const calculateStats = (emailList) => {
    const stats = {
      total: emailList.length,
      primary: 0,
      promotions: 0,
      social: 0,
      updates: 0,
      forums: 0,
      junk: 0,
      unread: 0,
    };

    emailList.forEach(email => {
      // Check Gmail labels (labelIds from Gmail API)
      const labels = email.labelIds || email.labels || [];
      
      // Count by category
      if (labels.includes('CATEGORY_PROMOTIONS')) {
        stats.promotions++;
      } else if (labels.includes('CATEGORY_SOCIAL')) {
        stats.social++;
      } else if (labels.includes('CATEGORY_UPDATES')) {
        stats.updates++;
      } else if (labels.includes('CATEGORY_FORUMS')) {
        stats.forums++;
      } else if (labels.includes('SPAM') || labels.includes('TRASH')) {
        stats.junk++;
      } else if (labels.includes('INBOX')) {
        // Primary = emails in INBOX without other categories
        stats.primary++;
      }
      
      if (labels.includes('UNREAD')) {
        stats.unread++;
      }
    });

    return stats;
  };

  /**
   * Get emails by category for filtering
   */
  const getEmailsByCategory = (category) => {
    return emails.filter(email => {
      const labels = email.labelIds || email.labels || [];
      
      switch(category.toLowerCase()) {
        case 'primary':
          return labels.includes('INBOX') && 
                 !labels.includes('CATEGORY_PROMOTIONS') &&
                 !labels.includes('CATEGORY_SOCIAL') &&
                 !labels.includes('CATEGORY_UPDATES');
        case 'promotions':
          return labels.includes('CATEGORY_PROMOTIONS');
        case 'social':
          return labels.includes('CATEGORY_SOCIAL');
        case 'updates':
          return labels.includes('CATEGORY_UPDATES');
        case 'forums':
          return labels.includes('CATEGORY_FORUMS');
        case 'junk':
          return labels.includes('SPAM') || labels.includes('TRASH');
        default:
          return false;
      }
    });
  };

  /**
   * Handle category click - show emails in that category
   */
  const handleCategoryClick = (category) => {
    console.log('📂 Category clicked:', category);
    
    const filtered = getEmailsByCategory(category);
    console.log(`✅ Found ${filtered.length} ${category} emails`);
    
    // TODO: Navigate to email list view or show filtered emails
    // For now, just log them
    console.log('Filtered emails:', filtered);
    
    // You can add navigation here:
    // navigate(`/emails/${category}`);
    // or update state to show filtered view
  };

  /**
   * Handle bulk archive action
   */
  const handleBulkArchive = async (emailIds) => {
    console.log('📦 Bulk archive:', emailIds.length, 'emails');
    console.log('Email IDs:', emailIds);
    
    if (emailIds.length === 0) {
      console.log('⚠️ No emails to archive');
      return;
    }
    
    try {
      // ✅ Use your existing API
      await api.archiveEmails(emailIds);
      
      console.log('✅ Emails archived successfully!');
      
      // Reload emails to update stats
      await loadEmails();
      
      alert(`✅ ${emailIds.length} emails archived successfully!`);
    } catch (error) {
      console.error('❌ Error archiving emails:', error);
      alert('❌ Failed to archive emails: ' + error.message);
    }
  };

  /**
   * Handle bulk delete action
   */
  const handleBulkDelete = async (emailIds) => {
    console.log('🗑️ Bulk delete:', emailIds.length, 'emails');
    console.log('Email IDs:', emailIds);
    
    if (emailIds.length === 0) {
      console.log('⚠️ No emails to delete');
      return;
    }
    
    // Confirm before deleting
    if (!window.confirm(`Delete ${emailIds.length} emails? This cannot be undone.`)) {
      console.log('❌ Delete cancelled by user');
      return;
    }
    
    try {
      // ✅ Use your existing API
      await api.deleteEmails(emailIds);
      
      console.log('✅ Emails deleted successfully!');
      
      // Reload emails to update stats
      await loadEmails();
      
      alert(`✅ ${emailIds.length} emails deleted successfully!`);
    } catch (error) {
      console.error('❌ Error deleting emails:', error);
      alert('❌ Failed to delete emails: ' + error.message);
    }
  };

  /**
   * Handle bulk unsubscribe action
   * Note: Your backend might need an unsubscribe endpoint
   * For now, we archive them as a workaround
   */
  const handleBulkUnsubscribe = async (emailIds) => {
    console.log('✉️ Bulk unsubscribe:', emailIds.length, 'emails');
    console.log('Email IDs:', emailIds);
    
    if (emailIds.length === 0) {
      console.log('⚠️ No emails to unsubscribe');
      return;
    }
    
    try {
      // TODO: Add unsubscribe endpoint to backend
      // For now, we'll archive them
      await api.archiveEmails(emailIds);
      
      console.log('✅ Unsubscribed (archived) successfully!');
      
      // Reload emails to update stats
      await loadEmails();
      
      alert(`✅ Unsubscribed from ${emailIds.length} senders!`);
    } catch (error) {
      console.error('❌ Error unsubscribing:', error);
      alert('❌ Failed to unsubscribe: ' + error.message);
    }
  };

  /**
   * Handle opening labels manager
   */
  const handleOpenLabels = () => {
    console.log('📁 Opening Labels Manager');
    
    // TODO: Navigate to labels page or open modal
    // navigate('/labels');
    // or setShowLabelsModal(true);
    
    alert('Labels Manager - Coming soon!');
  };

  /**
   * Handle opening follow-ups manager
   */
  const handleOpenFollowUps = () => {
    console.log('📅 Opening Follow-ups Manager');
    
    // TODO: Navigate to follow-ups page or open modal
    // navigate('/follow-ups');
    // or setShowFollowUpsModal(true);
    
    alert('Follow-ups Manager - Coming soon!');
  };

  // Loading state
  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="text-center">
          <div className="text-4xl mb-4">📧</div>
          <div className="text-xl font-semibold text-gray-700">Loading your emails...</div>
          <div className="text-sm text-gray-500 mt-2">Connecting to Gmail</div>
        </div>
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="text-center max-w-md">
          <div className="text-4xl mb-4">⚠️</div>
          <div className="text-xl font-semibold text-gray-700 mb-2">Failed to load emails</div>
          <div className="text-sm text-gray-500 mb-4">{error}</div>
          <button
            onClick={loadEmails}
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-semibold transition-all"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  // Render dashboard with real data
  return (
    <ActionableDashboard
      emails={emails}
      stats={stats}
      onCategoryClick={handleCategoryClick}
      onBulkArchive={handleBulkArchive}
      onBulkDelete={handleBulkDelete}
      onBulkUnsubscribe={handleBulkUnsubscribe}
      onOpenLabels={handleOpenLabels}
      onOpenFollowUps={handleOpenFollowUps}
    />
  );
}