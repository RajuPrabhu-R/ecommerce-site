import { useEffect, useState } from 'react';
import { Check, Copy, X } from 'lucide-react';

const MESSAGES = [
  {
    text: 'WINTER ARCHIVE EVENT — Up to 20% off with code',
    code: 'NORD20',
  },
  {
    text: 'COMPLIMENTARY EXPRESS DELIVERY on orders over €99 · 100-Day Returns',
    code: null,
  },
  {
    text: 'NORD PLUS MEMBERS — Earn 1 point per €1 spent across Fashion & Living',
    code: 'HAUS15',
  },
];

export default function AnnouncementBar() {
  const [visible, setVisible] = useState(true);
  const [index, setIndex] = useState(0);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % MESSAGES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  if (!visible) return null;

  const current = MESSAGES[index];

  const handleCopy = () => {
    if (!current.code) return;
    navigator.clipboard?.writeText(current.code).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="bg-[#111111] text-[#FAF9F6] text-[11px] tracking-[0.12em] uppercase py-2 px-4 relative z-50">
      <div className="max-w-[1440px] mx-auto flex items-center justify-center gap-2 text-center pr-6">
        <span className="font-medium">{current.text}</span>
        {current.code && (
          <button
            onClick={handleCopy}
            className="inline-flex items-center gap-1 bg-[#FAF9F6]/15 hover:bg-[#FAF9F6]/25 text-[#FAF9F6] px-2 py-0.5 rounded-sm font-semibold transition cursor-pointer"
            title="Copy promo code"
          >
            <span>{current.code}</span>
            {copied ? <Check className="w-3 h-3 text-emerald-300" /> : <Copy className="w-3 h-3" />}
          </button>
        )}
      </div>
      <button
        onClick={() => setVisible(false)}
        aria-label="Dismiss announcement"
        className="absolute right-3 top-1/2 -translate-y-1/2 text-[#FAF9F6]/60 hover:text-[#FAF9F6] p-1 cursor-pointer"
      >
        <X className="w-3.5 h-3.5" />
      </button>
    </div>
  );
}
