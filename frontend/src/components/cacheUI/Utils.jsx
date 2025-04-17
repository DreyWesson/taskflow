import React, { useState, useEffect } from "react";
import { assignSeating } from "./AssignmentTracker";
import { sampleGuests, sampleTables  } from "./seed";

// TableViewPanel Component
const TableViewPanel = ({ table, tableName, getGuestSideColor, onClose }) => {
  return (
    <div className="mt-3">
      <div className="flex justify-between items-center mb-2">
        <h4 className="font-medium text-sm">Assigned Guests:</h4>
        <button
          onClick={onClose}
          className="text-sm text-blue-600 hover:text-blue-800"
        >
          Close
        </button>
      </div>
      <ul className="text-sm text-gray-700 space-y-1">
        {table.guests.map((guest, idx) => (
          <li key={idx} className="flex items-center gap-2">
            <span
              className={`w-2 h-2 rounded-full ${getGuestSideColor(
                guest.side
              )}`}
            ></span>
            <span>{guest.name}</span>
            <span className="text-xs text-gray-500">
              ({guest.hierarchy || "Guest"})
            </span>
            {guest.hasDisability && (
              <span className="text-xs bg-blue-100 text-blue-800 px-1 rounded">
                Accessibility
              </span>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
};

// TableEditPanel Component
// const TableEditPanel = ({
//   table,
//   tableName,
//   availableGuestsForAssignment,
//   getGuestSideColor,
//   onClose,
//   onRemoveGuest,
//   onAddGuest,
// }) => {
//   return (
//     <div className="mt-3">
//       <div className="flex justify-between items-center mb-2">
//         <h4 className="font-medium text-sm">Current Guests:</h4>
//         <button
//           onClick={onClose}
//           className="text-sm text-blue-600 hover:text-blue-800"
//         >
//           Close
//         </button>
//       </div>

//       {/* List of current guests with remove buttons */}
//       {table.guests.length > 0 ? (
//         <ul className="text-sm text-gray-700 space-y-1 mb-4">
//           {table.guests.map((guest, idx) => (
//             <li key={idx} className="flex items-center justify-between">
//               <div className="flex items-center gap-2">
//                 <span
//                   className={`w-2 h-2 rounded-full ${getGuestSideColor(
//                     guest.side
//                   )}`}
//                 ></span>
//                 <span>{guest.name}</span>
//                 <span className="text-xs text-gray-500">
//                   ({guest.hierarchy || "Guest"})
//                 </span>
//                 {guest.hasDisability && (
//                   <span className="text-xs bg-blue-100 text-blue-800 px-1 rounded">
//                     Accessibility
//                   </span>
//                 )}
//               </div>
//               <button
//                 onClick={() => onRemoveGuest(tableName, guest.name)}
//                 className="text-xs text-red-600 hover:text-red-800"
//               >
//                 Remove
//               </button>
//             </li>
//           ))}
//         </ul>
//       ) : (
//         <p className="text-sm text-gray-500 mb-4">
//           No guests assigned to this table yet.
//         </p>
//       )}

//       {/* Only show available guests section if there's room at the table */}
//       {table.availableSeats > 0 && (
//         <>
//           <h4 className="font-medium text-sm mb-1">Available Guests:</h4>
//           {availableGuestsForAssignment.length > 0 ? (
//             <div className="bg-gray-50 p-2 rounded max-h-48 overflow-y-auto">
//               <ul className="text-sm text-gray-700 space-y-1">
//                 {availableGuestsForAssignment.map((guest, idx) => (
//                   <li
//                     key={idx}
//                     className="flex items-center justify-between hover:bg-gray-100 p-1 rounded"
//                   >
//                     <div className="flex items-center gap-2">
//                       <span
//                         className={`w-2 h-2 rounded-full ${getGuestSideColor(
//                           guest.side
//                         )}`}
//                       ></span>
//                       <span>{guest.name}</span>
//                       <span className="text-xs text-gray-500">
//                         ({guest.hierarchy || "Guest"})
//                       </span>
//                       {guest.hasDisability && (
//                         <span className="text-xs bg-blue-100 text-blue-800 px-1 rounded">
//                           Accessibility
//                         </span>
//                       )}
//                     </div>
//                     <button
//                       onClick={() => onAddGuest(tableName, guest)}
//                       className="text-xs text-green-600 hover:text-green-800"
//                     >
//                       Add
//                     </button>
//                   </li>
//                 ))}
//               </ul>
//             </div>
//           ) : (
//             <p className="text-sm text-gray-500">
//               No available guests to assign.
//             </p>
//           )}
//         </>
//       )}
//     </div>
//   );
// };
// Updated TableEditPanel Component with better indication of which table guests are being added to
const TableEditPanel = ({
    table,
    tableName,
    availableGuestsForAssignment,
    getGuestSideColor,
    onClose,
    onRemoveGuest,
    onAddGuest
  }) => {
    return (
      <div className="mt-3">
        <div className="flex justify-between items-center mb-2">
          <h4 className="font-medium text-sm">Current Guests:</h4>
          <button
            onClick={onClose}
            className="text-sm text-blue-600 hover:text-blue-800"
          >
            Close
          </button>
        </div>
        
        {/* List of current guests with remove buttons */}
        {table.guests.length > 0 ? (
          <ul className="text-sm text-gray-700 space-y-1 mb-4">
            {table.guests.map((guest, idx) => (
              <li key={idx} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span
                    className={`w-2 h-2 rounded-full ${getGuestSideColor(
                      guest.side
                    )}`}
                  ></span>
                  <span>{guest.name}</span>
                  <span className="text-xs text-gray-500">
                    ({guest.hierarchy || "Guest"})
                  </span>
                  {guest.hasDisability && (
                    <span className="text-xs bg-blue-100 text-blue-800 px-1 rounded">
                      Accessibility
                    </span>
                  )}
                </div>
                <button
                  onClick={() => onRemoveGuest(tableName, guest.name)}
                  className="text-xs text-red-600 hover:text-red-800"
                >
                  Remove
                </button>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-sm text-gray-500 mb-4">
            No guests assigned to this table yet.
          </p>
        )}
        
        {/* Only show available guests section if there's room at the table */}
        {table.availableSeats > 0 && (
          <>
            <div className="bg-blue-50 p-3 rounded mb-2 flex items-center">
              <svg className="w-5 h-5 text-blue-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
              </svg>
              <div>
                <strong className="font-medium text-blue-700">Adding guests to:</strong> 
                <span className="ml-1 text-blue-700">{tableName}</span>
                <div className="text-xs text-blue-600">{table.availableSeats} seats available</div>
              </div>
            </div>
            
            <h4 className="font-medium text-sm mb-1">Available Guests:</h4>
            {availableGuestsForAssignment.length > 0 ? (
              <div className="bg-gray-50 p-2 rounded max-h-48 overflow-y-auto">
                <ul className="text-sm text-gray-700 space-y-1">
                  {availableGuestsForAssignment.map((guest, idx) => (
                    <li
                      key={idx}
                      className="flex items-center justify-between hover:bg-gray-100 p-1 rounded"
                    >
                      <div className="flex items-center gap-2">
                        <span
                          className={`w-2 h-2 rounded-full ${getGuestSideColor(
                            guest.side
                          )}`}
                        ></span>
                        <span>{guest.name}</span>
                        <span className="text-xs text-gray-500">
                          ({guest.hierarchy || "Guest"})
                        </span>
                        {guest.hasDisability && (
                          <span className="text-xs bg-blue-100 text-blue-800 px-1 rounded">
                            Accessibility
                          </span>
                        )}
                      </div>
                      <button
                        onClick={() => onAddGuest(tableName, guest)}
                        className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded hover:bg-green-200 flex items-center"
                      >
                        <svg className="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path>
                        </svg>
                        Add to {tableName}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            ) : (
              <p className="text-sm text-gray-500">
                No available guests to assign.
              </p>
            )}
          </>
        )}
      </div>
    );
  };

// TableCard Component
const TableCard = ({
  tableName,
  table,
  getTableColor,
  getGuestSideColor,
  viewingTable,
  editingTable,
  toggleViewTable,
  toggleEditTable,
  availableGuestsForAssignment,
  removeGuestFromTable,
  addGuestToTable,
}) => {
  const filledPercentage =
    ((table.capacity - table.availableSeats) / table.capacity) * 100;

  return (
    <div
      className={`mb-6 border-l-4 ${getTableColor(
        tableName
      )} p-4 bg-white rounded shadow`}
    >
      <div className="flex justify-between items-center mb-2">
        <h3 className="text-lg font-medium">{tableName}</h3>
        <div className="flex gap-2">
          <button
            onClick={() => toggleViewTable(tableName)}
            className={`px-3 py-1 text-sm ${
              viewingTable === tableName
                ? "bg-blue-100 text-blue-700"
                : "bg-gray-100"
            } rounded hover:bg-gray-200`}
          >
            VIEW
          </button>
          <button
            onClick={() => toggleEditTable(tableName)}
            className={`px-3 py-1 text-sm ${
              editingTable === tableName
                ? "bg-blue-100 text-blue-700"
                : "bg-gray-100"
            } rounded hover:bg-gray-200`}
          >
            EDIT
          </button>
        </div>
      </div>

      <div className="text-sm text-gray-600">
        {table.capacity - table.availableSeats} seats • {table.availableSeats}{" "}
        available
      </div>

      <div className="text-sm text-gray-600">
        {filledPercentage.toFixed(0)}% filled
      </div>

      {/* Guest list - only shown when viewing */}
      {viewingTable === tableName && table.guests.length > 0 && (
        <TableViewPanel
          table={table}
          tableName={tableName}
          getGuestSideColor={getGuestSideColor}
          onClose={() => toggleViewTable(null)}
        />
      )}

      {/* Edit mode */}
      {editingTable === tableName && (
        <TableEditPanel
          table={table}
          tableName={tableName}
          availableGuestsForAssignment={availableGuestsForAssignment}
          getGuestSideColor={getGuestSideColor}
          onClose={() => toggleEditTable(null)}
          onRemoveGuest={removeGuestFromTable}
          onAddGuest={addGuestToTable}
        />
      )}
    </div>
  );
};

// TablesView Component
const TablesView = ({
  tables,
  getFilteredTables,
  getTableColor,
  getGuestSideColor,
  viewingTable,
  editingTable,
  toggleViewTable,
  toggleEditTable,
  availableGuestsForAssignment,
  removeGuestFromTable,
  addGuestToTable,
}) => {
  const filteredTables = getFilteredTables();

  return (
    <>
      {Object.entries(filteredTables).map(([tableName, table]) => (
        <TableCard
          key={tableName}
          tableName={tableName}
          table={table}
          getTableColor={getTableColor}
          getGuestSideColor={getGuestSideColor}
          viewingTable={viewingTable}
          editingTable={editingTable}
          toggleViewTable={toggleViewTable}
          toggleEditTable={toggleEditTable}
          availableGuestsForAssignment={availableGuestsForAssignment}
          removeGuestFromTable={removeGuestFromTable}
          addGuestToTable={addGuestToTable}
        />
      ))}
    </>
  );
};

// GuestListView Component
const GuestListView = ({ guests, tables, getGuestSideColor }) => {
  // Flatten guest list for easier display
  const flattenedGuests = [];
  guests.forEach((guest) => {
    flattenedGuests.push({ ...guest, isMainGuest: true });

    if (guest.subGuests) {
      guest.subGuests.forEach((subGuest) => {
        flattenedGuests.push({
          ...subGuest,
          isMainGuest: false,
          mainGuest: guest.name,
        });
      });
    }
  });

  return (
    <div className="bg-white rounded shadow overflow-hidden">
      <table className="min-w-full divide-y divide-gray-200">
        <thead className="bg-gray-50">
          <tr>
            <th
              scope="col"
              className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
            >
              Name
            </th>
            <th
              scope="col"
              className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
            >
              Side
            </th>
            <th
              scope="col"
              className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
            >
              Status
            </th>
            <th
              scope="col"
              className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
            >
              Table
            </th>
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray-200">
          {flattenedGuests.map((guest, idx) => {
            // Find which table this guest is assigned to
            let assignedTable = "Not assigned";

            Object.entries(tables).forEach(([tableName, table]) => {
              if (table.guests.some((g) => g.name === guest.name)) {
                assignedTable = tableName;
              }
            });

            return (
              <tr key={idx} className={guest.isMainGuest ? "" : "bg-gray-50"}>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center">
                    <div
                      className={`flex-shrink-0 h-2 w-2 rounded-full ${getGuestSideColor(
                        guest.side
                      )}`}
                    ></div>
                    <div className="ml-4">
                      <div className="text-sm font-medium text-gray-900">
                        {guest.isMainGuest ? guest.name : `↳ ${guest.name}`}
                      </div>
                      <div className="text-xs text-gray-500">
                        {guest.hierarchy}
                      </div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className="text-sm text-gray-900">{guest.side}</span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span
                    className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                      guest.rsvpStatus === "Confirmed"
                        ? "bg-green-100 text-green-800"
                        : "bg-yellow-100 text-yellow-800"
                    }`}
                  >
                    {guest.rsvpStatus}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {assignedTable}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};

// WarningsView Component
const WarningsView = ({ validation }) => {
  return (
    <div className="bg-white rounded shadow p-4">
      {validation.issues.length > 0 && (
        <div className="mb-4">
          <h3 className="text-lg font-medium text-red-700 mb-2">Issues</h3>
          <ul className="space-y-2">
            {validation.issues.map((issue, idx) => (
              <li key={idx} className="flex items-start gap-2 text-red-700">
                <svg
                  className="h-5 w-5 flex-shrink-0"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                    clipRule="evenodd"
                  />
                </svg>
                <span>{issue.message}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {validation.warnings.length > 0 && (
        <div>
          <h3 className="text-lg font-medium text-yellow-700 mb-2">Warnings</h3>
          <ul className="space-y-2">
            {validation.warnings.map((warning, idx) => (
              <li key={idx} className="flex items-start gap-2 text-yellow-700">
                <svg
                  className="h-5 w-5 flex-shrink-0"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z"
                    clipRule="evenodd"
                  />
                </svg>
                <span>{warning.message}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {validation.issues.length === 0 && validation.warnings.length === 0 && (
        <div className="text-green-700">
          <p>
            No issues or warnings found with the current seating arrangement.
          </p>
        </div>
      )}
    </div>
  );
};

// StatisticsPanel Component
const StatisticsPanel = ({ tables }) => {
  // Calculate seating statistics
  const stats = {
    totalGuests: 0,
    totalAssigned: 0,
    totalCapacity: 0,
    availableSeats: 0,
    utilization: 0,
  };

  // Count total guests, capacity and utilization
  Object.values(tables).forEach((table) => {
    stats.totalGuests += table.guests.length;
    stats.totalCapacity += table.capacity;
    stats.availableSeats += table.availableSeats;
  });

  stats.totalAssigned = stats.totalGuests;
  stats.utilization = Math.round(
    (stats.totalAssigned / stats.totalCapacity) * 100
  );

  return (
    <div className="mt-4 p-4 bg-gray-50 border rounded">
      <h3 className="font-medium mb-2">Assignment Statistics</h3>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div>
          <div className="text-sm text-gray-600">Total Guests</div>
          <div className="text-xl font-semibold">{stats.totalAssigned}</div>
        </div>
        <div>
          <div className="text-sm text-gray-600">Available Seats</div>
          <div className="text-xl font-semibold">{stats.availableSeats}</div>
        </div>
        <div>
          <div className="text-sm text-gray-600">Utilization</div>
          <div className="text-xl font-semibold">{stats.utilization}%</div>
        </div>
        <div>
          <div className="text-sm text-gray-600">Total Tables</div>
          <div className="text-xl font-semibold">
            {Object.keys(tables).length}
          </div>
        </div>
      </div>
    </div>
  );
};

// SettingsPreset Component
const SettingsPreset = ({ name, onClick }) => {
  return (
    <button
      onClick={onClick}
      className="px-3 py-1 text-sm bg-gray-100 rounded hover:bg-gray-200"
    >
      {name}
    </button>
  );
};

// ConfigPanel Component
const ConfigPanel = ({
  settings,
  updateSetting,
  applyPreset,
  resetSettings,
  advancedVisible,
  setAdvancedVisible,
}) => {
  return (
    <div className="mb-6 p-4 bg-white rounded shadow">
      <h3 className="text-lg font-medium mb-3">Seating Configuration</h3>

      <div className="mb-4">
        <label className="flex items-center gap-2 cursor-pointer">
          <input
            type="checkbox"
            checked={settings.keepFamiliesTogether}
            onChange={(e) =>
              updateSetting(null, "keepFamiliesTogether", e.target.checked)
            }
            className="rounded"
          />
          <span>Prioritize keeping families together</span>
        </label>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* First column - Seating Priorities */}
        <div>
          <h4 className="font-medium mb-2">Seating Priorities</h4>
          <div className="space-y-4">
            <div>
              <label className="flex justify-between">
                <span className="block text-sm">Family Group</span>
                <span className="text-sm font-medium">
                  {settings.priorityWeights.familyGroup}
                </span>
              </label>
              <input
                type="range"
                min="0"
                max="15"
                value={settings.priorityWeights.familyGroup}
                onChange={(e) =>
                  updateSetting(
                    "priorityWeights",
                    "familyGroup",
                    parseInt(e.target.value)
                  )
                }
                className="w-full"
              />
              <div className="flex justify-between text-xs text-gray-500">
                <span>Not Important</span>
                <span>Very Important</span>
              </div>
            </div>

            <div>
              <label className="flex justify-between">
                <span className="block text-sm">Hierarchy (VIP Status)</span>
                <span className="text-sm font-medium">
                  {settings.priorityWeights.hierarchy}
                </span>
              </label>
              <input
                type="range"
                min="0"
                max="15"
                value={settings.priorityWeights.hierarchy}
                onChange={(e) =>
                  updateSetting(
                    "priorityWeights",
                    "hierarchy",
                    parseInt(e.target.value)
                  )
                }
                className="w-full"
              />
              <div className="flex justify-between text-xs text-gray-500">
                <span>Not Important</span>
                <span>Very Important</span>
              </div>
            </div>

            <div>
              <label className="flex justify-between">
                <span className="block text-sm">Side (Bride/Groom)</span>
                <span className="text-sm font-medium">
                  {settings.priorityWeights.side}
                </span>
              </label>
              <input
                type="range"
                min="0"
                max="15"
                value={settings.priorityWeights.side}
                onChange={(e) =>
                  updateSetting(
                    "priorityWeights",
                    "side",
                    parseInt(e.target.value)
                  )
                }
                className="w-full"
              />
              <div className="flex justify-between text-xs text-gray-500">
                <span>Mix Freely</span>
                <span>Keep Separate</span>
              </div>
            </div>
          </div>
        </div>

        {/* Second column - Special Needs */}
        <div>
          <h4 className="font-medium mb-2">Special Needs & Preferences</h4>
          <div className="space-y-4">
            <div>
              <label className="flex justify-between">
                <span className="block text-sm">Disability Accommodation</span>
                <span className="text-sm font-medium">
                  {settings.priorityWeights.disability}
                </span>
              </label>
              <input
                type="range"
                min="0"
                max="15"
                value={settings.priorityWeights.disability}
                onChange={(e) =>
                  updateSetting(
                    "priorityWeights",
                    "disability",
                    parseInt(e.target.value)
                  )
                }
                className="w-full"
              />
              <div className="flex justify-between text-xs text-gray-500">
                <span>Optional</span>
                <span>Mandatory</span>
              </div>
            </div>

            <div>
              <label className="flex justify-between">
                <span className="block text-sm">Priority Seating</span>
                <span className="text-sm font-medium">
                  {settings.priorityWeights.prioritySeating}
                </span>
              </label>
              <input
                type="range"
                min="0"
                max="15"
                value={settings.priorityWeights.prioritySeating}
                onChange={(e) =>
                  updateSetting(
                    "priorityWeights",
                    "prioritySeating",
                    parseInt(e.target.value)
                  )
                }
                className="w-full"
              />
              <div className="flex justify-between text-xs text-gray-500">
                <span>Ignore</span>
                <span>Respect</span>
              </div>
            </div>

            <div>
              <label className="flex justify-between">
                <span className="block text-sm">RSVP Status</span>
                <span className="text-sm font-medium">
                  {settings.priorityWeights.rsvpStatus}
                </span>
              </label>
              <input
                type="range"
                min="0"
                max="15"
                value={settings.priorityWeights.rsvpStatus}
                onChange={(e) =>
                  updateSetting(
                    "priorityWeights",
                    "rsvpStatus",
                    parseInt(e.target.value)
                  )
                }
                className="w-full"
              />
              <div className="flex justify-between text-xs text-gray-500">
                <span>Equal</span>
                <span>Confirmed First</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Third row - Preference Matching */}
      <div className="mt-6">
        <h4 className="font-medium mb-2">Preference Matching</h4>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="flex justify-between">
              <span className="block text-sm">Food Choice</span>
              <span className="text-sm font-medium">
                {settings.priorityWeights.foodChoice}
              </span>
            </label>
            <input
              type="range"
              min="0"
              max="10"
              value={settings.priorityWeights.foodChoice}
              onChange={(e) =>
                updateSetting(
                  "priorityWeights",
                  "foodChoice",
                  parseInt(e.target.value)
                )
              }
              className="w-full"
            />
            <div className="flex justify-between text-xs text-gray-500">
              <span>Ignore</span>
              <span>Group</span>
            </div>
          </div>

          <div>
            <label className="flex justify-between">
              <span className="block text-sm">Attire</span>
              <span className="text-sm font-medium">
                {settings.priorityWeights.attire}
              </span>
            </label>
            <input
              type="range"
              min="0"
              max="10"
              value={settings.priorityWeights.attire}
              onChange={(e) =>
                updateSetting(
                  "priorityWeights",
                  "attire",
                  parseInt(e.target.value)
                )
              }
              className="w-full"
            />
            <div className="flex justify-between text-xs text-gray-500">
              <span>Mix</span>
              <span>Match</span>
            </div>
          </div>

          <div>
            <label className="flex justify-between">
              <span className="block text-sm">Table Preference</span>
              <span className="text-sm font-medium">
                {settings.priorityWeights.tablePreference || 0}
              </span>
            </label>
            <input
              type="range"
              min="0"
              max="10"
              value={settings.priorityWeights.tablePreference || 0}
              onChange={(e) =>
                updateSetting(
                  "priorityWeights",
                  "tablePreference",
                  parseInt(e.target.value)
                )
              }
              className="w-full"
            />
            <div className="flex justify-between text-xs text-gray-500">
              <span>Ignore</span>
              <span>Honor</span>
            </div>
          </div>
        </div>
      </div>

      {/* Presets and Actions */}
      <div className="mt-6 flex flex-wrap gap-2">
        <SettingsPreset
          name="Balanced"
          onClick={() => applyPreset("balanced")}
        />
        <SettingsPreset
          name="Family Focused"
          onClick={() => applyPreset("familyFocused")}
        />
        <SettingsPreset
          name="Hierarchy Focused"
          onClick={() => applyPreset("hierarchyFocused")}
        />
        <SettingsPreset
          name="Accessibility Focused"
          onClick={() => applyPreset("accessibilityFocused")}
        />

        <button
          onClick={resetSettings}
          className="px-3 py-1 text-sm bg-gray-100 rounded hover:bg-gray-200 ml-auto"
        >
          Reset to Default
        </button>
      </div>

      {/* Advanced Options */}
      <div className="mt-6 pt-4 border-t border-gray-200">
        <div className="flex items-center justify-between">
          <h4 className="font-medium">Advanced Options</h4>
          <button
            onClick={() => setAdvancedVisible(!advancedVisible)}
            className="text-sm text-blue-600 hover:text-blue-800"
          >
            {advancedVisible ? "Hide" : "Show"}
          </button>
        </div>

        {advancedVisible && (
          <div className="mt-3 space-y-3">
            <div>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={settings.strictHierarchySeparation}
                  onChange={(e) =>
                    updateSetting(
                      null,
                      "strictHierarchySeparation",
                      e.target.checked
                    )
                  }
                  className="rounded"
                />
                <span className="text-sm">
                  Strict hierarchy separation (don't mix VIPs with general
                  guests)
                </span>
              </label>
            </div>

            <div>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={settings.allowSplitFamilies}
                  onChange={(e) =>
                    updateSetting(null, "allowSplitFamilies", e.target.checked)
                  }
                  className="rounded"
                />
                <span className="text-sm">
                  Allow splitting families when necessary
                </span>
              </label>
            </div>

            <div>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={settings.balanceTables}
                  onChange={(e) =>
                    updateSetting(null, "balanceTables", e.target.checked)
                  }
                  className="rounded"
                />
                <span className="text-sm">
                  Balance table sizes (distribute guests evenly)
                </span>
              </label>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

// Main SeatingManager Component
function SeatingManager2({ initialGuests = [], initialTables = {} }) {
  // State management
  const [guests, setGuests] = useState(initialGuests);
  const [tables, setTables] = useState(initialTables);
  const [validation, setValidation] = useState(null);
  const [loading, setLoading] = useState(false);
  const [assignmentComplete, setAssignmentComplete] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [activeTab, setActiveTab] = useState("tables");
  const [configVisible, setConfigVisible] = useState(false);
  const [viewingTable, setViewingTable] = useState(null);
  const [editingTable, setEditingTable] = useState(null);
  const [availableGuestsForAssignment, setAvailableGuestsForAssignment] =
    useState([]);
  const [advancedVisible, setAdvancedVisible] = useState(false);
  const [settings, setSettings] = useState({
    keepFamiliesTogether: true,
    priorityWeights: {
      familyGroup: 15,
      hierarchy: 10,
      disability: 9,
      side: 7,
      foodChoice: 5,
      attire: 3,
      rsvpStatus: 8,
      tablePreference: 6,
    },
    strictHierarchySeparation: false,
    allowSplitFamilies: true,
    balanceTables: true,
  });

  // Predefined presets
  const presets = {
    balanced: {
      keepFamiliesTogether: true,
      priorityWeights: {
        familyGroup: 10,
        hierarchy: 10,
        disability: 10,
        prioritySeating: 8,
        side: 7,
        foodChoice: 5,
        attire: 3,
        rsvpStatus: 8,
        tablePreference: 6,
      },
    },
    familyFocused: {
      keepFamiliesTogether: true,
      priorityWeights: {
        familyGroup: 15,
        hierarchy: 8,
        disability: 10,
        prioritySeating: 6,
        side: 5,
        foodChoice: 4,
        attire: 2,
        rsvpStatus: 7,
        tablePreference: 4,
      },
    },
    hierarchyFocused: {
      keepFamiliesTogether: false,
      priorityWeights: {
        familyGroup: 5,
        hierarchy: 15,
        disability: 10,
        prioritySeating: 8,
        side: 7,
        foodChoice: 3,
        attire: 4,
        rsvpStatus: 8,
        tablePreference: 5,
      },
      strictHierarchySeparation: true,
    },
    accessibilityFocused: {
      keepFamiliesTogether: true,
      priorityWeights: {
        familyGroup: 10,
        hierarchy: 7,
        disability: 15,
        prioritySeating: 12,
        side: 5,
        foodChoice: 4,
        attire: 2,
        rsvpStatus: 6,
        tablePreference: 8,
      },
    },
  };

  // Load default data if not provided
  useEffect(() => {
    if (initialGuests.length === 0) {
      loadSampleGuestData();
    }
  }, []);

  useEffect(() => {
    if (Object.keys(initialTables).length === 0) {
      // Setup default tables based on screenshot
      setTables(() => sampleTables);
    }
  }, []);

  // Update available guests for assignment when editing a table
  useEffect(() => {
    if (editingTable) {
      // Create a flat list of all guests
      const allGuests = flattenGuestList(guests);

      // Filter to those who aren't already assigned to another table
      const assignedGuests = new Set();
      Object.entries(tables).forEach(([tableName, table]) => {
        if (tableName !== editingTable) {
          table.guests.forEach((guest) => {
            assignedGuests.add(guest.name);
          });
        }
      });

      // Filter to available guests
      const available = allGuests.filter(
        (guest) => !assignedGuests.has(guest.name)
      );
      setAvailableGuestsForAssignment(available);
    }
  }, [editingTable, tables, guests]);

  // Load sample guest data
  const loadSampleGuestData = () => {
    setGuests(() => sampleGuests);
  };

  // Function to flatten guest list (from the original assignSeating algorithm)
  function flattenGuestList(guests) {
    const flatList = [];

    guests.forEach((guest) => {
      // Add main guest
      const mainGuest = { ...guest, isMainGuest: true };
      delete mainGuest.subGuests;
      flatList.push(mainGuest);

      // Add all subguests if they exist
      if (guest.subGuests && guest.subGuests.length > 0) {
        guest.subGuests.forEach((subGuest) => {
          flatList.push({
            ...subGuest,
            isMainGuest: false,
            mainGuestName: guest.name,
          });
        });
      }
    });

    return flatList;
  }

  // Handle auto-assignment of guests to tables
  const handleAutoAssign = () => {
    setLoading(true);

    // Using setTimeout to prevent UI from freezing
    setTimeout(() => {
      try {
        // Run the seating algorithm
        const result = assignSeating(guests, tables);

        // Update state with results
        setTables(result.tables);
        setValidation(result.validation);
        setAssignmentComplete(true);
      } catch (error) {
        console.error("Error assigning seats:", error);
      } finally {
        setLoading(false);
      }
    }, 100);
  };

  // Calculate seating statistics
  const calculateStatistics = (assignedTables) => {
    const stats = {
      totalGuests: 0,
      totalAssigned: 0,
      totalCapacity: 0,
      availableSeats: 0,
      utilization: 0,
    };

    // Count total guests, capacity and utilization
    Object.values(assignedTables).forEach((table) => {
      stats.totalGuests += table.guests.length;
      stats.totalCapacity += table.capacity;
      stats.availableSeats += table.availableSeats;
    });

    stats.totalAssigned = stats.totalGuests;
    stats.utilization = Math.round(
      (stats.totalAssigned / stats.totalCapacity) * 100
    );

    return stats;
  };

  // Filter tables based on search term
  const getFilteredTables = () => {
    if (!searchTerm) return tables;

    const filteredTables = {};
    Object.entries(tables).forEach(([tableName, table]) => {
      if (tableName.toLowerCase().includes(searchTerm.toLowerCase())) {
        filteredTables[tableName] = table;
      }
    });

    return filteredTables;
  };

  // Get color for table based on type
  const getTableColor = (tableName) => {
    if (tableName.includes("VIP")) return "border-red-400";
    if (tableName.includes("Accessibility")) return "border-blue-400";
    return "border-green-400";
  };

  // Get color for guest side (bride/groom)
  const getGuestSideColor = (side) => {
    if (side === "Bride") return "bg-pink-500";
    if (side === "Groom") return "bg-blue-500";
    return "bg-gray-500";
  };

  // Reset all table assignments
  const handleResetAssignments = () => {
    const resetTables = {};

    // Reset each table to empty
    Object.entries(tables).forEach(([tableName, table]) => {
      resetTables[tableName] = {
        ...table,
        availableSeats: table.capacity,
        guests: [],
      };
    });

    setTables(resetTables);
    setAssignmentComplete(false);
    setValidation(null);
  };

  // Toggle viewing table details
  const toggleViewTable = (tableName) => {
    if (viewingTable === tableName) {
      setViewingTable(null);
    } else {
      setViewingTable(tableName);
      // Close editing mode if open
      setEditingTable(null);
    }
  };

  // Toggle editing table
  const toggleEditTable = (tableName) => {
    if (editingTable === tableName) {
      setEditingTable(null);
    } else {
      setEditingTable(tableName);
      // Close viewing mode if open
      setViewingTable(null);
    }
  };

  // Add guest to table
  const addGuestToTable = (tableName, guest) => {
    if (!tables[tableName] || tables[tableName].availableSeats <= 0) return;

    const updatedTables = { ...tables };
    updatedTables[tableName].guests.push({ ...guest, assigned: true });
    updatedTables[tableName].availableSeats--;

    setTables(updatedTables);
  };

  // Remove guest from table
  const removeGuestFromTable = (tableName, guestName) => {
    if (!tables[tableName]) return;

    const updatedTables = { ...tables };
    const guestIndex = updatedTables[tableName].guests.findIndex(
      (g) => g.name === guestName
    );

    if (guestIndex !== -1) {
      updatedTables[tableName].guests.splice(guestIndex, 1);
      updatedTables[tableName].availableSeats++;
      setTables(updatedTables);
    }
  };

  // Apply a preset configuration
  const applyPreset = (presetName) => {
    if (presets[presetName]) {
      setSettings(presets[presetName]);
    }
  };

  // Reset to default settings
  const resetSettings = () => {
    setSettings({
      keepFamiliesTogether: true,
      priorityWeights: {
        familyGroup: 15,
        hierarchy: 10,
        disability: 9,
        prioritySeating: 8,
        side: 7,
        foodChoice: 5,
        attire: 3,
        rsvpStatus: 8,
        tablePreference: 6,
      },
      strictHierarchySeparation: false,
      allowSplitFamilies: true,
      balanceTables: true,
    });
  };

  // Update settings value
  const updateSetting = (category, name, value) => {
    setSettings((prev) => {
      if (category) {
        return {
          ...prev,
          [category]: {
            ...prev[category],
            [name]: value,
          },
        };
      } else {
        return {
          ...prev,
          [name]: value,
        };
      }
    });
  };

  // Render table edit mode
  const renderTableEditMode = (tableName, table) => {
    return (
      <div className="mt-3">
        <div className="flex justify-between items-center mb-2">
          <h4 className="font-medium text-sm">Current Guests:</h4>
          <button
            onClick={() => toggleEditTable(null)}
            className="text-sm text-blue-600 hover:text-blue-800"
          >
            Close
          </button>
        </div>

        {/* List of current guests with remove buttons */}
        {table.guests.length > 0 ? (
          <ul className="text-sm text-gray-700 space-y-1 mb-4">
            {table.guests.map((guest, idx) => (
              <li key={idx} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span
                    className={`w-2 h-2 rounded-full ${getGuestSideColor(
                      guest.side
                    )}`}
                  ></span>
                  <span>{guest.name}</span>
                  <span className="text-xs text-gray-500">
                    ({guest.hierarchy || "Guest"})
                  </span>
                  {guest.hasDisability && (
                    <span className="text-xs bg-blue-100 text-blue-800 px-1 rounded">
                      Accessibility
                    </span>
                  )}
                </div>
                <button
                  onClick={() => removeGuestFromTable(tableName, guest.name)}
                  className="text-xs text-red-600 hover:text-red-800"
                >
                  Remove
                </button>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-sm text-gray-500 mb-4">
            No guests assigned to this table yet.
          </p>
        )}

        {/* Only show available guests section if there's room at the table */}
        {table.availableSeats > 0 && (
          <>
            <h4 className="font-medium text-sm mb-1">Available Guests:</h4>
            {availableGuestsForAssignment.length > 0 ? (
              <div className="bg-gray-50 p-2 rounded max-h-48 overflow-y-auto">
                <ul className="text-sm text-gray-700 space-y-1">
                  {availableGuestsForAssignment.map((guest, idx) => (
                    <li
                      key={idx}
                      className="flex items-center justify-between hover:bg-gray-100 p-1 rounded"
                    >
                      <div className="flex items-center gap-2">
                        <span
                          className={`w-2 h-2 rounded-full ${getGuestSideColor(
                            guest.side
                          )}`}
                        ></span>
                        <span>{guest.name}</span>
                        <span className="text-xs text-gray-500">
                          ({guest.hierarchy || "Guest"})
                        </span>
                        {guest.hasDisability && (
                          <span className="text-xs bg-blue-100 text-blue-800 px-1 rounded">
                            Accessibility
                          </span>
                        )}
                      </div>
                      <button
                        onClick={() => addGuestToTable(tableName, guest)}
                        className="text-xs text-green-600 hover:text-green-800"
                      >
                        Add
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            ) : (
              <p className="text-sm text-gray-500">
                No available guests to assign.
              </p>
            )}
          </>
        )}
      </div>
    );
  };

  // Render config panel
  const renderConfigPanel = () => {
    if (!configVisible) return null;

    return (
      <div className="mb-6 p-4 bg-white rounded shadow">
        <h3 className="text-lg font-medium mb-3">Seating Configuration</h3>

        <div className="mb-4">
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={settings.keepFamiliesTogether}
              onChange={(e) =>
                updateSetting(null, "keepFamiliesTogether", e.target.checked)
              }
              className="rounded"
            />
            <span>Prioritize keeping families together</span>
          </label>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* First column - Seating Priorities */}
          <div>
            <h4 className="font-medium mb-2">Seating Priorities</h4>
            <div className="space-y-4">
              <div>
                <label className="flex justify-between">
                  <span className="block text-sm">Family Group</span>
                  <span className="text-sm font-medium">
                    {settings.priorityWeights.familyGroup}
                  </span>
                </label>
                <input
                  type="range"
                  min="0"
                  max="15"
                  value={settings.priorityWeights.familyGroup}
                  onChange={(e) =>
                    updateSetting(
                      "priorityWeights",
                      "familyGroup",
                      parseInt(e.target.value)
                    )
                  }
                  className="w-full"
                />
                <div className="flex justify-between text-xs text-gray-500">
                  <span>Not Important</span>
                  <span>Very Important</span>
                </div>
              </div>

              <div>
                <label className="flex justify-between">
                  <span className="block text-sm">Hierarchy (VIP Status)</span>
                  <span className="text-sm font-medium">
                    {settings.priorityWeights.hierarchy}
                  </span>
                </label>
                <input
                  type="range"
                  min="0"
                  max="15"
                  value={settings.priorityWeights.hierarchy}
                  onChange={(e) =>
                    updateSetting(
                      "priorityWeights",
                      "hierarchy",
                      parseInt(e.target.value)
                    )
                  }
                  className="w-full"
                />
                <div className="flex justify-between text-xs text-gray-500">
                  <span>Not Important</span>
                  <span>Very Important</span>
                </div>
              </div>

              <div>
                <label className="flex justify-between">
                  <span className="block text-sm">Side (Bride/Groom)</span>
                  <span className="text-sm font-medium">
                    {settings.priorityWeights.side}
                  </span>
                </label>
                <input
                  type="range"
                  min="0"
                  max="15"
                  value={settings.priorityWeights.side}
                  onChange={(e) =>
                    updateSetting(
                      "priorityWeights",
                      "side",
                      parseInt(e.target.value)
                    )
                  }
                  className="w-full"
                />
                <div className="flex justify-between text-xs text-gray-500">
                  <span>Mix Freely</span>
                  <span>Keep Separate</span>
                </div>
              </div>
            </div>
          </div>

          {/* Second column - Special Needs */}
          <div>
            <h4 className="font-medium mb-2">Special Needs & Preferences</h4>
            <div className="space-y-4">
              <div>
                <label className="flex justify-between">
                  <span className="block text-sm">
                    Disability Accommodation
                  </span>
                  <span className="text-sm font-medium">
                    {settings.priorityWeights.disability}
                  </span>
                </label>
                <input
                  type="range"
                  min="0"
                  max="15"
                  value={settings.priorityWeights.disability}
                  onChange={(e) =>
                    updateSetting(
                      "priorityWeights",
                      "disability",
                      parseInt(e.target.value)
                    )
                  }
                  className="w-full"
                />
                <div className="flex justify-between text-xs text-gray-500">
                  <span>Optional</span>
                  <span>Mandatory</span>
                </div>
              </div>

              <div>
                <label className="flex justify-between">
                  <span className="block text-sm">Priority Seating</span>
                  <span className="text-sm font-medium">
                    {settings.priorityWeights.prioritySeating}
                  </span>
                </label>
                <input
                  type="range"
                  min="0"
                  max="15"
                  value={settings.priorityWeights.prioritySeating}
                  onChange={(e) =>
                    updateSetting(
                      "priorityWeights",
                      "prioritySeating",
                      parseInt(e.target.value)
                    )
                  }
                  className="w-full"
                />
                <div className="flex justify-between text-xs text-gray-500">
                  <span>Ignore</span>
                  <span>Respect</span>
                </div>
              </div>

              <div>
                <label className="flex justify-between">
                  <span className="block text-sm">RSVP Status</span>
                  <span className="text-sm font-medium">
                    {settings.priorityWeights.rsvpStatus}
                  </span>
                </label>
                <input
                  type="range"
                  min="0"
                  max="15"
                  value={settings.priorityWeights.rsvpStatus}
                  onChange={(e) =>
                    updateSetting(
                      "priorityWeights",
                      "rsvpStatus",
                      parseInt(e.target.value)
                    )
                  }
                  className="w-full"
                />
                <div className="flex justify-between text-xs text-gray-500">
                  <span>Equal</span>
                  <span>Confirmed First</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Third row - Preference Matching */}
        <div className="mt-6">
          <h4 className="font-medium mb-2">Preference Matching</h4>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="flex justify-between">
                <span className="block text-sm">Food Choice</span>
                <span className="text-sm font-medium">
                  {settings.priorityWeights.foodChoice}
                </span>
              </label>
              <input
                type="range"
                min="0"
                max="10"
                value={settings.priorityWeights.foodChoice}
                onChange={(e) =>
                  updateSetting(
                    "priorityWeights",
                    "foodChoice",
                    parseInt(e.target.value)
                  )
                }
                className="w-full"
              />
              <div className="flex justify-between text-xs text-gray-500">
                <span>Ignore</span>
                <span>Group</span>
              </div>
            </div>

            <div>
              <label className="flex justify-between">
                <span className="block text-sm">Attire</span>
                <span className="text-sm font-medium">
                  {settings.priorityWeights.attire}
                </span>
              </label>
              <input
                type="range"
                min="0"
                max="10"
                value={settings.priorityWeights.attire}
                onChange={(e) =>
                  updateSetting(
                    "priorityWeights",
                    "attire",
                    parseInt(e.target.value)
                  )
                }
                className="w-full"
              />
              <div className="flex justify-between text-xs text-gray-500">
                <span>Mix</span>
                <span>Match</span>
              </div>
            </div>

            <div>
              <label className="flex justify-between">
                <span className="block text-sm">Table Preference</span>
                <span className="text-sm font-medium">
                  {settings.priorityWeights.tablePreference || 0}
                </span>
              </label>
              <input
                type="range"
                min="0"
                max="10"
                value={settings.priorityWeights.tablePreference || 0}
                onChange={(e) =>
                  updateSetting(
                    "priorityWeights",
                    "tablePreference",
                    parseInt(e.target.value)
                  )
                }
                className="w-full"
              />
              <div className="flex justify-between text-xs text-gray-500">
                <span>Ignore</span>
                <span>Honor</span>
              </div>
            </div>
          </div>
        </div>

        {/* Presets and Actions */}
        <div className="mt-6 flex flex-wrap gap-2">
          <button
            onClick={() => applyPreset("balanced")}
            className="px-3 py-1 text-sm bg-gray-100 rounded hover:bg-gray-200"
          >
            Balanced
          </button>
          <button
            onClick={() => applyPreset("familyFocused")}
            className="px-3 py-1 text-sm bg-gray-100 rounded hover:bg-gray-200"
          >
            Family Focused
          </button>
          <button
            onClick={() => applyPreset("hierarchyFocused")}
            className="px-3 py-1 text-sm bg-gray-100 rounded hover:bg-gray-200"
          >
            Hierarchy Focused
          </button>
          <button
            onClick={() => applyPreset("accessibilityFocused")}
            className="px-3 py-1 text-sm bg-gray-100 rounded hover:bg-gray-200"
          >
            Accessibility Focused
          </button>
          <button
            onClick={resetSettings}
            className="px-3 py-1 text-sm bg-gray-100 rounded hover:bg-gray-200 ml-auto"
          >
            Reset to Default
          </button>
        </div>

        {/* Advanced Options */}
        <div className="mt-6 pt-4 border-t border-gray-200">
          <div className="flex items-center justify-between">
            <h4 className="font-medium">Advanced Options</h4>
            <button
              onClick={() => setAdvancedVisible(!advancedVisible)}
              className="text-sm text-blue-600 hover:text-blue-800"
            >
              {advancedVisible ? "Hide" : "Show"}
            </button>
          </div>

          {advancedVisible && (
            <div className="mt-3 space-y-3">
              <div>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={settings.strictHierarchySeparation}
                    onChange={(e) =>
                      updateSetting(
                        null,
                        "strictHierarchySeparation",
                        e.target.checked
                      )
                    }
                    className="rounded"
                  />
                  <span className="text-sm">
                    Strict hierarchy separation (don't mix VIPs with general
                    guests)
                  </span>
                </label>
              </div>

              <div>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={settings.allowSplitFamilies}
                    onChange={(e) =>
                      updateSetting(
                        null,
                        "allowSplitFamilies",
                        e.target.checked
                      )
                    }
                    className="rounded"
                  />
                  <span className="text-sm">
                    Allow splitting families when necessary
                  </span>
                </label>
              </div>

              <div>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={settings.balanceTables}
                    onChange={(e) =>
                      updateSetting(null, "balanceTables", e.target.checked)
                    }
                    className="rounded"
                  />
                  <span className="text-sm">
                    Balance table sizes (distribute guests evenly)
                  </span>
                </label>
              </div>
            </div>
          )}
        </div>
      </div>
    );
  };

  // Render tables
  const renderTables = () => {
    const filteredTables = getFilteredTables();

    return Object.entries(filteredTables).map(([tableName, table]) => {
      const filledPercentage =
        ((table.capacity - table.availableSeats) / table.capacity) * 100;

      return (
        <div
          key={tableName}
          className={`mb-6 border-l-4 ${getTableColor(
            tableName
          )} p-4 bg-white rounded shadow`}
        >
          <div className="flex justify-between items-center mb-2">
            <h3 className="text-lg font-medium">{tableName}</h3>
            <div className="flex gap-2">
              <button
                onClick={() => toggleViewTable(tableName)}
                className={`px-3 py-1 text-sm ${
                  viewingTable === tableName
                    ? "bg-blue-100 text-blue-700"
                    : "bg-gray-100"
                } rounded hover:bg-gray-200`}
              >
                VIEW
              </button>
              <button
                onClick={() => toggleEditTable(tableName)}
                className={`px-3 py-1 text-sm ${
                  editingTable === tableName
                    ? "bg-blue-100 text-blue-700"
                    : "bg-gray-100"
                } rounded hover:bg-gray-200`}
              >
                EDIT
              </button>
            </div>
          </div>

          <div className="text-sm text-gray-600">
            {table.capacity - table.availableSeats} seats •{" "}
            {table.availableSeats} available
          </div>

          <div className="text-sm text-gray-600">
            {filledPercentage.toFixed(0)}% filled
          </div>

          {/* Guest list - only shown when viewing */}
          {viewingTable === tableName && table.guests.length > 0 && (
            <div className="mt-3">
              <div className="flex justify-between items-center mb-2">
                <h4 className="font-medium text-sm">Assigned Guests:</h4>
                <button
                  onClick={() => toggleViewTable(null)}
                  className="text-sm text-blue-600 hover:text-blue-800"
                >
                  Close
                </button>
              </div>
              <ul className="text-sm text-gray-700 space-y-1">
                {table.guests.map((guest, idx) => (
                  <li key={idx} className="flex items-center gap-2">
                    <span
                      className={`w-2 h-2 rounded-full ${getGuestSideColor(
                        guest.side
                      )}`}
                    ></span>
                    <span>{guest.name}</span>
                    <span className="text-xs text-gray-500">
                      ({guest.hierarchy || "Guest"})
                    </span>
                    {guest.hasDisability && (
                      <span className="text-xs bg-blue-100 text-blue-800 px-1 rounded">
                        Accessibility
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Edit mode */}
          {editingTable === tableName && renderTableEditMode(tableName, table)}
        </div>
      );
    });
  };

  // Render guest list
  const renderGuestList = () => {
    if (activeTab !== "guests") return null;

    // Flatten guest list for easier display
    const flattenedGuests = [];
    guests.forEach((guest) => {
      flattenedGuests.push({ ...guest, isMainGuest: true });

      if (guest.subGuests) {
        guest.subGuests.forEach((subGuest) => {
          flattenedGuests.push({
            ...subGuest,
            isMainGuest: false,
            mainGuest: guest.name,
          });
        });
      }
    });

    return (
      <div className="bg-white rounded shadow overflow-hidden">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th
                scope="col"
                className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
              >
                Name
              </th>
              <th
                scope="col"
                className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
              >
                Side
              </th>
              <th
                scope="col"
                className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
              >
                Status
              </th>
              <th
                scope="col"
                className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
              >
                Table
              </th>
            </tr>
          </thead>
          {/* Table body would go here */}
          <tbody className="bg-white divide-y divide-gray-200">
            {flattenedGuests.map((guest, idx) => {
              // Find which table this guest is assigned to
              let assignedTable = "Not assigned";

              Object.entries(tables).forEach(([tableName, table]) => {
                if (table.guests.some((g) => g.name === guest.name)) {
                  assignedTable = tableName;
                }
              });

              return (
                <tr key={idx} className={guest.isMainGuest ? "" : "bg-gray-50"}>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div
                        className={`flex-shrink-0 h-2 w-2 rounded-full ${getGuestSideColor(
                          guest.side
                        )}`}
                      ></div>
                      <div className="ml-4">
                        <div className="text-sm font-medium text-gray-900">
                          {guest.isMainGuest ? guest.name : `↳ ${guest.name}`}
                        </div>
                        <div className="text-xs text-gray-500">
                          {guest.hierarchy}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="text-sm text-gray-900">{guest.side}</span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span
                      className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                        guest.rsvpStatus === "Confirmed"
                          ? "bg-green-100 text-green-800"
                          : "bg-yellow-100 text-yellow-800"
                      }`}
                    >
                      {guest.rsvpStatus}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {assignedTable}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    );
  };

  // Render validation warnings
  const renderWarnings = () => {
    if (activeTab !== "warnings" || !validation) return null;

    return (
      <div className="bg-white rounded shadow p-4">
        {validation.issues.length > 0 && (
          <div className="mb-4">
            <h3 className="text-lg font-medium text-red-700 mb-2">Issues</h3>
            <ul className="space-y-2">
              {validation.issues.map((issue, idx) => (
                <li key={idx} className="flex items-start gap-2 text-red-700">
                  <svg
                    className="h-5 w-5 flex-shrink-0"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <span>{issue.message}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {validation.warnings.length > 0 && (
          <div>
            <h3 className="text-lg font-medium text-yellow-700 mb-2">
              Warnings
            </h3>
            <ul className="space-y-2">
              {validation.warnings.map((warning, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2 text-yellow-700"
                >
                  <svg
                    className="h-5 w-5 flex-shrink-0"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <span>{warning.message}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {validation.issues.length === 0 && validation.warnings.length === 0 && (
          <div className="text-green-700">
            <p>
              No issues or warnings found with the current seating arrangement.
            </p>
          </div>
        )}
      </div>
    );
  };

  // Render statistics
  const renderStatistics = () => {
    if (!assignmentComplete) return null;

    const stats = calculateStatistics(tables);

    return (
      <div className="mt-4 p-4 bg-gray-50 border rounded">
        <h3 className="font-medium mb-2">Assignment Statistics</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div>
            <div className="text-sm text-gray-600">Total Guests</div>
            <div className="text-xl font-semibold">{stats.totalAssigned}</div>
          </div>
          <div>
            <div className="text-sm text-gray-600">Available Seats</div>
            <div className="text-xl font-semibold">{stats.availableSeats}</div>
          </div>
          <div>
            <div className="text-sm text-gray-600">Utilization</div>
            <div className="text-xl font-semibold">{stats.utilization}%</div>
          </div>
          <div>
            <div className="text-sm text-gray-600">Total Tables</div>
            <div className="text-xl font-semibold">
              {Object.keys(tables).length}
            </div>
          </div>
        </div>
      </div>
    );
  };

  // Main render method
  return (
    <div className="p-4">
      {/* Configuration panel */}
      {renderConfigPanel()}

      {/* Tabs navigation */}
      <div className="border-b border-gray-200 mb-4">
        <div className="flex justify-between items-center">
          <nav className="-mb-px flex space-x-8">
            <button
              onClick={() => setActiveTab("tables")}
              className={`${
                activeTab === "tables"
                  ? "border-blue-500 text-blue-600"
                  : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
              } whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm`}
            >
              Tables
            </button>
            <button
              onClick={() => setActiveTab("guests")}
              className={`${
                activeTab === "guests"
                  ? "border-blue-500 text-blue-600"
                  : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
              } whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm`}
            >
              Guest List
            </button>
            <button
              onClick={() => setActiveTab("warnings")}
              className={`${
                activeTab === "warnings"
                  ? "border-blue-500 text-blue-600"
                  : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
              } whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm flex items-center`}
            >
              Warnings
              {validation &&
                validation.warnings &&
                validation.warnings.length > 0 && (
                  <span className="ml-2 bg-orange-100 text-orange-800 px-2 py-0.5 rounded-full text-xs">
                    {validation.warnings.length}
                  </span>
                )}
            </button>
          </nav>

          <div className="flex gap-2">
            <input
              type="text"
              placeholder="Filter tables..."
              className="px-3 py-2 border rounded text-sm"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <button className="bg-gray-100 px-3 py-2 rounded" title="Search">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
            </button>
            <button
              onClick={() => setConfigVisible(!configVisible)}
              className={`px-3 py-2 rounded ${
                configVisible ? "bg-blue-100 text-blue-700" : "bg-gray-100"
              }`}
              title="Settings"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Main content area */}
      <div className="mb-6">
        {activeTab === "tables" && renderTables()}
        {activeTab === "guests" && renderGuestList()}
        {activeTab === "warnings" && renderWarnings()}
      </div>

      {/* Action buttons */}
      <div className="flex gap-4">
        <button
          onClick={handleAutoAssign}
          disabled={loading}
          className="flex-1 py-3 bg-red-500 text-white font-medium rounded hover:bg-red-600 transition-colors disabled:bg-red-300"
        >
          {loading ? "ASSIGNING GUESTS..." : "AUTO-ASSIGN REMAINING GUESTS"}
        </button>

        {assignmentComplete && (
          <button
            onClick={handleResetAssignments}
            className="py-3 px-4 bg-gray-200 text-gray-800 font-medium rounded hover:bg-gray-300 transition-colors"
          >
            RESET
          </button>
        )}
      </div>

      {/* Statistics */}
      {renderStatistics()}

      {/* Success message */}
      {assignmentComplete && (
        <div className="mt-4 p-4 bg-green-100 text-green-800 rounded">
          <p className="font-medium">Assignment complete!</p>
          <p className="text-sm">
            All guests have been assigned to tables based on their preferences
            and relationships.
          </p>
        </div>
      )}
    </div>
  );
}

export default SeatingManager2;
