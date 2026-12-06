import React, { useState, useEffect } from 'react';
import {
  X,
  User,
  MapPin,
  Package,
  Heart,
  Settings,
  LogOut,
  Plus,
  Trash2,
  CheckCircle2,
  Truck,
  Clock,
  XCircle,
  ShoppingBag,
  Edit3,
} from 'lucide-react';
import {
  UserAccount,
  PlacedOrder,
  SavedAddress,
  Product,
  OrderStatus,
} from '../types';

interface AccountModalProps {
  isOpen: boolean;
  onClose: () => void;
  user: UserAccount | null;
  onLogin: (user: UserAccount) => void;
  onLogout: () => void;
  onUpdateUser: (user: UserAccount) => void;
  orders: PlacedOrder[];
  onCancelOrder: (orderId: string) => void;
  onAdvanceOrderStatus: (orderId: string) => void;
  wishlist: Product[];
  onRemoveWishlist: (product: Product) => void;
  onAddToCart: (product: Product) => void;
  initialTab?: 'profile' | 'addresses' | 'orders' | 'wishlist' | 'settings';
}

export const AccountModal: React.FC<AccountModalProps> = ({
  isOpen,
  onClose,
  user,
  onLogin,
  onLogout,
  onUpdateUser,
  orders,
  onCancelOrder,
  onAdvanceOrderStatus,
  wishlist,
  onRemoveWishlist,
  onAddToCart,
  initialTab = 'profile',
}) => {
  const [authMode, setAuthMode] = useState<'login' | 'signup'>('login');
  const [activeTab, setActiveTab] = useState<
    'profile' | 'addresses' | 'orders' | 'wishlist' | 'settings'
  >(initialTab);

  useEffect(() => {
    if (isOpen) {
      setActiveTab(initialTab);
    }
  }, [isOpen, initialTab]);

  // Auth inputs
  const [loginEmail, setLoginEmail] = useState('alex.vance@example.com');
  const [loginPassword, setLoginPassword] = useState('••••••••');
  const [signupName, setSignupName] = useState('');
  const [signupEmail, setSignupEmail] = useState('');
  const [signupPhone, setSignupPhone] = useState('');
  const [signupPassword, setSignupPassword] = useState('');

  // Edit profile state
  const [editingProfile, setEditingProfile] = useState(false);
  const [editName, setEditName] = useState(user?.fullName || '');
  const [editEmail, setEditEmail] = useState(user?.email || '');
  const [editPhone, setEditPhone] = useState(user?.phone || '');

  // New Address state
  const [showAddAddress, setShowAddAddress] = useState(false);
  const [newAddrLabel, setNewAddrLabel] = useState('Home');
  const [newAddrName, setNewAddrName] = useState('');
  const [newAddrPhone, setNewAddrPhone] = useState('');
  const [newAddrStreet, setNewAddrStreet] = useState('');
  const [newAddrCity, setNewAddrCity] = useState('');
  const [newAddrZip, setNewAddrZip] = useState('');
  const [newAddrCountry, setNewAddrCountry] = useState('United States');

  if (!isOpen) return null;

  const handleDemoLogin = () => {
    const demoUser: UserAccount = {
      id: 'usr-demo-01',
      fullName: 'Alex Vance',
      email: 'alex.vance@example.com',
      phone: '+1 (555) 234-8901',
      joinedDate: 'March 2025',
      addresses: [
        {
          id: 'addr-1',
          label: 'Home Studio',
          fullName: 'Alex Vance',
          phone: '+1 (555) 234-8901',
          address: '42 Silicon Avenue, Apt 4B',
          city: 'Boulder',
          postalCode: '80301',
          country: 'United States',
          isDefault: true,
        },
        {
          id: 'addr-2',
          label: 'Engineering Office',
          fullName: 'Alex Vance',
          phone: '+1 (555) 901-4422',
          address: '890 Innovation Way, Floor 3',
          city: 'Denver',
          postalCode: '80202',
          country: 'United States',
          isDefault: false,
        },
      ],
      settings: {
        emailPromotions: true,
        smsOrderAlerts: true,
        twoFactorEnabled: false,
      },
    };
    onLogin(demoUser);
    setEditName(demoUser.fullName);
    setEditEmail(demoUser.email);
    setEditPhone(demoUser.phone);
  };

  const handleAuthSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (authMode === 'login') {
      handleDemoLogin();
    } else {
      const created: UserAccount = {
        id: `usr-${Date.now()}`,
        fullName: signupName.trim() || 'Voltix Shopper',
        email: signupEmail.trim(),
        phone: signupPhone.trim() || '+1 (555) 000-0000',
        joinedDate: 'Dec 2026',
        addresses: [],
        settings: {
          emailPromotions: true,
          smsOrderAlerts: true,
          twoFactorEnabled: false,
        },
      };
      onLogin(created);
      setEditName(created.fullName);
      setEditEmail(created.email);
      setEditPhone(created.phone);
    }
  };

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    onUpdateUser({
      ...user,
      fullName: editName.trim() || user.fullName,
      email: editEmail.trim() || user.email,
      phone: editPhone.trim() || user.phone,
    });
    setEditingProfile(false);
  };

  const handleAddAddress = (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    const addr: SavedAddress = {
      id: `addr-${Date.now()}`,
      label: newAddrLabel || 'Address',
      fullName: newAddrName.trim() || user.fullName,
      phone: newAddrPhone.trim() || user.phone,
      address: newAddrStreet.trim(),
      city: newAddrCity.trim(),
      postalCode: newAddrZip.trim(),
      country: newAddrCountry.trim(),
      isDefault: user.addresses.length === 0,
    };
    onUpdateUser({
      ...user,
      addresses: [...user.addresses, addr],
    });
    setNewAddrStreet('');
    setNewAddrCity('');
    setNewAddrZip('');
    setShowAddAddress(false);
  };

  const handleSetDefaultAddress = (addrId: string) => {
    if (!user) return;
    onUpdateUser({
      ...user,
      addresses: user.addresses.map((a) => ({ ...a, isDefault: a.id === addrId })),
    });
  };

  const handleDeleteAddress = (addrId: string) => {
    if (!user) return;
    onUpdateUser({
      ...user,
      addresses: user.addresses.filter((a) => a.id !== addrId),
    });
  };

  const statusOrder: OrderStatus[] = [
    'Processing',
    'Shipped',
    'Out for Delivery',
    'Delivered',
  ];

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/65 backdrop-blur-xs flex items-start justify-center p-3 sm:p-6">
      <div
        className="relative bg-white rounded-2xl max-w-4xl w-full shadow-2xl overflow-hidden border border-slate-200 my-4"
        role="dialog"
        aria-modal="true"
      >
        {/* Top Modal Header */}
        <div className="px-6 py-4 border-b border-slate-200 bg-slate-50 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-slate-900 text-white flex items-center justify-center">
              <User className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-900">
                {user ? `${user.fullName}'s Account` : 'Sign In or Create Account'}
              </h2>
              <p className="text-[11px] text-slate-500">
                {user
                  ? `${user.email} · Member since ${user.joinedDate}`
                  : 'Manage orders, saved addresses, and wishlist'}
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-slate-900 rounded-lg hover:bg-slate-200 transition-colors cursor-pointer"
            aria-label="Close account modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* SIGNED OUT VIEW: LOGIN / SIGN UP */}
        {!user ? (
          <div className="p-6 sm:p-8 grid grid-cols-1 md:grid-cols-12 gap-8">
            <div className="md:col-span-7 space-y-5">
              {/* Toggle Login / Sign Up */}
              <div className="flex p-1 bg-slate-100 rounded-xl">
                <button
                  onClick={() => setAuthMode('login')}
                  className={`flex-1 py-2 text-xs font-bold rounded-lg transition-colors cursor-pointer ${
                    authMode === 'login'
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Login
                </button>
                <button
                  onClick={() => setAuthMode('signup')}
                  className={`flex-1 py-2 text-xs font-bold rounded-lg transition-colors cursor-pointer ${
                    authMode === 'signup'
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Create Account
                </button>
              </div>

              <form onSubmit={handleAuthSubmit} className="space-y-4">
                {authMode === 'signup' && (
                  <>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={signupName}
                        onChange={(e) => setSignupName(e.target.value)}
                        placeholder="Jane Doe"
                        className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-hidden focus:border-slate-900"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        required
                        value={signupPhone}
                        onChange={(e) => setSignupPhone(e.target.value)}
                        placeholder="+1 (555) 019-2834"
                        className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-hidden focus:border-slate-900"
                      />
                    </div>
                  </>
                )}

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    value={authMode === 'login' ? loginEmail : signupEmail}
                    onChange={(e) =>
                      authMode === 'login'
                        ? setLoginEmail(e.target.value)
                        : setSignupEmail(e.target.value)
                    }
                    placeholder="you@example.com"
                    className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-hidden focus:border-slate-900"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Password *
                  </label>
                  <input
                    type="password"
                    required
                    value={authMode === 'login' ? loginPassword : signupPassword}
                    onChange={(e) =>
                      authMode === 'login'
                        ? setLoginPassword(e.target.value)
                        : setSignupPassword(e.target.value)
                    }
                    placeholder="Enter password"
                    className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-hidden focus:border-slate-900"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-2.5 px-4 bg-slate-900 hover:bg-slate-800 text-white font-bold text-sm rounded-xl transition-colors cursor-pointer"
                >
                  {authMode === 'login' ? 'Sign In' : 'Create My Account'}
                </button>
              </form>

              <div className="pt-2 border-t border-slate-200 flex items-center justify-between gap-3">
                <span className="text-xs text-slate-500">Quick preview access:</span>
                <button
                  type="button"
                  onClick={handleDemoLogin}
                  className="px-3.5 py-2 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs rounded-lg cursor-pointer"
                >
                  1-Click Demo Customer Login
                </button>
              </div>
            </div>

            {/* Guest Orders Preview */}
            <div className="md:col-span-5 bg-slate-50 border border-slate-200 rounded-xl p-5 space-y-4">
              <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
                <Package className="w-4 h-4 text-amber-600" />
                <span>Session Orders ({orders.length})</span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                Sign in to manage saved delivery addresses, customize profile alerts, and track all
                orders end-to-end.
              </p>
              {orders.length > 0 && (
                <div className="space-y-2 pt-2 border-t border-slate-200">
                  {orders.slice(0, 3).map((ord) => (
                    <div
                      key={ord.orderId}
                      className="bg-white p-3 rounded-lg border border-slate-200 text-xs flex justify-between items-center"
                    >
                      <div>
                        <div className="font-mono font-bold text-slate-900">{ord.orderId}</div>
                        <div className="text-[11px] text-slate-500">{ord.status}</div>
                      </div>
                      <div className="font-mono font-bold text-slate-900">
                        ${ord.total.toFixed(2)}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        ) : (
          /* SIGNED IN ACCOUNT WORKSPACE */
          <div className="grid grid-cols-1 md:grid-cols-12 min-h-[480px]">
            {/* Left Sidebar Tabs */}
            <aside className="md:col-span-3 bg-slate-50 border-b md:border-b-0 md:border-r border-slate-200 p-4 flex md:flex-col justify-between gap-2 overflow-x-auto">
              <div className="flex md:flex-col gap-1">
                {(
                  [
                    { id: 'profile', label: 'User Profile', icon: <User className="w-4 h-4" /> },
                    {
                      id: 'orders',
                      label: `Orders (${orders.length})`,
                      icon: <Package className="w-4 h-4" />,
                    },
                    {
                      id: 'addresses',
                      label: `Addresses (${user.addresses.length})`,
                      icon: <MapPin className="w-4 h-4" />,
                    },
                    {
                      id: 'wishlist',
                      label: `Wishlist (${wishlist.length})`,
                      icon: <Heart className="w-4 h-4" />,
                    },
                    {
                      id: 'settings',
                      label: 'Account Settings',
                      icon: <Settings className="w-4 h-4" />,
                    },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer text-left ${
                      activeTab === tab.id
                        ? 'bg-slate-900 text-white'
                        : 'text-slate-600 hover:bg-slate-200/70 hover:text-slate-900'
                    }`}
                  >
                    {tab.icon}
                    <span>{tab.label}</span>
                  </button>
                ))}
              </div>

              <button
                onClick={onLogout}
                className="flex items-center gap-2 px-3 py-2.5 rounded-lg text-xs font-semibold text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer whitespace-nowrap"
              >
                <LogOut className="w-4 h-4" />
                <span>Logout</span>
              </button>
            </aside>

            {/* Right Content Area */}
            <div className="md:col-span-9 p-5 sm:p-6 overflow-y-auto max-h-[75vh]">
              {/* TAB 1: PROFILE */}
              {activeTab === 'profile' && (
                <div className="space-y-6">
                  <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                    <h3 className="text-base font-bold text-slate-900">Profile Information</h3>
                    <button
                      onClick={() => {
                        setEditName(user.fullName);
                        setEditEmail(user.email);
                        setEditPhone(user.phone);
                        setEditingProfile(!editingProfile);
                      }}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-lg cursor-pointer"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                      <span>{editingProfile ? 'Cancel' : 'Edit Profile'}</span>
                    </button>
                  </div>

                  {editingProfile ? (
                    <form onSubmit={handleSaveProfile} className="space-y-4 max-w-md">
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                          Full Name
                        </label>
                        <input
                          type="text"
                          required
                          value={editName}
                          onChange={(e) => setEditName(e.target.value)}
                          className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                          Email Address
                        </label>
                        <input
                          type="email"
                          required
                          value={editEmail}
                          onChange={(e) => setEditEmail(e.target.value)}
                          className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                          Phone Number
                        </label>
                        <input
                          type="tel"
                          required
                          value={editPhone}
                          onChange={(e) => setEditPhone(e.target.value)}
                          className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
                        />
                      </div>
                      <button
                        type="submit"
                        className="px-5 py-2 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold rounded-lg cursor-pointer"
                      >
                        Save Changes
                      </button>
                    </form>
                  ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                      <div className="p-4 bg-slate-50 rounded-xl border border-slate-200">
                        <div className="text-slate-500 mb-1">Full Name</div>
                        <div className="text-sm font-bold text-slate-900">{user.fullName}</div>
                      </div>
                      <div className="p-4 bg-slate-50 rounded-xl border border-slate-200">
                        <div className="text-slate-500 mb-1">Email Address</div>
                        <div className="text-sm font-bold text-slate-900">{user.email}</div>
                      </div>
                      <div className="p-4 bg-slate-50 rounded-xl border border-slate-200">
                        <div className="text-slate-500 mb-1">Phone Number</div>
                        <div className="text-sm font-bold text-slate-900 font-mono">{user.phone}</div>
                      </div>
                      <div className="p-4 bg-slate-50 rounded-xl border border-slate-200">
                        <div className="text-slate-500 mb-1">Total Orders Placed</div>
                        <div className="text-sm font-bold text-slate-900 font-mono">{orders.length}</div>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* TAB 2: ORDER HISTORY & TRACKING */}
              {activeTab === 'orders' && (
                <div className="space-y-5">
                  <div className="border-b border-slate-200 pb-3">
                    <h3 className="text-base font-bold text-slate-900">
                      Order History &amp; Live Tracking
                    </h3>
                    <p className="text-xs text-slate-500">
                      Track shipments across Processing, Shipped, Out for Delivery, and Delivered states.
                    </p>
                  </div>

                  {orders.length === 0 ? (
                    <div className="p-8 text-center bg-slate-50 rounded-xl border border-slate-200 text-xs text-slate-500">
                      You have not placed any orders yet.
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {orders.map((order) => {
                        const currentIdx = statusOrder.indexOf(order.status);
                        const isCancelled = order.status === 'Cancelled';
                        return (
                          <div
                            key={order.orderId}
                            className="bg-white border border-slate-200 rounded-xl p-4 sm:p-5 space-y-4"
                          >
                            {/* Order Header */}
                            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-100 text-xs">
                              <div>
                                <div className="flex items-center gap-2">
                                  <span className="font-mono font-bold text-sm text-slate-900">
                                    #{order.orderId}
                                  </span>
                                  <span className="text-slate-400">·</span>
                                  <span className="text-slate-600">{order.date}</span>
                                </div>
                                <div className="text-[11px] text-slate-500 mt-0.5">
                                  Payment: <strong>{order.paymentStatus}</strong>
                                </div>
                              </div>

                              <div className="text-right">
                                <div className="font-mono font-bold text-base text-slate-900 tabular-nums">
                                  ${order.total.toFixed(2)}
                                </div>
                                <div
                                  className={`text-xs font-semibold flex items-center justify-end gap-1 ${
                                    isCancelled
                                      ? 'text-rose-600'
                                      : order.status === 'Delivered'
                                      ? 'text-emerald-700'
                                      : 'text-amber-700'
                                  }`}
                                >
                                  {isCancelled ? (
                                    <XCircle className="w-3.5 h-3.5" />
                                  ) : order.status === 'Delivered' ? (
                                    <CheckCircle2 className="w-3.5 h-3.5" />
                                  ) : (
                                    <Truck className="w-3.5 h-3.5" />
                                  )}
                                  <span>{order.status}</span>
                                </div>
                              </div>
                            </div>

                            {/* 4-Step Visual Order Tracking Bar */}
                            {!isCancelled && (
                              <div className="py-2">
                                <div className="grid grid-cols-4 gap-2 text-[11px]">
                                  {statusOrder.map((st, idx) => {
                                    const completed = currentIdx >= idx;
                                    return (
                                      <div key={st} className="space-y-1.5">
                                        <div
                                          className={`h-1.5 rounded-full transition-colors ${
                                            completed ? 'bg-emerald-600' : 'bg-slate-200'
                                          }`}
                                        />
                                        <div
                                          className={`font-semibold truncate ${
                                            completed ? 'text-slate-900' : 'text-slate-400'
                                          }`}
                                        >
                                          {st}
                                        </div>
                                      </div>
                                    );
                                  })}
                                </div>
                              </div>
                            )}

                            {/* Items Summary */}
                            <div className="space-y-1.5 bg-slate-50 p-3 rounded-lg text-xs">
                              {order.items.map((item) => (
                                <div
                                  key={item.product.id}
                                  className="flex justify-between text-slate-700"
                                >
                                  <span className="truncate pr-3">
                                    {item.quantity}&times; {item.product.name}
                                  </span>
                                  <span className="font-mono shrink-0">
                                    ${(item.product.price * item.quantity).toFixed(2)}
                                  </span>
                                </div>
                              ))}
                            </div>

                            {/* Order Actions: Advance Status (Demo Tracker) & Cancel Order */}
                            <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-xs">
                              <div className="text-[11px] text-slate-500 flex items-center gap-1">
                                <Clock className="w-3.5 h-3.5" />
                                <span>{order.estimatedDelivery}</span>
                              </div>

                              <div className="flex items-center gap-2">
                                {!isCancelled && order.status !== 'Delivered' && (
                                  <button
                                    onClick={() => onAdvanceOrderStatus(order.orderId)}
                                    className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-800 font-semibold rounded-lg cursor-pointer"
                                  >
                                    Simulate Next Tracking Step
                                  </button>
                                )}
                                {order.status === 'Processing' && (
                                  <button
                                    onClick={() => onCancelOrder(order.orderId)}
                                    className="px-3 py-1.5 bg-rose-50 hover:bg-rose-100 text-rose-700 font-semibold rounded-lg border border-rose-200 cursor-pointer"
                                  >
                                    Cancel Order
                                  </button>
                                )}
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              )}

              {/* TAB 3: SAVED ADDRESSES */}
              {activeTab === 'addresses' && (
                <div className="space-y-5">
                  <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                    <h3 className="text-base font-bold text-slate-900">Saved Delivery Addresses</h3>
                    <button
                      onClick={() => setShowAddAddress(!showAddAddress)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold rounded-lg cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Add Address</span>
                    </button>
                  </div>

                  {showAddAddress && (
                    <form
                      onSubmit={handleAddAddress}
                      className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-3 text-xs"
                    >
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <input
                          type="text"
                          required
                          placeholder="Label (e.g. Home, Office)"
                          value={newAddrLabel}
                          onChange={(e) => setNewAddrLabel(e.target.value)}
                          className="px-3 py-2 bg-white border border-slate-300 rounded-lg"
                        />
                        <input
                          type="text"
                          placeholder="Recipient Full Name"
                          value={newAddrName}
                          onChange={(e) => setNewAddrName(e.target.value)}
                          className="px-3 py-2 bg-white border border-slate-300 rounded-lg"
                        />
                        <input
                          type="text"
                          required
                          placeholder="Street Address *"
                          value={newAddrStreet}
                          onChange={(e) => setNewAddrStreet(e.target.value)}
                          className="sm:col-span-2 px-3 py-2 bg-white border border-slate-300 rounded-lg"
                        />
                        <input
                          type="text"
                          required
                          placeholder="City *"
                          value={newAddrCity}
                          onChange={(e) => setNewAddrCity(e.target.value)}
                          className="px-3 py-2 bg-white border border-slate-300 rounded-lg"
                        />
                        <input
                          type="text"
                          required
                          placeholder="Postal / ZIP Code *"
                          value={newAddrZip}
                          onChange={(e) => setNewAddrZip(e.target.value)}
                          className="px-3 py-2 bg-white border border-slate-300 rounded-lg"
                        />
                        <input
                          type="tel"
                          placeholder="Contact Phone"
                          value={newAddrPhone}
                          onChange={(e) => setNewAddrPhone(e.target.value)}
                          className="px-3 py-2 bg-white border border-slate-300 rounded-lg"
                        />
                        <input
                          type="text"
                          required
                          placeholder="Country"
                          value={newAddrCountry}
                          onChange={(e) => setNewAddrCountry(e.target.value)}
                          className="px-3 py-2 bg-white border border-slate-300 rounded-lg"
                        />
                      </div>
                      <button
                        type="submit"
                        className="px-4 py-2 bg-slate-900 text-white font-bold rounded-lg cursor-pointer"
                      >
                        Save Address
                      </button>
                    </form>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {user.addresses.map((addr) => (
                      <div
                        key={addr.id}
                        className={`p-4 rounded-xl border text-xs space-y-2 ${
                          addr.isDefault
                            ? 'border-slate-900 bg-slate-50'
                            : 'border-slate-200 bg-white'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-slate-900 text-sm">
                            {addr.label}{' '}
                            {addr.isDefault && (
                              <span className="text-[11px] font-semibold text-emerald-700 ml-1">
                                · Default
                              </span>
                            )}
                          </span>
                          <button
                            onClick={() => handleDeleteAddress(addr.id)}
                            className="text-slate-400 hover:text-rose-600 cursor-pointer"
                            aria-label="Delete address"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                        <div className="text-slate-600 space-y-0.5">
                          <p className="font-semibold text-slate-800">{addr.fullName}</p>
                          <p>{addr.address}</p>
                          <p>
                            {addr.city}, {addr.postalCode} · {addr.country}
                          </p>
                          <p className="font-mono text-[11px] text-slate-500">{addr.phone}</p>
                        </div>
                        {!addr.isDefault && (
                          <button
                            onClick={() => handleSetDefaultAddress(addr.id)}
                            className="text-amber-700 hover:underline font-semibold cursor-pointer pt-1"
                          >
                            Set as Default Address
                          </button>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* TAB 4: WISHLIST INSIDE ACCOUNT */}
              {activeTab === 'wishlist' && (
                <div className="space-y-4">
                  <h3 className="text-base font-bold text-slate-900 border-b border-slate-200 pb-3">
                    Saved Wishlist ({wishlist.length})
                  </h3>

                  {wishlist.length === 0 ? (
                    <p className="text-xs text-slate-500 py-6 text-center">
                      No saved items yet. Tap the heart icon on any product to save it here.
                    </p>
                  ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {wishlist.map((item) => (
                        <div
                          key={item.id}
                          className="flex items-center gap-3 p-3 bg-white border border-slate-200 rounded-xl"
                        >
                          <img
                            src={item.image}
                            alt={item.name}
                            className="w-16 h-16 object-cover rounded-lg border border-slate-100 shrink-0"
                            referrerPolicy="no-referrer"
                          />
                          <div className="flex-1 min-w-0">
                            <div className="text-xs font-bold text-slate-900 truncate">
                              {item.name}
                            </div>
                            <div className="text-xs font-mono text-slate-700 mt-0.5">
                              ${item.price.toFixed(2)}
                            </div>
                            <div className="flex items-center gap-2 mt-2">
                              <button
                                onClick={() => {
                                  onAddToCart(item);
                                  onRemoveWishlist(item);
                                }}
                                className="px-2.5 py-1 bg-slate-900 text-white text-[11px] font-semibold rounded cursor-pointer inline-flex items-center gap-1"
                              >
                                <ShoppingBag className="w-3 h-3" />
                                <span>Move to Cart</span>
                              </button>
                              <button
                                onClick={() => onRemoveWishlist(item)}
                                className="text-[11px] text-rose-600 hover:underline cursor-pointer"
                              >
                                Remove
                              </button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* TAB 5: ACCOUNT SETTINGS */}
              {activeTab === 'settings' && (
                <div className="space-y-5">
                  <h3 className="text-base font-bold text-slate-900 border-b border-slate-200 pb-3">
                    Account &amp; Notification Settings
                  </h3>

                  <div className="space-y-3 text-xs">
                    <label className="flex items-center justify-between p-4 bg-slate-50 rounded-xl border border-slate-200 cursor-pointer">
                      <div>
                        <div className="font-bold text-slate-900">SMS Delivery Alerts</div>
                        <div className="text-slate-500">
                          Receive instant SMS updates when orders move to Out for Delivery
                        </div>
                      </div>
                      <input
                        type="checkbox"
                        checked={user.settings.smsOrderAlerts}
                        onChange={(e) =>
                          onUpdateUser({
                            ...user,
                            settings: { ...user.settings, smsOrderAlerts: e.target.checked },
                          })
                        }
                        className="w-4 h-4 rounded border-slate-300 text-slate-900"
                      />
                    </label>

                    <label className="flex items-center justify-between p-4 bg-slate-50 rounded-xl border border-slate-200 cursor-pointer">
                      <div>
                        <div className="font-bold text-slate-900">Product Drops &amp; Deal Emails</div>
                        <div className="text-slate-500">
                          Weekly notifications on special electronics discounts and flash restocks
                        </div>
                      </div>
                      <input
                        type="checkbox"
                        checked={user.settings.emailPromotions}
                        onChange={(e) =>
                          onUpdateUser({
                            ...user,
                            settings: { ...user.settings, emailPromotions: e.target.checked },
                          })
                        }
                        className="w-4 h-4 rounded border-slate-300 text-slate-900"
                      />
                    </label>

                    <label className="flex items-center justify-between p-4 bg-slate-50 rounded-xl border border-slate-200 cursor-pointer">
                      <div>
                        <div className="font-bold text-slate-900">Two-Factor Login Protection</div>
                        <div className="text-slate-500">
                          Require an extra verification step when signing in from new devices
                        </div>
                      </div>
                      <input
                        type="checkbox"
                        checked={user.settings.twoFactorEnabled}
                        onChange={(e) =>
                          onUpdateUser({
                            ...user,
                            settings: { ...user.settings, twoFactorEnabled: e.target.checked },
                          })
                        }
                        className="w-4 h-4 rounded border-slate-300 text-slate-900"
                      />
                    </label>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
