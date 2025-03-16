import React from 'react';

const ValidationPanel = ({ validation }) => {
  if (!validation) return null;
  
  return (
    <div className="bg-white rounded shadow p-4">
      <h3 className="text-lg font-medium mb-2">Validation Results</h3>
      
      {validation.issues && validation.issues.length > 0 && (
        <div className="mb-4">
          <h4 className="text-lg font-medium text-red-700 mb-2">Issues</h4>
          <ul className="space-y-2">
            {validation.issues.map((issue, idx) => (
              <li key={idx} className="flex items-start gap-2 text-red-700">
                <svg className="h-5 w-5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                </svg>
                <span>{issue.message}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
      
      {validation.warnings && validation.warnings.length > 0 && (
        <div>
          <h4 className="text-lg font-medium text-yellow-700 mb-2">Warnings</h4>
          <ul className="space-y-2">
            {validation.warnings.map((warning, idx) => (
              <li key={idx} className="flex items-start gap-2 text-yellow-700">
                <svg className="h-5 w-5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                </svg>
                <span>{warning.message}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
      
      {(!validation.issues || validation.issues.length === 0) && 
       (!validation.warnings || validation.warnings.length === 0) && (
        <div className="text-green-700 p-4 bg-green-50 rounded">
          <p className="flex items-center">
            <svg className="h-5 w-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            No issues or warnings found with the current seating arrangement.
          </p>
        </div>
      )}
    </div>
  );
};

export default ValidationPanel;