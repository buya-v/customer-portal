import { useParams, Link } from 'react-router-dom';
import { useStore } from '../store/useStore';
import { LiveMapModule } from '../components/organisms/LiveMapModule';
import { StatusBadge } from '../components/atoms/StatusBadge';
import { ChevronLeft, Package, Calendar } from 'lucide-react';
import { formatDate } from '../lib/utils';

export const OrderDetails = () => {
  const { id } = useParams<{ id: string }>();
  const { orders, getShipment } = useStore();
  
  const order = orders.find(o => o.id === id);
  const shipment = id ? getShipment(id) : null;

  if (!order) return <div className="p-8 text-center">Order not found</div>;

  return (
    <div className="min-h-screen bg-site p-4 md:p-8">
      <div className="max-w-3xl mx-auto">
        <Link to="/" className="inline-flex items-center text-slate-500 hover:text-primary mb-6">
          <ChevronLeft className="w-4 h-4 mr-1" /> Back to Orders
        </Link>

        <div className="bg-white rounded-xl shadow-card overflow-hidden">
          <div className="p-6 border-b border-slate-100 flex flex-col sm:flex-row justify-between sm:items-center gap-4">
            <div>
              <h1 className="text-2xl font-bold text-slate-900">{order.id}</h1>
              <p className="text-slate-500">Carrier: {shipment?.carrier || 'Pending Assignment'}</p>
            </div>
            <StatusBadge status={order.status} />
          </div>

          <div className="p-6 space-y-8">
            {shipment ? (
              <>
                <LiveMapModule 
                  lat={shipment.currentLocation.lat} 
                  lng={shipment.currentLocation.lng} 
                />
                
                <div>
                  <h3 className="font-semibold text-slate-900 mb-4 flex items-center">
                    <Package className="w-5 h-5 mr-2 text-primary" />
                    Tracking Milestones
                  </h3>
                  <div className="space-y-6 relative pl-4 border-l-2 border-slate-100 ml-2">
                    {shipment.milestones.map((milestone, idx) => (
                      <div key={idx} className="relative">
                        <div className={`absolute -left-[21px] top-1 w-3 h-3 rounded-full border-2 ${
                          milestone.completed ? 'bg-primary border-primary' : 'bg-white border-slate-300'
                        }`} />
                        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start">
                          <div>
                            <p className="font-medium text-slate-900">{milestone.status}</p>
                            <p className="text-sm text-slate-500">{milestone.location}</p>
                          </div>
                          {milestone.timestamp && (
                            <span className="text-xs text-slate-400 bg-slate-50 px-2 py-1 rounded">
                              {formatDate(milestone.timestamp)}
                            </span>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </>
            ) : (
              <div className="text-center py-12 bg-slate-50 rounded-lg">
                <Calendar className="w-12 h-12 text-slate-300 mx-auto mb-3" />
                <p className="text-slate-500">Tracking information is not yet available for this order.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};