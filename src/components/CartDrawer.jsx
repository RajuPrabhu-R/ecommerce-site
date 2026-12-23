import { useState } from 'react';
import {
  ArrowRight,
  Minus,
  Plus,
  ShoppingBag,
  Tag,
  Trash2,
  Truck,
  X,
} from 'lucide-react';
import { PROMO_CODES } from '../data/catalog.js';
import { useStore } from '../context/StoreContext.jsx';

export default function CartDrawer() {
  const {
    isCartOpen,
    setIsCartOpen,
    cart,
    cartCount,
    cartSubtotal,
    promoDiscount,
    shippingCost,
    cartTotal,
    freeShippingThreshold,
    activePromo,
    setActivePromo,
    updateCartQty,
    removeFromCart,
    setIsCheckoutOpen,
    openProductDetail,
    showToast,
  } = useStore();

  const [promoInput, setPromoInput] = useState(activePromo);

  if (!isCartOpen) return null;

  const remainingForFreeShipping = Math.max(
    0,
    freeShippingThreshold - (cartSubtotal - promoDiscount)
  );
  const progressPct = Math.min(
    100,
    Math.round(((cartSubtotal - promoDiscount) / freeShippingThreshold) * 100)
  );

  const handleApplyPromo = (e) => {
    e.preventDefault();
    const code = promoInput.trim().toUpperCase();
    const valid = PROMO_CODES.find((p) => p.code === code);
    if (!valid) {
      showToast('Invalid code. Try NORD20, HAUS15, or WELCOME10.', 'info');
      return;
    }
    setActivePromo(code);
    showToast(`Applied ${code} (${valid.label})`);
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div
        className="fixed inset-0 bg-black/45 backdrop-blur-xs animate-fade-in"
        onClick={() => setIsCartOpen(false)}
      />

      <aside className="relative w-full max-w-md bg-[#FAF9F6] h-full flex flex-col shadow-2xl animate-slide-right z-10">
        {/* Header */}
        <div className="px-6 py-4 border-b border-[#E6E2DA] flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-4 h-4" />
            <h2 className="text-sm uppercase tracking-[0.16em] font-semibold">
              Shopping Bag ({cartCount})
            </h2>
          </div>
          <button
            onClick={() => setIsCartOpen(false)}
            aria-label="Close bag"
            className="p-1.5 rounded-full hover:bg-[#EFECE4] transition cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Free Shipping Progress */}
        {cart.length > 0 && (
          <div className="px-6 py-3 bg-[#F3F0EA] border-b border-[#E6E2DA]">
            <div className="flex items-center gap-2 text-xs text-[#111111]">
              <Truck className="w-4 h-4 shrink-0" />
              {remainingForFreeShipping === 0 ? (
                <span>
                  You&apos;ve unlocked <strong>Complimentary Express Delivery</strong>!
                </span>
              ) : (
                <span>
                  Add <strong>€{remainingForFreeShipping.toFixed(0)}</strong> more for free express delivery
                </span>
              )}
            </div>
            <div className="w-full h-1.5 bg-[#DFDAD0] rounded-full overflow-hidden mt-2">
              <div
                className="h-full bg-[#111111] transition-all duration-500"
                style={{ width: `${Math.max(5, progressPct)}%` }}
              />
            </div>
          </div>
        )}

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
          {cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <div className="w-14 h-14 rounded-full bg-[#EFECE4] flex items-center justify-center mb-4">
                <ShoppingBag className="w-6 h-6 text-[#69655E]" />
              </div>
              <p className="font-serif text-2xl text-[#111111]">
                Your bag is empty
              </p>
              <p className="text-xs text-[#69655E] mt-1 max-w-xs">
                Discover winter tailoring, Scandinavian oak furniture, and studio objects.
              </p>
              <button
                onClick={() => setIsCartOpen(false)}
                className="mt-5 px-6 py-2.5 bg-[#111111] text-[#FAF9F6] text-xs uppercase tracking-[0.16em] font-semibold cursor-pointer"
              >
                Continue Shopping
              </button>
            </div>
          ) : (
            cart.map((item) => (
              <div
                key={`${item.productId}-${item.color}-${item.size}`}
                className="flex gap-4 pb-4 border-b border-[#ECE8DF]"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  onClick={() => {
                    setIsCartOpen(false);
                    openProductDetail(item.productId);
                  }}
                  className="w-20 h-26 object-cover rounded-xs bg-[#F3F2EE] border border-[#E6E2DA] shrink-0 cursor-pointer"
                />
                <div className="flex-1 min-w-0 flex flex-col justify-between">
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="text-[10px] uppercase tracking-wider text-[#77736B]">
                          {item.brand}
                        </p>
                        <h3 className="text-xs font-semibold text-[#111111] leading-snug line-clamp-2">
                          {item.title}
                        </h3>
                      </div>
                      <button
                        onClick={() =>
                          removeFromCart(item.productId, item.color, item.size)
                        }
                        aria-label="Remove item"
                        className="text-[#8A857C] hover:text-[#9E2A2B] p-1 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <div className="flex items-center gap-2 mt-1 text-[11px] text-[#69655E]">
                      <span
                        className="w-2.5 h-2.5 rounded-full border border-black/20"
                        style={{ backgroundColor: item.colorHex }}
                      />
                      <span>{item.color}</span>
                      <span>·</span>
                      <span>Size: {item.size}</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between mt-3">
                    <div className="inline-flex items-center border border-[#D5D0C5] rounded-xs">
                      <button
                        onClick={() =>
                          updateCartQty(item.productId, item.color, item.size, -1)
                        }
                        className="p-1.5 hover:bg-[#EFECE4] cursor-pointer"
                        aria-label="Decrease"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="px-2.5 text-xs font-semibold">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() =>
                          updateCartQty(item.productId, item.color, item.size, 1)
                        }
                        className="p-1.5 hover:bg-[#EFECE4] cursor-pointer"
                        aria-label="Increase"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>

                    <div className="text-right">
                      <p className="text-sm font-bold text-[#111111]">
                        €{(item.price * item.quantity).toFixed(2)}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer Totals + Checkout CTA */}
        {cart.length > 0 && (
          <div className="p-6 border-t border-[#E6E2DA] bg-[#F3F0EA] space-y-4">
            {/* Promo Code Box */}
            <form onSubmit={handleApplyPromo} className="space-y-2">
              <div className="flex gap-2">
                <div className="relative flex-1">
                  <Tag className="w-3.5 h-3.5 text-[#77736B] absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={promoInput}
                    onChange={(e) => setPromoInput(e.target.value)}
                    placeholder="Promo code (e.g. NORD20)"
                    className="w-full pl-8 pr-3 py-2 text-xs bg-[#FAF9F6] border border-[#D5D0C5] rounded-xs focus:outline-none focus:border-[#111111]"
                  />
                </div>
                <button
                  type="submit"
                  className="px-4 py-2 bg-[#111111] text-[#FAF9F6] text-[11px] uppercase tracking-wider font-semibold rounded-xs cursor-pointer"
                >
                  Apply
                </button>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {PROMO_CODES.map((p) => (
                  <button
                    key={p.code}
                    type="button"
                    onClick={() => {
                      setPromoInput(p.code);
                      setActivePromo(p.code);
                      showToast(`Applied ${p.code}`);
                    }}
                    className={`text-[10px] px-2 py-0.5 rounded-xs border cursor-pointer ${
                      activePromo === p.code
                        ? 'bg-[#111111] text-[#FAF9F6] border-[#111111]'
                        : 'bg-[#FAF9F6] text-[#55524C] border-[#D5D0C5]'
                    }`}
                  >
                    {p.code}
                  </button>
                ))}
              </div>
            </form>

            {/* Summary */}
            <div className="space-y-1.5 text-xs">
              <div className="flex justify-between text-[#55524C]">
                <span>Subtotal</span>
                <span>€{cartSubtotal.toFixed(2)}</span>
              </div>
              {promoDiscount > 0 && (
                <div className="flex justify-between text-[#2E6F40] font-medium">
                  <span>Promo ({activePromo})</span>
                  <span>-€{promoDiscount.toFixed(2)}</span>
                </div>
              )}
              <div className="flex justify-between text-[#55524C]">
                <span>Delivery</span>
                <span>{shippingCost === 0 ? 'FREE' : `€${shippingCost.toFixed(2)}`}</span>
              </div>
              <div className="flex justify-between text-base font-bold text-[#111111] pt-2 border-t border-[#DFDAD0]">
                <span>Total (incl. VAT)</span>
                <span>€{cartTotal.toFixed(2)}</span>
              </div>
            </div>

            <button
              onClick={() => {
                setIsCartOpen(false);
                setIsCheckoutOpen(true);
              }}
              className="w-full py-3.5 bg-[#111111] hover:bg-[#2A2A2A] text-[#FAF9F6] text-xs uppercase tracking-[0.18em] font-semibold inline-flex items-center justify-center gap-2 transition cursor-pointer"
            >
              <span>Proceed to Checkout</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
