import { useState } from 'react';
import {
  Heart,
  Menu,
  Search,
  ShoppingBag,
  User,
  X,
  ArrowRight,
  Sparkles,
} from 'lucide-react';
import { DEPARTMENTS, MEGA_MENU_DATA } from '../data/catalog.js';
import { useStore } from '../context/StoreContext.jsx';

export default function Header() {
  const {
    activeDepartment,
    selectDepartment,
    cartCount,
    wishlist,
    user,
    setIsCartOpen,
    setIsWishlistOpen,
    setIsSearchOpen,
    setIsAccountOpen,
    isMobileMenuOpen,
    setIsMobileMenuOpen,
  } = useStore();

  const [hoveredDept, setHoveredDept] = useState(null);

  const megaData = hoveredDept ? MEGA_MENU_DATA[hoveredDept] : null;

  return (
    <header
      className="sticky top-0 z-40 bg-[#FAF9F6]/95 backdrop-blur-md border-b border-[#E6E2DA]"
      onMouseLeave={() => setHoveredDept(null)}
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
        {/* Top Utility & Brand Row */}
        <div className="h-16 flex items-center justify-between gap-4">
          {/* Left: Mobile menu + Quick links */}
          <div className="flex items-center gap-4 lg:w-1/3">
            <button
              onClick={() => setIsMobileMenuOpen(true)}
              aria-label="Open navigation menu"
              className="lg:hidden p-2 -ml-2 hover:bg-[#EFECE5] rounded-full transition cursor-pointer"
            >
              <Menu className="w-5 h-5" />
            </button>

            <div className="hidden lg:flex items-center gap-5 text-[11px] uppercase tracking-[0.14em] text-[#555555]">
              <button
                onClick={() => selectDepartment('all')}
                className="hover:text-[#111111] transition cursor-pointer"
              >
                Editorial
              </button>
              <button
                onClick={() => selectDepartment('living')}
                className="hover:text-[#111111] transition cursor-pointer"
              >
                Haus Interior
              </button>
              <button
                onClick={() => selectDepartment('sale')}
                className="text-[#9E2A2B] font-semibold hover:opacity-80 transition cursor-pointer"
              >
                Archive Deals
              </button>
            </div>
          </div>

          {/* Center: Iconic Wordmark */}
          <button
            onClick={() => {
              selectDepartment('all');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="flex flex-col items-center cursor-pointer group"
          >
            <span className="font-serif text-2xl sm:text-[28px] font-semibold tracking-[0.18em] text-[#111111] leading-none">
              NORD &amp; HAUS
            </span>
            <span className="text-[9px] uppercase tracking-[0.28em] text-[#77736B] mt-1">
              Stockholm · Hamburg
            </span>
          </button>

          {/* Right: Search, Account, Wishlist, Bag */}
          <div className="flex items-center justify-end gap-1 sm:gap-2 lg:w-1/3">
            <button
              onClick={() => setIsSearchOpen(true)}
              className="flex items-center gap-2 px-3 py-1.5 rounded-full hover:bg-[#EFECE5] text-xs tracking-wide transition cursor-pointer"
              aria-label="Search catalog"
            >
              <Search className="w-4 h-4" />
              <span className="hidden md:inline text-[#555555]">Search</span>
            </button>

            <button
              onClick={() => setIsAccountOpen(true)}
              className="flex items-center gap-1.5 p-2 sm:px-2.5 sm:py-1.5 rounded-full hover:bg-[#EFECE5] transition cursor-pointer"
              aria-label="Account"
            >
              <User className="w-4 h-4" />
              <span className="hidden xl:inline text-xs font-medium">
                {user.signedIn ? user.name.split(' ')[0] : 'Sign In'}
              </span>
            </button>

            <button
              onClick={() => setIsWishlistOpen(true)}
              className="relative p-2 rounded-full hover:bg-[#EFECE5] transition cursor-pointer"
              aria-label="Wishlist"
            >
              <Heart className="w-4 h-4" />
              {wishlist.length > 0 && (
                <span className="absolute top-0.5 right-0.5 min-w-[16px] h-4 px-1 bg-[#111111] text-[#FAF9F6] text-[10px] font-semibold rounded-full flex items-center justify-center">
                  {wishlist.length}
                </span>
              )}
            </button>

            <button
              onClick={() => setIsCartOpen(true)}
              className="relative flex items-center gap-1.5 pl-2.5 pr-3 py-1.5 rounded-full bg-[#111111] text-[#FAF9F6] hover:bg-[#2B2B2B] transition cursor-pointer ml-1"
              aria-label="Shopping bag"
            >
              <ShoppingBag className="w-4 h-4" />
              <span className="text-xs font-medium">{cartCount}</span>
            </button>
          </div>
        </div>

        {/* Desktop Department Navigation Bar */}
        <nav
          className="hidden lg:flex items-center justify-center gap-7 h-11 border-t border-[#EEEBE3]"
          aria-label="Departments"
        >
          {DEPARTMENTS.map((dept) => {
            const isActive = activeDepartment === dept.id;
            const isSale = dept.id === 'sale';
            return (
              <button
                key={dept.id}
                onMouseEnter={() =>
                  MEGA_MENU_DATA[dept.id] ? setHoveredDept(dept.id) : setHoveredDept(null)
                }
                onClick={() => {
                  selectDepartment(dept.id);
                  setHoveredDept(null);
                }}
                className={`relative h-full flex items-center text-[12px] uppercase tracking-[0.12em] transition cursor-pointer ${
                  isSale
                    ? 'text-[#9E2A2B] font-semibold'
                    : isActive
                    ? 'text-[#111111] font-semibold'
                    : 'text-[#55524C] hover:text-[#111111]'
                }`}
              >
                {dept.label}
                {isActive && (
                  <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#111111]" />
                )}
              </button>
            );
          })}
        </nav>
      </div>

      {/* OTTO-style Rich Mega Menu Dropdown */}
      {megaData && (
        <div className="hidden lg:block absolute left-0 right-0 top-full bg-[#FAF9F6] border-b border-[#E0DCD3] shadow-xl animate-fade-in">
          <div className="max-w-[1440px] mx-auto px-10 py-8 grid grid-cols-12 gap-8">
            <div className="col-span-7 grid grid-cols-2 gap-8">
              {megaData.columns.map((col) => (
                <div key={col.title}>
                  <h4 className="text-[11px] uppercase tracking-[0.18em] text-[#77736B] font-semibold mb-4">
                    {col.title}
                  </h4>
                  <ul className="space-y-2.5">
                    {col.items.map((item) => (
                      <li key={item.label}>
                        <button
                          onClick={() => {
                            selectDepartment(hoveredDept, item.category);
                            setHoveredDept(null);
                          }}
                          className="text-sm text-[#111111] hover:translate-x-1 hover:text-[#6B5A45] transition-all flex items-center gap-2 cursor-pointer"
                        >
                          <span>{item.label}</span>
                          <ArrowRight className="w-3.5 h-3.5 opacity-40" />
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className="col-span-5 bg-[#F2EFE9] rounded-sm p-5 flex gap-5 items-center">
              <img
                src={megaData.featuredImage}
                alt={megaData.headline}
                className="w-28 h-36 object-cover rounded-sm shrink-0"
              />
              <div>
                <div className="inline-flex items-center gap-1 text-[10px] uppercase tracking-[0.15em] text-[#7D664B] font-semibold mb-1.5">
                  <Sparkles className="w-3 h-3" />
                  <span>Featured Edit</span>
                </div>
                <h3 className="font-serif text-xl font-semibold text-[#111111] leading-snug">
                  {megaData.headline}
                </h3>
                <p className="text-xs text-[#5B5750] mt-1.5 leading-relaxed">
                  {megaData.description}
                </p>
                <button
                  onClick={() => {
                    selectDepartment(hoveredDept, 'All');
                    setHoveredDept(null);
                  }}
                  className="mt-3 text-xs uppercase tracking-[0.14em] font-semibold underline underline-offset-4 hover:text-[#6B5A45] cursor-pointer"
                >
                  Explore Department
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Mobile Navigation Drawer */}
      {isMobileMenuOpen && (
        <div className="top-0 fixed h-screen inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-black/40 backdrop-blur-xs"
            onClick={() => setIsMobileMenuOpen(false)}
          />
          <div className="relative w-80 max-w-[85vw] bg-[#FAF9F6] h-full flex flex-col shadow-2xl animate-slide-left z-10">
            <div className="p-5 border-b border-[#E6E2DA] flex items-center justify-between">
              <span className="font-serif text-xl font-semibold tracking-[0.15em]">
                NORD &amp; HAUS
              </span>
              <button
                onClick={() => setIsMobileMenuOpen(false)}
                className="p-1.5 hover:bg-[#EFECE5] rounded-full cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-5 space-y-2">
              <p className="text-[10px] uppercase tracking-[0.18em] text-[#77736B] mb-3">
                Departments
              </p>
              {DEPARTMENTS.map((dept) => (
                <button
                  key={dept.id}
                  onClick={() => {
                    selectDepartment(dept.id);
                    setIsMobileMenuOpen(false);
                  }}
                  className={`w-full flex items-center justify-between py-3 px-3 rounded-sm text-sm font-medium transition cursor-pointer ${
                    activeDepartment === dept.id
                      ? 'bg-[#111111] text-[#FAF9F6]'
                      : 'hover:bg-[#EFECE5] text-[#111111]'
                  }`}
                >
                  <span>{dept.label}</span>
                  <ArrowRight className="w-4 h-4 opacity-60" />
                </button>
              ))}
            </div>
            <div className="p-5 border-t border-[#E6E2DA] bg-[#F3F0EA] text-xs space-y-2">
              <button
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  setIsAccountOpen(true);
                }}
                className="w-full py-2.5 bg-[#111111] text-[#FAF9F6] uppercase tracking-widest font-medium cursor-pointer"
              >
                {user.signedIn ? `${user.name} · ${user.points} pts` : 'Sign In / Join Club'}
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
