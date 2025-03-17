// /utils/uiUtils.js

/**
 * Get table color based on table type
 */
export function getTableColor(tableName) {
    if (tableName.includes('VIP')) return 'border-red-400';
    if (tableName.includes('Accessibility')) return 'border-blue-400';
    return 'border-green-400';
  }
  
  /**
   * Get guest side color for visual indication
   */
  export function getGuestSideColor(side) {
    if (side === 'Bride') return 'bg-pink-500';
    if (side === 'Groom') return 'bg-blue-500';
    return 'bg-gray-500';
  }
  
  /**
   * Get hierarchy badge color
   */
  export function getHierarchyBadgeColor(hierarchy) {
    if (!hierarchy) return 'bg-gray-200 text-gray-800';
    if (hierarchy.includes('VIP (Father)') || hierarchy.includes('VIP (Mother)')) {
      return 'bg-red-600 text-white';
    }
    if (hierarchy.includes('VIP')) return 'bg-red-500 text-white';
    if (hierarchy.includes('Special Guest')) return 'bg-purple-500 text-white';
    return 'bg-gray-500 text-white';
  }
  
  /**
   * Get status badge color
   */
  export function getStatusBadgeColor(status) {
    if (status === 'Confirmed') return 'bg-green-500 text-white';
    if (status === 'Tentative') return 'bg-yellow-500 text-white';
    if (status === 'Declined') return 'bg-gray-500 text-white';
    if (status === 'Not Sent') return 'bg-blue-500 text-white';
    return 'bg-gray-200 text-gray-800';
  }
  
  /**
   * Format validation message severity with appropriate styling
   */
  export function getSeverityStyle(severity) {
    switch (severity) {
      case 'High':
        return 'text-red-600 font-semibold';
      case 'Medium':
        return 'text-orange-500 font-medium';
      case 'Low':
        return 'text-yellow-500';
      default:
        return 'text-gray-700';
    }
  }
  
  /**
   * Get appropriate icon for a validation issue type
   */
  export function getValidationIcon(type) {
    switch (type) {
      case 'Unassigned Guests':
        return 'user-x';
      case 'Family Separation':
        return 'users';
      case 'Accessibility':
        return 'wheelchair';
      case 'VIP Placement':
        return 'star';
      case 'Side Mixing':
        return 'shuffle';
      case 'Food Choice Diversity':
        return 'utensils';
      case 'Attire Diversity':
        return 'shirt';
      case 'Table Preference':
        return 'heart';
      case 'Table Balance':
        return 'scale';
      default:
        return 'alert-circle';
    }
  }
  
  /**
   * Format table utilization with color coding based on occupancy percentage
   */
  export function getUtilizationStyle(utilizationPercentage) {
    if (utilizationPercentage >= 90) return 'text-red-600 font-bold';
    if (utilizationPercentage >= 80) return 'text-orange-500 font-semibold';
    if (utilizationPercentage >= 70) return 'text-yellow-600';
    if (utilizationPercentage <= 40) return 'text-blue-500';
    return 'text-green-600';
  }
  
  /**
   * Format capacity display for tables
   */
  export function formatTableCapacity(seated, capacity) {
    const utilization = (seated / capacity) * 100;
    let color = 'text-green-600';
    
    if (utilization >= 100) color = 'text-red-600';
    else if (utilization >= 90) color = 'text-orange-500';
    else if (utilization <= 40) color = 'text-blue-500';
    
    return `<span class="${color}">${seated}/${capacity}</span>`;
  }
  
  /**
   * Create tooltip content for a table
   */
  export function createTableTooltip(table) {
    if (!table) return '';
    
    const capacity = table.capacity || 0;
    const seated = table.guests ? table.guests.length : 0;
    const utilization = capacity > 0 ? Math.round((seated / capacity) * 100) : 0;
    
    let specialFeatures = [];
    if (table.name && table.name.includes('VIP')) specialFeatures.push('VIP');
    if (table.name && table.name.includes('Accessibility')) specialFeatures.push('Accessible');
    
    return `
      <div class="p-2">
        <div class="font-bold">${table.name || 'Table'}</div>
        <div>Capacity: ${capacity}</div>
        <div>Seated: ${seated}</div>
        <div>Utilization: ${utilization}%</div>
        ${specialFeatures.length > 0 ? `<div>Features: ${specialFeatures.join(', ')}</div>` : ''}
      </div>
    `;
  }
  
  /**
   * Format hierarchy label for display
   */
  export function formatHierarchyLabel(hierarchy) {
    if (!hierarchy) return '';
    
    // Replace common patterns with more reader-friendly versions
    return hierarchy
      .replace('VIP (Father)', 'Father of Bride/Groom')
      .replace('VIP (Mother)', 'Mother of Bride/Groom')
      .replace('VIP', 'VIP Guest');
  }
  
  /**
   * Create tooltip content for a guest
   */
  export function createGuestTooltip(guest) {
    if (!guest) return '';
    
    return `
      <div class="p-2">
        <div class="font-bold">${guest.name || 'Guest'}</div>
        ${guest.side ? `<div>Side: ${guest.side}</div>` : ''}
        ${guest.hierarchy ? `<div>Role: ${formatHierarchyLabel(guest.hierarchy)}</div>` : ''}
        ${guest.rsvpStatus ? `<div>RSVP: ${guest.rsvpStatus}</div>` : ''}
        ${guest.hasDisability ? `<div class="text-blue-600">Has Accessibility Needs</div>` : ''}
        ${guest.prioritySeating ? `<div class="text-blue-600">Needs Priority Seating</div>` : ''}
        ${guest.foodChoice ? `<div>Food Choice: ${guest.foodChoice}</div>` : ''}
        ${guest.tablePreference ? `<div>Table Preference: ${guest.tablePreference}</div>` : ''}
      </div>
    `;
  }