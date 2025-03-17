// hooks/useExpenseData.js - Custom hook for data management
import { useState } from 'react';

export const useExpenseData = () => {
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

  // Default colors for new categories
  const defaultColors = [
    '#3b82f6', '#10b981', '#8b5cf6', '#ef4444', '#f59e0b', '#06b6d4',
    '#ec4899', '#64748b', '#84cc16', '#6366f1', '#0ea5e9', '#14b8a6',
    '#a855f7', '#f43f5e', '#eab308', '#22d3ee'
  ];

  const [categories, setCategories] = useState(initialCategories);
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

  // Add a new vendor
  const addVendor = (newVendor) => {
    const vendorToAdd = {
      ...newVendor,
      id: Date.now(), // Simple way to generate unique IDs
      total: parseFloat(newVendor.total) || 0,
      paid: parseFloat(newVendor.paid) || 0,
      nextPaymentAmount: parseFloat(newVendor.nextPaymentAmount) || 0,
      categoryId: parseInt(newVendor.categoryId)
    };
    setVendors([...vendors, vendorToAdd]);
    return vendorToAdd;
  };

  // Edit an existing vendor
  const editVendor = (updatedVendor) => {
    const processedVendor = {
      ...updatedVendor,
      total: parseFloat(updatedVendor.total) || 0,
      paid: parseFloat(updatedVendor.paid) || 0,
      nextPaymentAmount: parseFloat(updatedVendor.nextPaymentAmount) || 0,
      categoryId: parseInt(updatedVendor.categoryId)
    };
    
    setVendors(vendors.map(v => 
      v.id === processedVendor.id ? processedVendor : v
    ));
    
    return processedVendor;
  };

  // Delete a vendor
  const deleteVendor = (id) => {
    setVendors(vendors.filter(vendor => vendor.id !== id));
  };

  // Add a new category
  const addCategory = (newCategory) => {
    // Find an unused color from the default colors array
    const usedColors = categories.map(c => c.color);
    const availableColor = defaultColors.find(color => !usedColors.includes(color)) || 
                         `#${Math.floor(Math.random()*16777215).toString(16)}`;

    const categoryToAdd = {
      ...newCategory,
      id: Math.max(0, ...categories.map(c => c.id)) + 1,
      color: newCategory.color || availableColor
    };

    setCategories([...categories, categoryToAdd]);
    return categoryToAdd;
  };

  return {
    vendors,
    categories,
    defaultColors,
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
  };
};