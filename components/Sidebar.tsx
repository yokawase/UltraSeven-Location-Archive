import React from 'react';
import { Database, Search, X } from 'lucide-react';
import { LocationData, FilterType } from '../types';

interface SidebarProps {
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
  locations: LocationData[];
  selectedLocation: LocationData | null;
  onSelectLocation: (loc: LocationData) => void;
  filterType: FilterType;
  setFilterType: (type: FilterType) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  totalCount: number;
}

const FILTER_TYPES: FilterType[] = ['all', 'urban', 'nature', 'base', 'port'];

export const Sidebar: React.FC<SidebarProps> = ({
  isOpen,
  setIsOpen,
  locations,
  selectedLocation,
  onSelectLocation,
  filterType,
  setFilterType,
  searchQuery,
  setSearchQuery,
  totalCount
}) => {
  return (
    <div className={`${isOpen ? 'w-full md:w-96 translate-x-0' : 'w-0 -translate-x-full'} 
      bg-slate-900 border-r border-slate-800 transition-all duration-300 flex flex-col z-20 absolute md:relative h-full shadow-2xl overflow-hidden`}
    >
      {/* Header */}
      <div className="p-4 border-b border-slate-800 bg-slate-900 z-10 min-w-[384px]">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <div className="bg-red-600 p-1.5 rounded-lg shadow-lg shadow-red-900/50">
              <Database className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="font-bold text-white tracking-tight text-lg">TDF ARCHIVES</h1>
              <p className="text-[10px] text-slate-400 font-mono tracking-wider">
                ALL {totalCount} EPISODES LOADED
              </p>
            </div>
          </div>
          <button 
            onClick={() => setIsOpen(false)}
            className="md:hidden text-slate-400 hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Search Bar */}
        <div className="relative mb-3">
          <Search className="absolute left-3 top-2.5 w-4 h-4 text-slate-500" />
          <input
            type="text"
            placeholder="Search (e.g., '箱根', '8', 'メトロン')"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-slate-950 border border-slate-700 text-sm text-white rounded-lg pl-9 pr-3 py-2 focus:ring-1 focus:ring-blue-500 outline-none placeholder-slate-600"
          />
        </div>

        {/* Type Filters */}
        <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide no-scrollbar">
          {FILTER_TYPES.map(type => (
            <button
              key={type}
              onClick={() => setFilterType(type)}
              className={`px-3 py-1 text-[10px] uppercase font-bold tracking-wider rounded-full border transition-all whitespace-nowrap ${
                filterType === type
                  ? 'bg-slate-700 border-slate-500 text-white shadow-md'
                  : 'border-slate-800 text-slate-500 hover:border-slate-600 hover:text-slate-300'
              }`}
            >
              {type}
            </button>
          ))}
        </div>
      </div>

      {/* List */}
      <div className="flex-1 overflow-y-auto custom-scrollbar min-w-[384px] bg-slate-950">
        {locations.map(loc => (
          <div
            key={loc.id}
            onClick={() => onSelectLocation(loc)}
            className={`p-4 border-b border-slate-900 cursor-pointer hover:bg-slate-900/80 transition-colors group relative ${
              selectedLocation?.id === loc.id ? 'bg-slate-900' : ''
            }`}
          >
            {/* Active Indicator */}
            {selectedLocation?.id === loc.id && (
              <div className="absolute left-0 top-0 bottom-0 w-1 bg-red-500"></div>
            )}
            
            <div className="flex justify-between items-start mb-1">
              <span className="text-[10px] font-mono text-slate-500 bg-slate-950 px-1.5 rounded border border-slate-800">
                EP.{String(loc.ep).padStart(2, '0')}
              </span>
              <span className={`text-[10px] px-1.5 rounded ${
                loc.type === 'urban' ? 'text-sky-400 bg-sky-950/30' :
                loc.type === 'nature' ? 'text-green-400 bg-green-950/30' :
                loc.type === 'none' ? 'text-gray-500' :
                'text-amber-400 bg-amber-950/30'
              }`}>
                {loc.location}
              </span>
            </div>
            
            <h3 className={`font-bold text-sm mb-1 group-hover:text-white transition-colors flex items-center gap-2 ${
              selectedLocation?.id === loc.id ? 'text-white' : 'text-slate-300'
            }`}>
              <span className="text-lg">{loc.image}</span>
              {loc.title}
            </h3>
            
            <p className="text-xs text-slate-500 leading-relaxed line-clamp-2">
              {loc.description}
            </p>
          </div>
        ))}
        {locations.length === 0 && (
          <div className="p-8 text-center text-slate-600 text-xs">
            No records found for "{searchQuery}"
          </div>
        )}
      </div>
    </div>
  );
};