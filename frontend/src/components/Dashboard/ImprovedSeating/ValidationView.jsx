import React from "react";
import ValidationIssue from "./ValidationComponents/ValidationIssue";
import ValidationWarning from "./ValidationComponents/ValidationWarning";
import ValidationSuccess from "./ValidationComponents/ValidationSuccess";

function ValidationView({ validation }) {
  if (!validation) return null;

  const hasIssues = validation.issues && validation.issues.length > 0;
  const hasWarnings = validation.warnings && validation.warnings.length > 0;
  const isValid = !hasIssues && !hasWarnings;

  return (
    <div className="bg-white rounded shadow p-4">
      <h3 className="text-lg font-medium mb-2">Validation Results</h3>

      {hasIssues && (
        <div className="mb-4">
          <h4 className="text-lg font-medium text-red-700 mb-2">Issues</h4>
          <ul className="space-y-2">
            {validation.issues.map((issue, idx) => (
              <ValidationIssue key={idx} issue={issue} />
            ))}
          </ul>
        </div>
      )}

      {hasWarnings && (
        <div>
          <h4 className="text-lg font-medium text-yellow-700 mb-2">
            Warnings
          </h4>
          <ul className="space-y-2">
            {validation.warnings.map((warning, idx) => (
              <ValidationWarning key={idx} warning={warning} />
            ))}
          </ul>
        </div>
      )}

      {isValid && <ValidationSuccess />}
    </div>
  );
}

export default ValidationView;