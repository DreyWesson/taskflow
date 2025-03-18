// src/components/ThemeCustomizer.jsx
import React from 'react';
import { useTheme } from '../context/ThemeContext';

const ThemeCustomizer = () => {
  const { theme, toggleTheme, applyBrandTheme } = useTheme();
  
  const themePresets = [
    { name: 'Default (Blue)', value: 'default' },
    { name: 'Green', value: 'greenTheme' },
    { name: 'Purple', value: 'purpleTheme' },
  ];
  
  return (
    <div className="p-4 border border-border rounded-lg">
      <h3 className="text-lg font-medium mb-4">Customize Theme</h3>
      
      <div className="space-y-4">
        {/* Theme Toggle */}
        <div>
          <label className="inline-flex items-center cursor-pointer">
            <span className="mr-3 text-sm font-medium">
              {theme === 'light' ? 'Light Mode' : 'Dark Mode'}
            </span>
            <div className="relative">
              <input 
                type="checkbox" 
                className="sr-only peer" 
                checked={theme === 'dark'}
                onChange={toggleTheme} 
              />
              <div className="w-11 h-6 bg-secondary-200 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-primary-500 rounded-full peer dark:bg-secondary-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-secondary-600 peer-checked:bg-primary-600"></div>
            </div>
          </label>
        </div>
        
        {/* Theme Presets */}
        <div>
          <label className="block text-sm font-medium mb-2">Theme Presets</label>
          <div className="flex flex-wrap gap-2">
            {themePresets.map(preset => (
              <button
                key={preset.value}
                className="px-3 py-1 text-sm border border-border rounded-md hover:bg-surface-hover transition-colors"
                onClick={() => applyBrandTheme(preset.value)}
              >
                {preset.name}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ThemeCustomizer;