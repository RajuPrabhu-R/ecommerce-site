import { useState } from 'react';
import { Heart, ShoppingBag, Star } from 'lucide-react';
import { useStore } from '../context/StoreContext.jsx';

export default function ProductCard({ product }) {
  const { wishlist, toggleWishlist, openProductDetail, addToCart } = useStore();
  const [selectedColorIdx, setSelectedColorIdx] = useState(0);

  const isWishlisted = wishlist.includes(product.id);
  const activeColor = product.colors[selectedColorIdx] || product.colors[0];

  const discountPct =
    product.originalPrice && product.originalPrice > product.price
      ? Math.round(
          ((product.originalPrice - product.price) / product.originalPrice) * 100
        )
      : null;

  const badgeColors = {
    'NEW IN': 'bg-[#111111] text-[#FAF9F6]',
    BESTSELLER: 'bg-[#FAF9F6] text-[#111111] border border-[#D4CFC4]',
    DEAL: 'bg-[#9E2A2B] text-white',
    LIMITED: 'bg-[#4C3F33] text-[#FAF9F6]',
    CONSCIOUS: 'bg-[#2E4738] text-[#FAF9F6]',
  };

  return (
    <article className="group flex flex-col bg-[#FAF9F6]">
      {/* Studio Image Container */}
      <div className="relative aspect-[3/4] bg-[#F3F2EE] rounded-sm overflow-hidden border border-[#EAE6DD]">
        <img
          src={product.image}
          alt={product.title}
          onClick={() => openProductDetail(product.id)}
          className="w-full h-full object-cover cursor-pointer transition-transform duration-700 group-hover:scale-[1.04]"
          loading="lazy"
        />

        {/* Top Badges */}
        <div className="absolute top-2.5 left-2.5 flex flex-col gap-1.5 pointer-events-none">
          {product.badge && (
            <span
              className={`text-[9px] uppercase tracking-[0.16em] font-semibold px-2 py-1 rounded-xs shadow-xs ${
                badgeColors[product.badge] || 'bg-[#111111] text-white'
              }`}
            >
              {product.badge}
            </span>
          )}
          {discountPct && (
            <span className="bg-[#9E2A2B] text-white text-[10px] font-bold px-2 py-0.5 rounded-xs w-fit">
              -{discountPct}%
            </span>
          )}
        </div>

        {/* Wishlist Toggle */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            toggleWishlist(product.id);
          }}
          aria-label={isWishlisted ? 'Remove from wishlist' : 'Save to wishlist'}
          className={`absolute top-2.5 right-2.5 w-8 h-8 rounded-full flex items-center justify-center transition cursor-pointer shadow-xs ${
            isWishlisted
              ? 'bg-[#111111] text-[#FAF9F6]'
              : 'bg-[#FAF9F6]/90 text-[#111111] hover:bg-[#111111] hover:text-[#FAF9F6]'
          }`}
        >
          <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-current' : ''}`} />
        </button>

        {/* H&M-Style Hover Quick-Add Size Bar */}
        <div className="absolute inset-x-2.5 bottom-2.5 bg-[#FAF9F6]/95 backdrop-blur-sm border border-[#E2DDD3] rounded-xs p-2 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200 hidden sm:block">
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-[10px] uppercase tracking-[0.14em] text-[#69655E] font-medium">
              Quick Add Size
            </span>
            <ShoppingBag className="w-3 h-3 text-[#111111]" />
          </div>
          <div className="flex flex-wrap gap-1">
            {product.sizes.slice(0, 5).map((size) => (
              <button
                key={size}
                onClick={(e) => {
                  e.stopPropagation();
                  addToCart(product, {
                    color: activeColor?.name,
                    colorHex: activeColor?.hex,
                    size,
                  });
                }}
                className="flex-1 min-w-[32px] py-1 text-[11px] font-medium bg-[#F2EFE8] hover:bg-[#111111] hover:text-[#FAF9F6] text-[#111111] rounded-xs transition cursor-pointer"
              >
                {size}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Product Info */}
      <div className="pt-3 flex flex-col flex-1 justify-between">
        <div>
          <div className="flex items-center justify-between gap-2">
            <span className="text-[10px] uppercase tracking-[0.16em] text-[#77736B] font-medium">
              {product.brand}
            </span>
            <div className="flex items-center gap-1 text-[11px] text-[#55524C]">
              <Star className="w-3 h-3 fill-[#111111] text-[#111111]" />
              <span className="font-medium">{product.rating}</span>
              <span className="text-[#8F8A80]">({product.reviewCount})</span>
            </div>
          </div>

          <h3
            onClick={() => openProductDetail(product.id)}
            className="text-sm font-medium text-[#111111] mt-1 leading-snug hover:underline cursor-pointer line-clamp-1"
          >
            {product.title}
          </h3>

          {/* Color Swatches */}
          <div className="flex items-center gap-1.5 mt-2">
            {product.colors.map((c, idx) => (
              <button
                key={c.name}
                onClick={() => setSelectedColorIdx(idx)}
                title={c.name}
                aria-label={`Select color ${c.name}`}
                className={`w-3.5 h-3.5 rounded-full border transition cursor-pointer ${
                  idx === selectedColorIdx
                    ? 'ring-1 ring-offset-2 ring-[#111111] border-[#111111]/40'
                    : 'border-black/20 hover:scale-110'
                }`}
                style={{ backgroundColor: c.hex }}
              />
            ))}
            <span className="text-[11px] text-[#77736B] ml-1 truncate">
              {activeColor?.name}
            </span>
          </div>
        </div>

        {/* Price + Mobile Quick Add */}
        <div className="flex items-center justify-between mt-3 pt-2 border-t border-[#EFECE4]">
          <div className="flex items-baseline gap-2">
            <span
              className={`text-sm font-bold ${
                discountPct ? 'text-[#9E2A2B]' : 'text-[#111111]'
              }`}
            >
              €{product.price}
            </span>
            {product.originalPrice && (
              <span className="text-xs text-[#8A857C] line-through">
                €{product.originalPrice}
              </span>
            )}
          </div>

          <button
            onClick={() =>
              addToCart(product, {
                color: activeColor?.name,
                colorHex: activeColor?.hex,
                size: product.sizes[0],
              })
            }
            className="sm:hidden text-[11px] uppercase tracking-wider font-semibold bg-[#111111] text-[#FAF9F6] px-2.5 py-1 rounded-xs cursor-pointer"
          >
            + Bag
          </button>
        </div>
      </div>
    </article>
  );
}
