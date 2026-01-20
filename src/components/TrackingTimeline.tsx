import { Milestone } from '../types';
import { CheckCircle2, Circle } from 'lucide-react';
import { format } from 'date-fns';

interface TrackingTimelineProps {
  milestones: Milestone[];
}

export const TrackingTimeline = ({ milestones }: TrackingTimelineProps) => {
  return (
    <div className="mt-4 space-y-4">
      <h4 className="text-sm font-medium text-slate-700">Tracking History</h4>
      <div className="relative border-l-2 border-slate-200 ml-3 space-y-6 pb-2">
        {milestones.map((milestone, idx) => (
          <div key={idx} className="mb-6 ml-6 relative">
            <span className="absolute -left-[31px] top-0 bg-white p-1">
              {idx === 0 ? (
                <CheckCircle2 className="w-5 h-5 text-primary" />
              ) : (
                <Circle className="w-5 h-5 text-slate-400" />
              )}
            </span>
            <div className="flex flex-col sm:flex-row sm:justify-between">
              <div>
                <p className="text-sm font-semibold text-slate-900">{milestone.status}</p>
                <p className="text-sm text-slate-500">{milestone.location}</p>
              </div>
              <time className="text-xs text-slate-400 mt-1 sm:mt-0">
                {format(new Date(milestone.timestamp), 'MMM d, h:mm a')}
              </time>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};