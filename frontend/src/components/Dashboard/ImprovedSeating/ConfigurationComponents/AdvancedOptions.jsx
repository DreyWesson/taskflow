import React from "react";

function AdvancedOptions({ 
  settings, 
  updateSetting, 
  advancedVisible, 
  setAdvancedVisible 
}) {
  return (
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
  );
}

export default AdvancedOptions;