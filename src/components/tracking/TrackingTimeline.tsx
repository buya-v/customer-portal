import { Shipment } from '../../types';
import { CheckCircle2, Circle, Truck } from 'lucide-react';
import { cn } from '../../lib/utils';

interface TrackingTimelineProps {
  shipment: Shipment;
}

export const TrackingTimeline = ({ shipment }: TrackingTimelineProps) => {
  return (
    <div className="bg-white p-6 rounded-xl shadow-card border border-slate-100">
      <div className="mb-6 pb-6 border-b border-slate-100">
        <h3 className="text-lg font-bold text-slate-900">Tracking #{shipment.trackingNumber}</h3>
        <p className="text-slate-500">Carrier: {shipment.carrier}</p>
        <p className="text-brand-primary font-medium mt-1">ETA: {new Date(shipment.estimatedDelivery).toLocaleDateString()}</p>
      </div>

      <div className="relative space-y-8 pl-2">
        {/* Vertical Line */}
        <div className="absolute top-2 bottom-2 left-[19px] w-0.5 bg-slate-200 -z-0" />

        {shipment.milestones.map((milestone, index) => {
          const isCompleted = milestone.completed;
          const isCurrent = index === 0; // Assuming newest first

          return (
            <div key={index} className="relative flex gap-4 z-10">
              <div className={cn(
                "flex items-center justify-center w-8 h-8 rounded-full border-2 bg-white",
                isCompleted ? "border-brand-success text-brand-success" : "border-slate-300 text-slate-300",
                isCurrent && !isCompleted && "border-brand-primary text-brand-primary animate-pulse"
              )}>
                {isCompleted ? <CheckCircle2 className="w-5 h-5" /> : isCurrent ? <Truck className="w-4 h-4" /> : <Circle className="w-4 h-4" />}
              </div>
              <div className="flex-1 pt-1">
                <p className={cn("font-semibold", isCompleted ? "text-slate-900" : "text-slate-500")}>
                  {milestone.status}
                </p>
                <p className="text-sm text-slate-500">
                  {milestone.location} • {new Date(milestone.timestamp).toLocaleString()}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};