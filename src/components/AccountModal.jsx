import { useState } from 'react';
import { Award, LogOut, MapPin, Package, User, X } from 'lucide-react';
import { useStore } from '../context/StoreContext.jsx';

export default function AccountModal() {
  const {
    isAccountOpen,
    setIsAccountOpen,
    user,
    orders,
    signInUser,
    signOutUser,
  } = useStore();

  const [tab, setTab] = useState('orders');
  const [loginForm, setLoginForm] = useState({
    name: user.name || 'Elena Lindqvist',
    email: user.email || 'elena.lindqvist@nordhaus.studio',
  });

  if (!isAccountOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs animate-fade-in"
      onClick={() => setIsAccountOpen(false)}
    >
      <div
        className="bg-[#FAF9F6] w-full max-w-2xl max-h-[88vh] overflow-y-auto rounded-sm shadow-2xl border border-[#E2DDD3] animate-scale-up"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Bar */}
        <div className="px-6 py-4 border-b border-[#E6E2DA] flex items-center justify-between">
          <div className="flex items-center gap-2">
            <User className="w-4 h-4" />
            <span className="text-xs uppercase tracking-[0.16em] font-semibold">
              Nord &amp; Haus Account
            </span>
          </div>
          <button
            onClick={() => setIsAccountOpen(false)}
            className="p-1.5 hover:bg-[#EFECE4] rounded-full cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6">
          {!user.signedIn ? (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                signInUser(loginForm);
              }}
              className="max-w-sm mx-auto py-6 space-y-4"
            >
              <div className="text-center">
                <h3 className="font-serif text-3xl font-medium">Member Sign In</h3>
                <p className="text-xs text-[#69655E] mt-1">
                  Access your Nord Plus points, saved addresses, and order tracking.
                </p>
              </div>
              <div className="text-xs">
                <label className="block uppercase tracking-wider text-[#69655E] mb-1">
                  Full Name
                </label>
                <input
                  required
                  value={loginForm.name}
                  onChange={(e) =>
                    setLoginForm({ ...loginForm, name: e.target.value })
                  }
                  className="w-full px-3 py-2.5 bg-white border border-[#D5D0C5] rounded-xs"
                />
              </div>
              <div className="text-xs">
                <label className="block uppercase tracking-wider text-[#69655E] mb-1">
                  Email Address
                </label>
                <input
                  type="email"
                  required
                  value={loginForm.email}
                  onChange={(e) =>
                    setLoginForm({ ...loginForm, email: e.target.value })
                  }
                  className="w-full px-3 py-2.5 bg-white border border-[#D5D0C5] rounded-xs"
                />
              </div>
              <button
                type="submit"
                className="w-full py-3 bg-[#111111] text-[#FAF9F6] text-xs uppercase tracking-[0.16em] font-semibold cursor-pointer"
              >
                Sign In to Nord &amp; Haus
              </button>
            </form>
          ) : (
            <div className="space-y-6">
              {/* Member Banner */}
              <div className="bg-[#111111] text-[#FAF9F6] p-5 rounded-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <span className="inline-flex items-center gap-1 text-[10px] uppercase tracking-[0.18em] text-[#D7C4A3] font-semibold">
                    <Award className="w-3.5 h-3.5" />
                    {user.memberTier} Member
                  </span>
                  <h3 className="font-serif text-2xl font-medium mt-0.5">
                    {user.name}
                  </h3>
                  <p className="text-xs text-[#FAF9F6]/70">{user.email}</p>
                </div>
                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <p className="text-[10px] uppercase tracking-wider text-[#FAF9F6]/70">
                      Loyalty Balance
                    </p>
                    <p className="text-xl font-bold">{user.points} pts</p>
                  </div>
                  <button
                    onClick={signOutUser}
                    title="Sign Out"
                    className="p-2 bg-white/10 hover:bg-white/20 rounded-xs cursor-pointer"
                  >
                    <LogOut className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Tabs */}
              <div className="flex gap-4 border-b border-[#E6E2DA] text-xs uppercase tracking-[0.14em] font-semibold">
                <button
                  onClick={() => setTab('orders')}
                  className={`pb-2.5 border-b-2 transition cursor-pointer ${
                    tab === 'orders'
                      ? 'border-[#111111] text-[#111111]'
                      : 'border-transparent text-[#77736B]'
                  }`}
                >
                  Orders ({orders.length})
                </button>
                <button
                  onClick={() => setTab('addresses')}
                  className={`pb-2.5 border-b-2 transition cursor-pointer ${
                    tab === 'addresses'
                      ? 'border-[#111111] text-[#111111]'
                      : 'border-transparent text-[#77736B]'
                  }`}
                >
                  Saved Addresses
                </button>
              </div>

              {tab === 'orders' ? (
                <div className="space-y-3">
                  {orders.map((order) => (
                    <div
                      key={order.id}
                      className="p-4 bg-[#F3F0EA] border border-[#E2DDD3] rounded-xs space-y-3 text-xs"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <Package className="w-4 h-4" />
                          <span className="font-bold text-[#111111]">
                            {order.id}
                          </span>
                          <span className="text-[#69655E]">· {order.date}</span>
                        </div>
                        <span className="px-2.5 py-0.5 bg-[#2E4738] text-white text-[10px] uppercase tracking-wider font-semibold rounded-xs">
                          {order.status}
                        </span>
                      </div>

                      <div className="space-y-2">
                        {order.items.map((item, i) => (
                          <div key={i} className="flex items-center gap-3">
                            <img
                              src={item.image}
                              alt={item.title}
                              className="w-10 h-12 object-cover rounded-xs bg-white"
                            />
                            <div className="flex-1 min-w-0">
                              <p className="font-medium truncate">{item.title}</p>
                              <p className="text-[#69655E]">
                                Size {item.size} · Qty {item.quantity}
                              </p>
                            </div>
                            <span className="font-semibold">
                              €{(item.price * item.quantity).toFixed(2)}
                            </span>
                          </div>
                        ))}
                      </div>

                      <div className="flex justify-between pt-2 border-t border-[#DFDAD0] font-semibold">
                        <span>Paid via {order.paymentMethod}</span>
                        <span>Total: €{order.total.toFixed(2)}</span>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  {user.savedAddresses.map((addr) => (
                    <div
                      key={addr.id}
                      className="p-4 bg-[#F3F0EA] border border-[#E2DDD3] rounded-xs"
                    >
                      <div className="flex items-center gap-1.5 font-semibold text-[#111111] mb-1">
                        <MapPin className="w-3.5 h-3.5" />
                        <span>{addr.label}</span>
                      </div>
                      <p className="text-[#55524C]">{addr.street}</p>
                      <p className="text-[#55524C]">
                        {addr.postalCode} {addr.city}, {addr.country}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
