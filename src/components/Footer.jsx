import { useState } from 'react';
import { Globe } from 'lucide-react';
import { useStore } from '../context/StoreContext.jsx';

export default function Footer() {
  const { selectDepartment, setIsAccountOpen, setIsWishlistOpen, showToast } =
    useStore();
  const [region, setRegion] = useState('EU (€ EUR)');

  return (
    <footer className="bg-[#EFECE5] border-t border-[#E0DCD2] text-[#111111]">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-14">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-12 gap-8">
          {/* Brand Column */}
          <div className="col-span-2 lg:col-span-4 space-y-4">
            <div>
              <span className="font-serif text-2xl font-semibold tracking-[0.16em]">
                NORD &amp; HAUS
              </span>
              <p className="text-xs text-[#5E5A53] mt-2 max-w-xs leading-relaxed">
                Blending Scandinavian architectural fashion with a curated European department store for living, audio, and botanical care.
              </p>
            </div>
            <div className="inline-flex items-center gap-2 bg-[#FAF9F6] border border-[#D5D0C5] px-3 py-1.5 rounded-xs text-xs">
              <Globe className="w-3.5 h-3.5 text-[#55524C]" />
              <select
                value={region}
                onChange={(e) => {
                  setRegion(e.target.value);
                  showToast(`Region updated to ${e.target.value}`);
                }}
                aria-label="Select region"
                className="bg-transparent focus:outline-none cursor-pointer font-medium"
              >
                <option>EU (€ EUR)</option>
                <option>DE (€ EUR)</option>
                <option>SE (kr SEK)</option>
                <option>UK (£ GBP)</option>
                <option>US ($ USD)</option>
              </select>
            </div>
          </div>

          {/* Shop Links */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-[11px] uppercase tracking-[0.18em] font-semibold text-[#69655E]">
              Departments
            </h4>
            <ul className="space-y-2 text-xs">
              {[
                { label: 'Women Studio', dept: 'women' },
                { label: 'Men Essentials', dept: 'men' },
                { label: 'Home & Living', dept: 'living' },
                { label: 'Tech & Audio', dept: 'tech' },
                { label: 'Bags & Shoes', dept: 'accessories' },
                { label: 'Archive Deals', dept: 'sale' },
              ].map((link) => (
                <li key={link.label}>
                  <button
                    onClick={() => selectDepartment(link.dept)}
                    className="hover:underline text-[#3D3B37] cursor-pointer"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Customer Service */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-[11px] uppercase tracking-[0.18em] font-semibold text-[#69655E]">
              Client Care
            </h4>
            <ul className="space-y-2 text-xs text-[#3D3B37]">
              <li>
                <button
                  onClick={() => setIsAccountOpen(true)}
                  className="hover:underline cursor-pointer"
                >
                  Track My Order
                </button>
              </li>
              <li>
                <button
                  onClick={() => setIsWishlistOpen(true)}
                  className="hover:underline cursor-pointer"
                >
                  Saved Wishlist
                </button>
              </li>
              <li>
                <button
                  onClick={() =>
                    showToast('100-Day Free Return labels are in your Order History.')
                  }
                  className="hover:underline cursor-pointer"
                >
                  100-Day Returns &amp; Exchanges
                </button>
              </li>
              <li>
                <button
                  onClick={() =>
                    showToast('Klarna Pay in 30 Days is available at checkout.')
                  }
                  className="hover:underline cursor-pointer"
                >
                  Klarna &amp; Payment Options
                </button>
              </li>
            </ul>
          </div>

          {/* Conscious & Payments */}
          <div className="col-span-2 lg:col-span-3 space-y-3">
            <h4 className="text-[11px] uppercase tracking-[0.18em] font-semibold text-[#69655E]">
              Standards &amp; Payments
            </h4>
            <p className="text-xs text-[#5E5A53] leading-relaxed">
              100% RWS certified wool, FSC European oak, and climate-neutral parcel fulfillment across Europe.
            </p>
            <div className="flex flex-wrap gap-1.5 pt-1">
              {['KLARNA', 'VISA', 'MASTERCARD', 'PAYPAL', 'APPLE PAY'].map(
                (badge) => (
                  <span
                    key={badge}
                    className="px-2 py-1 bg-[#FAF9F6] border border-[#D5D0C5] text-[10px] font-semibold tracking-wider rounded-xs"
                  >
                    {badge}
                  </span>
                )
              )}
            </div>
          </div>
        </div>

        <div className="border-t border-[#DFDAD0] mt-12 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-[#6E6A63]">
          <p>© 2026 NORD &amp; HAUS Retail Group. All rights reserved.</p>
          <div className="flex gap-5">
            <span>Privacy Policy</span>
            <span>Terms of Sale</span>
            <span>Sustainability Report</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
