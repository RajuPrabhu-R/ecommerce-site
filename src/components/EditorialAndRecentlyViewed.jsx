import { useState } from 'react';
import { ArrowRight, CheckCircle2, Mail, Sparkles } from 'lucide-react';
import { EDITORIAL_STORIES } from '../data/catalog.js';
import { useStore } from '../context/StoreContext.jsx';

export default function EditorialAndRecentlyViewed() {
  const {
    products,
    recentlyViewed,
    openProductDetail,
    selectDepartment,
    newsletterSubscribed,
    setNewsletterSubscribed,
    showToast,
  } = useStore();

  const [email, setEmail] = useState('');

  const recentProducts = recentlyViewed
    .map((id) => products.find((p) => p.id === id))
    .filter(Boolean);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setNewsletterSubscribed(true);
    setEmail('');
    showToast('Welcome to Nord & Haus! Use code WELCOME10 for 10% off.');
  };

  return (
    <div className="space-y-16 pb-16">
      {/* Editorial Journal Stories (H&M Magazine + OTTO Living Guides) */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="mb-6">
          <p className="text-[11px] uppercase tracking-[0.2em] text-[#77736B] font-medium">
            The Journal
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#111111] mt-1">
            Material &amp; Design Stories
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {EDITORIAL_STORIES.map((story) => (
            <div
              key={story.id}
              onClick={() => selectDepartment(story.department)}
              className="group relative rounded-sm overflow-hidden bg-[#EAE5DC] min-h-[340px] cursor-pointer"
            >
              <img
                src={story.image}
                alt={story.title}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
              <div className="relative z-10 h-full flex flex-col justify-end p-7 sm:p-9 text-[#FAF9F6]">
                <span className="text-[10px] uppercase tracking-[0.2em] text-[#E6DFD3]">
                  {story.kicker}
                </span>
                <h3 className="font-serif text-2xl sm:text-3xl font-medium mt-1.5">
                  {story.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#FAF9F6]/85 mt-2 max-w-md leading-relaxed">
                  {story.excerpt}
                </p>
                <span className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.15em] font-semibold mt-4 underline underline-offset-4">
                  {story.cta} <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Recently Viewed Rail */}
      {recentProducts.length > 0 && (
        <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="flex items-end justify-between mb-5">
            <div>
              <p className="text-[11px] uppercase tracking-[0.2em] text-[#77736B]">
                Your History
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl font-medium text-[#111111] mt-0.5">
                Recently Viewed
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-4">
            {recentProducts.slice(0, 6).map((item) => (
              <button
                key={item.id}
                onClick={() => openProductDetail(item.id)}
                className="text-left group cursor-pointer"
              >
                <div className="aspect-[3/4] bg-[#F3F2EE] border border-[#E6E2DA] rounded-xs overflow-hidden mb-2">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                  />
                </div>
                <p className="text-[10px] uppercase tracking-wider text-[#77736B]">
                  {item.brand}
                </p>
                <p className="text-xs font-medium text-[#111111] truncate group-hover:underline">
                  {item.title}
                </p>
                <p className="text-xs font-bold text-[#111111] mt-0.5">
                  €{item.price}
                </p>
              </button>
            ))}
          </div>
        </section>
      )}

      {/* Nord & Haus Membership / Newsletter Section */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="bg-[#111111] text-[#FAF9F6] rounded-sm p-8 sm:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.2em] text-[#D7C4A3] font-semibold mb-2">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Nord &amp; Haus Club</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium leading-tight">
              Unlock 10% off your first order &amp; private archive drops.
            </h2>
            <p className="text-sm text-[#FAF9F6]/75 mt-2 max-w-xl leading-relaxed">
              Join over 420,000 members receiving early access to H&amp;M-inspired Studio capsules, OTTO Living editions, and complimentary express shipping.
            </p>
          </div>

          <div className="lg:col-span-5">
            {newsletterSubscribed ? (
              <div className="bg-[#1E1E1E] border border-[#333333] p-5 rounded-xs flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-semibold">You&apos;re on the list!</p>
                  <p className="text-xs text-[#FAF9F6]/75 mt-1">
                    Apply code <strong className="text-white">WELCOME10</strong> in your shopping bag for 10% off.
                  </p>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-2.5">
                <div className="relative flex-1">
                  <Mail className="w-4 h-4 text-[#888888] absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email address"
                    className="w-full pl-10 pr-4 py-3.5 bg-[#1D1D1D] border border-[#383838] text-sm text-white placeholder:text-[#888888] focus:outline-none focus:border-[#FAF9F6] rounded-xs"
                  />
                </div>
                <button
                  type="submit"
                  className="px-6 py-3.5 bg-[#FAF9F6] text-[#111111] hover:bg-[#E5E0D5] text-xs uppercase tracking-[0.16em] font-semibold transition cursor-pointer rounded-xs whitespace-nowrap"
                >
                  Join Now
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
