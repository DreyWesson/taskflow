// // import React from "react";
// // import UtilizationRing from "./StatisticsComponents/UtilizationRing";
// // import StatsGrid from "./StatisticsComponents/StatsGrid";
// // import SideDistribution from "./StatisticsComponents/SideDistribution";

// // function StatisticsPanel({ seatingContext }) {
// //   const { calculateStatistics, tables } = seatingContext;
// //   const stats = calculateStatistics();
  
// //   return (
// //     <div className="p-6 bg-white rounded-lg shadow-sm border border-gray-100 max-w-xl">
// //       <h3 className="text-xl text-gray-800 font-medium mb-6">Assignment Statistics</h3>
      
// //       <div className="grid grid-cols-2 gap-8 mb-8">
// //         {/* Left column - Utilization ring */}
// //         <div className="flex items-center justify-center">
// //           <UtilizationRing utilization={stats.utilization} />
// //         </div>
        
// //         {/* Right column - Stats */}
// //         <StatsGrid 
// //           totalGuests={stats.totalGuests}
// //           availableSeats={stats.availableSeats}
// //           totalTables={Object.keys(tables).length}
// //           totalCapacity={stats.totalCapacity}
// //         />
// //       </div>
      
// //       {/* Side distribution */}
// //       <SideDistribution 
// //         brideCount={stats.brideCount}
// //         groomCount={stats.groomCount}
// //         totalGuests={stats.totalGuests}
// //       />
// //     </div>
// //   );
// // }

// // export default StatisticsPanel;
// import React from "react";

// // Quality Meter component for displaying scored metrics
// function QualityMeter({ label, value, description = null }) {
//   // Determine color based on value (0-100 scale)
//   const getColor = () => {
//     if (value >= 80) return "bg-green-500";
//     if (value >= 60) return "bg-green-400";
//     if (value >= 40) return "bg-yellow-500";
//     if (value >= 20) return "bg-orange-500";
//     return "bg-red-500";
//   };

//   return (
//     <div className="mb-3">
//       <div className="flex justify-between mb-1">
//         <div className="text-sm text-gray-500">
//           {label}
//           {description && (
//             <span className="text-xs ml-1 text-gray-400">
//               {`(${description})`}
//             </span>
//           )}
//         </div>
//         <div className="text-sm font-medium">{Math.round(value)}%</div>
//       </div>
//       <div className="w-full bg-gray-100 rounded-full h-2">
//         <div
//           className={`${getColor()} h-2 rounded-full`}
//           style={{ width: `${value}%` }}
//         />
//       </div>
//     </div>
//   );
// }

// // Main statistics panel component
// function StatisticsPanel({ seatingContext }) {
//   const { calculateStatistics, tables, quality } = seatingContext;
//   const stats = calculateStatistics();

//   console.log(JSON.stringify({ calculateStatistics, tables, quality }))

//   return (
//     <div className="space-y-6">
//       {/* Main metrics - Table utilization */}
//       <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//         <div>
//           {/* Table utilization metric */}
//           <div className="bg-white p-4 rounded-lg border border-gray-200 h-full">
//             <h4 className="text-lg font-medium mb-3 text-gray-800">Table Utilization</h4>
//             <div className="flex items-center mb-4">
//               <div className="relative w-24 h-24">
//                 {/* Circular progress ring */}
//                 <svg className="w-24 h-24 -rotate-90" viewBox="0 0 100 100">
//                   <circle
//                     cx="50"
//                     cy="50"
//                     r="45"
//                     fill="none"
//                     stroke="#e5e7eb"
//                     strokeWidth="10"
//                   />
//                   <circle
//                     cx="50"
//                     cy="50"
//                     r="45"
//                     fill="none"
//                     stroke="#10B981"
//                     strokeWidth="10"
//                     strokeDasharray="283"
//                     strokeDashoffset={283 - (stats.utilization / 100) * 283}
//                     strokeLinecap="round"
//                   />
//                 </svg>
//                 <div className="absolute inset-0 flex flex-col items-center justify-center">
//                   <span className="text-2xl font-bold text-gray-800">{stats.utilization}%</span>
//                 </div>
//               </div>
//               <div className="ml-4 flex-1">
//                 <div className="text-sm text-gray-500 mb-1">Tables: {tables.length}</div>
//                 <div className="text-sm text-gray-500 mb-1">Total Capacity: {stats.totalCapacity}</div>
//                 <div className="text-sm text-gray-500">Available Seats: {stats.availableSeats}</div>
//               </div>
//             </div>
//           </div>
//         </div>

