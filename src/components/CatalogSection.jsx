import { useMemo, useState } from 'react';
import {
  SlidersHorizontal,
  X,
  RotateCcw,
  ArrowDownUp,
  Tag,
} from 'lucide-react';
import { DEPARTMENTS } from '../data/catalog.js';
import { useStore } from '../context/StoreContext.jsx';
import ProductCard from './ProductCard.jsx';

const AVAILABLE_SIZES = ['XS', 'S', 'M', 'L', 'XL', 'One Size', 'EU 40', 'EU 42'];

export default function CatalogSection() {
  const {
    products,
    filteredProducts,
    activeDepartment,
    setActiveDepartment,
    activeCategory,
    setActiveCategory,
    searchQuery,
    setSearchQuery,
    sortBy,
    setSortBy,
    priceRange,
    setPriceRange,
    selectedSizes,
    setSelectedSizes,
    onlyDeals,
    setOnlyDeals,
  } = useStore();

  const [showFilters, setShowFilters] = useState(false);

  const categories = useMemo(() => {
    const base =
      activeDepartment === 'all' || activeDepartment === 'sale'
        ? products
        : products.filter((p) => p.department === activeDepartment);
    const unique = Array.from(new Set(base.map((p) => p.category)));
    return ['All', ...unique];
  }, [products, activeDepartment]);

  const toggleSize = (size) => {
    setSelectedSizes((prev) =>
      prev.includes(size) ? prev.filter((s) => s !== size) : [...prev, size]
    );
  };

  const resetAllFilters = () => {
    setActiveDepartment('all');
    setActiveCategory('All');
    setSearchQuery('');
    setPriceRange([0, 1200]);
    setSelectedSizes([]);
    setOnlyDeals(false);
    setSortBy('featured');
  };

  const hasActiveFilters =
    activeDepartment !== 'all' ||
    activeCategory !== 'All' ||
    searchQuery.trim() !== '' ||
    priceRange[1] < 1200 ||
    selectedSizes.length > 0 ||
    onlyDeals;

  return (
    <section
      id="catalog-section"
      className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-14"
    >
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-[#E6E2DA]">
        <div>
          <p className="text-[11px] uppercase tracking-[0.2em] text-[#77736B] font-medium">
            {activeDepartment === 'all'
              ? 'Complete Department Store'
              : `${activeDepartment} Collection`}
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#111111] mt-1">
            The Seasonal Edit
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            onClick={() => setShowFilters((v) => !v)}
            className={`inline-flex items-center gap-2 px-4 py-2 text-xs uppercase tracking-[0.14em] font-medium border rounded-sm transition cursor-pointer ${
              showFilters
                ? 'bg-[#111111] text-[#FAF9F6] border-[#111111]'
                : 'bg-[#FAF9F6] text-[#111111] border-[#D5D0C5] hover:border-[#111111]'
            }`}
          >
            <SlidersHorizontal className="w-3.5 h-3.5" />
            <span>Filters</span>
            {(selectedSizes.length > 0 || onlyDeals || priceRange[1] < 1200) && (
              <span className="w-2 h-2 rounded-full bg-[#9E2A2B]" />
            )}
          </button>

          <div className="inline-flex items-center gap-2 bg-[#FAF9F6] border border-[#D5D0C5] px-3 py-2 rounded-sm">
            <ArrowDownUp className="w-3.5 h-3.5 text-[#69655E]" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              aria-label="Sort products"
              className="text-xs uppercase tracking-[0.12em] font-medium bg-transparent focus:outline-none cursor-pointer"
            >
              <option value="featured">Sort: Featured</option>
              <option value="newest">Sort: New Arrivals</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating">Top Rated</option>
            </select>
          </div>
        </div>
      </div>

      {/* Department Tabs & Sub-Category Chips */}
      <div className="py-5 space-y-3">
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
          {DEPARTMENTS.map((dept) => {
            const active = activeDepartment === dept.id;
            return (
              <button
                key={dept.id}
                onClick={() => {
                  setActiveDepartment(dept.id);
                  setActiveCategory('All');
                  setOnlyDeals(dept.id === 'sale');
                }}
                className={`whitespace-nowrap px-4 py-2 text-xs uppercase tracking-[0.14em] font-medium rounded-full transition cursor-pointer ${
                  active
                    ? 'bg-[#111111] text-[#FAF9F6]'
                    : 'bg-[#EFECE4] text-[#55524C] hover:bg-[#E4DFD4] hover:text-[#111111]'
                }`}
              >
                {dept.label}
              </button>
            );
          })}
        </div>

        {/* Dynamic Category Chips */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-1.5">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-3 py-1 text-xs rounded-xs border transition cursor-pointer ${
                  activeCategory === cat
                    ? 'border-[#111111] bg-[#111111]/5 font-semibold text-[#111111]'
                    : 'border-[#E6E2DA] text-[#69655E] hover:border-[#9E988E]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <p className="text-xs text-[#69655E]">
            Showing <strong className="text-[#111111]">{filteredProducts.length}</strong>{' '}
            {filteredProducts.length === 1 ? 'item' : 'items'}
          </p>
        </div>
      </div>

      {/* Expandable Filter Drawer/Panel */}
      {showFilters && (
        <div className="mb-8 p-5 bg-[#F3F0EA] border border-[#E2DDD3] rounded-sm animate-fade-in">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Price Ceiling */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-[11px] uppercase tracking-[0.16em] font-semibold text-[#55524C]">
                  Max Price
                </label>
                <span className="text-xs font-bold text-[#111111]">
                  Up to €{priceRange[1]}
                </span>
              </div>
              <input
                type="range"
                min={50}
                max={1200}
                step={10}
                value={priceRange[1]}
                onChange={(e) => setPriceRange([0, Number(e.target.value)])}
                className="w-full accent-[#111111] cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-[#77736B] mt-1">
                <span>€50</span>
                <span>€600</span>
                <span>€1,200</span>
              </div>
            </div>

            {/* Size Filter */}
            <div>
              <p className="text-[11px] uppercase tracking-[0.16em] font-semibold text-[#55524C] mb-2">
                Filter by Size
              </p>
              <div className="flex flex-wrap gap-1.5">
                {AVAILABLE_SIZES.map((sz) => {
                  const selected = selectedSizes.includes(sz);
                  return (
                    <button
                      key={sz}
                      onClick={() => toggleSize(sz)}
                      className={`px-2.5 py-1 text-xs rounded-xs border transition cursor-pointer ${
                        selected
                          ? 'bg-[#111111] text-[#FAF9F6] border-[#111111]'
                          : 'bg-[#FAF9F6] text-[#111111] border-[#D5D0C5] hover:border-[#111111]'
                      }`}
                    >
                      {sz}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Offers & Quick Actions */}
            <div className="flex flex-col justify-between">
              <div>
                <p className="text-[11px] uppercase tracking-[0.16em] font-semibold text-[#55524C] mb-2">
                  Special Offers
                </p>
                <button
                  onClick={() => setOnlyDeals((v) => !v)}
                  className={`inline-flex items-center gap-2 px-3.5 py-2 text-xs rounded-xs border transition cursor-pointer ${
                    onlyDeals
                      ? 'bg-[#9E2A2B] text-white border-[#9E2A2B]'
                      : 'bg-[#FAF9F6] text-[#111111] border-[#D5D0C5]'
                  }`}
                >
                  <Tag className="w-3.5 h-3.5" />
                  <span>Show Archive Deals Only</span>
                </button>
              </div>

              <div className="flex items-center justify-end gap-3 mt-4">
                <button
                  onClick={resetAllFilters}
                  className="inline-flex items-center gap-1.5 text-xs text-[#69655E] hover:text-[#111111] underline cursor-pointer"
                >
                  <RotateCcw className="w-3 h-3" />
                  Reset All
                </button>
                <button
                  onClick={() => setShowFilters(false)}
                  className="px-4 py-1.5 bg-[#111111] text-[#FAF9F6] text-xs uppercase tracking-wider cursor-pointer"
                >
                  Done
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Active Search / Filter Summary Pills */}
      {hasActiveFilters && (
        <div className="flex flex-wrap items-center gap-2 mb-6">
          {searchQuery.trim() && (
            <span className="inline-flex items-center gap-1.5 bg-[#111111] text-[#FAF9F6] text-xs px-3 py-1 rounded-full">
              Search: &ldquo;{searchQuery}&rdquo;
              <button onClick={() => setSearchQuery('')} className="cursor-pointer">
                <X className="w-3 h-3" />
              </button>
            </span>
          )}
          {onlyDeals && (
            <span className="inline-flex items-center gap-1.5 bg-[#9E2A2B] text-white text-xs px-3 py-1 rounded-full">
              Archive Deals Only
              <button onClick={() => setOnlyDeals(false)} className="cursor-pointer">
                <X className="w-3 h-3" />
              </button>
            </span>
          )}
          {selectedSizes.map((s) => (
            <span
              key={s}
              className="inline-flex items-center gap-1.5 bg-[#EFECE4] text-[#111111] text-xs px-3 py-1 rounded-full border border-[#D5D0C5]"
            >
              Size: {s}
              <button onClick={() => toggleSize(s)} className="cursor-pointer">
                <X className="w-3 h-3" />
              </button>
            </span>
          ))}
          <button
            onClick={resetAllFilters}
            className="text-xs text-[#69655E] hover:text-[#111111] underline ml-1 cursor-pointer"
          >
            Clear all
          </button>
        </div>
      )}

      {/* Product Grid */}
      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-x-4 gap-y-10 sm:gap-x-6">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="py-20 text-center bg-[#F3F0EA] border border-[#E4DFD5] rounded-sm">
          <p className="font-serif text-2xl text-[#111111]">
            No pieces match your current filters.
          </p>
          <p className="text-xs text-[#69655E] mt-2">
            Try widening your price ceiling, clearing size filters, or browsing all departments.
          </p>
          <button
            onClick={resetAllFilters}
            className="mt-5 px-6 py-2.5 bg-[#111111] text-[#FAF9F6] text-xs uppercase tracking-[0.15em] font-semibold cursor-pointer"
          >
            Reset All Filters
          </button>
        </div>
      )}
    </section>
  );
}
