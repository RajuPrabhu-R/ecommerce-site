import { useState } from 'react';
import { Plus, ShoppingBag, ArrowRight } from 'lucide-react';
import { LOOKBOOK_SLIDES, PRODUCTS } from '../data/catalog.js';
import { useStore } from '../context/StoreContext.jsx';

export default function ShopTheLook() {
  const { openProductDetail, addToCart } = useStore();
  const [activeSlideIdx, setActiveSlideIdx] = useState(0);
  const [activeHotspotId, setActiveHotspotId] = useState(LOOKBOOK_SLIDES[0].hotspots[0].id);

  const slide = LOOKBOOK_SLIDES[activeSlideIdx];
  const activeHotspot =
    slide.hotspots.find((h) => h.id === activeHotspotId) || slide.hotspots[0];
  const pinnedProduct = PRODUCTS.find((p) => p.id === activeHotspot.productId);

  const handleSlideSwitch = (idx) => {
    setActiveSlideIdx(idx);
    setActiveHotspotId(LOOKBOOK_SLIDES[idx].hotspots[0].id);
  };

  return (
    <section className="bg-[#EFECE5] border-y border-[#E4DFD5] py-14">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#77736B] font-medium">
              Interactive Lookbook
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#111111] mt-1">
              Shop the Look
            </h2>
          </div>

          <div className="flex items-center gap-2">
            {LOOKBOOK_SLIDES.map((item, idx) => (
              <button
                key={item.id}
                onClick={() => handleSlideSwitch(idx)}
                className={`px-4 py-2 text-xs uppercase tracking-[0.14em] font-medium rounded-sm transition cursor-pointer ${
                  idx === activeSlideIdx
                    ? 'bg-[#111111] text-[#FAF9F6]'
                    : 'bg-[#FAF9F6] text-[#111111] border border-[#DBD6CB] hover:border-[#111111]'
                }`}
              >
                0{idx + 1} · {item.title.split(' ').slice(0, 2).join(' ')}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Interactive Photo with Clickable Hotspots */}
          <div className="lg:col-span-8 relative rounded-sm overflow-hidden bg-[#DCD7CD] min-h-[340px] sm:min-h-[460px]">
            <img
              src={slide.image}
              alt={slide.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />

            {slide.hotspots.map((spot) => {
              const isSelected = spot.id === activeHotspot.id;
              return (
                <button
                  key={spot.id}
                  onClick={() => setActiveHotspotId(spot.id)}
                  style={{ left: `${spot.x}%`, top: `${spot.y}%` }}
                  aria-label={spot.label}
                  className={`absolute -translate-x-1/2 -translate-y-1/2 group cursor-pointer transition-transform ${
                    isSelected ? 'scale-110 z-20' : 'z-10 hover:scale-110'
                  }`}
                >
                  <span
                    className={`w-8 h-8 rounded-full flex items-center justify-center shadow-lg border-2 transition ${
                      isSelected
                        ? 'bg-[#111111] text-[#FAF9F6] border-[#FAF9F6]'
                        : 'bg-[#FAF9F6]/90 text-[#111111] border-[#111111]/20'
                    }`}
                  >
                    <Plus className={`w-4 h-4 transition-transform ${isSelected ? 'rotate-45' : ''}`} />
                  </span>
                  <span className="hidden sm:block absolute left-1/2 -translate-x-1/2 top-10 whitespace-nowrap bg-[#111111] text-[#FAF9F6] text-[10px] tracking-wider uppercase px-2.5 py-1 rounded-xs opacity-0 group-hover:opacity-100 transition pointer-events-none shadow">
                    {spot.label}
                  </span>
                </button>
              );
            })}

            <div className="absolute bottom-5 left-5 right-5 text-[#FAF9F6] pointer-events-none">
              <span className="text-[10px] uppercase tracking-[0.2em] opacity-80">
                {slide.tag}
              </span>
              <h3 className="font-serif text-2xl sm:text-3xl font-medium mt-0.5">
                {slide.title}
              </h3>
              <p className="text-xs sm:text-sm text-[#FAF9F6]/85 mt-1 max-w-lg">
                {slide.subtitle}
              </p>
            </div>
          </div>

          {/* Right Pinned Product Card + Hotspot Selector List */}
          <div className="lg:col-span-4 bg-[#FAF9F6] border border-[#E2DDD3] rounded-sm p-5 flex flex-col justify-between">
            <div>
              <p className="text-[10px] uppercase tracking-[0.18em] text-[#77736B] font-semibold mb-3">
                Featured Piece in Frame ({slide.hotspots.length} items)
              </p>

              {/* Hotspot mini switcher */}
              <div className="flex flex-wrap gap-1.5 mb-5">
                {slide.hotspots.map((spot, i) => (
                  <button
                    key={spot.id}
                    onClick={() => setActiveHotspotId(spot.id)}
                    className={`text-[11px] px-2.5 py-1 rounded-xs border transition cursor-pointer ${
                      spot.id === activeHotspot.id
                        ? 'bg-[#111111] text-[#FAF9F6] border-[#111111]'
                        : 'bg-[#F4F2EC] text-[#55524C] border-[#E2DDD3] hover:border-[#111111]'
                    }`}
                  >
                    Pin #{i + 1}
                  </button>
                ))}
              </div>

              {pinnedProduct && (
                <div>
                  <div
                    onClick={() => openProductDetail(pinnedProduct.id)}
                    className="aspect-[4/4] rounded-sm overflow-hidden bg-[#F3F2EE] cursor-pointer group mb-4"
                  >
                    <img
                      src={pinnedProduct.image}
                      alt={pinnedProduct.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                    />
                  </div>
                  <p className="text-[10px] uppercase tracking-[0.16em] text-[#77736B]">
                    {pinnedProduct.brand}
                  </p>
                  <h4
                    onClick={() => openProductDetail(pinnedProduct.id)}
                    className="text-lg font-medium text-[#111111] mt-0.5 hover:underline cursor-pointer"
                  >
                    {pinnedProduct.title}
                  </h4>
                  <div className="flex items-baseline gap-2 mt-1.5">
                    <span className="text-lg font-bold text-[#111111]">
                      €{pinnedProduct.price}
                    </span>
                    {pinnedProduct.originalPrice && (
                      <span className="text-sm text-[#8A857C] line-through">
                        €{pinnedProduct.originalPrice}
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-[#5E5A53] mt-2 line-clamp-2 leading-relaxed">
                    {pinnedProduct.description}
                  </p>
                </div>
              )}
            </div>

            {pinnedProduct && (
              <div className="flex gap-2 mt-5 pt-4 border-t border-[#ECE8DF]">
                <button
                  onClick={() => addToCart(pinnedProduct)}
                  className="flex-1 inline-flex items-center justify-center gap-2 bg-[#111111] hover:bg-[#2B2B2B] text-[#FAF9F6] py-3 px-4 text-xs uppercase tracking-[0.14em] font-semibold transition cursor-pointer"
                >
                  <ShoppingBag className="w-3.5 h-3.5" />
                  <span>Quick Add</span>
                </button>
                <button
                  onClick={() => openProductDetail(pinnedProduct.id)}
                  className="px-4 py-3 border border-[#111111] hover:bg-[#111111] hover:text-[#FAF9F6] text-xs uppercase tracking-[0.14em] font-semibold transition cursor-pointer inline-flex items-center gap-1"
                >
                  <span>Details</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
