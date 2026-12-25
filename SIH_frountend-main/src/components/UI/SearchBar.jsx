import React from "react";
import { Search, X } from "lucide-react";

export const SearchBar = ({ value, onChange, placeholder = "Search records...", onClear, className = "" }) => {
  return (
    <div className={`relative flex items-center ${className}`}>
      <Search className="w-4 h-4 text-slate-400 absolute left-3.5 pointer-events-none" />
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full pl-10 pr-9 py-2 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all"
      />
      {value && (
        <button
          onClick={() => {
            if (onClear) onClear();
            else onChange("");
          }}
          className="absolute right-3 text-slate-400 hover:text-slate-600 p-0.5"
        >
          <X className="w-4 h-4" />
        </button>
      )}
    </div>
  );
};
