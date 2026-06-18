import React, { useState } from 'react';
import { Search, MapPin, Truck, Check, PackageCheck, ClipboardList, HelpCircle, AlertCircle } from 'lucide-react';
import { Order } from '../types';

interface OrderTrackerProps {
  ordersList: Order[];
}

export default function OrderTracker({ ordersList }: OrderTrackerProps) {
  const [searchId, setSearchId] = useState('');
  const [searchedOrder, setSearchedOrder] = useState<Order | null>(null);
  const [hasSearched, setHasSearched] = useState(false);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setHasSearched(true);
    
    if (!searchId.trim()) {
      setSearchedOrder(null);
      return;
    }

    const cleanedId = searchId.trim().toUpperCase();
    const found = ordersList.find(o => o.id.toUpperCase() === cleanedId);
    setSearchedOrder(found || null);
  };

  const getStatusStep = (status: Order['status']) => {
    switch (status) {
      case 'Pending': return 1;
      case 'Processed': return 2;
      case 'Shipped': return 3;
      case 'Delivered': return 4;
      case 'Cancelled': return 0;
      default: return 1;
    }
  };

  const stepsList = [
    { title: 'Payment Confirmed', desc: 'Secure billing checkout cleared & authorized', icon: ClipboardList },
    { title: 'Authentic Crafting', desc: 'Premium luxury polishing & custom accent packaging', icon: PackageCheck },
    { title: 'Shipped (Priority Carrier)', desc: 'Priority Air and land transit with GPS logging', icon: Truck },
    { title: 'Delivered Safely', desc: 'Handed over at doorstep destination', icon: MapPin }
  ];

  const activeStep = searchedOrder ? getStatusStep(searchedOrder.status) : 0;

  return (
    <div className="max-w-3xl mx-auto px-4 py-12 animate-fadeIn">
      {/* Visual Title */}
      <div className="text-center space-y-3 mb-10">
        <h2 className="font-serif text-3xl font-extrabold text-stone-900">Pinkaura Dispatch &amp; Delivery Tracker</h2>
        <p className="text-stone-500 text-xs max-w-lg mx-auto">
          Input your `#PK-XXXXX` tracking ID printed on your invoice or checkout summary to monitor custom crafting, artisan polish wrapping, and priority transit.
        </p>
      </div>

      {/* Tracker search bar */}
      <form onSubmit={handleSearch} className="mb-10">
        <div className="flex shadow-md rounded-2xl overflow-hidden border border-rose-100 bg-white">
          <div className="relative flex-grow flex items-center">
            <Search className="absolute left-4 w-5 h-5 text-stone-450" />
            <input
              type="text"
              placeholder="Enter Order ID (e.g. RR-94827)"
              value={searchId}
              onChange={(e) => setSearchId(e.target.value)}
              className="w-full pl-12 pr-4 py-4 focus:outline-none placeholder-stone-400 text-stone-850 font-bold uppercase tracking-wider text-sm"
            />
          </div>
          <button
            type="submit"
            className="bg-rose-500 hover:bg-rose-600 active:bg-rose-700 text-white font-bold px-8 transition-colors text-xs uppercase tracking-wider cursor-pointer"
          >
            Track Gift
          </button>
        </div>

        {/* Quick demo help */}
        {ordersList.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-2 justify-center items-center">
            <span className="text-[10px] text-stone-400 font-bold uppercase tracking-wider">Your Active Orders:</span>
            {ordersList.map((o) => (
              <button
                key={o.id}
                type="button"
                onClick={() => { setSearchId(o.id); setSearchId(o.id); }}
                className="text-[10px] font-mono bg-rose-50 text-rose-700 hover:bg-rose-100 border border-rose-100 px-2 py-0.5 rounded font-bold transition-all"
              >
                {o.id} ({o.status})
              </button>
            ))}
          </div>
        )}
      </form>

      {/* Results Display */}
      {hasSearched && (
        <div className="bg-white rounded-3xl border border-rose-100 p-6 shadow-md animate-scaleUp">
          {searchedOrder ? (
            <div className="space-y-8">
              
              {/* Order Status header summarize */}
              <div className="border-b border-rose-50 pb-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                  <span className="text-[9px] text-stone-400 uppercase tracking-widest font-black">Official Tracking Code</span>
                  <div className="flex items-baseline space-x-2 mt-0.5">
                    <h3 className="font-mono text-xl font-black text-rose-600">{searchedOrder.id}</h3>
                    <span className="text-stone-300">|</span>
                    <span className="text-xs font-semibold text-stone-500">For {searchedOrder.customerName}</span>
                  </div>
                </div>

                <div className="text-left sm:text-right">
                  <span className="text-[9px] text-stone-400 uppercase tracking-widest font-black block">Status Classification</span>
                  <span className={`inline-block mt-1 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider ${
                    searchedOrder.status === 'Pending' ? 'bg-amber-100 text-amber-800' :
                    searchedOrder.status === 'Processed' ? 'bg-blue-100 text-blue-800' :
                    searchedOrder.status === 'Shipped' ? 'bg-indigo-100 text-indigo-700' :
                    searchedOrder.status === 'Delivered' ? 'bg-green-150 text-green-800' :
                    'bg-red-100 text-red-800'
                  }`}>
                    ● {searchedOrder.status}
                  </span>
                </div>
              </div>

              {/* CANCELLED STATE CHECK */}
              {searchedOrder.status === 'Cancelled' ? (
                <div className="text-center py-6 bg-red-50 rounded-2xl border border-red-100 text-red-700 space-y-2">
                  <AlertCircle className="w-8 h-8 text-red-500 mx-auto" />
                  <p className="font-serif text-md font-bold">This Order has been Cancelled</p>
                  <p className="text-xs text-red-650 max-w-sm mx-auto">
                    The transaction has been safely reverted or stopped. If you believe this is an error, contact Pinkaura Kashmir support immediately.
                  </p>
                </div>
              ) : (
                /* Stepper progress roadmap */
                <div className="relative pl-6 sm:pl-8 space-y-8 border-l-2 border-stone-100 ml-4">
                  {stepsList.map((step, idx) => {
                    const stepNum = idx + 1;
                    const isDone = activeStep >= stepNum;
                    const isCurrent = activeStep === stepNum;
                    const Icon = step.icon;

                    return (
                      <div key={idx} className="relative">
                        
                        {/* Bullet circle */}
                        <div className={`absolute -left-[35px] sm:-left-[43px] w-8 h-8 rounded-full border-2 flex items-center justify-center transition-all ${
                          isDone 
                            ? 'bg-rose-500 text-white border-rose-500 shadow-sm' 
                            : isCurrent 
                            ? 'bg-white text-rose-500 border-rose-500 ring-4 ring-rose-50 animate-pulse' 
                            : 'bg-white text-stone-300 border-stone-200'
                        }`}>
                          {isDone ? <Check className="w-4 h-4 text-white" /> : <span className="text-xs font-bold">{stepNum}</span>}
                        </div>

                        {/* Title & Desc specs */}
                        <div className="space-y-1">
                          <div className="flex items-center space-x-2">
                            <Icon className={`w-4 h-4 ${isDone ? 'text-rose-600' : 'text-stone-400'}`} />
                            <h4 className={`text-sm font-bold ${isDone ? 'text-stone-900' : 'text-stone-400'}`}>
                              {step.title}
                            </h4>
                          </div>
                          <p className={`text-xs ${isDone ? 'text-stone-550' : 'text-stone-300'}`}>
                            {step.desc}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}

              {/* Order Shipping Dispatch Specifications */}
              <div className="pt-6 border-t border-rose-50 grid grid-cols-1 md:grid-cols-2 gap-6 text-xs text-stone-600">
                <div className="space-y-2">
                  <h4 className="font-bold text-stone-900 flex items-center">
                    📍 Delivery Destination
                  </h4>
                  <div className="bg-stone-50 rounded-xl p-3 border border-stone-100 space-y-1 leading-normal font-medium">
                    <p className="font-bold text-stone-850">{searchedOrder.customerName}</p>
                    <p>{searchedOrder.shippingAddress.street}</p>
                    <p>{searchedOrder.shippingAddress.city}, {searchedOrder.shippingAddress.state} {searchedOrder.shippingAddress.zipCode}</p>
                    <p>{searchedOrder.shippingAddress.country}</p>
                    <p className="text-[10px] text-stone-400 mt-1 font-mono">📱 Phone: {searchedOrder.customerPhone}</p>
                  </div>
                </div>

                <div className="space-y-2">
                  <h4 className="font-bold text-stone-900 flex items-center">
                    📦 Insured Parcel Meta
                  </h4>
                  <div className="bg-stone-50 rounded-xl p-3 border border-stone-100 space-y-2 font-medium">
                    <div>
                      <span className="block text-[9px] uppercase text-stone-400">Carrier Partner</span>
                      <strong className="text-stone-800">DHL Express / USPS Insured Priority</strong>
                    </div>
                    <div>
                      <span className="block text-[9px] uppercase text-stone-400">Postal Waybill Number</span>
                      <code className="font-mono bg-stone-150 px-1 py-0.5 rounded text-stone-800 font-bold text-[10px]">
                        {searchedOrder.trackingNumber || 'PENDING DISPATCH'}
                      </code>
                    </div>
                    <div>
                      <span className="block text-[9px] uppercase text-stone-400 font-bold">Included Items count</span>
                      <p className="text-stone-700 truncate font-semibold">
                        {searchedOrder.items.map(item => `${item.quantity}x ${item.product.title.split(' ')[0]}`).join(', ')}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

            </div>
          ) : (
            <div className="text-center py-10 space-y-3">
              <HelpCircle className="w-12 h-12 text-stone-300 mx-auto" />
              <p className="font-serif text-md font-bold text-stone-850">We couldn't locate tracking credentials for "{searchId}"</p>
              <p className="text-stone-400 text-xs max-w-sm mx-auto leading-relaxed">
                Please make sure you copied the Order ID correctly. Order IDs are formatted with `#RR-` followed by 5 digits (e.g. `RR-48593`). Or tap any active order links above to view!
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
