import React from 'react';
import { useStore } from '../store/useStore';
import { StatusBadge } from '../components/ui/StatusBadge';
import { format } from 'date-fns';
import { MapPin, CheckCircle2, Circle } from 'lucide-react';
import { cn } from '../lib/utils';

export const TrackingPage: React.FC = () => {
  const { activeShipment } = useStore();

  if (!activeShipment) {
    return <div className="p-8 text-center text-slate-500">No active shipment selected. Go to Orders to track a package.</div>;
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[calc(100vh-140px)]">
      {/* Left Col: Timeline */}
      <div className="lg:col-span-1 bg-white rounded-lg shadow-card border border-slate-100 p-6 overflow-y-auto">
        <div className="mb-6">
          <h2 className="text-xl font-bold mb-2">Tracking Details</h2>
          <p className="text-sm text-slate-500 font-mono">{activeShipment.trackingNumber}</p>
          <p className="text-sm text-brand-primary mt-1">Carrier: {activeShipment.carrier}</p>
        </div>

        <div className="space-y-8 relative before:absolute before:inset-0 before:ml-5 before:h-full before:w-0.5 before:-translate-x-px before:bg-gradient-to-b before:from-transparent before:via-slate-200 before:to-transparent">
          {activeShipment.milestones.map((step, idx) => (
            <div key={idx} className="relative flex items-start group">
              <span className="h-10 w-10 flex flex-none items-center justify-center rounded-full bg-white ring-8 ring-white z-10">
                {step.completed ? (
                  <CheckCircle2 className="h-6 w-6 text-brand-success" />
                ) : (
                  <Circle className="h-6 w-6 text-slate-300" />
                )}
              </span>
              <div className="ml-4 min-w-0 flex-auto">
                <p className={cn("text-sm font-semibold", step.completed ? "text-slate-900" : "text-slate-500")}>
                  {step.status}
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  {format(new Date(step.timestamp), 'MMM dd, h:mm a')} &bull; {step.location}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Right Col: Map Visualization (Mocked) */}
      <div className="lg:col-span-2 bg-slate-100 rounded-lg shadow-inner flex flex-col items-center justify-center relative overflow-hidden border border-slate-200">
        {/* Simulated Map Background */}
        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] [background-size:16px_16px]"></div>
        
        <div className="z-10 bg-white p-4 rounded-lg shadow-lg flex items-center gap-3 animate-bounce">
          <div className="bg-brand-primary p-2 rounded-full text-white">
            <MapPin className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs font-bold text-slate-500 uppercase">Current Location</p>
            <p className="font-bold text-slate-900">Los Angeles, CA</p>
            <p className="text-xs text-slate-500">Lat: {activeShipment.currentLocation.lat}, Lng: {activeShipment.currentLocation.lng}</p>
          </div>
        </div>
        <div className="absolute bottom-6 right-6 bg-white/90 backdrop-blur p-4 rounded-md shadow-sm border border-slate-200 text-xs">
           <p><strong>ETA:</strong> {format(new Date(activeShipment.estimatedDelivery), 'MMMM dd, yyyy')}</p>
        </div>
      </div>
    </div>
  );
};
