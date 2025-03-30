import React, { useState } from "react";
import {
  Users,
  ClipboardCheck,
  Award,
//   Wheelchair,
  UserCheck,
  Check,
  ArrowLeft,
  ChevronDown,
  ChevronUp,
  FileText,
  Download,
  Printer,
  Share2
} from "lucide-react";

// This component would replace the content in the Configuration tab after auto-assign has completed
function SeatingResultsView({ seatingContext, onBack }) {
  const [expandedTable, setExpandedTable] = useState(null);
  const [expandedSection, setExpandedSection] = useState({
    overview: true,
    quality: true,
    tables: true
  });

  const {
    tables,
    stats,
    quality,
    getTableColor,
    getGuestSideColor,
    getGuestById
  } = seatingContext;

  // Toggle expanded section
  const toggleSection = (section) => {
    setExpandedSection(prev => ({
      ...prev,
      [section]: !prev[section]
    }));
  };

  // Toggle expanded table
  const toggleTable = (tableId) => {
    if (expandedTable === tableId) {
      setExpandedTable(null);
    } else {
      setExpandedTable(tableId);
    }
  };

  // Calculate overall stats
  const calculateOverallStats = () => {
    const totalGuests = tables.reduce((sum, table) => sum + (table.guests?.length || 0), 0);
    const totalCapacity = tables.reduce((sum, table) => sum + (table.capacity || 0), 0);
    const utilization = totalCapacity > 0 ? Math.round((totalGuests / totalCapacity) * 100) : 0;
    
    // Count by side
    let brideCount = 0;
    let groomCount = 0;
    let bothCount = 0;
    
    tables.forEach(table => {
      if (table.guests) {
        table.guests.forEach(guestId => {
          const guest = getGuestById(guestId);
          if (guest) {
            if (guest.side === "Bride") brideCount++;
            else if (guest.side === "Groom") groomCount++;
            else if (guest.side === "Both") bothCount++;
          }
        });
      }
    });
    
    return {
      totalTables: tables.length,
      totalGuests,
      totalCapacity,
      utilization,
      brideCount,
      groomCount,
      bothCount,
      availableSeats: totalCapacity - totalGuests
    };
  };

  const overallStats = calculateOverallStats();

  // Format relationships for display
  const formatRelationship = (guest) => {
    if (guest.isBrideOrGroom) {
      return guest.relationshipToCouple;
    }
    if (guest.isPlusOne) {
      return `${guest.relationship || 'Plus One'} of ${getGuestById(guest.primaryGuestId)?.name || 'Guest'}`;
    }
    return guest.relationshipToCouple || 'Guest';
  };

  const formatScore = (score) => {
    if (typeof score !== 'number') return 'N/A';
    return score.toFixed(1);
  };

  return (
    <div className="bg-white rounded-lg">
      {/* Success header */}
      <div className="bg-green-50 p-4 rounded-t-lg border border-green-200 mb-6">
        <div className="flex items-center">
          <div className="bg-green-500 text-white p-2 rounded-full mr-3">
            <Check size={20} />
          </div>
          <div>
            <h3 className="text-lg font-medium text-green-800">Seating Plan Successfully Generated!</h3>
            <p className="text-sm text-green-700">
              All guests have been successfully assigned to tables based on your preferences.
            </p>
          </div>
        </div>
      </div>

      {/* Action buttons */}
      <div className="flex justify-between mb-6">
        <button 
          onClick={onBack}
          className="flex items-center px-4 py-2 bg-white border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
        >
          <ArrowLeft size={16} className="mr-2" />
          Back to Configuration
        </button>

        <div className="flex space-x-2">
          <button className="flex items-center px-3 py-2 bg-white border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50">
            <Printer size={16} className="mr-1" />
            Print
          </button>
          <button className="flex items-center px-3 py-2 bg-white border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50">
            <Download size={16} className="mr-1" />
            Export
          </button>
          <button className="flex items-center px-3 py-2 bg-white border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50">
            <Share2 size={16} className="mr-1" />
            Share
          </button>
        </div>
      </div>

      {/* Assignment Overview Section */}
      <div className="mb-6 border border-gray-200 rounded-lg overflow-hidden">
        <div 
          className="flex justify-between items-center p-4 bg-gray-50 cursor-pointer"
          onClick={() => toggleSection('overview')}
        >
          <div className="flex items-center">
            <ClipboardCheck size={18} className="mr-2 text-primary-600" />
            <h3 className="font-medium">Assignment Overview</h3>
          </div>
          {expandedSection.overview ? (
            <ChevronUp size={18} className="text-gray-500" />
          ) : (
            <ChevronDown size={18} className="text-gray-500" />
          )}
        </div>
        
        {expandedSection.overview && (
          <div className="p-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Utilization Stat */}
              <div className="bg-white p-4 rounded-lg border border-gray-200">
                <div className="flex justify-between items-center mb-2">
                  <h4 className="text-sm font-medium text-gray-500">Table Utilization</h4>
                </div>
                <div className="flex items-center">
                  {/* Use a circular progress indicator */}
                  <div className="relative w-16 h-16 mr-3">
                    <div className="absolute inset-0 rounded-full bg-gray-100"></div>
                    <div 
                      className="absolute inset-0 rounded-full bg-green-500" 
                      style={{ 
                        clipPath: `polygon(50% 50%, 50% 0%, ${50 + 50 * Math.cos(overallStats.utilization / 100 * 2 * Math.PI)}% ${50 - 50 * Math.sin(overallStats.utilization / 100 * 2 * Math.PI)}%, ${overallStats.utilization > 75 ? '100% 0%, 100% 100%, 0% 100%, 0% 0%' : ''})` 
                      }}
                    ></div>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="text-lg font-bold">{overallStats.utilization}%</span>
                    </div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold">{overallStats.totalGuests} / {overallStats.totalCapacity}</div>
                    <div className="text-sm text-gray-500">Guests Seated / Total Capacity</div>
                  </div>
                </div>
              </div>

              {/* Table Distribution Stat */}
              <div className="bg-white p-4 rounded-lg border border-gray-200">
                <div className="flex justify-between items-center mb-2">
                  <h4 className="text-sm font-medium text-gray-500">Table Distribution</h4>
                </div>
                <div className="flex flex-col">
                  <div className="text-2xl font-bold mb-1">{overallStats.totalTables} Tables</div>
                  <div className="flex flex-wrap gap-2">
                    {(() => {
                      // Count table types
                      const typeCounts = {};
                      tables.forEach(table => {
                        const type = table.type || 'Standard';
                        typeCounts[type] = (typeCounts[type] || 0) + 1;
                      });
                      
                      // Convert to array for rendering
                      return Object.entries(typeCounts)
                        .sort((a, b) => b[1] - a[1])
                        .map(([type, count]) => (
                          <div key={type} className="px-2 py-1 bg-gray-100 rounded-full text-xs font-medium">
                            {count}× {type}
                          </div>
                        ));
                    })()}
                  </div>
                </div>
              </div>

              {/* Side Distribution Stat */}
              <div className="bg-white p-4 rounded-lg border border-gray-200">
                <div className="flex justify-between items-center mb-2">
                  <h4 className="text-sm font-medium text-gray-500">Guest Distribution</h4>
                </div>
                <div className="flex flex-col">
                  <div className="flex items-center mb-2">
                    <div className="w-full h-3 bg-gray-100 rounded-full overflow-hidden">
                      <div className="flex h-full">
                        <div 
                          className="bg-blue-500 h-full" 
                          style={{ width: `${overallStats.totalGuests > 0 ? (overallStats.groomCount / overallStats.totalGuests * 100) : 0}%` }}
                        ></div>
                        <div 
                          className="bg-pink-500 h-full" 
                          style={{ width: `${overallStats.totalGuests > 0 ? (overallStats.brideCount / overallStats.totalGuests * 100) : 0}%` }}
                        ></div>
                        <div 
                          className="bg-purple-500 h-full" 
                          style={{ width: `${overallStats.totalGuests > 0 ? (overallStats.bothCount / overallStats.totalGuests * 100) : 0}%` }}
                        ></div>
                      </div>
                    </div>
                  </div>
                  <div className="flex justify-between text-sm">
                    <div className="flex items-center">
                      <div className="w-3 h-3 rounded-full bg-blue-500 mr-1"></div>
                      <span>{overallStats.groomCount} Groom</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-3 h-3 rounded-full bg-pink-500 mr-1"></div>
                      <span>{overallStats.brideCount} Bride</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-3 h-3 rounded-full bg-purple-500 mr-1"></div>
                      <span>{overallStats.bothCount} Both</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Quality Metrics Section */}
      <div className="mb-6 border border-gray-200 rounded-lg overflow-hidden">
        <div 
          className="flex justify-between items-center p-4 bg-gray-50 cursor-pointer"
          onClick={() => toggleSection('quality')}
        >
          <div className="flex items-center">
            <Award size={18} className="mr-2 text-primary-600" />
            <h3 className="font-medium">Quality Metrics</h3>
          </div>
          {expandedSection.quality ? (
            <ChevronUp size={18} className="text-gray-500" />
          ) : (
            <ChevronDown size={18} className="text-gray-500" />
          )}
        </div>
        
        {expandedSection.quality && (
          <div className="p-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
              {/* Overall Score */}
              <div className="bg-white p-3 rounded-lg border border-gray-200 flex flex-col items-center justify-center">
                <div className="text-sm font-medium text-gray-500 mb-1">Overall Quality</div>
                <div className="text-2xl font-bold">{formatScore(quality?.overallScore)}</div>
                <div className="w-full h-2 bg-gray-100 rounded-full mt-2">
                  <div 
                    className="h-full bg-green-500 rounded-full"
                    style={{ width: `${Math.min(100, (quality?.overallScore || 0) * 33.33)}%` }}
                  ></div>
                </div>
              </div>

              {/* Family Integrity */}
              <div className="bg-white p-3 rounded-lg border border-gray-200 flex flex-col">
                <div className="text-sm font-medium text-gray-500 mb-1">Family Integrity</div>
                <div className="text-xl font-bold">{formatScore(quality?.familyIntegrityScore)}</div>
                <div className="w-full h-2 bg-gray-100 rounded-full mt-2">
                  <div 
                    className="h-full bg-blue-500 rounded-full"
                    style={{ width: `${Math.min(100, (quality?.familyIntegrityScore || 0) * 100)}%` }}
                  ></div>
                </div>
              </div>

              {/* Relationship Score */}
              <div className="bg-white p-3 rounded-lg border border-gray-200 flex flex-col">
                <div className="text-sm font-medium text-gray-500 mb-1">Relationship</div>
                <div className="text-xl font-bold">{formatScore(quality?.relationshipScore)}</div>
                <div className="w-full h-2 bg-gray-100 rounded-full mt-2">
                  <div 
                    className="h-full bg-purple-500 rounded-full"
                    style={{ width: `${Math.min(100, (quality?.relationshipScore || 0) * 10)}%` }}
                  ></div>
                </div>
              </div>

              {/* Side Balance */}
              <div className="bg-white p-3 rounded-lg border border-gray-200 flex flex-col">
                <div className="text-sm font-medium text-gray-500 mb-1">Side Balance</div>
                <div className="text-xl font-bold">{formatScore(quality?.sideBalanceScore)}</div>
                <div className="w-full h-2 bg-gray-100 rounded-full mt-2">
                  <div 
                    className="h-full bg-pink-500 rounded-full"
                    style={{ width: `${Math.min(100, (quality?.sideBalanceScore || 0) * 100)}%` }}
                  ></div>
                </div>
              </div>

              {/* Accessibility */}
              <div className="bg-white p-3 rounded-lg border border-gray-200 flex flex-col">
                <div className="text-sm font-medium text-gray-500 mb-1">Accessibility</div>
                <div className="text-xl font-bold">{formatScore(quality?.accessibilityScore)}</div>
                <div className="w-full h-2 bg-gray-100 rounded-full mt-2">
                  <div 
                    className="h-full bg-yellow-500 rounded-full"
                    style={{ width: `${Math.min(100, (quality?.accessibilityScore || 0) * 100)}%` }}
                  ></div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Table Assignments Section */}
      <div className="mb-6 border border-gray-200 rounded-lg overflow-hidden">
        <div 
          className="flex justify-between items-center p-4 bg-gray-50 cursor-pointer"
          onClick={() => toggleSection('tables')}
        >
          <div className="flex items-center">
            <Users size={18} className="mr-2 text-primary-600" />
            <h3 className="font-medium">Table Assignments</h3>
          </div>
          {expandedSection.tables ? (
            <ChevronUp size={18} className="text-gray-500" />
          ) : (
            <ChevronDown size={18} className="text-gray-500" />
          )}
        </div>
        
        {expandedSection.tables && (
          <div className="p-4">
            {/* Table Cards */}
            <div className="grid grid-cols-1 gap-4">
              {tables.map((table) => (
                <div 
                  key={table.id}
                  className={`border ${getTableColor(table)} rounded-lg overflow-hidden`}
                >
                  {/* Table Header */}
                  <div 
                    className="flex justify-between items-center p-4 bg-white cursor-pointer"
                    onClick={() => toggleTable(table.id)}
                  >
                    <div className="flex items-center">
                      <h4 className="font-medium">{table.type || 'Table'} ({table.id})</h4>
                      {table.specialPurpose && (
                        <span className="ml-2 px-2 py-0.5 bg-purple-100 text-purple-800 text-xs rounded-full">
                          {table.specialPurpose.replace(/-/g, ' ')}
                        </span>
                      )}
                    </div>
                    <div className="flex items-center">
                      <div className="mr-4 text-sm">
                        <span className="font-medium">{table.guests?.length || 0}</span>
                        <span className="text-gray-500">/{table.capacity}</span>
                      </div>
                      {expandedTable === table.id ? (
                        <ChevronUp size={18} className="text-gray-500" />
                      ) : (
                        <ChevronDown size={18} className="text-gray-500" />
                      )}
                    </div>
                  </div>
                  
                  {/* Table Guests */}
                  {expandedTable === table.id && (
                    <div className="bg-gray-50 p-4">
                      {/* Utilization Bar */}
                      <div className="mb-4">
                        <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                          <div 
                            className={`h-full ${
                              table.guests?.length / table.capacity > 0.8 ? 
                                'bg-green-500' : 
                                table.guests?.length / table.capacity > 0.5 ? 
                                  'bg-yellow-500' : 
                                  'bg-red-500'
                            }`}
                            style={{ width: `${(table.guests?.length / table.capacity) * 100}%` }}
                          ></div>
                        </div>
                      </div>
                      
                      {/* Guest List */}
                      {table.guests && table.guests.length > 0 ? (
                        <div className="bg-white rounded-lg border border-gray-200">
                          <table className="min-w-full divide-y divide-gray-200">
                            <thead className="bg-gray-50">
                              <tr>
                                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Guest</th>
                                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Side</th>
                                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Relationship</th>
                                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Special Notes</th>
                              </tr>
                            </thead>
                            <tbody className="bg-white divide-y divide-gray-200">
                              {table.guests.map((guestId) => {
                                const guest = getGuestById(guestId);
                                return (
                                  <tr key={guestId}>
                                    <td className="px-4 py-2 whitespace-nowrap">
                                      <div className="flex items-center">
                                        {guest.isVip && (
                                          <span className="mr-2 text-yellow-500">
                                            <Award size={14} />
                                          </span>
                                        )}
                                        <div className="text-sm font-medium text-gray-900">{guest.name}</div>
                                      </div>
                                    </td>
                                    <td className="px-4 py-2 whitespace-nowrap">
                                      <div className="flex items-center">
                                        <span
                                          className={`inline-block w-3 h-3 rounded-full mr-2 ${getGuestSideColor(guest.side)}`}
                                        ></span>
                                        <div className="text-sm text-gray-500">{guest.side}</div>
                                      </div>
                                    </td>
                                    <td className="px-4 py-2 whitespace-nowrap">
                                      <div className="text-sm text-gray-500">{formatRelationship(guest)}</div>
                                    </td>
                                    <td className="px-4 py-2 whitespace-nowrap">
                                      <div className="flex items-center space-x-2">
                                        {guest.hasAccessibilityNeeds && (
                                          <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                                            {/* <Wheelchair size={12} className="mr-1" /> */}
                                            Accessibility
                                          </span>
                                        )}
                                        {guest.dietary && guest.dietary.length > 0 && (
                                          <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                                            Dietary
                                          </span>
                                        )}
                                        {guest.notes && (
                                          <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                                            <FileText size={12} className="mr-1" />
                                            Notes
                                          </span>
                                        )}
                                      </div>
                                    </td>
                                  </tr>
                                );
                              })}
                            </tbody>
                          </table>
                        </div>
                      ) : (
                        <div className="text-center py-4 text-gray-500">No guests assigned to this table</div>
                      )}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default SeatingResultsView;