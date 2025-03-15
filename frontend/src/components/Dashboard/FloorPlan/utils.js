// // src/components/WeddingFloorPlan/utils.js

// // Color scheme for table types
// export const getTableColor = (type, mode) => {
//     if (mode === 'default') {
//       switch (type) {
//         case 'VIP': return 'rgb(248, 113, 113)'; // Red
//         case 'Accessibility': return 'rgb(96, 165, 250)'; // Blue
//         case 'Standard': return 'rgb(74, 222, 128)'; // Green
//         default: return 'rgb(209, 213, 219)'; // Gray
//       }
//     } else if (mode === 'heatmap') {
//       // In heatmap mode, color is based on satisfaction
//       return (satisfaction) => {
//         if (satisfaction >= 95) return 'rgb(34, 197, 94)'; // Green
//         if (satisfaction >= 85) return 'rgb(250, 204, 21)'; // Yellow
//         if (satisfaction >= 75) return 'rgb(249, 115, 22)'; // Orange
//         return 'rgb(239, 68, 68)'; // Red
//       };
//     } else {
//       // Group mode - color by bride/groom side
//       return (side) => {
//         if (side === 'Bride') return 'rgb(244, 114, 182)'; // Pink
//         if (side === 'Groom') return 'rgb(59, 130, 246)'; // Blue
//         return 'rgb(168, 162, 158)'; // Gray
//       };
//     }
//   };
  
//   // Calculate table size based on capacity
//   export const getTableSize = (capacity) => {
//     return capacity * 8 + 20; // Scale table size based on capacity
//   };
  
//   // Get dominant side of a table
//   export const getTableDominantSide = (tableName, tables) => {
//     const table = tables[tableName];
//     if (!table) return 'Mixed';
    
//     const brideCount = table.guests.filter(guest => guest.side === 'Bride').length;
//     const groomCount = table.guests.filter(guest => guest.side === 'Groom').length;
    
//     if (brideCount > groomCount) return 'Bride';
//     if (groomCount > brideCount) return 'Groom';
//     return 'Mixed';
//   };

// utils.js - Table utility functions

// Get table color based on type and view mode
export const getTableColor = (table, viewMode) => {
    // Default color mode - color by table type
    if (viewMode === 'default') {
      switch(table.type) {
        case 'VIP':
          return { bg: 'bg-rose-100', border: 'border-rose-400', text: 'text-rose-800' };
        case 'Accessibility':
          return { bg: 'bg-blue-100', border: 'border-blue-400', text: 'text-blue-800' };
        case 'Standard':
          return { bg: 'bg-green-100', border: 'border-green-400', text: 'text-green-800' };
        default:
          return { bg: 'bg-gray-100', border: 'border-gray-400', text: 'text-gray-800' };
      }
    }
    
    // Heatmap view - color by satisfaction level
    if (viewMode === 'heatmap') {
      const satisfaction = table.satisfaction || 0;
      
      if (satisfaction >= 90) {
        return { bg: 'bg-green-100', border: 'border-green-500', text: 'text-green-800' };
      } else if (satisfaction >= 80) {
        return { bg: 'bg-emerald-100', border: 'border-emerald-500', text: 'text-emerald-800' };
      } else if (satisfaction >= 70) {
        return { bg: 'bg-yellow-100', border: 'border-yellow-500', text: 'text-yellow-800' };
      } else if (satisfaction >= 60) {
        return { bg: 'bg-amber-100', border: 'border-amber-500', text: 'text-amber-800' };
      } else {
        return { bg: 'bg-red-100', border: 'border-red-500', text: 'text-red-800' };
      }
    }
    
    // Groups view - color by dominant side (bride/groom)
    if (viewMode === 'groups') {
      const dominantSide = getTableDominantSide(table);
      
      if (dominantSide === 'Bride') {
        return { bg: 'bg-pink-100', border: 'border-pink-400', text: 'text-pink-800' };
      } else if (dominantSide === 'Groom') {
        return { bg: 'bg-blue-100', border: 'border-blue-400', text: 'text-blue-800' };
      } else {
        // Mixed or no clear dominant side
        return { bg: 'bg-purple-100', border: 'border-purple-400', text: 'text-purple-800' };
      }
    }
    
    // Fallback
    return { bg: 'bg-gray-100', border: 'border-gray-400', text: 'text-gray-800' };
  };
  
  // Get the dominant side (bride or groom) for a table
  export const getTableDominantSide = (table) => {
    if (!table.guests || table.guests.length === 0) return 'Mixed';
    
    const brideCount = table.guests.filter(guest => guest.side === 'Bride').length;
    const groomCount = table.guests.filter(guest => guest.side === 'Groom').length;
    
    if (brideCount > groomCount) return 'Bride';
    if (groomCount > brideCount) return 'Groom';
    return 'Mixed';
  };
  
  // Get appropriate size based on table capacity
  export const getTableSize = (table) => {
    const capacity = table.capacity || 0;
    
    if (capacity <= 4) {
      return 'w-16 h-16'; // Small table
    } else if (capacity <= 8) {
      return 'w-20 h-20'; // Medium table
    } else {
      return 'w-24 h-24'; // Large table
    }
  };