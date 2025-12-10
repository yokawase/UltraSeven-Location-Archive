import React, { useState, useMemo } from 'react';
import { Sidebar } from './components/Sidebar';
import { MapArea } from './components/MapArea';
import { DetailCard } from './components/DetailCard';
import { MobileFooter } from './components/MobileFooter';
import { LOCATION_DATA } from './constants';
import { LocationData, FilterType } from './types';
import { Menu, X } from 'lucide-react';

const App: React.FC = () => {
  const [selectedLocation, setSelectedLocation] = useState<LocationData | null>(null);
  const [filterType, setFilterType] = useState<FilterType>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  // Filtering Logic
  const filteredLocations = useMemo(() => {
    return LOCATION_DATA.filter(loc => {
      // Type Filter
      const typeMatch = filterType === 'all' || loc.type === filterType;
      
      // Search Filter
      const query = searchQuery.toLowerCase();
      const searchMatch =
        loc.title.toLowerCase().includes(query) ||
        loc.location.toLowerCase().includes(query) ||
        loc.description.toLowerCase().includes(query) ||
        loc.ep.toString().includes(query) ||
        (loc.id === 12 && "欠番".includes(query)); // Special case

      return typeMatch && searchMatch;
    });
  }, [filterType, searchQuery]);

  return (
    <div className="flex h-screen w-full relative bg-slate-950 text-slate-200 overflow-hidden">
      {/* Sidebar */}
      <Sidebar
        isOpen={isSidebarOpen}
        setIsOpen={setIsSidebarOpen}
        locations={filteredLocations}
        selectedLocation={selectedLocation}
        onSelectLocation={setSelectedLocation}
        filterType={filterType}
        setFilterType={setFilterType}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        totalCount={LOCATION_DATA.length}
      />

      {/* Main Map Area */}
      <div className="flex-1 relative bg-slate-950 w-full h-full">
        {/* Mobile Toggle Button */}
        <button
          onClick={() => setIsSidebarOpen(!isSidebarOpen)}
          className="absolute top-4 left-4 z-[500] bg-slate-900 p-2 rounded-md shadow-lg border border-slate-700 text-white hover:bg-slate-800 transition-colors md:hidden"
        >
          {isSidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>

        <MapArea
          locations={filteredLocations}
          selectedLocation={selectedLocation}
          onSelectLocation={setSelectedLocation}
        />

        {/* Detail Card Overlay */}
        {selectedLocation && selectedLocation.type !== 'none' && (
          <DetailCard
            location={selectedLocation}
            onClose={() => setSelectedLocation(null)}
          />
        )}

        {/* Desktop Footer Status */}
        <MobileFooter count={LOCATION_DATA.length} />
      </div>
    </div>
  );
};

export default App;