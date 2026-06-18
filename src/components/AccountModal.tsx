import React, { useState, useEffect } from 'react';
import { 
  User, X, Mail, Phone, MapPin, ClipboardList, ShieldCheck, 
  Settings, Check, Truck, Clock, PackageCheck, LogIn, ChevronRight 
} from 'lucide-react';
import { Order } from '../types';

interface AccountModalProps {
  orders: Order[];
  onClose: () => void;
  adminAuthenticated: boolean;
  onOpenAdminAuth: () => void;
  onNavigateToTab: (tab: 'shop' | 'track' | 'admin' | 'reviews') => void;
}

export default function AccountModal({
  orders,
  onClose,
  adminAuthenticated,
  onOpenAdminAuth,
  onNavigateToTab
}: AccountModalProps) {
  
  // Profile settings state (persisted)
  const [profile, setProfile] = useState({
    name: '',
    email: '',
    phone: '',
    street: '',
    city: '',
    state: '',
    zipCode: '',
    country: ''
  });

  const [isEditing, setIsEditing] = useState(false);
  const [savedSuccess, setSavedSuccess] = useState(false);

  // Load saved profile on mount
  useEffect(() => {
    const saved = localStorage.getItem('rr_user_profile');
    if (saved) {
      setProfile(JSON.parse(saved));
    }
  }, []);

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    localStorage.setItem('rr_user_profile', JSON.stringify(profile));
    setIsEditing(false);
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 2000);
  };

  // Status badge styling helper
  const getStatusBadge = (status: Order['status']) => {
    switch (status) {
      case 'Pending':
        return (
          <span className="inline-flex items-center space-x-1 bg-yellow-50 text-yellow-700 text-[10px] font-bold px-2 py-0.5 rounded-md border border-yellow-100">
            <Clock className="w-3 h-3 animate-spin" />
            <span>Awaiting Preserving</span>
          </span>
        );
      case 'Processed':
        return (
          <span className="inline-flex items-center space-x-1 bg-blue-50 text-blue-700 text-[10px] font-bold px-2 py-0.5 rounded-md border border-blue-100">
            <Settings className="w-3 h-3 text-blue-500 animate-spin" />
            <span>Milled &amp; Engraved</span>
          </span>
        );
      case 'Shipped':
        return (
          <span className="inline-flex items-center space-x-1 bg-indigo-50 text-indigo-700 text-[10px] font-bold px-2 py-0.5 rounded-md border border-indigo-100">
            <Truck className="w-3 h-3 text-indigo-500 animate-bounce" />
            <span>Insured Courier Air</span>
          </span>
        );
      case 'Delivered':
        return (
          <span className="inline-flex items-center space-x-1 bg-green-50 text-green-700 text-[10px] font-bold px-2 py-0.5 rounded-md border border-green-150">
            <PackageCheck className="w-3 h-3 text-green-600" />
            <span>Hand Delivered Successfully</span>
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center space-x-1 bg-stone-150 text-stone-600 text-[10px] font-bold px-2 py-0.5 rounded-md">
            <span>{status}</span>
          </span>
        );
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-stone-900/60 backdrop-blur-md flex justify-center items-center p-4">
      <div className="bg-[#faf9f6] w-full max-w-lg rounded-3xl overflow-hidden border border-rose-100 shadow-2xl flex flex-col max-h-[85vh] animate-scaleUp">
        
        {/* Account Header */}
        <div className="p-5 border-b border-rose-100/60 flex items-center justify-between bg-white">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-full bg-rose-50 text-rose-500 border border-rose-100 flex items-center justify-center">
              <User className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-serif text-base font-black text-stone-900 leading-tight">
                Customer Registry Profile
              </h3>
              <p className="text-[10px] uppercase font-bold tracking-wider text-stone-400">
                Authorized Gifter Premium Account
              </p>
            </div>
          </div>

          <button 
            onClick={onClose}
            className="p-1.5 text-stone-400 hover:text-stone-700 hover:bg-stone-50 rounded-full transition-transform active:scale-90"
            title="Close profile"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Modal Scrollable Section */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1">
          
          {/* Saved account profile card */}
          <div className="bg-white rounded-3xl p-5 border border-stone-100 shadow-xs space-y-4">
            <div className="flex justify-between items-center border-b border-stone-100 pb-3">
              <h4 className="font-serif text-sm font-bold text-stone-900 flex items-center space-x-1.5">
                <Settings className="w-4 h-4 text-rose-550" />
                <span>My Profile Credentials</span>
              </h4>
              {!isEditing ? (
                <button
                  onClick={() => setIsEditing(true)}
                  className="text-stone-700 border border-stone-250 border-stone-200 text-[10px] font-bold px-3 py-1.5 rounded-lg hover:bg-stone-50"
                >
                  Edit Profile
                </button>
              ) : (
                <span className="text-[10px] font-bold text-rose-500 uppercase tracking-wider">Editing Details</span>
              )}
            </div>

            {savedSuccess && (
              <div className="bg-green-150 text-green-805 bg-green-50 border border-green-200 p-2 text-center rounded-xl text-[10px] font-black flex items-center justify-center space-x-1.5">
                <Check className="w-4 h-4 text-green-600" />
                <span>Saved! Checkout forms will fill automatically.</span>
              </div>
            )}

            {!isEditing ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div className="space-y-1 bg-stone-50 p-2.5 rounded-xl border border-stone-100">
                  <span className="block text-[9px] uppercase font-bold text-stone-400">Contact Gifter</span>
                  <strong className="text-stone-800 text-[11px] block">{profile.name}</strong>
                  <span className="text-stone-500 block text-[10px] flex items-center space-x-1">
                    <Mail className="w-3 h-3 text-stone-400" />
                    <span>{profile.email}</span>
                  </span>
                  <span className="text-stone-500 block text-[10px] flex items-center space-x-1">
                    <Phone className="w-3 h-3 text-stone-400" />
                    <span>{profile.phone}</span>
                  </span>
                </div>

                <div className="space-y-1 bg-stone-50 p-2.5 rounded-xl border border-stone-100">
                  <span className="block text-[9px] uppercase font-bold text-stone-400">Preferred Address</span>
                  <span className="text-stone-500 block text-[10px] flex items-start space-x-1">
                    <MapPin className="w-3.5 h-3.5 text-rose-455 text-rose-500 mr-0.5 mt-0.5 shrink-0" />
                    <span>
                      {profile.street}, <br />
                      {profile.city}, {profile.state} {profile.zipCode} <br />
                      {profile.country}
                    </span>
                  </span>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSaveProfile} className="space-y-3 font-semibold text-stone-700 text-xs">
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block text-[9px] uppercase font-bold text-stone-605 mb-1">Full Name</label>
                    <input
                      type="text"
                      className="w-full bg-stone-50 border border-stone-200 px-3 py-1.5 rounded-lg"
                      value={profile.name}
                      onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-[9px] uppercase font-bold text-stone-605 mb-1">Email</label>
                    <input
                      type="email"
                      className="w-full bg-stone-50 border border-stone-200 px-3 py-1.5 rounded-lg"
                      value={profile.email}
                      onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block text-[9px] uppercase font-bold text-stone-605 mb-1">Mobile Phone</label>
                    <input
                      type="text"
                      className="w-full bg-stone-50 border border-stone-200 px-3 py-1.5 rounded-lg"
                      value={profile.phone}
                      onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="block text-[9px] uppercase font-bold text-stone-605 mb-1">Street Address</label>
                    <input
                      type="text"
                      className="w-full bg-stone-50 border border-stone-200 px-3 py-1.5 rounded-lg"
                      value={profile.street}
                      onChange={(e) => setProfile({ ...profile, street: e.target.value })}
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-2">
                  <div>
                    <label className="block text-[9px] uppercase font-bold text-stone-605 mb-1">City</label>
                    <input
                      type="text"
                      className="w-full bg-stone-50 border border-stone-200 px-3 py-1.5 rounded-lg"
                      value={profile.city}
                      onChange={(e) => setProfile({ ...profile, city: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="block text-[9px] uppercase font-bold text-stone-605 mb-1">State</label>
                    <input
                      type="text"
                      className="w-full bg-stone-50 border border-stone-200 px-3 py-1.5 rounded-lg"
                      value={profile.state}
                      onChange={(e) => setProfile({ ...profile, state: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="block text-[9px] uppercase font-bold text-stone-605 mb-1">Zip Code</label>
                    <input
                      type="text"
                      className="w-full bg-stone-50 border border-stone-200 px-3 py-1.5 rounded-lg"
                      value={profile.zipCode}
                      onChange={(e) => setProfile({ ...profile, zipCode: e.target.value })}
                    />
                  </div>
                </div>

                <div className="flex space-x-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setIsEditing(false)}
                    className="flex-1 bg-stone-100 hover:bg-stone-200 text-stone-700 py-2 rounded-xl text-xs font-bold"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="flex-1 bg-rose-500 hover:bg-rose-600 text-white py-2 rounded-xl text-xs font-bold"
                  >
                    Save Changes
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* User Active Orders History */}
          <div className="space-y-3">
            <h4 className="font-serif text-sm font-bold text-stone-900 flex items-center space-x-1.5 px-1">
              <ClipboardList className="w-4 h-4 text-rose-550" />
              <span>Gifter Purchase Log ({orders.length})</span>
            </h4>

            {orders.length === 0 ? (
              <div className="text-center py-8 bg-white border border-stone-100 rounded-3xl p-5 space-y-3">
                <p className="text-stone-500 text-xs italic">
                  No active orders found. Complete standard purchase or check the "KASHMIR" discount code on our collection!
                </p>
                <button
                  onClick={() => { onClose(); onNavigateToTab('shop'); }}
                  className="bg-stone-950 text-white font-bold text-[10px] uppercase px-4 py-2.5 rounded-xl flex items-center justify-center space-x-1.5 mx-auto hover:bg-stone-850 active:scale-95"
                >
                  <span>Select Kashmiri Ornament</span>
                  <ChevronRight className="w-3.5 h-3.5 text-stone-200" />
                </button>
              </div>
            ) : (
              <div className="space-y-3 max-h-[190px] overflow-y-auto pr-1">
                {orders.map((o) => (
                  <div key={o.id} className="bg-white border border-stone-100 p-3.5 rounded-2xl flex flex-col space-y-2.5 shadow-2xs">
                    <div className="flex justify-between items-start text-[11px]">
                      <div>
                        <strong className="text-stone-900 block font-mono">Invoice #{o.id}</strong>
                        <span className="text-xs text-stone-400 font-mono mt-0.5 block">{new Date(o.createdAt).toLocaleDateString()}</span>
                      </div>
                      {getStatusBadge(o.status)}
                    </div>

                    <div className="border-t border-stone-100/60 pt-2 flex justify-between items-center text-xs">
                      <span className="text-stone-500">
                        {o.items.length} {o.items.length === 1 ? 'item' : 'items'} in dispatch bag
                      </span>
                      <strong className="text-stone-900 font-extrabold text-sm">
                        ₹{o.total.toLocaleString('en-IN')}
                      </strong>
                    </div>

                    {o.trackingNumber && (
                      <div className="bg-stone-50 rounded-lg p-1.5 text-[10px] text-stone-550 font-mono flex justify-between items-center">
                        <span>Courier Tracking Code:</span>
                        <span className="font-bold text-rose-600 bg-rose-50 px-1 border border-rose-100 rounded">
                          {o.trackingNumber}
                        </span>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Quick Admin Passcode Access Shortcut */}
          <div className="bg-amber-50/70 border border-amber-100 rounded-3xl p-4 flex items-center justify-between text-xs transition duration-200 hover:bg-amber-100/60">
            <div className="space-y-0.5">
              <strong className="text-stone-900 font-black flex items-center space-x-1">
                <ShieldCheck className="w-4 h-4 text-amber-650" />
                <span>Pinkaura Kashmir Admin Gateway</span>
              </strong>
              <p className="text-stone-500 text-[10px] font-semibold leading-relaxed">
                Log in as the administrator to adjust prices and manage dispatch lists.
              </p>
            </div>
            <button
              onClick={() => {
                onClose();
                if (adminAuthenticated) {
                  onNavigateToTab('admin');
                } else {
                  onOpenAdminAuth();
                }
              }}
              className="bg-amber-600 text-white font-extrabold p-2 rounded-2xl shadow-sm hover:bg-amber-700 active:scale-90 flex items-center space-x-1 transition"
              title="Open Owner Area login modal"
            >
              <LogIn className="w-4 h-4" />
            </button>
          </div>

        </div>

        {/* Footnote information */}
        <div className="bg-stone-50 py-3.5 text-center text-[10px] text-stone-400 font-medium border-t border-stone-100">
          Pinkaura Kashmir • Premium Accessory Membership
        </div>

      </div>
    </div>
  );
}
