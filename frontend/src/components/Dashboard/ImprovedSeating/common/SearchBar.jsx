import React from "react";

function SearchBar({ value, onChange, placeholder = "Search..." }) {
  return (
    <div className="flex">
      <input
        type="text"
        placeholder={placeholder}
        className="px-3 py-2 border rounded-l text-sm"
        value={value}
        onChange={onChange}
      />
      <button className="bg-gray-100 px-3 py-2 rounded-r border-t border-r border-b hover:bg-gray-200">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-5 w-5"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
          />
        </svg>
      </button>
    </div>
  );
}

export default SearchBar;