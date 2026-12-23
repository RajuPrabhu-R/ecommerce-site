import { useEffect, useRef } from 'react';
import { ArrowRight, Search, TrendingUp, X } from 'lucide-react';
import { useStore } from '../context/StoreContext.jsx';

const TRENDING_TERMS = [
  'Wool Coat',
  'Bouclé Chair',
  'Brass Lamp',
  'Leather Tote',
  'Headphones',
  'Merino',
  'Belgian Linen',
];

export default function SearchOverlay() {
  const {
    isSearchOpen,
    setIsSearchOpen,
    searchQuery,
    setSearchQuery,
    products,
    openProductDetail,
    selectDepartment,
  } = useStore();

  const inputRef = useRef(null);

  useEffect(() => {
    if (isSearchOpen) {
      setTimeout(() => inputRef.current?.focus(), 60);
    }
  }, [isSearchOpen]);

  if (!isSearchOpen) return null;

  const q = searchQuery.trim().toLowerCase();
  const matches = q
    ? products.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.brand.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.department.toLowerCase().includes(q)
      )
    : products.slice(0, 4);

  const handleViewInCatalog = (e) => {
    e?.preventDefault();
    setIsSearchOpen(false);
    selectDepartment('all');
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-start justify-center pt-10 sm:pt-20 px-4 animate-fade-in"
      onClick={() => setIsSearchOpen(false)}
    >
      <div
        className="w-full max-w-3xl bg-[#FAF9F6] rounded-sm shadow-2xl border border-[#E2DDD3] overflow-hidden animate-scale-up"
        onClick={(e) => e.stopPropagation()}
      >
        <form
          onSubmit={handleViewInCatalog}
          className="flex items-center gap-3 px-5 py-4 border-b border-[#E6E2DA]"
        >
          <Search className="w-5 h-5 text-[#69655E]" />
          <input
            ref={inputRef}
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search coats, oak chairs, headphones, linen, brands..."
            className="flex-1 bg-transparent text-base text-[#111111] placeholder:text-[#8A857C] focus:outline-none"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              className="text-xs text-[#69655E] hover:text-[#111111] underline cursor-pointer"
            >
              Clear
            </button>
          )}
          <button
            type="button"
            onClick={() => setIsSearchOpen(false)}
            className="p-1.5 hover:bg-[#EFECE4] rounded-full cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </form>

        <div className="p-5 sm:p-6 max-h-[70vh] overflow-y-auto space-y-6">
          {/* Trending Queries */}
          <div>
            <p className="text-[10px] uppercase tracking-[0.18em] text-[#77736B] font-semibold flex items-center gap-1.5 mb-2.5">
              <TrendingUp className="w-3.5 h-3.5" />
              <span>Trending Searches</span>
            </p>
            <div className="flex flex-wrap gap-2">
              {TRENDING_TERMS.map((term) => (
                <button
                  key={term}
                  onClick={() => setSearchQuery(term)}
                  className="px-3 py-1.5 text-xs bg-[#EFECE4] hover:bg-[#111111] hover:text-[#FAF9F6] rounded-full transition cursor-pointer"
                >
                  {term}
                </button>
              ))}
            </div>
          </div>

          {/* Live Product Suggestions */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <p className="text-[10px] uppercase tracking-[0.18em] text-[#77736B] font-semibold">
                {q ? `Matching Products (${matches.length})` : 'Popular Right Now'}
              </p>
              {q && matches.length > 0 && (
                <button
                  onClick={handleViewInCatalog}
                  className="text-xs font-semibold underline inline-flex items-center gap-1 cursor-pointer"
                >
                  Filter Catalog <ArrowRight className="w-3 h-3" />
                </button>
              )}
            </div>

            {matches.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {matches.slice(0, 6).map((item) => (
                  <button
                    key={item.id}
                    onClick={() => {
                      setIsSearchOpen(false);
                      openProductDetail(item.id);
                    }}
                    className="flex items-center gap-3.5 p-2.5 rounded-xs hover:bg-[#EFECE4] text-left transition cursor-pointer"
                  >
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-14 h-18 object-cover rounded-xs bg-[#F3F2EE]"
                    />
                    <div className="min-w-0">
                      <p className="text-[10px] uppercase tracking-wider text-[#77736B]">
                        {item.brand} · {item.category}
                      </p>
                      <p className="text-xs font-semibold text-[#111111] truncate">
                        {item.title}
                      </p>
                      <p className="text-xs font-bold text-[#111111] mt-0.5">
                        €{item.price}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            ) : (
              <p className="text-sm text-[#69655E] py-6 text-center">
                No exact products found for &ldquo;{searchQuery}&rdquo;. Try another keyword.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
