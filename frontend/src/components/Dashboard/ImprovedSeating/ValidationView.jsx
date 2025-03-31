// import React from "react";
// import ValidationIssue from "./ValidationComponents/ValidationIssue";
// import ValidationWarning from "./ValidationComponents/ValidationWarning";
// import ValidationSuccess from "./ValidationComponents/ValidationSuccess";

// function ValidationView({ validation }) {
//   if (!validation) return null;

//   const hasIssues = validation.issues && validation.issues.length > 0;
//   const hasWarnings = validation.warnings && validation.warnings.length > 0;
//   const isValid = !hasIssues && !hasWarnings;

//   return (
//     <div className="bg-white rounded shadow p-4">
//       <h3 className="text-lg font-medium mb-2">Validation Results</h3>

//       {hasIssues && (
//         <div className="mb-4">
//           <h4 className="text-lg font-medium text-red-700 mb-2">Issues</h4>
//           <ul className="space-y-2">
//             {validation.issues.map((issue, idx) => (
//               <ValidationIssue key={idx} issue={issue} />
//             ))}
//           </ul>
//         </div>
//       )}

//       {hasWarnings && (
//         <div>
//           <h4 className="text-lg font-medium text-yellow-700 mb-2">
//             Warnings
//           </h4>
//           <ul className="space-y-2">
//             {validation.warnings.map((warning, idx) => (
//               <ValidationWarning key={idx} warning={warning} />
//             ))}
//           </ul>
//         </div>
//       )}

//       {isValid && <ValidationSuccess />}
//     </div>
//   );
// }

// export default ValidationView;

import React from "react";
import { AlertTriangle, CheckCircle, XCircle, Info } from "lucide-react";

