// // components/PaymentsTab.jsx
// import React from 'react';
// import { CheckCircle } from 'lucide-react';

// const PaymentsTab = ({ vendors, totalRemaining, upcomingPayments, getDaysUntil }) => {
//   const totalUpcomingPayments = vendors.reduce((sum, vendor) => sum + (vendor.nextPaymentAmount || 0), 0);
//   const remainingAfterScheduled = totalRemaining - totalUpcomingPayments;

//   return (
//     <div>
//       <h2 className="text-xl font-light mb-6 text-gray-700">Payment Schedule</h2>
      
//       <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
//         <div className="bg-gray-50 p-4 rounded-lg shadow-sm">
//           <div className="text-sm text-gray-500 mb-1">Total Upcoming Payments</div>
//           <div className="text-2xl font-light">
//             ${totalUpcomingPayments.toLocaleString()}
//           </div>
//         </div>
//         <div className="bg-gray-50 p-4 rounded-lg shadow-sm">
//           <div className="text-sm text-gray-500 mb-1">Remaining After All Scheduled Payments</div>
//           <div className="text-2xl font-light">
//             ${remainingAfterScheduled.toLocaleString()}
//           </div>
//         </div>
//       </div>
      
//       <div className="space-y-6">
//         <div>
//           <h3 className="text-lg font-medium mb-3">This Month</h3>
//           {upcomingPayments.length > 0 ? (
//             <div className="space-y-3">
//               {upcomingPayments.map(payment => {
//                 const daysUntil = getDaysUntil(payment.nextPaymentDate);
//                 return (
//                   <div key={payment.id} className="flex items-center p-3 border-l-4 border-blue-400 bg-blue-50 rounded">
//                     <div className="flex-1">
//                       <div className="font-medium">{payment.name}</div>
//                       <div className="text-sm text-gray-600">
//                         ${payment.nextPaymentAmount.toLocaleString()} due {daysUntil && daysUntil <= 7 ? `in ${daysUntil} days` : `on ${new Date(payment.nextPaymentDate).toLocaleDateString()}`}
//                       </div>
//                     </div>
//                     <div className="text-right">
//                       <div className="text-xs text-gray-500">
//                         {Math.round((payment.paid + payment.nextPaymentAmount) / payment.total * 100)}% of total after payment
//                       </div>
//                     </div>
//                   </div>
//                 );
//               })}
//             </div>
//           ) : (
//             <div className="flex justify-center items-center h-24 bg-gray-50 rounded">
//               <p className="text-gray-400">No payments scheduled for this period</p>
//             </div>
//           )}
//         </div>
        
//         <div>
//           <h3 className="text-lg font-medium mb-3">Completed Payments</h3>
//           {vendors.filter(v => v.paid > 0).length > 0 ? (
//             <div className="space-y-3">
//               {vendors.filter(v => v.paid > 0).map(vendor => (
//                 <div key={vendor.id} className="flex items-center p-3 border-l-4 border-green-500 bg-green-50 rounded">
//                   <div className="mr-3">
//                     <CheckCircle size={20} className="text-green-500" />
//                   </div>
//                   <div className="flex-1">
//                     <div className="font-medium">{vendor.name}</div>
//                     <div className="text-sm text-gray-600">
//                       ${vendor.paid.toLocaleString()} paid
//                       {vendor.total > vendor.paid && ` (${Math.round((vendor.paid / vendor.total) * 100)}% of total)`}
//                     </div>
//                   </div>
//                   <div className="text-right">
//                     <div className="text-xs text-gray-500">
//                       {vendor.total <= vendor.paid ? 'Fully Paid' : `$${(vendor.total - vendor.paid).toLocaleString()} remaining`}
//                     </div>
//                   </div>
//                 </div>
//               ))}
//             </div>
//           ) : (
//             <div className="flex justify-center items-center h-24 bg-gray-50 rounded">
//               <p className="text-gray-400">No completed payments yet</p>
//             </div>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default PaymentsTab;
// components/PaymentsTab.jsx
import React from 'react';
import { CheckCircle } from 'lucide-react';

const PaymentsTab = ({ vendors, totalRemaining, upcomingPayments, getDaysUntil }) => {
  const totalUpcomingPayments = vendors.reduce((sum, vendor) => sum + (vendor.nextPaymentAmount || 0), 0);
  const remainingAfterScheduled = totalRemaining - totalUpcomingPayments;

  return (
    <div>
      <h2 className="text-xl font-light mb-6 text-gray-700">Payment Schedule</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <div className="bg-gray-50 p-4 rounded-lg shadow-sm">
          <div className="text-sm text-gray-500 mb-1">Total Upcoming Payments</div>
          <div className="text-2xl font-light">
            ${totalUpcomingPayments.toLocaleString()}
          </div>
        </div>
        <div className="bg-gray-50 p-4 rounded-lg shadow-sm">
          <div className="text-sm text-gray-500 mb-1">Remaining After All Scheduled Payments</div>
          <div className="text-2xl font-light">
            ${remainingAfterScheduled.toLocaleString()}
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
          <h3 className="text-lg font-medium mb-3">Fully Paid Vendors</h3>
          {vendors.filter(v => v.paid >= v.total).length > 0 ? (
            <div className="space-y-3">
              {vendors.filter(v => v.paid >= v.total).map(vendor => (
                <div key={vendor.id} className="flex items-center p-3 border-l-4 border-green-500 bg-green-50 rounded">
                  <div className="mr-3">
                    <CheckCircle size={20} className="text-green-500" />
                  </div>
                  <div className="flex-1">
                    <div className="font-medium">{vendor.name}</div>
                    <div className="text-sm text-gray-600">
                      ${vendor.paid.toLocaleString()} paid
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-xs text-gray-500">
                      {vendor.paid > vendor.total ? `${(vendor.paid - vendor.total).toLocaleString()} over budget` : 'Fully Paid'}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="flex justify-center items-center h-24 bg-gray-50 rounded">
              <p className="text-gray-400">No fully paid vendors yet</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PaymentsTab;