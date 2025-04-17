// components/OverviewTab.jsx
import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { AlertCircle } from 'lucide-react';
import BudgetSummary from './BudgetSummary';
import PaymentProgressCard from './PaymentProgressCard';

const OverviewTab = ({ 
  totalBudget, 
  totalPaid, 
  totalRemaining, 
  percentPaid, 
  categoryTotals,
  upcomingPayments,
  getDaysUntil,
  vendors,
  categories
}) => {
  return (
    <div>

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

      <BudgetSummary 
        totalBudget={totalBudget}
        totalPaid={totalPaid}
        totalRemaining={totalRemaining}
        percentPaid={percentPaid}
      />
      
      <div>
        <h2 className="text-lg font-light mb-4 text-gray-700">Payment Progress</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {vendors.map(vendor => (
            <PaymentProgressCard 
              key={vendor.id}
              vendor={vendor}
              category={categories.find(c => c.id === vendor.categoryId)}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default OverviewTab;