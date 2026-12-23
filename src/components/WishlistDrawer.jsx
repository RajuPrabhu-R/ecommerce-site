import { Heart, ShoppingBag, Trash2, X } from 'lucide-react';
import { useStore } from '../context/StoreContext.jsx';

export default function WishlistDrawer() {
  const {
    isWishlistOpen,
    setIsWishlistOpen,
    wishlist,
    products,
    toggleWishlist,
    addToCart,
    openProductDetail,
  } = useStore();

  if (!isWishlistOpen) return null;

  const savedProducts = wishlist
    .map((id) => products.find((p) => p.id === id))
    .filter(Boolean);

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div
        className="fixed inset-0 bg-black/45 backdrop-blur-xs animate-fade-in"
        onClick={() => setIsWishlistOpen(false)}
      />

      <aside className="relative w-full max-w-md bg-[#FAF9F6] h-full flex flex-col shadow-2xl animate-slide-right z-10">
        <div className="px-6 py-4 border-b border-[#E6E2DA] flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Heart className="w-4 h-4 fill-[#111111]" />
            <h2 className="text-sm uppercase tracking-[0.16em] font-semibold">
              Saved Wishlist ({savedProducts.length})
            </h2>
          </div>
          <button
            onClick={() => setIsWishlistOpen(false)}
            aria-label="Close wishlist"
            className="p-1.5 rounded-full hover:bg-[#EFECE4] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {savedProducts.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <Heart className="w-10 h-10 text-[#C2BDB2] mb-3" />
              <p className="font-serif text-2xl text-[#111111]">
                No saved items yet
              </p>
              <p className="text-xs text-[#69655E] mt-1 max-w-xs">
                Tap the heart icon on any piece to curate your personal edit.
              </p>
            </div>
          ) : (
            savedProducts.map((product) => (
              <div
                key={product.id}
                className="flex gap-4 pb-4 border-b border-[#ECE8DF]"
              >
                <img
                  src={product.image}
                  alt={product.title}
                  onClick={() => {
                    setIsWishlistOpen(false);
                    openProductDetail(product.id);
                  }}
                  className="w-20 h-26 object-cover rounded-xs bg-[#F3F2EE] cursor-pointer shrink-0"
                />
                <div className="flex-1 min-w-0 flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between gap-2">
                      <p className="text-[10px] uppercase tracking-wider text-[#77736B]">
                        {product.brand}
                      </p>
                      <button
                        onClick={() => toggleWishlist(product.id)}
                        className="text-[#8A857C] hover:text-[#9E2A2B] cursor-pointer"
                        aria-label="Remove from wishlist"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <h3
                      onClick={() => {
                        setIsWishlistOpen(false);
                        openProductDetail(product.id);
                      }}
                      className="text-xs font-semibold text-[#111111] hover:underline cursor-pointer line-clamp-2"
                    >
                      {product.title}
                    </h3>
                    <p className="text-sm font-bold text-[#111111] mt-1">
                      €{product.price}
                    </p>
                  </div>

                  <button
                    onClick={() => addToCart(product)}
                    className="mt-2 inline-flex items-center justify-center gap-1.5 bg-[#111111] hover:bg-[#2A2A2A] text-[#FAF9F6] py-2 px-3 text-[11px] uppercase tracking-wider font-semibold rounded-xs cursor-pointer"
                  >
                    <ShoppingBag className="w-3 h-3" />
                    <span>Move to Bag</span>
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </aside>
    </div>
  );
}
