import { useState } from 'react';
import {
  CheckCircle2,
  CreditCard,
  Lock,
  MapPin,
  Package,
  Truck,
  X,
} from 'lucide-react';
import { useStore } from '../context/StoreContext.jsx';

export default function CheckoutModal() {
  const {
    isCheckoutOpen,
    setIsCheckoutOpen,
    cart,
    cartSubtotal,
    promoDiscount,
    shippingCost,
    cartTotal,
    activePromo,
    user,
    placeOrder,
    setIsAccountOpen,
  } = useStore();

  const [step, setStep] = useState(1);
  const [confirmedOrder, setConfirmedOrder] = useState(null);

  const [address, setAddress] = useState({
    fullName: user.name || 'Elena Lindqvist',
    email: user.email || 'elena@nordhaus.studio',
    street: user.savedAddresses?.[0]?.street || 'Elbchaussee 142',
    city: user.savedAddresses?.[0]?.city || 'Hamburg',
    postalCode: user.savedAddresses?.[0]?.postalCode || '22763',
    country: user.savedAddresses?.[0]?.country || 'Germany',
  });

  const [paymentMethod, setPaymentMethod] = useState('Klarna Pay in 30 Days');

  if (!isCheckoutOpen) return null;

  const handleClose = () => {
    setIsCheckoutOpen(false);
    setTimeout(() => {
      setStep(1);
      setConfirmedOrder(null);
    }, 200);
  };

  const handleConfirmOrder = () => {
    const order = placeOrder({
      shippingAddress: address,
      paymentMethod,
      promoCode: activePromo,
    });
    setConfirmedOrder(order);
    setStep(4);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-0 sm:p-6 bg-black/55 backdrop-blur-xs animate-fade-in"
      onClick={handleClose}
    >
      <div
        className="relative bg-[#FAF9F6] w-full max-w-4xl h-full sm:h-auto sm:max-h-[92vh] overflow-y-auto sm:rounded-sm shadow-2xl animate-scale-up"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Bar */}
        <div className="sticky top-0 z-10 bg-[#FAF9F6] border-b border-[#E6E2DA] px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Lock className="w-4 h-4 text-[#111111]" />
            <span className="text-xs uppercase tracking-[0.18em] font-semibold">
              Nord &amp; Haus Secure Checkout
            </span>
          </div>
          <button
            onClick={handleClose}
            className="p-1.5 rounded-full hover:bg-[#EFECE4] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Stepper Header */}
        {step < 4 && (
          <div className="px-6 py-3 bg-[#F3F0EA] border-b border-[#E6E2DA] flex items-center justify-center gap-4 sm:gap-8 text-xs">
            {[
              { n: 1, label: 'Shipping' },
              { n: 2, label: 'Payment' },
              { n: 3, label: 'Review' },
            ].map((s) => (
              <div
                key={s.n}
                className={`flex items-center gap-2 ${
                  step >= s.n ? 'text-[#111111] font-semibold' : 'text-[#8A857C]'
                }`}
              >
                <span
                  className={`w-5 h-5 rounded-full text-[11px] flex items-center justify-center ${
                    step >= s.n
                      ? 'bg-[#111111] text-[#FAF9F6]'
                      : 'bg-[#DFDAD0] text-[#69655E]'
                  }`}
                >
                  {s.n}
                </span>
                <span>{s.label}</span>
              </div>
            ))}
          </div>
        )}

        <div className="p-6 sm:p-8">
          {step === 4 && confirmedOrder ? (
            <div className="text-center py-8 max-w-lg mx-auto space-y-4">
              <div className="w-16 h-16 rounded-full bg-[#2E4738] text-white flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <p className="text-[11px] uppercase tracking-[0.2em] text-[#77736B]">
                Order Confirmed
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#111111]">
                Thank you, {confirmedOrder.shippingAddress.fullName.split(' ')[0]}.
              </h2>
              <p className="text-sm text-[#55524C]">
                Your order <strong>{confirmedOrder.id}</strong> is confirmed and being prepared for dispatch to{' '}
                <strong>{confirmedOrder.shippingAddress.city}</strong>.
              </p>

              <div className="bg-[#F3F0EA] border border-[#E2DDD3] rounded-xs p-4 text-left text-xs space-y-2">
                <div className="flex justify-between">
                  <span className="text-[#69655E]">Payment Method</span>
                  <span className="font-semibold">{confirmedOrder.paymentMethod}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#69655E]">Total Charged</span>
                  <span className="font-bold">€{confirmedOrder.total.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#69655E]">Nord Plus Points Earned</span>
                  <span className="font-semibold text-[#2E6F40]">
                    +{Math.round(confirmedOrder.total)} pts
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap justify-center gap-3 pt-4">
                <button
                  onClick={() => {
                    handleClose();
                    setIsAccountOpen(true);
                  }}
                  className="px-6 py-3 bg-[#111111] text-[#FAF9F6] text-xs uppercase tracking-[0.15em] font-semibold cursor-pointer"
                >
                  View Order in Account
                </button>
                <button
                  onClick={handleClose}
                  className="px-6 py-3 border border-[#111111] text-xs uppercase tracking-[0.15em] font-semibold cursor-pointer"
                >
                  Back to Storefront
                </button>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              {/* Left Form Steps */}
              <div className="lg:col-span-7">
                {step === 1 && (
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      setStep(2);
                    }}
                    className="space-y-4"
                  >
                    <h3 className="font-serif text-2xl font-medium flex items-center gap-2">
                      <MapPin className="w-5 h-5" />
                      <span>Delivery Address</span>
                    </h3>

                    {user.savedAddresses?.length > 0 && (
                      <div className="flex flex-wrap gap-2">
                        {user.savedAddresses.map((saved) => (
                          <button
                            key={saved.id}
                            type="button"
                            onClick={() =>
                              setAddress((prev) => ({
                                ...prev,
                                street: saved.street,
                                city: saved.city,
                                postalCode: saved.postalCode,
                                country: saved.country,
                              }))
                            }
                            className="text-xs px-3 py-1.5 bg-[#F3F0EA] border border-[#D5D0C5] hover:border-[#111111] rounded-xs cursor-pointer"
                          >
                            Use {saved.label}
                          </button>
                        ))}
                      </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                      <div>
                        <label className="block uppercase tracking-wider text-[#69655E] mb-1">
                          Full Name
                        </label>
                        <input
                          required
                          value={address.fullName}
                          onChange={(e) =>
                            setAddress({ ...address, fullName: e.target.value })
                          }
                          className="w-full px-3 py-2.5 bg-white border border-[#D5D0C5] rounded-xs"
                        />
                      </div>
                      <div>
                        <label className="block uppercase tracking-wider text-[#69655E] mb-1">
                          Email for Tracking
                        </label>
                        <input
                          type="email"
                          required
                          value={address.email}
                          onChange={(e) =>
                            setAddress({ ...address, email: e.target.value })
                          }
                          className="w-full px-3 py-2.5 bg-white border border-[#D5D0C5] rounded-xs"
                        />
                      </div>
                    </div>

                    <div className="text-xs">
                      <label className="block uppercase tracking-wider text-[#69655E] mb-1">
                        Street &amp; House No.
                      </label>
                      <input
                        required
                        value={address.street}
                        onChange={(e) =>
                          setAddress({ ...address, street: e.target.value })
                        }
                        className="w-full px-3 py-2.5 bg-white border border-[#D5D0C5] rounded-xs"
                      />
                    </div>

                    <div className="grid grid-cols-3 gap-3 text-xs">
                      <div>
                        <label className="block uppercase tracking-wider text-[#69655E] mb-1">
                          Postal Code
                        </label>
                        <input
                          required
                          value={address.postalCode}
                          onChange={(e) =>
                            setAddress({ ...address, postalCode: e.target.value })
                          }
                          className="w-full px-3 py-2.5 bg-white border border-[#D5D0C5] rounded-xs"
                        />
                      </div>
                      <div>
                        <label className="block uppercase tracking-wider text-[#69655E] mb-1">
                          City
                        </label>
                        <input
                          required
                          value={address.city}
                          onChange={(e) =>
                            setAddress({ ...address, city: e.target.value })
                          }
                          className="w-full px-3 py-2.5 bg-white border border-[#D5D0C5] rounded-xs"
                        />
                      </div>
                      <div>
                        <label className="block uppercase tracking-wider text-[#69655E] mb-1">
                          Country
                        </label>
                        <input
                          required
                          value={address.country}
                          onChange={(e) =>
                            setAddress({ ...address, country: e.target.value })
                          }
                          className="w-full px-3 py-2.5 bg-white border border-[#D5D0C5] rounded-xs"
                        />
                      </div>
                    </div>

                    <button
                      type="submit"
                      className="w-full py-3.5 bg-[#111111] text-[#FAF9F6] text-xs uppercase tracking-[0.16em] font-semibold cursor-pointer mt-2"
                    >
                      Continue to Payment
                    </button>
                  </form>
                )}

                {step === 2 && (
                  <div className="space-y-4">
                    <h3 className="font-serif text-2xl font-medium flex items-center gap-2">
                      <CreditCard className="w-5 h-5" />
                      <span>Payment Method</span>
                    </h3>

                    <div className="space-y-2.5 text-xs">
                      {[
                        {
                          id: 'Klarna Pay in 30 Days',
                          desc: 'Try at home first · 0% interest (OTTO & H&M Member Favorite)',
                        },
                        {
                          id: 'Credit / Debit Card (Visa · Mastercard)',
                          desc: 'Instant encrypted authorization',
                        },
                        {
                          id: 'Apple Pay / Express Wallet',
                          desc: 'One-tap biometric checkout',
                        },
                        {
                          id: 'PayPal',
                          desc: 'Pay in 4 installments or balance',
                        },
                      ].map((pm) => (
                        <label
                          key={pm.id}
                          className={`flex items-start gap-3 p-4 rounded-xs border cursor-pointer transition ${
                            paymentMethod === pm.id
                              ? 'border-[#111111] bg-[#F3F0EA]'
                              : 'border-[#D5D0C5] bg-white hover:border-[#8A857C]'
                          }`}
                        >
                          <input
                            type="radio"
                            name="paymentMethod"
                            checked={paymentMethod === pm.id}
                            onChange={() => setPaymentMethod(pm.id)}
                            className="mt-0.5 accent-[#111111]"
                          />
                          <div>
                            <p className="font-semibold text-[#111111]">{pm.id}</p>
                            <p className="text-[#69655E] mt-0.5">{pm.desc}</p>
                          </div>
                        </label>
                      ))}
                    </div>

                    <div className="flex gap-3 pt-2">
                      <button
                        onClick={() => setStep(1)}
                        className="px-5 py-3 border border-[#D5D0C5] text-xs uppercase tracking-wider font-semibold cursor-pointer"
                      >
                        Back
                      </button>
                      <button
                        onClick={() => setStep(3)}
                        className="flex-1 py-3 bg-[#111111] text-[#FAF9F6] text-xs uppercase tracking-[0.16em] font-semibold cursor-pointer"
                      >
                        Review Order
                      </button>
                    </div>
                  </div>
                )}

                {step === 3 && (
                  <div className="space-y-4">
                    <h3 className="font-serif text-2xl font-medium flex items-center gap-2">
                      <Package className="w-5 h-5" />
                      <span>Final Order Review</span>
                    </h3>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                      <div className="p-3.5 bg-[#F3F0EA] rounded-xs border border-[#E2DDD3]">
                        <p className="uppercase tracking-wider text-[10px] text-[#77736B] font-semibold mb-1">
                          Shipping To
                        </p>
                        <p className="font-semibold">{address.fullName}</p>
                        <p className="text-[#55524C]">{address.street}</p>
                        <p className="text-[#55524C]">
                          {address.postalCode} {address.city}, {address.country}
                        </p>
                      </div>
                      <div className="p-3.5 bg-[#F3F0EA] rounded-xs border border-[#E2DDD3]">
                        <p className="uppercase tracking-wider text-[10px] text-[#77736B] font-semibold mb-1">
                          Payment &amp; Dispatch
                        </p>
                        <p className="font-semibold">{paymentMethod}</p>
                        <p className="text-[#55524C] mt-1 flex items-center gap-1">
                          <Truck className="w-3.5 h-3.5" /> Express 1–2 Business Days
                        </p>
                      </div>
                    </div>

                    <div className="flex gap-3 pt-2">
                      <button
                        onClick={() => setStep(2)}
                        className="px-5 py-3 border border-[#D5D0C5] text-xs uppercase tracking-wider font-semibold cursor-pointer"
                      >
                        Back
                      </button>
                      <button
                        onClick={handleConfirmOrder}
                        className="flex-1 py-3.5 bg-[#2E4738] hover:bg-[#23382C] text-[#FAF9F6] text-xs uppercase tracking-[0.16em] font-semibold cursor-pointer transition"
                      >
                        Place Order · €{cartTotal.toFixed(2)}
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {/* Right Order Summary */}
              <div className="lg:col-span-5 bg-[#F3F0EA] border border-[#E2DDD3] rounded-xs p-5 h-fit">
                <h4 className="text-xs uppercase tracking-[0.16em] font-semibold mb-4">
                  Order Summary ({cart.length} lines)
                </h4>
                <div className="space-y-3 max-h-60 overflow-y-auto pr-1">
                  {cart.map((item) => (
                    <div
                      key={`${item.productId}-${item.color}-${item.size}`}
                      className="flex items-center gap-3 text-xs"
                    >
                      <img
                        src={item.image}
                        alt={item.title}
                        className="w-12 h-14 object-cover rounded-xs bg-white"
                      />
                      <div className="flex-1 min-w-0">
                        <p className="font-medium truncate">{item.title}</p>
                        <p className="text-[#69655E]">
                          {item.size} · Qty {item.quantity}
                        </p>
                      </div>
                      <span className="font-semibold">
                        €{(item.price * item.quantity).toFixed(2)}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="border-t border-[#DFDAD0] mt-4 pt-4 space-y-1.5 text-xs">
                  <div className="flex justify-between text-[#55524C]">
                    <span>Subtotal</span>
                    <span>€{cartSubtotal.toFixed(2)}</span>
                  </div>
                  {promoDiscount > 0 && (
                    <div className="flex justify-between text-[#2E6F40]">
                      <span>Discount ({activePromo})</span>
                      <span>-€{promoDiscount.toFixed(2)}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-[#55524C]">
                    <span>Express Shipping</span>
                    <span>
                      {shippingCost === 0 ? 'FREE' : `€${shippingCost.toFixed(2)}`}
                    </span>
                  </div>
                  <div className="flex justify-between text-base font-bold text-[#111111] pt-2 border-t border-[#DFDAD0]">
                    <span>Total</span>
                    <span>€{cartTotal.toFixed(2)}</span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
