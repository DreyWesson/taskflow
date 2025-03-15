// src/components/WeddingFloorPlan/OptimizationTipsPanel.jsx
import React from 'react';
import { motion } from 'framer-motion';

const OptimizationTipsPanel = ({ tips, onClose }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 20 }}
      className="absolute left-4 bottom-4 bg-white p-4 rounded-xl shadow-lg border border-gray-200 z-10 w-80"
    >
      <div className="flex justify-between items-center mb-2">
        <h3 className="font-bold text-gray-800 flex items-center">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1 text-blue-500" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
          </svg>
          Optimization Tips
        </h3>
        <button 
          className="text-gray-500 hover:text-gray-700"
          onClick={onClose}
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
          </svg>
        </button>
      </div>
      
      {tips.length === 0 ? (
        <p className="text-sm text-gray-600">No optimization suggestions at this time.</p>
      ) : (
        <ul className="space-y-2 max-h-40 overflow-y-auto pr-1">
          {tips.map((tip, index) => (
            <li key={index} className="text-xs p-2 rounded bg-gray-50 border border-gray-100">
              <div className="flex items-start gap-2">
                <div className={`mt-0.5 w-2 h-2 rounded-full flex-shrink-0 ${
                  tip.severity === 'warning' ? 'bg-amber-500' :
                  tip.severity === 'medium' ? 'bg-orange-500' : 'bg-blue-500'
                }`}></div>
                <div>
                  <p className="text-gray-700">{tip.message}</p>
                  <div className="mt-1">
                    <span className={`inline-block px-1.5 py-0.5 rounded text-xs font-medium ${
                      tip.action === 'Fill' ? 'bg-green-100 text-green-800' :
                      tip.action === 'Monitor' ? 'bg-amber-100 text-amber-800' : 'bg-blue-100 text-blue-800'
                    }`}>
                      {tip.action}
                    </span>
                  </div>
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}
    </motion.div>
  );
};

export default OptimizationTipsPanel;