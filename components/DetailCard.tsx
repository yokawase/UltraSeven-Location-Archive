import React from 'react';
import { LocationData } from '../types';
import { X, MapPin, Navigation } from 'lucide-react';

interface DetailCardProps {
  location: LocationData;
  onClose: () => void;
}

export const DetailCard: React.FC<DetailCardProps> = ({ location, onClose }) => {
  return (
    <div className="absolute top-4 right-4 z-[1000] w-full max-w-sm bg-slate-900/95 backdrop-blur-md border border-slate-700 rounded-xl shadow-2xl overflow-hidden animate-[fadeIn_0.3s_ease-out_forwards] mx-4 md:mx-0 md:w-80">
      
      {/* Card Header */}
      <div className="h-24 bg-gradient-to-br from-slate-800 to-slate-900 relative p-4 flex flex-col justify-end">
        <button
          onClick={onClose}
          className="absolute top-3 right-3 text-slate-400 hover:text-white p-1 rounded-full hover:bg-slate-700/50 transition-colors"
        >
          <X className="w-4 h-4" />
        </button>
        
        <span className="text-4xl absolute top-4 left-4 opacity-20 filter grayscale select-none">
          {location.image}
        </span>
        
        <div className="relative z-10">
          <span className="text-xs font-mono text-red-400 font-bold tracking-wider">
            EPISODE {String(location.ep).padStart(2, '0')}
          </span>
          <h2 className="text-xl font-bold text-white leading-tight mt-0.5">
            {location.title}
          </h2>
        </div>
      </div>

      {/* Card Body */}
      <div className="p-5">
        <div className="flex items-center gap-2 mb-4 text-xs text-slate-400">
          <MapPin className="w-3 h-3 text-blue-400" />
          <span>{location.location}</span>
        </div>

        <p className="text-sm text-slate-300 leading-relaxed mb-6 border-l-2 border-slate-700 pl-3">
          {location.description}
        </p>

        <a
          href={`https://www.google.com/maps/search/?api=1&query=${location.lat},${location.lng}`}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold py-3 rounded-lg flex items-center justify-center gap-2 transition-all shadow-lg shadow-blue-900/20"
        >
          <Navigation className="w-4 h-4" />
          GOOGLE MAPS
        </a>
      </div>
    </div>
  );
};