import React from 'react';

const ConfigPanel = ({ 
  settings, 
  updateSetting, 
  applyPreset, 
  resetSettings, 
  currentPreset, 
  advancedVisible, 
  setAdvancedVisible,
  handleAutoAssign,
  loading
}) => {
  return (
    <div className="mb-6 p-4 bg-white rounded shadow">
      <div className="mb-4 border-b pb-2">
        <h3 className="text-lg font-medium">Seating Configuration</h3>
        <p className="text-sm text-gray-500">Configure settings before auto-assigning guests to tables</p>
      </div>
      
      {/* Presets at the top for better visibility */}
      <div className="mb-4">
        <h4 className="font-medium mb-2">Preset Configurations</h4>
        <div className="flex flex-wrap gap-2">
          <button 
            onClick={() => applyPreset('balanced')}
            className={`px-3 py-1 text-sm rounded border ${currentPreset === 'balanced' ? 
              'bg-gray-100 border-gray-300 font-medium' : 
              'bg-white hover:bg-gray-50'}`}
          >
            Balanced
          </button>
          <button 
            onClick={() => applyPreset('familyFocused')}
            className={`px-3 py-1 text-sm rounded border ${currentPreset === 'familyFocused' ? 
              'bg-gray-100 border-gray-300 font-medium' : 
              'bg-white hover:bg-gray-50'}`}
          >
            Family Focused
          </button>
          <button 
            onClick={() => applyPreset('hierarchyFocused')}
            className={`px-3 py-1 text-sm rounded border ${currentPreset === 'hierarchyFocused' ? 
              'bg-gray-100 border-gray-300 font-medium' : 
              'bg-white hover:bg-gray-50'}`}
          >
            Hierarchy Focused
          </button>
          <button 
            onClick={() => applyPreset('accessibilityFocused')}
            className={`px-3 py-1 text-sm rounded border ${currentPreset === 'accessibilityFocused' ? 
              'bg-gray-100 border-gray-300 font-medium' : 
              'bg-white hover:bg-gray-50'}`}
          >
            Accessibility Focused
          </button>
          <button 
            onClick={() => resetSettings()}
            className="px-3 py-1 text-sm bg-white border rounded hover:bg-gray-50 ml-auto"
          >
            Custom Settings
          </button>
        </div>
      </div>
      
      <div className="mb-4">
        <label className="flex items-center gap-2 cursor-pointer">
          <input
            type="checkbox"
            checked={settings.keepFamiliesTogether}
            onChange={e => updateSetting(null, 'keepFamiliesTogether', e.target.checked)}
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
                <span className="text-sm font-medium">{settings.priorityWeights.familyGroup}</span>
              </label>
              <input
                type="range"
                min="0"
                max="15"
                value={settings.priorityWeights.familyGroup || 0}
                onChange={e => updateSetting('priorityWeights', 'familyGroup', parseInt(e.target.value))}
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
                <span className="text-sm font-medium">{settings.priorityWeights.hierarchy}</span>
              </label>
              <input
                type="range"
                min="0"
                max="15"
                value={settings.priorityWeights.hierarchy}
                onChange={e => updateSetting('priorityWeights', 'hierarchy', parseInt(e.target.value))}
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
                <span className="text-sm font-medium">{settings.priorityWeights.side}</span>
              </label>
              <input
                type="range"
                min="0"
                max="15"
                value={settings.priorityWeights.side}
                onChange={e => updateSetting('priorityWeights', 'side', parseInt(e.target.value))}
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
                <span className="text-sm font-medium">{settings.priorityWeights.disability}</span>
              </label>
              <input
                type="range"
                min="0"
                max="15"
                value={settings.priorityWeights.disability}
                onChange={e => updateSetting('priorityWeights', 'disability', parseInt(e.target.value))}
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
                <span className="text-sm font-medium">{settings.priorityWeights.prioritySeating}</span>
              </label>
              <input
                type="range"
                min="0"
                max="15"
                value={settings.priorityWeights.prioritySeating}
                onChange={e => updateSetting('priorityWeights', 'prioritySeating', parseInt(e.target.value))}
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
                <span className="text-sm font-medium">{settings.priorityWeights.rsvpStatus}</span>
              </label>
              <input
                type="range"
                min="0"
                max="15"
                value={settings.priorityWeights.rsvpStatus}
                onChange={e => updateSetting('priorityWeights', 'rsvpStatus', parseInt(e.target.value))}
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
              <span className="text-sm font-medium">{settings.priorityWeights.foodChoice}</span>
            </label>
            <input
              type="range"
              min="0"
              max="10"
              value={settings.priorityWeights.foodChoice}
              onChange={e => updateSetting('priorityWeights', 'foodChoice', parseInt(e.target.value))}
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
              <span className="text-sm font-medium">{settings.priorityWeights.attire}</span>
            </label>
            <input
              type="range"
              min="0"
              max="10"
              value={settings.priorityWeights.attire}
              onChange={e => updateSetting('priorityWeights', 'attire', parseInt(e.target.value))}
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
              <span className="text-sm font-medium">{settings.priorityWeights.tablePreference || 0}</span>
            </label>
            <input
              type="range"
              min="0"
              max="10"
              value={settings.priorityWeights.tablePreference || 0}
              onChange={e => updateSetting('priorityWeights', 'tablePreference', parseInt(e.target.value))}
              className="w-full"
            />
            <div className="flex justify-between text-xs text-gray-500">
              <span>Ignore</span>
              <span>Honor</span>
            </div>
          </div>
        </div>
      </div>
      
      {/* Advanced Options */}
      <div className="mt-6 pt-4 border-t border-gray-200">
        <div className="flex items-center justify-between">
          <h4 className="font-medium">Advanced Options</h4>
          <button 
            onClick={() => setAdvancedVisible(!advancedVisible)}
            className="text-sm text-blue-600 hover:text-blue-800"
          >
            {advancedVisible ? 'Hide' : 'Show'}
          </button>
        </div>
        
        {advancedVisible && (
          <div className="mt-3 space-y-3">
            <div>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={settings.strictHierarchySeparation}
                  onChange={e => updateSetting(null, 'strictHierarchySeparation', e.target.checked)}
                  className="rounded"
                />
                <span className="text-sm">Strict hierarchy separation (don't mix VIPs with general guests)</span>
              </label>
            </div>
            
            <div>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={settings.allowSplitFamilies}
                  onChange={e => updateSetting(null, 'allowSplitFamilies', e.target.checked)}
                  className="rounded"
                />
                <span className="text-sm">Allow splitting families when necessary</span>
              </label>
            </div>
            
            <div>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={settings.balanceTables}
                  onChange={e => updateSetting(null, 'balanceTables', e.target.checked)}
                  className="rounded"
                />
                <span className="text-sm">Balance table sizes (distribute guests evenly)</span>
              </label>
            </div>
          </div>
        )}
      </div>
      
      {/* Action button for this view */}
      <div className="mt-6 flex justify-center">
        <button
          onClick={handleAutoAssign}
          disabled={loading}
          className="px-8 py-3 bg-red-600 text-white font-medium rounded hover:bg-red-700 transition-colors disabled:bg-red-400"
        >
          {loading ? 'Assigning Guests...' : 'Auto-Assign Guests with These Settings'}
        </button>
      </div>
    </div>
  );
};

export default ConfigPanel;