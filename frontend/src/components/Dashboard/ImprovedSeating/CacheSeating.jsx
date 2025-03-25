import React, { useState } from "react";
import useSeating from "../../../hooks/useSeating";
import ConfigurationPanel from "./ConfigurationPanel";
import TablesView from "./TablesView";
import GuestListView from "./GuestComponent/GuestListView";
import ValidationView from "./ValidationView";
import StatisticsPanel from "./StatisticsPanel";

function Seating2({ initialGuests = [], initialTables = {} }) {
  // UI state
  const [searchTerm, setSearchTerm] = useState("");
  const [activeTab, setActiveTab] = useState("config"); // Start with config tab active

  // Use our custom hook for business logic
  const seatingContext = useSeating(initialGuests, initialTables);
  const { 
    validation, 
    loading, 
    assignmentComplete, 
    handleResetAssignments,
    handleAutoAssign
  } = seatingContext;

  // Handler to auto-assign and switch tabs
  const handleAssignAndSwitchTab = () => {
    handleAutoAssign();
    setActiveTab("tables"); // Switch to tables view after assignment
  };

  // Handler to reset assignments and switch tabs
  const handleResetAndSwitchTab = () => {
    handleResetAssignments();
    setActiveTab("config"); // Switch back to config tab
  };

  return (
    <div className="p-4 bg-white min-h-screen">
      {/* Header */}
      <div className="mb-4 flex justify-between items-center">
        <h2 className="text-xl font-bold">Wedding Seating Manager</h2>
        {assignmentComplete && (
          <button
            onClick={handleResetAndSwitchTab}
            className="px-4 py-2 bg-gray-100 text-gray-800 font-medium rounded border hover:bg-gray-200 transition-colors"
          >
            RESET ASSIGNMENTS
          </button>
        )}
      </div>

      {/* Assignment complete message */}
      {assignmentComplete && (
        <div className="mb-4 p-4 bg-green-50 border border-green-200 text-green-800 rounded flex items-center">
          <svg className="h-5 w-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
            <path
              fillRule="evenodd"
              d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
              clipRule="evenodd"
            />
          </svg>
          <div>
            <p className="font-medium">Assignment complete!</p>
            <p className="text-sm">
              All guests have been assigned to tables based on your settings.
            </p>
          </div>
        </div>
      )}

      {/* Tabs navigation */}
      <TabNavigation 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        seatingContext={seatingContext}
      />

      {/* Main content area */}
      <div className="mb-6">
        {activeTab === "config" && (
          <ConfigurationPanel 
            seatingContext={seatingContext}
            onAssign={handleAssignAndSwitchTab}
          />
        )}
        
        {activeTab === "tables" && (
          <TablesView 
            seatingContext={seatingContext}
            searchTerm={searchTerm}
            setSearchTerm={setSearchTerm}
          />
        )}
        
        {activeTab === "guests" && (
          <GuestListView 
            seatingContext={seatingContext}
          />
        )}
        
        {activeTab === "warnings" && (
          <ValidationView 
            validation={validation}
          />
        )}
      </div>

      {/* Statistics */}
      {assignmentComplete && (
        <StatisticsPanel seatingContext={seatingContext} />
      )}
    </div>
  );
}

function TabNavigation({ activeTab, setActiveTab, seatingContext }) {
  const { assignmentComplete, validation, tables } = seatingContext;
  
  return (
    <div className="border-b border-gray-200 mb-4">
      <nav className="-mb-px flex space-x-8">
        <TabButton 
          label="Configuration"
          tabId="config"
          activeTab={activeTab}
          onClick={() => setActiveTab("config")}
        />
        
        <TabButton 
          label="Tables"
          tabId="tables"
          activeTab={activeTab}
          onClick={() => setActiveTab("tables")}
          badge={assignmentComplete ? Object.keys(tables).length : null}
        />
        
        <TabButton 
          label="Guest List"
          tabId="guests"
          activeTab={activeTab}
          onClick={() => setActiveTab("guests")}
        />
        
        <TabButton 
          label="Validation"
          tabId="warnings"
          activeTab={activeTab}
          onClick={() => setActiveTab("warnings")}
          badge={validation && validation.warnings ? validation.warnings.length : null}
        />
      </nav>
    </div>
  );
}

function TabButton({ label, tabId, activeTab, onClick, badge = null }) {
  return (
    <button
      onClick={onClick}
      className={`${
        activeTab === tabId
          ? "border-blue-600 text-blue-600"
          : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
      } whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm flex items-center`}
    >
      {label}
      {badge !== null && (
        <span className="ml-2 bg-gray-100 text-gray-800 px-2 py-0.5 rounded-full text-xs">
          {badge}
        </span>
      )}
    </button>
  );
}

export default Seating2;
