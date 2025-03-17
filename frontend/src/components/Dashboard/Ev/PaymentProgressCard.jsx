// components/PaymentProgressCard.jsx
import React from 'react';

const PaymentProgressCard = ({ vendor, category }) => {
  const percentPaid = vendor.total > 0 ? (vendor.paid / vendor.total) * 100 : 0;
  const categoryName = category?.name || 'Uncategorized';
  const categoryColor = category?.color || '#ccc';
  
  return (
    <div className="p-4 border rounded-lg">
      <div className="flex justify-between items-center mb-2">
        <h3 className="font-medium">{vendor.name}</h3>
        <span className="text-xs px-2 py-1 bg-gray-100 rounded-full">
          {categoryName}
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
              backgroundColor: categoryColor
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
};

export default PaymentProgressCard;