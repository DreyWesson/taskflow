// ExpenseTracker.jsx - Main component
import React, { useState } from 'react';
import OverviewTab from './OverviewTab';
import VendorsTab from './VendorsTab';
import PaymentsTab from './PaymentsTab';
import { useExpenseData } from '../../../hooks/useExpenseData';

const ExpenseTrackers = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const { 
    vendors, 
    categories, 
    addVendor, 
    editVendor, 
    deleteVendor,
    addCategory,
    totalBudget,
    totalPaid,
    totalRemaining,
    percentPaid,
    categoryTotals,
    upcomingPayments,
    getDaysUntil
  } = useExpenseData();

  return (
    <div className="max-w-6xl mx-auto p-6 bg-white min-h-screen">
      <header className="mb-8">
        <h1 className="text-2xl font-light mb-2 text-gray-800">Wedding Expense Tracker</h1>
        <div className="flex border-b">
          <button 
            className={`py-2 px-4 text-sm ${activeTab === 'overview' ? 'border-b-2 border-blue-500 text-blue-600' : 'text-gray-500'}`}
            onClick={() => setActiveTab('overview')}
          >
            Overview
          </button>
          <button 
            className={`py-2 px-4 text-sm ${activeTab === 'vendors' ? 'border-b-2 border-blue-500 text-blue-600' : 'text-gray-500'}`}
            onClick={() => setActiveTab('vendors')}
          >
            Vendors
          </button>
          <button 
            className={`py-2 px-4 text-sm ${activeTab === 'payments' ? 'border-b-2 border-blue-500 text-blue-600' : 'text-gray-500'}`}
            onClick={() => setActiveTab('payments')}
          >
            Payments
          </button>
        </div>
      </header>

      {activeTab === 'overview' && (
        <OverviewTab 
          totalBudget={totalBudget}
          totalPaid={totalPaid}
          totalRemaining={totalRemaining}
          percentPaid={percentPaid}
          categoryTotals={categoryTotals}
          upcomingPayments={upcomingPayments}
          getDaysUntil={getDaysUntil}
          vendors={vendors}
          categories={categories}
        />
      )}

      {activeTab === 'vendors' && (
        <VendorsTab 
          vendors={vendors}
          categories={categories}
          onAddVendor={addVendor}
          onEditVendor={editVendor}
          onDeleteVendor={deleteVendor}
          onAddCategory={addCategory}
        />
      )}

      {activeTab === 'payments' && (
        <PaymentsTab 
          vendors={vendors}
          totalRemaining={totalRemaining}
          upcomingPayments={upcomingPayments}
          getDaysUntil={getDaysUntil}
        />
      )}
    </div>
  );
};

export default ExpenseTrackers;