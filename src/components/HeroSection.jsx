import { useEffect, useState } from 'react';
import { ArrowRight, Clock, ShieldCheck, Truck, Sparkles } from 'lucide-react';
import { useStore } from '../context/StoreContext.jsx';

export default function HeroSection() {
  const { selectDepartment, openProductDetail } = useStore();
  const [countdown, setCountdown] = useState({ hours: 14, minutes: 38, seconds: 22 });

  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        if (prev.hours > 0) return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        return { hours: 14, minutes: 38, seconds: 22 };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const pad = (n) => String(n).padStart(2, '0');

  return (
    <section className="relative">
      {/* Primary Editorial Split Campaign (H&M Studio + OTTO Department Flagship) */}
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 pt-5 pb-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          {/* Left Main Campaign Hero */}
          <div className="lg:col-span-8 relative rounded-sm overflow-hidden bg-[#E9E4DC] min-h-[460px] sm:min-h-[540px] lg:min-h-[580px] group">
            <img
              src="/images/hero-fashion.jpg"
              alt="Nord & Haus Winter Studio Tailoring Campaign"
              className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.03]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent" />

            <div className="relative z-10 h-full flex flex-col justify-end p-6 sm:p-10 lg:p-12 text-[#FAF9F6]">
              <div className="inline-flex items-center gap-2 bg-[#FAF9F6]/15 backdrop-blur-md px-3 py-1 rounded-full w-fit text-[10px] uppercase tracking-[0.2em] mb-4">
                <Sparkles className="w-3 h-3" />
                <span>Winter Studio Collection 2026</span>
              </div>
              <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-medium leading-[1.04] max-w-xl">
                Architectural Coats &amp; Modern Living.
              </h1>
              <p className="text-sm sm:text-base text-[#FAF9F6]/85 max-w-md mt-3 leading-relaxed">
                Scandinavian minimalist fashion paired with curated furniture, lighting, and apothecary objects.
              </p>

              <div className="flex flex-wrap items-center gap-3 mt-6">
                <button
                  onClick={() => selectDepartment('women')}
                  className="inline-flex items-center gap-2 bg-[#FAF9F6] text-[#111111] hover:bg-[#EAE5DC] px-6 py-3 text-xs uppercase tracking-[0.16em] font-semibold transition cursor-pointer"
                >
                  <span>Shop Women</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  onClick={() => selectDepartment('men')}
                  className="inline-flex items-center gap-2 bg-transparent border border-[#FAF9F6]/70 text-[#FAF9F6] hover:bg-[#FAF9F6]/15 px-6 py-3 text-xs uppercase tracking-[0.16em] font-semibold transition cursor-pointer"
                >
                  <span>Shop Men</span>
                </button>
              </div>
            </div>
          </div>

          {/* Right Stacked OTTO-style Living & Flash Deal Cards */}
          <div className="lg:col-span-4 flex flex-col gap-4">
            {/* Living Campaign Tile */}
            <div
              onClick={() => selectDepartment('living')}
              className="relative flex-1 min-h-[260px] rounded-sm overflow-hidden bg-[#EAE5DC] cursor-pointer group"
            >
              <img
                src="/images/hero-living.jpg"
                alt="Nord & Haus Scandinavian Living Collection"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
              <div className="relative z-10 h-full flex flex-col justify-end p-6 text-[#FAF9F6]">
                <span className="text-[10px] uppercase tracking-[0.2em] text-[#E6DFD3]">
                  OTTO-INSPIRED HAUS EDIT
                </span>
                <h2 className="font-serif text-2xl sm:text-3xl font-medium mt-1">
                  Nordic Loft Living
                </h2>
                <p className="text-xs text-[#FAF9F6]/80 mt-1">
                  Solid oak seating, travertine &amp; opal glass lighting
                </p>
                <span className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.14em] font-semibold mt-3 underline underline-offset-4">
                  Explore Home &amp; Living <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </div>

            {/* Flash Deal Spotlight Card */}
            <div className="bg-[#EFECE4] border border-[#E2DDD2] rounded-sm p-5 flex flex-col justify-between">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 bg-[#9E2A2B] text-white text-[10px] uppercase tracking-[0.16em] font-semibold px-2.5 py-1 rounded-xs">
                  Deal of the Day
                </span>
                <div className="flex items-center gap-1.5 text-xs font-mono text-[#111111] font-medium">
                  <Clock className="w-3.5 h-3.5 text-[#9E2A2B]" />
                  <span>
                    {pad(countdown.hours)}:{pad(countdown.minutes)}:{pad(countdown.seconds)}
                  </span>
                </div>
              </div>

              <div
                onClick={() => openProductDetail('t-audio-01')}
                className="flex items-center gap-4 mt-4 cursor-pointer group"
              >
                <img
                  src="/images/prod-tech-audio.svg"
                  alt="Reference ANC Headphones"
                  className="w-20 h-24 object-cover rounded-xs bg-[#F5F4F0] border border-[#E3DFD6] shrink-0 group-hover:scale-105 transition"
                />
                <div className="min-w-0">
                  <p className="text-[10px] uppercase tracking-[0.14em] text-[#77736B]">
                    KRONA AUDIO
                  </p>
                  <h3 className="text-sm font-semibold text-[#111111] truncate group-hover:underline">
                    Reference ANC Headphones
                  </h3>
                  <div className="flex items-baseline gap-2 mt-1">
                    <span className="text-base font-bold text-[#9E2A2B]">€349</span>
                    <span className="text-xs text-[#77736B] line-through">€419</span>
                    <span className="text-[11px] font-semibold text-[#9E2A2B]">-17%</span>
                  </div>
                  <button className="mt-2 text-[11px] uppercase tracking-[0.14em] font-semibold text-[#111111] inline-flex items-center gap-1">
                    View Deal <ArrowRight className="w-3 h-3" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* OTTO-style Service Trust Bar */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mt-4">
          {[
            { icon: Truck, title: 'Free Express Delivery', sub: 'Orders over €99 · 1–2 Days' },
            { icon: ShieldCheck, title: '100-Day Free Returns', sub: 'Hassle-free parcel pickup' },
            { icon: Clock, title: 'Klarna Pay in 30 Days', sub: '0% interest · Try at home' },
            { icon: Sparkles, title: 'Nord Plus Loyalty', sub: 'Earn 1 point per €1 spent' },
          ].map((item) => (
            <div
              key={item.title}
              className="flex items-center gap-3 bg-[#F3F0EA] border border-[#E8E3D9] px-4 py-3 rounded-sm"
            >
              <item.icon className="w-4 h-4 text-[#111111] shrink-0" />
              <div className="min-w-0">
                <p className="text-xs font-semibold text-[#111111] truncate">{item.title}</p>
                <p className="text-[11px] text-[#69655E] truncate">{item.sub}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
