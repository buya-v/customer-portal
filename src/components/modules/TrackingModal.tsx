import React from 'react';
import { Order } from '../../types';
import { X, MapPin, Truck, CheckCircle } from 'lucide-react';
import { StatusBadge } from '../ui/StatusBadge';

interface TrackingModalProps {
  order: Order | null;
  isOpen: boolean;
  onClose: () => void;
}

export const TrackingModal: React.FC<TrackingModalProps> = ({ order, isOpen, onClose }) => {
  if (!isOpen || !order || !order.shipment) return null;

  const { shipment } = order;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm">
      <div 
        className="bg-white rounded-xl shadow-2xl w-full max-w-lg overflow-hidden flex flex-col max-h-[90vh]"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
      >
        {/* Header */}
        <div className="p-4 border-b border-slate-100 flex justify-between items-center bg-slate-50">
          <div>
            <h2 id="modal-title" className="text-lg font-bold text-slate-900">Tracking Details</h2>
            <p className="text-sm text-slate-500">{shipment.carrier} #{shipment.trackingNumber}</p>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-slate-200 rounded-full transition-colors" aria-label="Close">
            <X className="w-5 h-5 text-slate-500" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto">
          <div className="mb-6 p-4 bg-sky-50 rounded-lg border border-sky-100 flex items-start gap-3">
            <Truck className="w-6 h-6 text-primary mt-1" />
            <div>
              <h3 className="font-medium text-sky-900">Estimated Delivery</h3>
              <p className="text-sky-700 font-bold text-lg">{shipment.eta}</p>
              <StatusBadge status={order.status} className="mt-2" />
            </div>
          </div>

          <h3 className="font-semibold text-slate-900 mb-4">Shipment Progress</h3>
          
          <div className="space-y-6 relative ml-2">
            {/* Vertical Line */}
            <div className="absolute left-2.5 top-2 bottom-2 w-0.5 bg-slate-200" aria-hidden="true" />

            {shipment.milestones.map((milestone, index) => (
              <div key={index} className="relative flex gap-4">
                {/* Dot */}
                <div className="relative z-10 w-5 h-5 rounded-full bg-white border-2 border-primary mt-0.5 flex items-center justify-center">
                    {index === 0 && <div className="w-2.5 h-2.5 rounded-full bg-primary" />}
                </div>
                
                <div className="flex-1 pb-2">
                  <p className="font-medium text-slate-900">{milestone.status}</p>
                  <p className="text-sm text-slate-500">{milestone.location}</p>
                  <p className="text-xs text-slate-400 mt-1">{milestone.timestamp}</p>
                </div>
              </div>
            ))}
          </div>
          
          {/* Mock Map Placeholder */}
          <div className="mt-6 h-40 bg-slate-100 rounded-lg flex items-center justify-center border border-slate-200">
              <div className="text-center text-slate-400">
                  <MapPin className="w-8 h-8 mx-auto mb-2 opacity-50" />
                  <p className="text-sm">Live Map View Integration</p>
                  <p className="text-xs">(Lat: {shipment.currentLocation.lat}, Lng: {shipment.currentLocation.lng})</p>
              </div>
          </div>
        </div>

        <div className="p-4 border-t border-slate-100 bg-slate-50">
            <button onClick={onClose} className="w-full py-3 bg-white border border-slate-300 rounded-md font-medium text-slate-700 hover:bg-slate-50">
                Close
            </button>
        </div>
      </div>
    </div>
  );
};