//         <div>
//           {/* Side distribution */}
//           <div className="bg-white p-4 rounded-lg border border-gray-200 h-full">
//             <h4 className="text-lg font-medium mb-3 text-gray-800">Side Distribution</h4>
//             <div className="flex flex-col justify-center h-[calc(100%-2rem)]">
//               {/* Progress bar for bride vs groom */}
//               <div className="w-full h-4 rounded-full overflow-hidden flex mb-2">
//                 <div
//                   className="bg-pink-500 h-4"
//                   style={{ width: `${(stats.brideCount / stats.totalGuests) * 100}%` }}
//                 />
//                 <div
//                   className="bg-blue-500 h-4"
//                   style={{ width: `${(stats.groomCount / stats.totalGuests) * 100}%` }}
//                 />
//                 <div
//                   className="bg-purple-500 h-4"
//                   style={{ width: `${((stats.totalGuests - stats.brideCount - stats.groomCount) / stats.totalGuests) * 100}%` }}
//                 />
//               </div>
//               <div className="flex justify-between">
//                 <span className="flex items-center">
//                   <span className="w-3 h-3 rounded-full bg-pink-500 mr-2"/>
//                   <span className="text-sm font-medium">{stats.brideCount} Bride Side</span>
//                 </span>
//                 <span className="flex items-center">
//                   <span className="w-3 h-3 rounded-full bg-purple-500 mr-2"/>
//                   <span className="text-sm font-medium">{stats.totalGuests - stats.brideCount - stats.groomCount} Both/Other</span>
//                 </span>
//                 <span className="flex items-center">
//                   <span className="text-sm font-medium">{stats.groomCount} Groom Side</span>
//                   <span className="w-3 h-3 rounded-full bg-blue-500 ml-2"/>
//                 </span>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Quality metrics from hierarchical algorithm */}
//       {quality && (
//         <div className="bg-white p-4 rounded-lg border border-gray-200">
//           <h4 className="text-lg font-medium mb-3 text-gray-800">Seating Quality</h4>
//           <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//             <div>
//               {/* Overall quality score */}
//               <QualityMeter
//                 label="Overall Quality Score"
//                 value={quality.overallScore * 100}
//                 description="Weighted average of all factors"
//               />
              
//               {/* Family integrity score */}
//               <QualityMeter
//                 label="Family Integrity"
//                 value={quality.familyIntegrityScore * 100}
//                 description="Families kept together"
//               />
              
//               {/* Relationship score */}
//               <QualityMeter
//                 label="Relationship Strength"
//                 value={quality.relationshipScore * 100}
//                 description="Related people seated together"
//               />
//             </div>
            
//             <div>
//               {/* Side separation score */}
//               <QualityMeter
//                 label="Side Separation"
//                 value={quality.sideSeparationScore * 100}
//                 description="Bride/groom side integrity"
//               />
              
//               {/* Attire matching score */}
//               <QualityMeter
//                 label="Attire Matching"
//                 value={quality.attireMatchingScore * 100}
//                 description="Similar attire grouped together"
//               />
              
//               {/* Balance score (if available) */}
//               {quality.balanceScore && (
//                 <QualityMeter
//                   label="Table Balance"
//                   value={quality.balanceScore * 100}
//                   description="Even distribution of guests"
//                 />
//               )}
//             </div>
//           </div>
//         </div>
//       )}

//       {/* Family statistics if available */}
//       {seatingContext.stats && seatingContext.stats.familyIntegrity && (
//         <div className="bg-white p-4 rounded-lg border border-gray-200">
//           <h4 className="text-lg font-medium mb-3 text-gray-800">Family Seating</h4>
//           <div className="flex items-center mb-2">
//             <div className="flex-1">
//               <div className="flex justify-between mb-1">
//                 <span className="text-sm text-gray-500">Family Integrity</span>
//                 <span className="text-sm font-medium">
//                   {seatingContext.stats.familyIntegrity.intactFamilies} of {seatingContext.stats.familyIntegrity.totalFamilies} families kept together
//                 </span>
//               </div>
//               <div className="w-full bg-gray-100 rounded-full h-2.5">
//                 <div
//                   className="bg-blue-500 h-2.5 rounded-full"
//                   style={{ width: `${seatingContext.stats.familyIntegrity.integrityPercentage}%` }}
//                 />
//               </div>
//             </div>
//           </div>
//           <div className="text-xs text-gray-500 mt-2">
//             Families are considered intact when all members are seated at the same table
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// export default StatisticsPanel;

