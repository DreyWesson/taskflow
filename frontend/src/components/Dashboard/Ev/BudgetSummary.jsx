// components/BudgetSummary.jsx
import React from 'react';

const BudgetSummary = ({ totalBudget, totalPaid, totalRemaining, percentPaid }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
      <div className="bg-gray-50 p-4 rounded-lg shadow-sm">
        <div className="text-sm text-gray-500 mb-1">Total Budget</div>
        <div className="text-2xl font-light">${totalBudget.toLocaleString()}</div>
      </div>
      <div className="bg-gray-50 p-4 rounded-lg shadow-sm">
        <div className="text-sm text-gray-500 mb-1">Paid So Far</div>
        <div className="text-2xl font-light">${totalPaid.toLocaleString()} <span className="text-sm text-gray-500">({percentPaid.toFixed(0)}%)</span></div>
      </div>
      <div className="bg-gray-50 p-4 rounded-lg shadow-sm">
        <div className="text-sm text-gray-500 mb-1">Remaining</div>
        <div className="text-2xl font-light">${totalRemaining.toLocaleString()}</div>
      </div>
    </div>
  );
};

export default BudgetSummary;