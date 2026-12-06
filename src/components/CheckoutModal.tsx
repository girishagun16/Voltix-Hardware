import React, { useState, useEffect } from 'react';
import {
  X,
  CheckCircle,
  CreditCard,
  Truck,
  ArrowLeft,
  Smartphone,
  Landmark,
  AlertTriangle,
  Tag,
  MapPin,
} from 'lucide-react';
import {
  CartItem,
  CheckoutForm,
  PlacedOrder,
  UserAccount,
  PaymentMethodType,
} from '../types';
import { calculateCouponDiscount } from './CartDrawer';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onOrderPlaced: (order: PlacedOrder) => void;
  appliedCoupon: string | null;
  onApplyCoupon: (code: string) => { ok: boolean; message: string };
  onRemoveCoupon: () => void;
  currentUser: UserAccount | null;
  onOpenOrderHistory: () => void;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({
  isOpen,
  onClose,
  items,
  onOrderPlaced,
  appliedCoupon,
  onApplyCoupon,
  onRemoveCoupon,
  currentUser,
  onOpenOrderHistory,
}) => {
  const [step, setStep] = useState<'form' | 'payment' | 'confirmed'>('form');
  const [couponInput, setCouponInput] = useState('');
  const [couponMsg, setCouponMsg] = useState('');

  const defaultAddr = currentUser?.addresses.find((a) => a.isDefault) || currentUser?.addresses[0];

  const [formData, setFormData] = useState<CheckoutForm>({
    fullName: defaultAddr?.fullName || currentUser?.fullName || 'Alex Vance',
    email: currentUser?.email || 'alex.vance@example.com',
    phone: defaultAddr?.phone || currentUser?.phone || '+1 (555) 234-8901',
    address: defaultAddr?.address || '42 Silicon Avenue, Suite 400',
    city: defaultAddr?.city || 'Boulder',
    postalCode: defaultAddr?.postalCode || '80301',
    country: defaultAddr?.country || 'United States',
    paymentMethod: 'cod',
    upiId: '',
    bankName: 'HDFC / Chase National Bank',
    orderNotes: '',
  });

  const [confirmedOrder, setConfirmedOrder] = useState<PlacedOrder | null>(null);

  useEffect(() => {
    if (isOpen) {
      setStep('form');
      if (currentUser) {
        const addr =
          currentUser.addresses.find((a) => a.isDefault) || currentUser.addresses[0];
        setFormData((prev) => ({
          ...prev,
          fullName: addr?.fullName || currentUser.fullName,
          email: currentUser.email,
          phone: addr?.phone || currentUser.phone,
          address: addr?.address || prev.address,
          city: addr?.city || prev.city,
          postalCode: addr?.postalCode || prev.postalCode,
          country: addr?.country || prev.country,
        }));
      }
    }
  }, [isOpen, currentUser]);

  if (!isOpen) return null;

  const subtotal = items.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  const productSavings = items.reduce((acc, item) => {
    const orig = item.product.originalPrice || item.product.price;
    return acc + Math.max(0, orig - item.product.price) * item.quantity;
  }, 0);
  const couponDiscount = calculateCouponDiscount(appliedCoupon, subtotal);
  const shipping = subtotal >= 99 ? 0 : 8.5;
  const tax = Math.max(0, subtotal - couponDiscount) * 0.07;
  const total = Math.max(0, subtotal - couponDiscount + shipping + tax);

  const handleSelectSavedAddress = (addrId: string) => {
    const chosen = currentUser?.addresses.find((a) => a.id === addrId);
    if (!chosen) return;
    setFormData((prev) => ({
      ...prev,
      fullName: chosen.fullName,
      phone: chosen.phone,
      address: chosen.address,
      city: chosen.city,
      postalCode: chosen.postalCode,
      country: chosen.country,
    }));
  };

  const handleApplyCouponForm = (e: React.FormEvent) => {
    e.preventDefault();
    if (!couponInput.trim()) return;
    const res = onApplyCoupon(couponInput.trim());
    setCouponMsg(res.message);
    if (res.ok) setCouponInput('');
  };

  const handleSubmitDetails = (e: React.FormEvent) => {
    e.preventDefault();
    setStep('payment');
  };

  const handleCompleteOrder = () => {
    const orderNumber = `VTX-${Math.floor(100000 + Math.random() * 900000)}`;
    const isCod = formData.paymentMethod === 'cod';
    const nowTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const dateStr = new Date().toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });

    const newOrder: PlacedOrder = {
      orderId: orderNumber,
      date: dateStr,
      items: [...items],
      subtotal,
      productSavings,
      couponDiscount,
      shipping,
      tax,
      total,
      customer: { ...formData },
      status: 'Processing',
      paymentStatus: isCod
        ? 'Cash on Delivery (Due on Receipt)'
        : 'Awaiting Payment Verification (No Charge Processed)',
      estimatedDelivery: '2–3 business days via Express Courier',
      trackingSteps: [
        {
          status: 'Processing',
          label: 'Order Received & Bench Inspection',
          timestamp: `${dateStr} · ${nowTime}`,
          completed: true,
        },
        {
          status: 'Shipped',
          label: 'Dispatched from Fulfilment Hub',
          timestamp: 'Pending',
          completed: false,
        },
        {
          status: 'Out for Delivery',
          label: 'With Local Delivery Courier',
          timestamp: 'Pending',
          completed: false,
        },
        {
          status: 'Delivered',
          label: 'Delivered to Customer',
          timestamp: 'Pending',
          completed: false,
        },
      ],
    };

    setConfirmedOrder(newOrder);
    onOrderPlaced(newOrder);
    setStep('confirmed');
  };

  const isOnlineMethod = formData.paymentMethod !== 'cod';

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/65 backdrop-blur-xs flex items-start justify-center p-3 sm:p-6">
      <div
        className="relative bg-white rounded-2xl max-w-3xl w-full shadow-2xl overflow-hidden border border-slate-200 my-4"
        role="dialog"
        aria-modal="true"
      >
        {/* Header */}
        <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between bg-slate-50">
          <h3 className="text-base font-bold text-slate-900">
            {step === 'confirmed'
              ? `Order #${confirmedOrder?.orderId} Recorded`
              : 'Checkout & Delivery'}
          </h3>
          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-slate-800 rounded-lg transition-colors cursor-pointer"
            aria-label="Close checkout"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* STEP 1: ADDRESS & ORDER SUMMARY */}
        {step === 'form' && (
          <form onSubmit={handleSubmitDetails} className="p-6 space-y-6">
            <div className="flex items-center justify-between text-xs text-slate-500 border-b border-slate-100 pb-2">
              <span className="font-bold text-amber-600">Step 1 of 2: Delivery Address</span>
              <span>Step 2 of 2: Payment Selection</span>
            </div>

            {/* Saved Address Selector if logged in */}
            {currentUser && currentUser.addresses.length > 0 && (
              <div className="space-y-2">
                <div className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-amber-600" />
                  <span>Quick-Fill Saved Address:</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {currentUser.addresses.map((addr) => (
                    <button
                      type="button"
                      key={addr.id}
                      onClick={() => handleSelectSavedAddress(addr.id)}
                      className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-lg text-xs font-semibold cursor-pointer border border-slate-200"
                    >
                      {addr.label} ({addr.city})
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Recipient Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={formData.fullName}
                  onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                  className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:border-slate-900 focus:outline-hidden"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Email for Order Updates *
                </label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:border-slate-900 focus:outline-hidden"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Contact Phone Number *
                </label>
                <input
                  type="tel"
                  required
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:border-slate-900 focus:outline-hidden"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Country / Region *
                </label>
                <input
                  type="text"
                  required
                  value={formData.country}
                  onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                  className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:border-slate-900 focus:outline-hidden"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Street Address &amp; Apartment / Suite *
                </label>
                <input
                  type="text"
                  required
                  value={formData.address}
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                  className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:border-slate-900 focus:outline-hidden"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">City *</label>
                <input
                  type="text"
                  required
                  value={formData.city}
                  onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                  className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:border-slate-900 focus:outline-hidden"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Postal / ZIP Code *
                </label>
                <input
                  type="text"
                  required
                  value={formData.postalCode}
                  onChange={(e) => setFormData({ ...formData, postalCode: e.target.value })}
                  className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:border-slate-900 focus:outline-hidden"
                />
              </div>
            </div>

            {/* Order Summary & Coupon Box */}
            <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-3 text-xs">
              <div className="font-bold text-slate-900">
                Order Summary ({items.reduce((acc, i) => acc + i.quantity, 0)} items)
              </div>
              <div className="max-h-28 overflow-y-auto space-y-1">
                {items.map((it) => (
                  <div key={it.product.id} className="flex justify-between text-slate-600">
                    <span className="truncate pr-4">
                      {it.quantity}&times; {it.product.name}
                    </span>
                    <span className="font-mono shrink-0">
                      ${(it.product.price * it.quantity).toFixed(2)}
                    </span>
                  </div>
                ))}
              </div>

              <div className="pt-2 border-t border-slate-200 flex items-center justify-between">
                <div>
                  <span className="text-slate-500">Total Payable (incl. shipping &amp; tax):</span>
                  <div className="text-lg font-bold text-slate-900 font-mono tabular-nums">
                    ${total.toFixed(2)}
                  </div>
                </div>
                <button
                  type="submit"
                  className="py-2.5 px-6 bg-slate-900 hover:bg-slate-800 text-white font-semibold text-sm rounded-lg shadow-sm cursor-pointer"
                >
                  Continue to Payment &rarr;
                </button>
              </div>
            </div>
          </form>
        )}

        {/* STEP 2: PAYMENT METHODS (COD, UPI, CARD, NET BANKING) */}
        {step === 'payment' && (
          <div className="p-6 space-y-5">
            <div className="flex items-center justify-between text-xs text-slate-500 border-b border-slate-100 pb-2">
              <button
                onClick={() => setStep('form')}
                className="flex items-center gap-1 text-slate-600 hover:text-slate-900 cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Edit Delivery Address</span>
              </button>
              <span className="font-bold text-amber-600">Step 2 of 2: Payment Method</span>
            </div>

            {/* Coupon Application inside Checkout */}
            <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-200">
              {appliedCoupon ? (
                <div className="flex items-center justify-between text-xs">
                  <span className="flex items-center gap-1.5 text-emerald-700 font-semibold">
                    <Tag className="w-3.5 h-3.5" />
                    Coupon <strong className="font-mono">{appliedCoupon}</strong> active (-$
                    {couponDiscount.toFixed(2)})
                  </span>
                  <button
                    type="button"
                    onClick={onRemoveCoupon}
                    className="text-rose-600 underline font-semibold cursor-pointer"
                  >
                    Remove
                  </button>
                </div>
              ) : (
                <form onSubmit={handleApplyCouponForm} className="flex gap-2">
                  <input
                    type="text"
                    value={couponInput}
                    onChange={(e) => setCouponInput(e.target.value)}
                    placeholder="Apply coupon (VOLT10, TECH15, SAVE50)"
                    className="flex-1 px-3 py-1.5 text-xs bg-white border border-slate-300 rounded-lg font-mono uppercase placeholder:normal-case placeholder:font-sans"
                  />
                  <button
                    type="submit"
                    className="px-3.5 py-1.5 bg-slate-200 hover:bg-slate-300 text-slate-900 text-xs font-bold rounded-lg cursor-pointer"
                  >
                    Apply
                  </button>
                </form>
              )}
              {couponMsg && <p className="text-[11px] text-slate-600 mt-1">{couponMsg}</p>}
            </div>

            {/* 4 Payment Options */}
            <div className="space-y-2.5">
              {(
                [
                  {
                    id: 'cod' as PaymentMethodType,
                    title: 'Cash on Delivery (COD)',
                    badge: 'Available Now',
                    desc: 'Pay in cash or mobile tap at your doorstep or rural station upon parcel verification.',
                    icon: <Truck className="w-4 h-4 text-amber-600" />,
                  },
                  {
                    id: 'upi' as PaymentMethodType,
                    title: 'UPI Instant Payment (GPay / PhonePe / Paytm)',
                    badge: 'Gateway Unconnected',
                    desc: 'Enter your UPI VPA ID to attach a payment reference.',
                    icon: <Smartphone className="w-4 h-4 text-emerald-600" />,
                  },
                  {
                    id: 'card' as PaymentMethodType,
                    title: 'Debit / Credit Card (Visa, Mastercard, RuPay)',
                    badge: 'Gateway Unconnected',
                    desc: 'Card processing requires a live merchant processor key.',
                    icon: <CreditCard className="w-4 h-4 text-slate-700" />,
                  },
                  {
                    id: 'netbanking' as PaymentMethodType,
                    title: 'Net Banking (Major Retail & Corporate Banks)',
                    badge: 'Gateway Unconnected',
                    desc: 'Select your bank for manual invoice verification.',
                    icon: <Landmark className="w-4 h-4 text-indigo-600" />,
                  },
                ] as const
              ).map((opt) => (
                <label
                  key={opt.id}
                  className={`flex items-start gap-3 p-3.5 border rounded-xl cursor-pointer transition-all ${
                    formData.paymentMethod === opt.id
                      ? 'border-slate-900 bg-slate-50 shadow-xs'
                      : 'border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <input
                    type="radio"
                    name="payment"
                    checked={formData.paymentMethod === opt.id}
                    onChange={() => setFormData({ ...formData, paymentMethod: opt.id })}
                    className="mt-1"
                  />
                  <div className="flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs sm:text-sm font-bold text-slate-900 flex items-center gap-2">
                        {opt.icon}
                        <span>{opt.title}</span>
                      </span>
                      <span
                        className={`text-[11px] font-mono font-semibold ${
                          opt.id === 'cod' ? 'text-emerald-700' : 'text-amber-700'
                        }`}
                      >
                        {opt.badge}
                      </span>
                    </div>
                    <p className="text-xs text-slate-500 mt-0.5">{opt.desc}</p>

                    {formData.paymentMethod === 'upi' && opt.id === 'upi' && (
                      <div className="mt-2.5">
                        <input
                          type="text"
                          value={formData.upiId || ''}
                          onChange={(e) => setFormData({ ...formData, upiId: e.target.value })}
                          placeholder="Enter UPI ID (e.g. name@okaxis)"
                          className="w-full sm:w-72 px-3 py-1.5 text-xs bg-white border border-slate-300 rounded-lg font-mono"
                        />
                      </div>
                    )}

                    {formData.paymentMethod === 'netbanking' && opt.id === 'netbanking' && (
                      <div className="mt-2.5">
                        <select
                          value={formData.bankName}
                          onChange={(e) =>
                            setFormData({ ...formData, bankName: e.target.value })
                          }
                          className="w-full sm:w-72 px-3 py-1.5 text-xs bg-white border border-slate-300 rounded-lg"
                        >
                          <option>HDFC / Chase National Bank</option>
                          <option>ICICI / Citibank</option>
                          <option>State Bank of India (SBI)</option>
                          <option>Axis Bank / Bank of America</option>
                        </select>
                      </div>
                    )}
                  </div>
                </label>
              ))}
            </div>

            {/* Honest Payment Gateway Notice for Online Methods */}
            {isOnlineMethod && (
              <div className="p-3.5 bg-amber-50 border border-amber-300 rounded-xl text-xs text-amber-950 flex items-start gap-2.5">
                <AlertTriangle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
                <div>
                  <strong className="block mb-0.5">
                    Live Online Payment Gateway Not Connected
                  </strong>
                  No card, UPI, or bank transaction will be charged in this client preview.
                  Submitting now records your order honestly as{' '}
                  <strong>Awaiting Payment Verification</strong>, or you can select{' '}
                  <strong>Cash on Delivery</strong> above to place a standard dispatch order.
                </div>
              </div>
            )}

            {/* Totals Breakdown */}
            <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-1.5 text-xs">
              <div className="flex justify-between text-slate-600">
                <span>Subtotal</span>
                <span className="font-mono">${subtotal.toFixed(2)}</span>
              </div>
              {couponDiscount > 0 && (
                <div className="flex justify-between text-emerald-700">
                  <span>Coupon ({appliedCoupon})</span>
                  <span className="font-mono">-${couponDiscount.toFixed(2)}</span>
                </div>
              )}
              <div className="flex justify-between text-slate-600">
                <span>Shipping</span>
                <span className="font-mono">{shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`}</span>
              </div>
              <div className="flex justify-between text-slate-600">
                <span>Tax (7%)</span>
                <span className="font-mono">${tax.toFixed(2)}</span>
              </div>
              <div className="pt-2 border-t border-slate-200 flex justify-between font-bold text-slate-900 text-sm">
                <span>Final Payable Amount</span>
                <span className="font-mono tabular-nums text-base">${total.toFixed(2)}</span>
              </div>
            </div>

            <div className="flex items-center justify-between pt-1">
              <button
                type="button"
                onClick={() => setStep('form')}
                className="text-xs font-semibold text-slate-600 hover:text-slate-900 cursor-pointer"
              >
                &larr; Back
              </button>

              <button
                type="button"
                onClick={handleCompleteOrder}
                className="py-3 px-7 bg-slate-900 hover:bg-slate-800 text-white font-bold text-sm rounded-xl shadow-sm cursor-pointer transition-all"
              >
                {formData.paymentMethod === 'cod'
                  ? `Confirm COD Order · $${total.toFixed(2)}`
                  : `Create Unpaid Order · $${total.toFixed(2)}`}
              </button>
            </div>
          </div>
        )}

        {/* STEP 3: HONEST ORDER CONFIRMATION */}
        {step === 'confirmed' && confirmedOrder && (
          <div className="p-8 text-center space-y-6">
            <div
              className={`w-16 h-16 rounded-full flex items-center justify-center mx-auto shadow-sm ${
                confirmedOrder.customer.paymentMethod === 'cod'
                  ? 'bg-emerald-100 text-emerald-600'
                  : 'bg-amber-100 text-amber-700'
              }`}
            >
              {confirmedOrder.customer.paymentMethod === 'cod' ? (
                <CheckCircle className="w-10 h-10" />
              ) : (
                <AlertTriangle className="w-9 h-9" />
              )}
            </div>

            <div className="space-y-2">
              <h4 className="text-2xl font-bold text-slate-900">
                {confirmedOrder.customer.paymentMethod === 'cod'
                  ? 'Cash on Delivery Order Confirmed'
                  : 'Order Recorded — Awaiting Payment Verification'}
              </h4>
              <p className="text-sm text-slate-600 max-w-md mx-auto">
                Order <strong className="font-mono text-slate-900">#{confirmedOrder.orderId}</strong>{' '}
                has been saved to your Order History.{' '}
                {confirmedOrder.customer.paymentMethod === 'cod'
                  ? `Pay $${confirmedOrder.total.toFixed(2)} upon delivery.`
                  : 'No online payment was charged because a live payment gateway is not connected.'}
              </p>
            </div>

            <div className="bg-slate-50 p-5 rounded-xl border border-slate-200 text-left text-xs space-y-2.5 max-w-lg mx-auto">
              <div className="flex justify-between font-semibold text-slate-700 border-b border-slate-200 pb-2">
                <span>Order Items</span>
                <span>Amount</span>
              </div>
              {confirmedOrder.items.map((it) => (
                <div key={it.product.id} className="flex justify-between text-slate-600">
                  <span className="truncate pr-4">
                    {it.quantity}&times; {it.product.name}
                  </span>
                  <span className="font-mono tabular-nums shrink-0">
                    ${(it.product.price * it.quantity).toFixed(2)}
                  </span>
                </div>
              ))}
              <div className="border-t border-slate-200 pt-2 flex justify-between font-bold text-slate-900 text-sm">
                <span>Order Total:</span>
                <span className="font-mono tabular-nums">${confirmedOrder.total.toFixed(2)}</span>
              </div>
              <div className="text-[11px] text-slate-500 pt-1">
                Payment Status: <strong>{confirmedOrder.paymentStatus}</strong>
              </div>
            </div>

            <div className="pt-2 flex flex-wrap gap-3 justify-center">
              <button
                onClick={() => {
                  onClose();
                  onOpenOrderHistory();
                }}
                className="py-2.5 px-5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs sm:text-sm rounded-lg transition-colors cursor-pointer"
              >
                Track Order Status
              </button>
              <button
                onClick={onClose}
                className="py-2.5 px-6 bg-slate-900 text-white font-semibold text-xs sm:text-sm rounded-lg hover:bg-slate-800 transition-colors cursor-pointer"
              >
                Continue Shopping
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
