import { MapPin } from 'lucide-react';

// Mock component since we don't have a real Mapbox token in this environment
export const LiveMapModule = ({ lat, lng }: { lat: number, lng: number }) => {
  return (
    <div className="relative w-full h-64 bg-slate-200 rounded-lg overflow-hidden flex items-center justify-center border border-slate-300">
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#0284C7_1px,transparent_1px)] [background-size:16px_16px]"></div>
      <div className="text-center z-10 p-4 bg-white/80 backdrop-blur-sm rounded-lg shadow-sm">
        <MapPin className="w-8 h-8 text-primary mx-auto mb-2 animate-bounce" />
        <p className="font-medium text-slate-900">Live Tracking View</p>
        <p className="text-sm text-slate-600 font-mono mt-1">
          {lat.toFixed(4)}, {lng.toFixed(4)}
        </p>
        <p className="text-xs text-slate-500 mt-2">(Mapbox Integration Mock)</p>
      </div>
    </div>
  );
};