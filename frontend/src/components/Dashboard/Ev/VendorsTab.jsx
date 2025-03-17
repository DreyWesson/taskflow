// components/VendorsTab.jsx
import React, { useState } from 'react';
import { PlusCircle, Edit, Trash2, CheckCircle } from 'lucide-react';
import VendorForm from './VendorForm';
import CategoryForm from './CategoryForm';

const VendorsTab = ({ 
  vendors, 
  categories, 
  onAddVendor, 
  onEditVendor, 
  onDeleteVendor,
  onAddCategory 
}) => {
  const [isAddingVendor, setIsAddingVendor] = useState(false);
  const [isAddingCategory, setIsAddingCategory] = useState(false);
  const [editingVendor, setEditingVendor] = useState(null);

  const emptyVendor = {
    name: '',
    categoryId: '',
    total: '',
    paid: '',
    dueDate: '',
    nextPaymentDate: '',
    nextPaymentAmount: ''
  };

  const handleAddVendor = (vendorData) => {
    onAddVendor(vendorData);
    setIsAddingVendor(false);
  };

  const handleEditVendor = (vendorData) => {
    onEditVendor(vendorData);
    setEditingVendor(null);
  };

  const handleDeleteVendor = (id) => {
    if (window.confirm('Are you sure you want to delete this vendor?')) {
      onDeleteVendor(id);
    }
  };

  const startEditing = (vendor) => {
    setEditingVendor({
      ...vendor,
      total: vendor.total.toString(),
      paid: vendor.paid.toString(),
      nextPaymentAmount: vendor.nextPaymentAmount ? vendor.nextPaymentAmount.toString() : ''
    });
  };

  const handleAddCategory = (categoryData) => {
    onAddCategory(categoryData);
    setIsAddingCategory(false);
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-light text-gray-700">Vendor Management</h2>
        <div className="flex space-x-2">
          <button 
            onClick={() => setIsAddingCategory(true)}
            className="flex items-center py-2 px-4 bg-green-500 text-white rounded hover:bg-green-600"
          >
            <PlusCircle size={16} className="mr-1" />
            Add Category
          </button>
          <button 
            onClick={() => setIsAddingVendor(true)}
            className="flex items-center py-2 px-4 bg-blue-500 text-white rounded hover:bg-blue-600"
          >
            <PlusCircle size={16} className="mr-1" />
            Add Vendor
          </button>
        </div>
      </div>
      
      {/* Category form modal */}
      {isAddingCategory && (
        <CategoryForm
          onClose={() => setIsAddingCategory(false)}
          onSave={handleAddCategory}
        />
      )}
      
      {/* Add vendor form modal */}
      {isAddingVendor && (
        <VendorForm
          vendor={emptyVendor}
          categories={categories}
          onClose={() => setIsAddingVendor(false)}
          onSave={handleAddVendor}
        />
      )}
      
      {/* Edit vendor form modal */}
      {editingVendor && (
        <VendorForm
          vendor={editingVendor}
          categories={categories}
          onClose={() => setEditingVendor(null)}
          onSave={handleEditVendor}
          isEditing={true}
        />
      )}
      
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
                      <button 
                        className="text-blue-600 hover:text-blue-800"
                        onClick={() => startEditing(vendor)}
                      >
                        <Edit size={16} />
                      </button>
                      <button 
                        className="text-red-600 hover:text-red-800"
                        onClick={() => handleDeleteVendor(vendor.id)}
                      >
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
  );
};

export default VendorsTab;