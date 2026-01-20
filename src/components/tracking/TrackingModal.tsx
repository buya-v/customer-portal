import React from 'react';
import { X, Truck, CheckCircle, MapPin } from 'lucide-react';
import { Shipment } from '../../types';
import { cn } from '../../lib/utils';
import { format } from 'date-fns';

interface TrackingModalProps {
  shipment: Shipment | undefined;
  isOpen: boolean;
  onClose: () => void;
}

export const TrackingModal: React.FC<TrackingModalProps> = ({ shipment, isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className="bg-white rounded-xl w-full max-w-lg shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200">
        <div className="flex items-center justify-between p-6 border-b border-slate-100 bg-slate-50">
          <div>
            <h2 className="text-lg font-bold text-slate-900">Tracking Details</h2>
            <p className="text-sm text-slate-500">{shipment ? shipment.carrier : 'Loading...'} #{shipment?.tracking_number}</p>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-slate-200 rounded-full transition-colors">
            <X className="w-5 h-5 text-slate-500" />
          </button>
        </div>

        <div className="p-6">
          {!shipment ? (
            <div className="text-center py-8 text-slate-500">No tracking information available for this order.</div>
          ) : (
            <div className="space-y-8">
               {/* Map Placeholder */}
              <div className="bg-slate-100 rounded-lg h-32 flex items-center justify-center border border-slate-200">
                <p className="text-slate-400 text-sm flex items-center">
                  <MapPin className="w-4 h-4 mr-2" />
                  Live Map Integration (Lat: {shipment.current_location.lat}, Lng: {shipment.current_location.lng})
                </p>
              </div>

              <div className="relative">
                {/* Vertical Line */}
                <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-slate-200" />

                <div className="space-y-6">
                  {shipment.milestones.map((milestone, idx) => (
                    <div key={idx} className="relative flex gap-4">
                      <div className={cn(
                        "z-10 w-8 h-8 rounded-full flex items-center justify-center border-2",
                        milestone.completed 
                          ? "bg-green-100 border-success text-success" 
                          : "bg-white border-slate-300 text-slate-300"
                      )}>
                        {milestone.completed ? <CheckCircle className="w-4 h-4" /> : <Truck className="w-4 h-4" />}
                      </div>
                      <div className="flex-1 pt-1">
                        <p className="font-medium text-slate-900">{milestone.status}</p>
                        <p className="text-xs text-slate-500">{milestone.location}</p>
                        {milestone.timestamp && (
                          <p className="text-xs text-slate-400 mt-1">
                            {format(new Date(milestone.timestamp), 'MMM dd, HH:mm')}
                          </p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};