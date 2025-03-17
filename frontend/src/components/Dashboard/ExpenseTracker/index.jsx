import React, { useState } from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { PlusCircle, Edit, Trash2, CheckCircle, AlertCircle } from 'lucide-react';

const ExpenseTracker = () => {
  // Sample initial data
  const initialCategories = [
    { id: 1, name: 'Venue', color: '#2563eb' },
    { id: 2, name: 'Catering', color: '#16a34a' },
    { id: 3, name: 'Photography', color: '#9333ea' },
    { id: 4, name: 'Attire', color: '#e11d48' },
    { id: 5, name: 'Decor', color: '#ea580c' },
    { id: 6, name: 'Music', color: '#0891b2' }
  ];

  const initialVendors = [
    { 
      id: 1, 
      name: 'Mountain View Resort', 
      categoryId: 1, 
      total: 10000, 
      paid: 3000, 
      dueDate: '2025-06-15',
      nextPaymentDate: '2024-06-15',
      nextPaymentAmount: 3000
    },
    { 
      id: 2, 
      name: 'Gourmet Delights Catering', 
      categoryId: 2, 
      total: 8500, 
      paid: 2000, 
      dueDate: '2025-06-01',
      nextPaymentDate: '2024-05-01',
      nextPaymentAmount: 3000
    },
    { 
      id: 3, 
      name: 'Crystal Clear Photography', 
      categoryId: 3, 
      total: 3500, 
      paid: 1000, 
      dueDate: '2025-05-15',
      nextPaymentDate: '2024-11-15',
      nextPaymentAmount: 1250
    }
  ];

  const [activeTab, setActiveTab] = useState('overview');
  const [categories] = useState(initialCategories);
  const [vendors, setVendors] = useState(initialVendors);

  // Calculate summary metrics
  const totalBudget = vendors.reduce((sum, vendor) => sum + vendor.total, 0);
  const totalPaid = vendors.reduce((sum, vendor) => sum + vendor.paid, 0);
  const totalRemaining = totalBudget - totalPaid;
  const percentPaid = totalBudget > 0 ? (totalPaid / totalBudget) * 100 : 0;

  // Prepare data for pie chart
  const categoryTotals = categories.map(category => {
    const categoryVendors = vendors.filter(vendor => vendor.categoryId === category.id);
    const total = categoryVendors.reduce((sum, vendor) => sum + vendor.total, 0);
    return {
      name: category.name,
      value: total,
      color: category.color
    };
  }).filter(category => category.value > 0);

  // Function to calculate days until payment
  const getDaysUntil = (dateString) => {
    if (!dateString) return null;
    
    const today = new Date();
    const paymentDate = new Date(dateString);
    const diffTime = paymentDate - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    return diffDays;
  };

  // Get upcoming payments (next 30 days)
  const upcomingPayments = vendors
    .filter(vendor => {
      if (!vendor.nextPaymentDate) return false;
      const daysUntil = getDaysUntil(vendor.nextPaymentDate);
      return daysUntil !== null && daysUntil <= 30 && daysUntil > 0;
    })
    .sort((a, b) => new Date(a.nextPaymentDate) - new Date(b.nextPaymentDate));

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
        <div>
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

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
            <div>
              <h2 className="text-lg font-light mb-4 text-gray-700">Budget Breakdown</h2>
              {categoryTotals.length > 0 ? (
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={categoryTotals}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      outerRadius={100}
                      fill="#8884d8"
                      dataKey="value"
                      label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                    >
                      {categoryTotals.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip formatter={(value) => `$${value.toLocaleString()}`} />
                  </PieChart>
                </ResponsiveContainer>
              ) : (
                <div className="flex justify-center items-center h-64 bg-gray-50 rounded">
                  <p className="text-gray-400">Add vendors to see the budget breakdown</p>
                </div>
              )}
            </div>
            
            <div>
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-lg font-light text-gray-700">Upcoming Payments</h2>
                <span className="text-xs text-gray-500">Next 30 days</span>
              </div>
              
              {upcomingPayments.length > 0 ? (
                <div className="space-y-3">
                  {upcomingPayments.map(payment => {
                    const daysUntil = getDaysUntil(payment.nextPaymentDate);
                    return (
                      <div key={payment.id} className="flex items-center p-3 border-l-4 border-yellow-400 bg-yellow-50 rounded">
                        <div className="mr-3">
                          <AlertCircle size={20} className="text-yellow-500" />
                        </div>
                        <div className="flex-1">
                          <div className="font-medium">{payment.name}</div>
                          <div className="text-sm text-gray-600">
                            ${payment.nextPaymentAmount.toLocaleString()} due in {daysUntil} days
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-xs text-gray-500">
                            {payment.nextPaymentDate && new Date(payment.nextPaymentDate).toLocaleDateString()}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="flex justify-center items-center h-64 bg-gray-50 rounded">
                  <p className="text-gray-400">No upcoming payments in the next 30 days</p>
                </div>
              )}
            </div>
          </div>
          
          <div>
            <h2 className="text-lg font-light mb-4 text-gray-700">Payment Progress</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {vendors.map(vendor => {
                const percentPaid = vendor.total > 0 ? (vendor.paid / vendor.total) * 100 : 0;
                
                return (
                  <div key={vendor.id} className="p-4 border rounded-lg">
                    <div className="flex justify-between items-center mb-2">
                      <h3 className="font-medium">{vendor.name}</h3>
                      <span className="text-xs px-2 py-1 bg-gray-100 rounded-full">
                        {categories.find(c => c.id === vendor.categoryId)?.name || 'Uncategorized'}
                      </span>
                    </div>
                    
                    <div className="mb-2">
                      <div className="text-sm text-gray-600 mb-1">
                        ${vendor.paid.toLocaleString()} of ${vendor.total.toLocaleString()} paid
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2.5">
                        <div 
                          className="h-2.5 rounded-full" 
                          style={{ 
                            width: `${percentPaid}%`,
                            backgroundColor: categories.find(c => c.id === vendor.categoryId)?.color || '#ccc'
                          }}
                        ></div>
                      </div>
                    </div>
                    
                    <div className="flex justify-between text-xs text-gray-500">
                      <div>
                        <span className="mr-1">Due:</span>
                        {vendor.dueDate && new Date(vendor.dueDate).toLocaleDateString()}
                      </div>
                      <div>
                        <span className="mr-1">Remaining:</span>
                        ${(vendor.total - vendor.paid).toLocaleString()}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {activeTab === 'vendors' && (
        <div>
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-light text-gray-700">Vendor Management</h2>
            <button className="flex items-center py-2 px-4 bg-blue-500 text-white rounded hover:bg-blue-600">
              <PlusCircle size={16} className="mr-1" />
              Add Vendor
            </button>
          </div>
          
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Vendor
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Category
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Total
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Paid
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Remaining
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Due Date
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {vendors.map(vendor => {
                  const categoryName = categories.find(c => c.id === vendor.categoryId)?.name || 'Uncategorized';
                  const remaining = vendor.total - vendor.paid;
                  const isPaid = remaining <= 0;
                  
                  return (
                    <tr key={vendor.id}>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="font-medium text-gray-900">{vendor.name}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full bg-gray-100 text-gray-800">
                          {categoryName}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-gray-700">
                        ${vendor.total.toLocaleString()}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-gray-700">
                        ${vendor.paid.toLocaleString()}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`${isPaid ? 'text-green-600' : 'text-yellow-600'}`}>
                          ${Math.max(0, remaining).toLocaleString()}
                        </span>
                        {isPaid && <CheckCircle size={16} className="inline ml-1 text-green-600" />}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-gray-700">
                        {vendor.dueDate && new Date(vendor.dueDate).toLocaleDateString()}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                        <div className="flex space-x-2">
                          <button className="text-blue-600 hover:text-blue-800">
                            <Edit size={16} />
                          </button>
                          <button className="text-red-600 hover:text-red-800">
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeTab === 'payments' && (
        <div>
          <h2 className="text-xl font-light mb-6 text-gray-700">Payment Schedule</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <div className="bg-gray-50 p-4 rounded-lg shadow-sm">
              <div className="text-sm text-gray-500 mb-1">Total Upcoming Payments</div>
              <div className="text-2xl font-light">
                ${vendors.reduce((sum, vendor) => sum + (vendor.nextPaymentAmount || 0), 0).toLocaleString()}
              </div>
            </div>
            <div className="bg-gray-50 p-4 rounded-lg shadow-sm">
              <div className="text-sm text-gray-500 mb-1">Remaining After All Scheduled Payments</div>
              <div className="text-2xl font-light">
                ${(totalRemaining - vendors.reduce((sum, vendor) => sum + (vendor.nextPaymentAmount || 0), 0)).toLocaleString()}
              </div>
            </div>
          </div>
          
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-medium mb-3">This Month</h3>
              {upcomingPayments.length > 0 ? (
                <div className="space-y-3">
                  {upcomingPayments.map(payment => {
                    const daysUntil = getDaysUntil(payment.nextPaymentDate);
                    return (
                      <div key={payment.id} className="flex items-center p-3 border-l-4 border-blue-400 bg-blue-50 rounded">
                        <div className="flex-1">
                          <div className="font-medium">{payment.name}</div>
                          <div className="text-sm text-gray-600">
                            ${payment.nextPaymentAmount.toLocaleString()} due {daysUntil && daysUntil <= 7 ? `in ${daysUntil} days` : `on ${new Date(payment.nextPaymentDate).toLocaleDateString()}`}
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-xs text-gray-500">
                            {Math.round((payment.paid + payment.nextPaymentAmount) / payment.total * 100)}% of total after payment
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="flex justify-center items-center h-24 bg-gray-50 rounded">
                  <p className="text-gray-400">No payments scheduled for this period</p>
                </div>
              )}
            </div>
            
            <div>
              <h3 className="text-lg font-medium mb-3">Completed Payments</h3>
              {vendors.filter(v => v.paid > 0).length > 0 ? (
                <div className="space-y-3">
                  {vendors.filter(v => v.paid > 0).map(vendor => (
                    <div key={vendor.id} className="flex items-center p-3 border-l-4 border-green-500 bg-green-50 rounded">
                      <div className="mr-3">
                        <CheckCircle size={20} className="text-green-500" />
                      </div>
                      <div className="flex-1">
                        <div className="font-medium">{vendor.name}</div>
                        <div className="text-sm text-gray-600">
                          ${vendor.paid.toLocaleString()} paid
                          {vendor.total > vendor.paid && ` (${Math.round((vendor.paid / vendor.total) * 100)}% of total)`}
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-xs text-gray-500">
                          {vendor.total <= vendor.paid ? 'Fully Paid' : `$${(vendor.total - vendor.paid).toLocaleString()} remaining`}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="flex justify-center items-center h-24 bg-gray-50 rounded">
                  <p className="text-gray-400">No completed payments yet</p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ExpenseTracker;