import React from "react";

// Quality Meter component for displaying scored metrics
function QualityMeter({ label, value, description = null }) {
  // Add safeguard for undefined or NaN values
  const safeValue = (value !== undefined && !isNaN(value)) ? value : 0;
  
  // Determine color based on value (0-100 scale)
  const getColor = () => {
    if (safeValue >= 80) return "bg-green-500";
    if (safeValue >= 60) return "bg-green-400";
    if (safeValue >= 40) return "bg-yellow-500";
    if (safeValue >= 20) return "bg-orange-500";
    return "bg-red-500";
  };

  return (
    <div className="mb-3">
      <div className="flex justify-between mb-1">
        <div className="text-sm text-gray-500">
          {label}
          {description && (
            <span className="text-xs ml-1 text-gray-400">
              {`(${description})`}
            </span>
          )}
        </div>
        <div className="text-sm font-medium">{Math.round(safeValue)}%</div>
      </div>
      <div className="w-full bg-gray-100 rounded-full h-2">
        <div
          className={`${getColor()} h-2 rounded-full`}
          style={{ width: `${safeValue}%` }}
        />
      </div>
    </div>
  );
}

// Main statistics panel component
function StatisticsPanel({ seatingContext }) {
  const { calculateStatistics, tables, quality } = seatingContext || {};
  const stats = calculateStatistics ? calculateStatistics() : {};

  // Add safeguards for undefined properties
  const safeStats = {
    utilization: (stats && stats.utilization !== undefined) ? stats.utilization : 0,
    totalCapacity: (stats && stats.totalCapacity !== undefined) ? stats.totalCapacity : 0,
    availableSeats: (stats && stats.availableSeats !== undefined) ? stats.availableSeats : 0,
    brideCount: (stats && stats.brideCount !== undefined) ? stats.brideCount : 0,
    groomCount: (stats && stats.groomCount !== undefined) ? stats.groomCount : 0,
    totalGuests: (stats && stats.totalGuests !== undefined) ? stats.totalGuests : 0,
  };

  // Ensure totalGuests is not zero to avoid division by zero
  const safeTotal = safeStats.totalGuests || 1;
  
  // Safely compute percentages
  const bridePercentage = (safeStats.brideCount / safeTotal) * 100;
  const groomPercentage = (safeStats.groomCount / safeTotal) * 100;
  const otherPercentage = ((safeTotal - safeStats.brideCount - safeStats.groomCount) / safeTotal) * 100;

  return (
    <div className="space-y-6">
      {/* Main metrics - Table utilization */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          {/* Table utilization metric */}
          <div className="bg-white p-4 rounded-lg border border-gray-200 h-full">
            <h4 className="text-lg font-medium mb-3 text-gray-800">Table Utilization</h4>
            <div className="flex items-center mb-4">
              <div className="relative w-24 h-24">
                {/* Circular progress ring */}
                <svg className="w-24 h-24 -rotate-90" viewBox="0 0 100 100">
                  <circle
                    cx="50"
                    cy="50"
                    r="45"
                    fill="none"
                    stroke="#e5e7eb"
                    strokeWidth="10"
                  />
                  <circle
                    cx="50"
                    cy="50"
                    r="45"
                    fill="none"
                    stroke="#10B981"
                    strokeWidth="10"
                    strokeDasharray="283"
                    strokeDashoffset={283 - (safeStats.utilization / 100) * 283}
                    strokeLinecap="round"
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-2xl font-bold text-gray-800">{Math.round(safeStats.utilization)}%</span>
                </div>
              </div>
              <div className="ml-4 flex-1">
                <div className="text-sm text-gray-500 mb-1">Tables: {tables ? tables.length : 0}</div>
                <div className="text-sm text-gray-500 mb-1">Total Capacity: {safeStats.totalCapacity}</div>
                <div className="text-sm text-gray-500">Available Seats: {safeStats.availableSeats}</div>
              </div>
            </div>
          </div>
        </div>

        <div>
          {/* Side distribution */}
          <div className="bg-white p-4 rounded-lg border border-gray-200 h-full">
            <h4 className="text-lg font-medium mb-3 text-gray-800">Side Distribution</h4>
            <div className="flex flex-col justify-center h-[calc(100%-2rem)]">
              {/* Progress bar for bride vs groom */}
              <div className="w-full h-4 rounded-full overflow-hidden flex mb-2">
                <div
                  className="bg-pink-500 h-4"
                  style={{ width: `${bridePercentage}%` }}
                />
                <div
                  className="bg-blue-500 h-4"
                  style={{ width: `${groomPercentage}%` }}
                />
                <div
                  className="bg-purple-500 h-4"
                  style={{ width: `${otherPercentage}%` }}
                />
              </div>
              <div className="flex justify-between">
                <span className="flex items-center">
                  <span className="w-3 h-3 rounded-full bg-pink-500 mr-2"/>
                  <span className="text-sm font-medium">{safeStats.brideCount} Bride Side</span>
                </span>
                <span className="flex items-center">
                  <span className="w-3 h-3 rounded-full bg-purple-500 mr-2"/>
                  <span className="text-sm font-medium">{safeTotal - safeStats.brideCount - safeStats.groomCount} Both/Other</span>
                </span>
                <span className="flex items-center">
                  <span className="text-sm font-medium">{safeStats.groomCount} Groom Side</span>
                  <span className="w-3 h-3 rounded-full bg-blue-500 ml-2"/>
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Quality metrics from hierarchical algorithm */}
      {quality && (
        <div className="bg-white p-4 rounded-lg border border-gray-200">
          <h4 className="text-lg font-medium mb-3 text-gray-800">Seating Quality</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              {/* Overall quality score */}
              <QualityMeter
                label="Overall Quality Score"
                value={(quality.overallScore || 0) * 100}
                description="Weighted average of all factors"
              />
              
              {/* Family integrity score */}
              <QualityMeter
                label="Family Integrity"
                value={(quality.familyIntegrityScore || 0) * 100}
                description="Families kept together"
              />
              
              {/* Relationship score */}
              <QualityMeter
                label="Relationship Strength"
                value={(quality.relationshipScore || 0) * 100}
                description="Related people seated together"
              />
            </div>
            
            <div>
              {/* Side separation score */}
              <QualityMeter
                label="Side Separation"
                value={(quality.sideSeparationScore || 0) * 100}
                description="Bride/groom side integrity"
              />
              
              {/* Attire matching score */}
              <QualityMeter
                label="Attire Matching"
                value={(quality.attireMatchingScore || 0) * 100}
                description="Similar attire grouped together"
              />
              
              {/* Balance score (if available) */}
              {quality.balanceScore !== undefined && (
                <QualityMeter
                  label="Table Balance"
                  value={(quality.balanceScore || 0) * 100}
                  description="Even distribution of guests"
                />
              )}
            </div>
          </div>
        </div>
      )}

      {/* Family statistics if available */}
      {seatingContext && seatingContext.stats && seatingContext.stats.familyIntegrity && (
        <div className="bg-white p-4 rounded-lg border border-gray-200">
          <h4 className="text-lg font-medium mb-3 text-gray-800">Family Seating</h4>
          <div className="flex items-center mb-2">
            <div className="flex-1">
              <div className="flex justify-between mb-1">
                <span className="text-sm text-gray-500">Family Integrity</span>
                <span className="text-sm font-medium">
                  {seatingContext.stats.familyIntegrity.intactFamilies} of {seatingContext.stats.familyIntegrity.totalFamilies} families kept together
                </span>
              </div>
              <div className="w-full bg-gray-100 rounded-full h-2.5">
                <div
                  className="bg-blue-500 h-2.5 rounded-full"
                  style={{ width: `${seatingContext.stats.familyIntegrity.integrityPercentage || 0}%` }}
                />
              </div>
            </div>
          </div>
          <div className="text-xs text-gray-500 mt-2">
            Families are considered intact when all members are seated at the same table
          </div>
        </div>
      )}
    </div>
  );
}

export default StatisticsPanel;