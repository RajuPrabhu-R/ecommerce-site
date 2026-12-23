import { useEffect, useState } from 'react';
import {
  Check,
  ChevronDown,
  Heart,
  Minus,
  Plus,
  Ruler,
  ShieldCheck,
  ShoppingBag,
  Star,
  Truck,
  X,
} from 'lucide-react';
import { useStore } from '../context/StoreContext.jsx';

export default function ProductDetailModal() {
  const {
    selectedProduct,
    closeProductDetail,
    products,
    openProductDetail,
    addToCart,
    wishlist,
    toggleWishlist,
    setIsCartOpen,
    showToast,
  } = useStore();

  const [activeImgIdx, setActiveImgIdx] = useState(0);
  const [selectedColorIdx, setSelectedColorIdx] = useState(0);
  const [selectedSize, setSelectedSize] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [openAccordion, setOpenAccordion] = useState('details');
  const [showSizeGuide, setShowSizeGuide] = useState(false);

  // Local reviews state so user can post a real live review
  const [localReviews, setLocalReviews] = useState([]);
  const [reviewForm, setReviewForm] = useState({
    author: '',
    rating: 5,
    title: '',
    comment: '',
  });
  const [showReviewForm, setShowReviewForm] = useState(false);

  useEffect(() => {
    if (selectedProduct) {
      setActiveImgIdx(0);
      setSelectedColorIdx(0);
      setSelectedSize(selectedProduct.sizes[0] || 'One Size');
      setQuantity(1);
      setLocalReviews(selectedProduct.reviews || []);
      setShowSizeGuide(false);
      setShowReviewForm(false);
    }
  }, [selectedProduct]);

  if (!selectedProduct) return null;

  const isWishlisted = wishlist.includes(selectedProduct.id);
  const activeColor =
    selectedProduct.colors[selectedColorIdx] || selectedProduct.colors[0];
  const images =
    selectedProduct.gallery && selectedProduct.gallery.length > 0
      ? selectedProduct.gallery
      : [selectedProduct.image];

  const related = products
    .filter(
      (p) =>
        p.id !== selectedProduct.id &&
        (p.department === selectedProduct.department || p.featured)
    )
    .slice(0, 4);

  const handleAddToBag = () => {
    addToCart(selectedProduct, {
      color: activeColor?.name,
      colorHex: activeColor?.hex,
      size: selectedSize,
      quantity,
    });
  };

  const handleBuyNow = () => {
    handleAddToBag();
    closeProductDetail();
    setIsCartOpen(true);
  };

  const handleReviewSubmit = (e) => {
    e.preventDefault();
    if (!reviewForm.author.trim() || !reviewForm.comment.trim()) return;
    const newRev = {
      id: `rev-${Date.now()}`,
      author: reviewForm.author.trim(),
      rating: reviewForm.rating,
      date: 'Just now',
      title: reviewForm.title.trim() || 'Verified Purchase Review',
      comment: reviewForm.comment.trim(),
      verified: true,
      fitFeedback: 'True to size',
    };
    setLocalReviews((prev) => [newRev, ...prev]);
    setReviewForm({ author: '', rating: 5, title: '', comment: '' });
    setShowReviewForm(false);
    showToast('Thank you! Your review has been published.');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-0 sm:p-6 bg-black/55 backdrop-blur-xs animate-fade-in"
      onClick={closeProductDetail}
    >
      <div
        className="relative bg-[#FAF9F6] w-full max-w-5xl h-full sm:h-auto sm:max-h-[92vh] overflow-y-auto sm:rounded-sm shadow-2xl animate-scale-up"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Close Bar */}
        <div className="sticky top-0 z-20 bg-[#FAF9F6]/95 backdrop-blur-sm border-b border-[#E6E2DA] px-5 py-3.5 flex items-center justify-between">
          <div className="text-[11px] uppercase tracking-[0.16em] text-[#77736B]">
            <span>{selectedProduct.department}</span> ·{' '}
            <span>{selectedProduct.category}</span> ·{' '}
            <span className="text-[#111111] font-semibold">
              {selectedProduct.sku}
            </span>
          </div>
          <button
            onClick={closeProductDetail}
            aria-label="Close product details"
            className="p-1.5 rounded-full hover:bg-[#EFECE4] transition cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 p-5 sm:p-8">
          {/* Left: Gallery */}
          <div className="lg:col-span-6 space-y-3">
            <div className="aspect-[3/4] bg-[#F3F2EE] rounded-sm overflow-hidden border border-[#E6E2DA]">
              <img
                src={images[activeImgIdx] || selectedProduct.image}
                alt={selectedProduct.title}
                className="w-full h-full object-cover"
              />
            </div>

            {images.length > 1 && (
              <div className="flex gap-2.5">
                {images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveImgIdx(i)}
                    className={`w-20 h-24 rounded-xs overflow-hidden border transition cursor-pointer ${
                      i === activeImgIdx
                        ? 'border-[#111111] ring-1 ring-[#111111]'
                        : 'border-[#E0DCD2] opacity-70 hover:opacity-100'
                    }`}
                  >
                    <img
                      src={img}
                      alt=""
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right: Info & Actions */}
          <div className="lg:col-span-6 flex flex-col">
            <div className="flex items-center justify-between">
              <span className="text-xs uppercase tracking-[0.18em] text-[#77736B] font-semibold">
                {selectedProduct.brand}
              </span>
              <div className="flex items-center gap-1 text-xs">
                <Star className="w-3.5 h-3.5 fill-[#111111] text-[#111111]" />
                <span className="font-semibold">{selectedProduct.rating}</span>
                <span className="text-[#77736B]">
                  ({selectedProduct.reviewCount + localReviews.length - (selectedProduct.reviews?.length || 0)} reviews)
                </span>
              </div>
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#111111] mt-1.5 leading-tight">
              {selectedProduct.title}
            </h2>

            {/* Price */}
            <div className="flex items-baseline gap-3 mt-4">
              <span
                className={`text-2xl font-bold ${
                  selectedProduct.originalPrice ? 'text-[#9E2A2B]' : 'text-[#111111]'
                }`}
              >
                €{selectedProduct.price}
              </span>
              {selectedProduct.originalPrice && (
                <>
                  <span className="text-base text-[#8A857C] line-through">
                    €{selectedProduct.originalPrice}
                  </span>
                  <span className="text-xs bg-[#9E2A2B] text-white px-2 py-0.5 font-semibold rounded-xs">
                    Save €{selectedProduct.originalPrice - selectedProduct.price}
                  </span>
                </>
              )}
              <span className="text-[11px] text-[#77736B] ml-auto">
                incl. VAT
              </span>
            </div>

            <p className="text-sm text-[#4C4942] mt-4 leading-relaxed">
              {selectedProduct.description}
            </p>

            {/* Color Selection */}
            <div className="mt-6">
              <div className="flex items-center justify-between text-xs mb-2">
                <span className="uppercase tracking-[0.14em] text-[#69655E] font-medium">
                  Color: <strong className="text-[#111111]">{activeColor?.name}</strong>
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                {selectedProduct.colors.map((c, idx) => (
                  <button
                    key={c.name}
                    onClick={() => setSelectedColorIdx(idx)}
                    className={`w-7 h-7 rounded-full border transition cursor-pointer ${
                      idx === selectedColorIdx
                        ? 'ring-2 ring-offset-2 ring-[#111111] border-black/30'
                        : 'border-black/20 hover:scale-105'
                    }`}
                    style={{ backgroundColor: c.hex }}
                    aria-label={c.name}
                  />
                ))}
              </div>
            </div>

            {/* Size Selection + Size Guide */}
            <div className="mt-6">
              <div className="flex items-center justify-between text-xs mb-2">
                <span className="uppercase tracking-[0.14em] text-[#69655E] font-medium">
                  Size: <strong className="text-[#111111]">{selectedSize}</strong>
                </span>
                <button
                  onClick={() => setShowSizeGuide((v) => !v)}
                  className="inline-flex items-center gap-1 text-xs underline underline-offset-4 text-[#111111] hover:text-[#6B5A45] cursor-pointer"
                >
                  <Ruler className="w-3.5 h-3.5" />
                  <span>Size Guide</span>
                </button>
              </div>

              <div className="grid grid-cols-4 sm:grid-cols-5 gap-2">
                {selectedProduct.sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`py-2.5 px-2 text-xs font-medium rounded-xs border transition cursor-pointer ${
                      selectedSize === size
                        ? 'bg-[#111111] text-[#FAF9F6] border-[#111111]'
                        : 'bg-[#FAF9F6] text-[#111111] border-[#D5D0C5] hover:border-[#111111]'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>

              {showSizeGuide && (
                <div className="mt-3 p-3.5 bg-[#F2EFE8] border border-[#E0DCD2] rounded-xs text-xs animate-fade-in">
                  <div className="flex justify-between font-semibold mb-2">
                    <span>Nordic Standard Fit Guide</span>
                    <button
                      onClick={() => setShowSizeGuide(false)}
                      className="underline cursor-pointer"
                    >
                      Close
                    </button>
                  </div>
                  <div className="grid grid-cols-4 gap-2 text-[11px] text-[#55524C]">
                    <div className="font-semibold text-[#111111]">Size</div>
                    <div className="font-semibold text-[#111111]">Chest (cm)</div>
                    <div className="font-semibold text-[#111111]">Waist (cm)</div>
                    <div className="font-semibold text-[#111111]">EU Equiv.</div>
                    <div>XS / S</div><div>84–92</div><div>68–76</div><div>34–36</div>
                    <div>M</div><div>94–98</div><div>78–82</div><div>38–40</div>
                    <div>L / XL</div><div>100–110</div><div>84–94</div><div>42–46</div>
                  </div>
                </div>
              )}
            </div>

            {/* Quantity + Primary CTAs */}
            <div className="mt-6 flex flex-wrap gap-3">
              <div className="inline-flex items-center border border-[#D5D0C5] rounded-xs bg-[#FAF9F6]">
                <button
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="p-3 hover:bg-[#EFECE4] cursor-pointer"
                  aria-label="Decrease quantity"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="w-10 text-center text-sm font-semibold">
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity((q) => q + 1)}
                  className="p-3 hover:bg-[#EFECE4] cursor-pointer"
                  aria-label="Increase quantity"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>

              <button
                onClick={handleAddToBag}
                className="flex-1 min-w-[180px] inline-flex items-center justify-center gap-2 bg-[#111111] hover:bg-[#2A2A2A] text-[#FAF9F6] py-3.5 px-6 text-xs uppercase tracking-[0.16em] font-semibold transition cursor-pointer"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Add to Bag · €{selectedProduct.price * quantity}</span>
              </button>

              <button
                onClick={() => toggleWishlist(selectedProduct.id)}
                className={`p-3.5 border rounded-xs transition cursor-pointer ${
                  isWishlisted
                    ? 'bg-[#111111] text-[#FAF9F6] border-[#111111]'
                    : 'border-[#D5D0C5] hover:border-[#111111]'
                }`}
                aria-label="Save to wishlist"
              >
                <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-current' : ''}`} />
              </button>
            </div>

            <button
              onClick={handleBuyNow}
              className="mt-2.5 w-full py-3 border border-[#111111] hover:bg-[#111111] hover:text-[#FAF9F6] text-xs uppercase tracking-[0.16em] font-semibold transition cursor-pointer"
            >
              Buy Now &amp; Open Bag
            </button>

            {/* Delivery Badges */}
            <div className="mt-5 p-3.5 bg-[#F3F0EA] rounded-xs space-y-2 text-xs text-[#4C4942]">
              <div className="flex items-center gap-2">
                <Truck className="w-4 h-4 text-[#111111]" />
                <span>{selectedProduct.deliveryEstimate}</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#111111]" />
                <span>100-day free returns · Klarna Pay in 30 days available</span>
              </div>
            </div>

            {/* Accordions */}
            <div className="mt-6 border-t border-[#E6E2DA] divide-y divide-[#E6E2DA]">
              {[
                {
                  key: 'details',
                  title: 'Craftsmanship & Specifications',
                  content: (
                    <ul className="space-y-1.5 text-xs text-[#55524C]">
                      {selectedProduct.details.map((d) => (
                        <li key={d} className="flex items-start gap-2">
                          <Check className="w-3.5 h-3.5 text-[#111111] mt-0.5 shrink-0" />
                          <span>{d}</span>
                        </li>
                      ))}
                      <li className="pt-1 font-medium text-[#111111]">
                        Material: {selectedProduct.material}
                      </li>
                    </ul>
                  ),
                },
                {
                  key: 'reviews',
                  title: `Customer Reviews (${localReviews.length})`,
                  content: (
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-[#55524C]">
                          Average rating: <strong>{selectedProduct.rating} / 5</strong>
                        </span>
                        <button
                          onClick={() => setShowReviewForm((v) => !v)}
                          className="text-xs font-semibold underline cursor-pointer"
                        >
                          {showReviewForm ? 'Cancel' : '+ Write a Review'}
                        </button>
                      </div>

                      {showReviewForm && (
                        <form
                          onSubmit={handleReviewSubmit}
                          className="p-3 bg-[#F3F0EA] rounded-xs space-y-2.5 text-xs"
                        >
                          <div className="grid grid-cols-2 gap-2">
                            <input
                              type="text"
                              required
                              placeholder="Your name"
                              value={reviewForm.author}
                              onChange={(e) =>
                                setReviewForm({ ...reviewForm, author: e.target.value })
                              }
                              className="px-2.5 py-2 bg-[#FAF9F6] border border-[#D5D0C5] rounded-xs"
                            />
                            <select
                              value={reviewForm.rating}
                              onChange={(e) =>
                                setReviewForm({
                                  ...reviewForm,
                                  rating: Number(e.target.value),
                                })
                              }
                              className="px-2.5 py-2 bg-[#FAF9F6] border border-[#D5D0C5] rounded-xs"
                            >
                              <option value={5}>5 Stars — Exceptional</option>
                              <option value={4}>4 Stars — Very Good</option>
                              <option value={3}>3 Stars — Good</option>
                            </select>
                          </div>
                          <input
                            type="text"
                            placeholder="Review headline"
                            value={reviewForm.title}
                            onChange={(e) =>
                              setReviewForm({ ...reviewForm, title: e.target.value })
                            }
                            className="w-full px-2.5 py-2 bg-[#FAF9F6] border border-[#D5D0C5] rounded-xs"
                          />
                          <textarea
                            required
                            rows={2}
                            placeholder="Share fit, fabric, or finish thoughts..."
                            value={reviewForm.comment}
                            onChange={(e) =>
                              setReviewForm({ ...reviewForm, comment: e.target.value })
                            }
                            className="w-full px-2.5 py-2 bg-[#FAF9F6] border border-[#D5D0C5] rounded-xs"
                          />
                          <button
                            type="submit"
                            className="px-4 py-2 bg-[#111111] text-[#FAF9F6] uppercase tracking-wider text-[11px] font-semibold cursor-pointer"
                          >
                            Publish Review
                          </button>
                        </form>
                      )}

                      {localReviews.length > 0 ? (
                        localReviews.map((rev) => (
                          <div
                            key={rev.id}
                            className="p-3 bg-[#F5F3EE] rounded-xs text-xs space-y-1"
                          >
                            <div className="flex items-center justify-between">
                              <span className="font-semibold text-[#111111]">
                                {rev.title}
                              </span>
                              <span className="text-[11px] text-[#77736B]">
                                {rev.date}
                              </span>
                            </div>
                            <div className="flex items-center gap-1">
                              {Array.from({ length: rev.rating }).map((_, idx) => (
                                <Star
                                  key={idx}
                                  className="w-3 h-3 fill-[#111111] text-[#111111]"
                                />
                              ))}
                              <span className="text-[11px] text-[#69655E] ml-1">
                                {rev.author} · Verified Buyer
                              </span>
                            </div>
                            <p className="text-[#4C4942] leading-relaxed">
                              {rev.comment}
                            </p>
                          </div>
                        ))
                      ) : (
                        <p className="text-xs text-[#77736B]">
                          No reviews yet for this piece. Be the first to review!
                        </p>
                      )}
                    </div>
                  ),
                },
              ].map((acc) => {
                const isOpen = openAccordion === acc.key;
                return (
                  <div key={acc.key}>
                    <button
                      onClick={() =>
                        setOpenAccordion(isOpen ? null : acc.key)
                      }
                      className="w-full py-3.5 flex items-center justify-between text-xs uppercase tracking-[0.14em] font-semibold text-[#111111] cursor-pointer"
                    >
                      <span>{acc.title}</span>
                      <ChevronDown
                        className={`w-4 h-4 transition-transform ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isOpen && <div className="pb-4">{acc.content}</div>}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Related Products */}
        {related.length > 0 && (
          <div className="border-t border-[#E6E2DA] bg-[#F3F0EA] p-5 sm:p-8">
            <h3 className="font-serif text-2xl font-medium text-[#111111] mb-4">
              Complete the Aesthetic
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {related.map((item) => (
                <button
                  key={item.id}
                  onClick={() => openProductDetail(item.id)}
                  className="text-left group cursor-pointer"
                >
                  <div className="aspect-[3/4] bg-[#EAE6DD] rounded-xs overflow-hidden mb-2">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                    />
                  </div>
                  <p className="text-xs font-medium text-[#111111] truncate group-hover:underline">
                    {item.title}
                  </p>
                  <p className="text-xs font-bold text-[#55524C]">€{item.price}</p>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