function ValidationView({ validation, seatingContext }) {
  // Use the warnings from stats if available
  const warnings = validation?.warnings || seatingContext?.stats?.warnings || [];
  const hasWarnings = warnings && warnings.length > 0;
  
  // Group warnings by severity
  const groupedWarnings = {
    high: warnings.filter(w => w.severity === 'high'),
    medium: warnings.filter(w => w.severity === 'medium'),
    low: warnings.filter(w => (!w.severity || w.severity === 'low'))
  };
  
  // Map severity to display classes and icons
  const severityConfig = {
    high: {
      className: "text-red-700 bg-red-50 border-red-200",
      icon: <XCircle size={20} className="text-red-600" />
    },
    medium: {
      className: "text-yellow-700 bg-yellow-50 border-yellow-200",
      icon: <AlertTriangle size={20} className="text-yellow-600" />
    },
    low: {
      className: "text-orange-700 bg-orange-50 border-orange-200",
      icon: <Info size={20} className="text-orange-600" />
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
      <div className="p-4 border-b border-gray-200">
        <h3 className="text-lg font-semibold text-gray-800">Seating Validation</h3>
        <p className="text-sm text-gray-500">
          Checks for potential issues with your seating arrangement
        </p>
      </div>

      <div className="p-4">
        {hasWarnings ? (
          <div className="space-y-4">
            {/* High priority warnings */}
            {groupedWarnings.high.length > 0 && (
              <WarningGroup 
                title="Critical Issues" 
                warnings={groupedWarnings.high} 
                config={severityConfig.high}
                seatingContext={seatingContext}
              />
            )}
            
            {/* Medium priority warnings */}
            {groupedWarnings.medium.length > 0 && (
              <WarningGroup 
                title="Warnings" 
                warnings={groupedWarnings.medium} 
                config={severityConfig.medium}
                seatingContext={seatingContext}
              />
            )}
            
            {/* Low priority warnings */}
            {groupedWarnings.low.length > 0 && (
              <WarningGroup 
                title="Suggestions" 
                warnings={groupedWarnings.low} 
                config={severityConfig.low}
                seatingContext={seatingContext}
              />
            )}
          </div>
        ) : (
          <div className="text-green-700 p-4 bg-green-50 rounded-lg border border-green-200 flex items-start">
            <CheckCircle size={20} className="mr-3 flex-shrink-0 mt-0.5" />
            <div>
              <p className="font-medium mb-1">No issues detected</p>
              <p className="text-sm">
                Your seating arrangement looks good! All guests are assigned to appropriate tables 
                according to the selected strategy and configuration.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// Group of warnings with the same severity
function WarningGroup({ title, warnings, config, seatingContext }) {
  return (
    <div className={`rounded-lg border p-4 ${config.className}`}>
      <h4 className="font-medium flex items-center mb-3">
        {config.icon}
        <span className="ml-2">{title} ({warnings.length})</span>
      </h4>
      <ul className="space-y-3">
        {warnings.map((warning, idx) => (
          <WarningItem 
            key={idx} 
            warning={warning} 
            seatingContext={seatingContext}
          />
        ))}
      </ul>
    </div>
  );
}

// Individual warning item
function WarningItem({ warning, seatingContext }) {
  const [expanded, setExpanded] = React.useState(false);
  
  // Format affected guests into a readable list with names if possible
  const formatAffectedGuests = () => {
    if (!warning.affectedGuests || warning.affectedGuests.length === 0) {
      return null;
    }
    
    // Limit the number of guests shown
    const maxShown = 5;
    const hasMore = warning.affectedGuests.length > maxShown;
    const shownGuests = warning.affectedGuests.slice(0, maxShown);
    
    return (
      <div className="mt-2 text-xs">
        <div className="font-medium mb-1">Affected Guests:</div>
        <ul className="list-disc pl-4">
          {shownGuests.map(guestId => {
            const guest = seatingContext?.getGuestById?.(guestId);
            return (
              <li key={guestId}>
                {guest ? guest.name : guestId}
                {guest?.side && ` (${guest.side} side)`}
                {guest?.relationshipToCouple && ` - ${guest.relationshipToCouple}`}
              </li>
            );
          })}
          {hasMore && (
            <li>...and {warning.affectedGuests.length - maxShown} more</li>
          )}
        </ul>
      </div>
    );
  };
  
  // Format affected tables into a readable list
  const formatAffectedTables = () => {
    if (!warning.affectedTables || warning.affectedTables.length === 0) {
      return null;
    }
    
    // Find table details if context is available
    const tables = warning.affectedTables.map(tableId => {
      if (seatingContext?.tables) {
        const table = seatingContext.tables.find(t => t.id === tableId);
        if (table) {
          return `${table.type || 'Table'} ${table.name || tableId}`;
        }
      }
      return tableId;
    });
    
    return (
      <div className="mt-2 text-xs">
        <div className="font-medium mb-1">Affected Tables:</div>
        <ul className="list-disc pl-4">
          {tables.map((tableName, idx) => (
            <li key={idx}>{tableName}</li>
          ))}
        </ul>
      </div>
    );
  };
  
  return (
    <li className="rounded bg-white bg-opacity-50 p-3">
      <div className="flex justify-between cursor-pointer" onClick={() => setExpanded(!expanded)}>
        <span>{warning.message}</span>
        <button className="ml-2 text-opacity-70 hover:text-opacity-100">
          {expanded ? (
            <ChevronUp size={16} />
          ) : (
            <ChevronDown size={16} />
          )}
        </button>
      </div>
      
      {expanded && (
        <div className="mt-2 pt-2 border-t">
          {warning.detail && (
            <p className="text-sm mb-2">{warning.detail}</p>
          )}
          
          {formatAffectedGuests()}
          {formatAffectedTables()}
          
          {warning.suggestion && (
            <div className="mt-2 text-xs">
              <div className="font-medium">Suggestion:</div>
              <p>{warning.suggestion}</p>
            </div>
          )}
        </div>
      )}
    </li>
  );
}

// Helper component for the chevron icons
function ChevronDown({ size, className }) {
  return (
    <svg 
      width={size} 
      height={size} 
      className={className}
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round"
    >
      <polyline points="6 9 12 15 18 9"></polyline>
    </svg>
  );
}

function ChevronUp({ size, className }) {
  return (
    <svg 
      width={size} 
      height={size} 
      className={className}
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round"
    >
      <polyline points="18 15 12 9 6 15"></polyline>
    </svg>
  );
}

export default ValidationView;